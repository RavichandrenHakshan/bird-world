import { Pool } from 'pg';
import {
  INITIAL_BIRDS,
  INITIAL_CATEGORIES,
  INITIAL_FAMILIES,
  INITIAL_GALLERY,
  INITIAL_HABITATS,
  INITIAL_SITE_CONTENT,
  BIRD_FACTS,
} from '@/lib/seed-data';
import { hashPassword } from '@/lib/auth';
import { getConservationMeta, normalizeStringArray, slugify } from '@/lib/utilities';

/**
 * Determine if a live PostgreSQL database is configured.
 */
export function hasPostgresConfig() {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

let pgPool = globalThis.__birdWorldPgPool || null;

export function getPool() {
  if (!hasPostgresConfig()) return null;
  if (!pgPool) {
    pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl:
        process.env.DATABASE_SSL === 'true'
          ? { rejectUnauthorized: false }
          : undefined,
      max: 10,
      idleTimeoutMillis: 30000,
    });
    globalThis.__birdWorldPgPool = pgPool;
  }
  return pgPool;
}

/**
 * In-memory mutable fallback store for instant local development and serverless demo
 * deployments when DATABASE_URL is not attached. Zero local-filesystem reliance.
 */
function getMemoryStore() {
  if (!globalThis.__birdWorldStore) {
    const defaultEmail = (process.env.ADMIN_EMAIL || 'admin@birdworld.org').toLowerCase();
    const defaultPassword = process.env.ADMIN_PASSWORD || 'BirdWorld2026!';
    const defaultName = process.env.ADMIN_NAME || 'Lead Ornithologist';

    globalThis.__birdWorldStore = {
      birds: INITIAL_BIRDS.map((b) => ({ ...b, countries: [...b.countries], interesting_facts: [...b.interesting_facts] })),
      categories: INITIAL_CATEGORIES.map((c) => ({ ...c })),
      habitats: INITIAL_HABITATS.map((h) => ({ ...h })),
      families: INITIAL_FAMILIES.map((f) => ({ ...f })),
      gallery: INITIAL_GALLERY.map((g) => ({ ...g })),
      siteContent: { ...INITIAL_SITE_CONTENT },
      contactMessages: [],
      adminUsers: [
        {
          id: 'admin-default-1',
          email: defaultEmail,
          name: defaultName,
          role: 'admin',
          password_hash: hashPassword(defaultPassword),
          created_at: new Date().toISOString(),
        },
      ],
      nextIds: {
        birds: INITIAL_BIRDS.length + 1,
        categories: INITIAL_CATEGORIES.length + 1,
        habitats: INITIAL_HABITATS.length + 1,
        gallery: INITIAL_GALLERY.length + 1,
        contact: 1,
      },
    };
  }
  return globalThis.__birdWorldStore;
}

/* ============================================================================
 * BIRDS QUERIES & MUTATIONS
 * ============================================================================ */

export async function getBirds(filters = {}) {
  const {
    q = '',
    category = '',
    habitat = '',
    family = '',
    status = '',
    country = '',
    sriLankaOnly = false,
    endemicOnly = false,
    featuredOnly = false,
  } = filters;

  if (hasPostgresConfig()) {
    try {
      const pool = getPool();
      const clauses = [];
      const params = [];

      if (q.trim()) {
        params.push(`%${q.trim().toLowerCase()}%`);
        const idx = params.length;
        clauses.push(`(
          LOWER(common_name) LIKE $${idx}
          OR LOWER(scientific_name) LIKE $${idx}
          OR LOWER(COALESCE(sinhala_name, '')) LIKE $${idx}
          OR LOWER(COALESCE(tamil_name, '')) LIKE $${idx}
          OR LOWER(family_name) LIKE $${idx}
          OR LOWER(habitat_summary) LIKE $${idx}
          OR LOWER(location_summary) LIKE $${idx}
          OR EXISTS (SELECT 1 FROM unnest(countries) c WHERE LOWER(c) LIKE $${idx})
        )`);
      }
      if (category) {
        params.push(category);
        clauses.push(`category_slug = $${params.length}`);
      }
      if (habitat) {
        params.push(habitat);
        clauses.push(`habitat_slug = $${params.length}`);
      }
      if (family) {
        params.push(family.toLowerCase());
        clauses.push(`LOWER(family_name) = $${params.length}`);
      }
      if (status) {
        params.push(status.toLowerCase());
        clauses.push(`LOWER(conservation_status) = $${params.length}`);
      }
      if (country) {
        params.push(`%${country.toLowerCase()}%`);
        clauses.push(`(
          LOWER(location_summary) LIKE $${params.length}
          OR EXISTS (SELECT 1 FROM unnest(countries) c WHERE LOWER(c) LIKE $${params.length})
        )`);
      }
      if (sriLankaOnly) clauses.push('is_sri_lanka = TRUE');
      if (endemicOnly) clauses.push('is_endemic_sri_lanka = TRUE');
      if (featuredOnly) clauses.push('is_featured = TRUE');

      const whereSql = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
      const result = await pool.query(
        `SELECT * FROM birds ${whereSql} ORDER BY is_featured DESC, id ASC`,
        params
      );
      return result.rows;
    } catch (error) {
      console.error('[DB] PostgreSQL getBirds fallback triggered:', error.message);
    }
  }

  const store = getMemoryStore();
  let list = [...store.birds];

  if (q && q.trim()) {
    const needle = q.trim().toLowerCase();
    list = list.filter((b) => {
      const countriesMatch = (b.countries || []).some((c) =>
        c.toLowerCase().includes(needle)
      );
      return (
        b.common_name.toLowerCase().includes(needle) ||
        b.scientific_name.toLowerCase().includes(needle) ||
        (b.sinhala_name || '').toLowerCase().includes(needle) ||
        (b.tamil_name || '').toLowerCase().includes(needle) ||
        b.family_name.toLowerCase().includes(needle) ||
        b.habitat_summary.toLowerCase().includes(needle) ||
        b.habitat_slug.toLowerCase().includes(needle) ||
        b.location_summary.toLowerCase().includes(needle) ||
        countriesMatch
      );
    });
  }

  if (category) {
    list = list.filter((b) => b.category_slug === category);
  }
  if (habitat) {
    list = list.filter((b) => b.habitat_slug === habitat);
  }
  if (family) {
    list = list.filter(
      (b) =>
        b.family_name.toLowerCase() === family.toLowerCase() ||
        slugify(b.family_name) === family.toLowerCase()
    );
  }
  if (status) {
    list = list.filter(
      (b) => b.conservation_status.toLowerCase() === status.toLowerCase()
    );
  }
  if (country) {
    const cLower = country.toLowerCase();
    list = list.filter(
      (b) =>
        b.location_summary.toLowerCase().includes(cLower) ||
        (b.countries || []).some((c) => c.toLowerCase().includes(cLower))
    );
  }
  if (sriLankaOnly) {
    list = list.filter((b) => b.is_sri_lanka);
  }
  if (endemicOnly) {
    list = list.filter((b) => b.is_endemic_sri_lanka);
  }
  if (featuredOnly) {
    list = list.filter((b) => b.is_featured);
  }

  return list;
}

export async function getBirdBySlugOrId(identifier) {
  if (!identifier) return null;
  const isNumericId = /^\d+$/.test(String(identifier));

  if (hasPostgresConfig()) {
    try {
      const pool = getPool();
      const query = isNumericId
        ? 'SELECT * FROM birds WHERE id = $1 LIMIT 1'
        : 'SELECT * FROM birds WHERE slug = $1 LIMIT 1';
      const result = await pool.query(query, [isNumericId ? Number(identifier) : identifier]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('[DB] PostgreSQL getBirdBySlugOrId fallback:', error.message);
    }
  }

  const store = getMemoryStore();
  return (
    store.birds.find((b) =>
      isNumericId ? b.id === Number(identifier) : b.slug === identifier
    ) || null
  );
}

export async function getRelatedBirds(bird, limit = 3) {
  const all = await getBirds();
  return all
    .filter((b) => b.slug !== bird.slug)
    .map((b) => {
      let score = 0;
      if (b.category_slug === bird.category_slug) score += 3;
      if (b.habitat_slug === bird.habitat_slug) score += 2;
      if (b.is_endemic_sri_lanka && bird.is_endemic_sri_lanka) score += 3;
      if (b.is_sri_lanka === bird.is_sri_lanka) score += 1;
      if (b.family_name === bird.family_name) score += 2;
      return { bird: b, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.bird);
}

export async function createBird(payload) {
  const statusMeta = getConservationMeta(payload.conservation_status);
  const baseSlug = slugify(payload.slug || payload.common_name);
  const countries = normalizeStringArray(payload.countries);
  const facts = normalizeStringArray(payload.interesting_facts);

  const normalized = {
    slug: baseSlug,
    common_name: String(payload.common_name).trim(),
    scientific_name: String(payload.scientific_name).trim(),
    sinhala_name: payload.sinhala_name ? String(payload.sinhala_name).trim() : null,
    tamil_name: payload.tamil_name ? String(payload.tamil_name).trim() : null,
    family_name: String(payload.family_name).trim(),
    category_slug: String(payload.category_slug).trim(),
    habitat_slug: String(payload.habitat_slug).trim(),
    habitat_summary:
      String(payload.habitat_summary || payload.natural_habitat || payload.habitat_slug).trim(),
    location_summary:
      String(payload.location_summary || countries.join(', ') || 'Global').trim(),
    countries: countries.length ? countries : ['Sri Lanka'],
    is_sri_lanka: Boolean(payload.is_sri_lanka),
    is_endemic_sri_lanka: Boolean(payload.is_endemic_sri_lanka),
    is_featured: Boolean(payload.is_featured),
    conservation_status: statusMeta.label,
    iucn_code: statusMeta.code,
    summary: String(payload.summary || payload.description).trim().slice(0, 260),
    description: String(payload.description).trim(),
    physical_characteristics: String(
      payload.physical_characteristics || 'Distinctive plumage and field markings.'
    ).trim(),
    size_and_weight: String(payload.size_and_weight || 'Varies by subspecies').trim(),
    diet: String(payload.diet || 'Insects, fruits, seeds, or aquatic prey').trim(),
    natural_habitat: String(
      payload.natural_habitat || payload.habitat_summary || 'Natural woodlands and wetlands'
    ).trim(),
    geographic_distribution: String(
      payload.geographic_distribution || payload.location_summary || 'Regional distribution'
    ).trim(),
    behaviour: String(payload.behaviour || 'Active diurnal forager.').trim(),
    breeding_info: String(
      payload.breeding_info || 'Seasonal breeder constructing species-typical nests.'
    ).trim(),
    interesting_facts: facts,
    image_url: String(payload.image_url).trim(),
    image_alt: String(
      payload.image_alt || `${payload.common_name} (${payload.scientific_name}) wildlife photograph`
    ).trim(),
    image_credit: String(payload.image_credit || 'Bird World Archive').trim(),
  };

  if (hasPostgresConfig()) {
    try {
      const pool = getPool();
      const result = await pool.query(
        `INSERT INTO birds (
          slug, common_name, scientific_name, sinhala_name, tamil_name, family_name,
          category_slug, habitat_slug, habitat_summary, location_summary, countries,
          is_sri_lanka, is_endemic_sri_lanka, is_featured, conservation_status, iucn_code,
          summary, description, physical_characteristics, size_and_weight, diet,
          natural_habitat, geographic_distribution, behaviour, breeding_info,
          interesting_facts, image_url, image_alt, image_credit
        ) VALUES (
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26,$27,$28,$29
        ) RETURNING *`,
        [
          normalized.slug,
          normalized.common_name,
          normalized.scientific_name,
          normalized.sinhala_name,
          normalized.tamil_name,
          normalized.family_name,
          normalized.category_slug,
          normalized.habitat_slug,
          normalized.habitat_summary,
          normalized.location_summary,
          normalized.countries,
          normalized.is_sri_lanka,
          normalized.is_endemic_sri_lanka,
          normalized.is_featured,
          normalized.conservation_status,
          normalized.iucn_code,
          normalized.summary,
          normalized.description,
          normalized.physical_characteristics,
          normalized.size_and_weight,
          normalized.diet,
          normalized.natural_habitat,
          normalized.geographic_distribution,
          normalized.behaviour,
          normalized.breeding_info,
          JSON.stringify(normalized.interesting_facts),
          normalized.image_url,
          normalized.image_alt,
          normalized.image_credit,
        ]
      );
      return result.rows[0];
    } catch (error) {
      console.error('[DB] PostgreSQL createBird failed:', error.message);
      throw error;
    }
  }

  const store = getMemoryStore();
  let uniqueSlug = normalized.slug;
  let counter = 2;
  while (store.birds.some((b) => b.slug === uniqueSlug)) {
    uniqueSlug = `${normalized.slug}-${counter++}`;
  }
  const created = {
    id: store.nextIds.birds++,
    ...normalized,
    slug: uniqueSlug,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  store.birds.unshift(created);
  return created;
}

export async function updateBird(identifier, payload) {
  const existing = await getBirdBySlugOrId(identifier);
  if (!existing) return null;

  const statusMeta = getConservationMeta(
    payload.conservation_status ?? existing.conservation_status
  );
  const updated = {
    ...existing,
    common_name: payload.common_name !== undefined ? String(payload.common_name).trim() : existing.common_name,
    scientific_name: payload.scientific_name !== undefined ? String(payload.scientific_name).trim() : existing.scientific_name,
    sinhala_name: payload.sinhala_name !== undefined ? (payload.sinhala_name ? String(payload.sinhala_name).trim() : null) : existing.sinhala_name,
    tamil_name: payload.tamil_name !== undefined ? (payload.tamil_name ? String(payload.tamil_name).trim() : null) : existing.tamil_name,
    family_name: payload.family_name !== undefined ? String(payload.family_name).trim() : existing.family_name,
    category_slug: payload.category_slug !== undefined ? String(payload.category_slug).trim() : existing.category_slug,
    habitat_slug: payload.habitat_slug !== undefined ? String(payload.habitat_slug).trim() : existing.habitat_slug,
    habitat_summary: payload.habitat_summary !== undefined ? String(payload.habitat_summary).trim() : existing.habitat_summary,
    location_summary: payload.location_summary !== undefined ? String(payload.location_summary).trim() : existing.location_summary,
    countries: payload.countries !== undefined ? normalizeStringArray(payload.countries) : existing.countries,
    is_sri_lanka: payload.is_sri_lanka !== undefined ? Boolean(payload.is_sri_lanka) : existing.is_sri_lanka,
    is_endemic_sri_lanka: payload.is_endemic_sri_lanka !== undefined ? Boolean(payload.is_endemic_sri_lanka) : existing.is_endemic_sri_lanka,
    is_featured: payload.is_featured !== undefined ? Boolean(payload.is_featured) : existing.is_featured,
    conservation_status: statusMeta.label,
    iucn_code: statusMeta.code,
    summary: payload.summary !== undefined ? String(payload.summary).trim() : existing.summary,
    description: payload.description !== undefined ? String(payload.description).trim() : existing.description,
    physical_characteristics: payload.physical_characteristics !== undefined ? String(payload.physical_characteristics).trim() : existing.physical_characteristics,
    size_and_weight: payload.size_and_weight !== undefined ? String(payload.size_and_weight).trim() : existing.size_and_weight,
    diet: payload.diet !== undefined ? String(payload.diet).trim() : existing.diet,
    natural_habitat: payload.natural_habitat !== undefined ? String(payload.natural_habitat).trim() : existing.natural_habitat,
    geographic_distribution: payload.geographic_distribution !== undefined ? String(payload.geographic_distribution).trim() : existing.geographic_distribution,
    behaviour: payload.behaviour !== undefined ? String(payload.behaviour).trim() : existing.behaviour,
    breeding_info: payload.breeding_info !== undefined ? String(payload.breeding_info).trim() : existing.breeding_info,
    interesting_facts: payload.interesting_facts !== undefined ? normalizeStringArray(payload.interesting_facts) : existing.interesting_facts,
    image_url: payload.image_url !== undefined ? String(payload.image_url).trim() : existing.image_url,
    image_alt: payload.image_alt !== undefined ? String(payload.image_alt).trim() : existing.image_alt,
    image_credit: payload.image_credit !== undefined ? String(payload.image_credit).trim() : existing.image_credit,
    updated_at: new Date().toISOString(),
  };

  if (hasPostgresConfig()) {
    try {
      const pool = getPool();
      const result = await pool.query(
        `UPDATE birds SET
          common_name=$1, scientific_name=$2, sinhala_name=$3, tamil_name=$4, family_name=$5,
          category_slug=$6, habitat_slug=$7, habitat_summary=$8, location_summary=$9, countries=$10,
          is_sri_lanka=$11, is_endemic_sri_lanka=$12, is_featured=$13, conservation_status=$14,
          iucn_code=$15, summary=$16, description=$17, physical_characteristics=$18,
          size_and_weight=$19, diet=$20, natural_habitat=$21, geographic_distribution=$22,
          behaviour=$23, breeding_info=$24, interesting_facts=$25, image_url=$26,
          image_alt=$27, image_credit=$28, updated_at=NOW()
         WHERE id=$29 RETURNING *`,
        [
          updated.common_name,
          updated.scientific_name,
          updated.sinhala_name,
          updated.tamil_name,
          updated.family_name,
          updated.category_slug,
          updated.habitat_slug,
          updated.habitat_summary,
          updated.location_summary,
          updated.countries,
          updated.is_sri_lanka,
          updated.is_endemic_sri_lanka,
          updated.is_featured,
          updated.conservation_status,
          updated.iucn_code,
          updated.summary,
          updated.description,
          updated.physical_characteristics,
          updated.size_and_weight,
          updated.diet,
          updated.natural_habitat,
          updated.geographic_distribution,
          updated.behaviour,
          updated.breeding_info,
          JSON.stringify(updated.interesting_facts),
          updated.image_url,
          updated.image_alt,
          updated.image_credit,
          existing.id,
        ]
      );
      return result.rows[0];
    } catch (error) {
      console.error('[DB] PostgreSQL updateBird failed:', error.message);
      throw error;
    }
  }

  const store = getMemoryStore();
  const idx = store.birds.findIndex((b) => b.id === existing.id);
  if (idx !== -1) store.birds[idx] = updated;
  return updated;
}

export async function deleteBird(identifier) {
  const existing = await getBirdBySlugOrId(identifier);
  if (!existing) return false;

  if (hasPostgresConfig()) {
    const pool = getPool();
    await pool.query('DELETE FROM birds WHERE id = $1', [existing.id]);
    return true;
  }

  const store = getMemoryStore();
  store.birds = store.birds.filter((b) => b.id !== existing.id);
  return true;
}

/* ============================================================================
 * CATEGORIES, HABITATS, FAMILIES, GALLERY, SITE CONTENT
 * ============================================================================ */

export async function getCategories() {
  if (hasPostgresConfig()) {
    try {
      const pool = getPool();
      const res = await pool.query('SELECT * FROM bird_categories ORDER BY sort_order ASC, id ASC');
      return res.rows;
    } catch (e) {
      console.error('[DB] getCategories fallback:', e.message);
    }
  }
  return [...getMemoryStore().categories];
}

export async function upsertCategory(payload) {
  const slug = slugify(payload.slug || payload.name);
  const data = {
    slug,
    name: String(payload.name).trim(),
    description: String(payload.description || '').trim(),
    icon: String(payload.icon || 'Feather').trim(),
    cover_image: String(payload.cover_image || '/images/birds/sri-lanka-blue-magpie.jpg').trim(),
    sort_order: Number(payload.sort_order || 0),
  };

  if (hasPostgresConfig()) {
    const pool = getPool();
    if (payload.id) {
      const res = await pool.query(
        'UPDATE bird_categories SET name=$1, description=$2, icon=$3, cover_image=$4, sort_order=$5 WHERE id=$6 RETURNING *',
        [data.name, data.description, data.icon, data.cover_image, data.sort_order, Number(payload.id)]
      );
      return res.rows[0];
    }
    const res = await pool.query(
      'INSERT INTO bird_categories (slug, name, description, icon, cover_image, sort_order) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [data.slug, data.name, data.description, data.icon, data.cover_image, data.sort_order]
    );
    return res.rows[0];
  }

  const store = getMemoryStore();
  if (payload.id) {
    const idx = store.categories.findIndex((c) => c.id === Number(payload.id));
    if (idx !== -1) {
      store.categories[idx] = { ...store.categories[idx], ...data };
      return store.categories[idx];
    }
  }
  const created = { id: store.nextIds.categories++, ...data };
  store.categories.push(created);
  return created;
}

export async function deleteCategory(id) {
  if (hasPostgresConfig()) {
    const pool = getPool();
    await pool.query('DELETE FROM bird_categories WHERE id = $1', [Number(id)]);
    return true;
  }
  const store = getMemoryStore();
  store.categories = store.categories.filter((c) => c.id !== Number(id));
  return true;
}

export async function getHabitats() {
  if (hasPostgresConfig()) {
    try {
      const pool = getPool();
      const res = await pool.query('SELECT * FROM habitats ORDER BY id ASC');
      return res.rows;
    } catch (e) {
      console.error('[DB] getHabitats fallback:', e.message);
    }
  }
  return [...getMemoryStore().habitats];
}

export async function upsertHabitat(payload) {
  const slug = slugify(payload.slug || payload.name);
  const data = {
    slug,
    name: String(payload.name).trim(),
    subtitle: String(payload.subtitle || '').trim(),
    description: String(payload.description || '').trim(),
    climate: String(payload.climate || 'Varied').trim(),
    elevation_range: String(payload.elevation_range || 'Sea level – 2,000 m').trim(),
    sri_lanka_locations: String(payload.sri_lanka_locations || '').trim(),
    cover_image: String(payload.cover_image || '/images/habitats/rainforests.jpg').trim(),
  };

  if (hasPostgresConfig()) {
    const pool = getPool();
    if (payload.id) {
      const res = await pool.query(
        'UPDATE habitats SET name=$1, subtitle=$2, description=$3, climate=$4, elevation_range=$5, sri_lanka_locations=$6, cover_image=$7 WHERE id=$8 RETURNING *',
        [data.name, data.subtitle, data.description, data.climate, data.elevation_range, data.sri_lanka_locations, data.cover_image, Number(payload.id)]
      );
      return res.rows[0];
    }
    const res = await pool.query(
      'INSERT INTO habitats (slug, name, subtitle, description, climate, elevation_range, sri_lanka_locations, cover_image) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *',
      [data.slug, data.name, data.subtitle, data.description, data.climate, data.elevation_range, data.sri_lanka_locations, data.cover_image]
    );
    return res.rows[0];
  }

  const store = getMemoryStore();
  if (payload.id) {
    const idx = store.habitats.findIndex((h) => h.id === Number(payload.id));
    if (idx !== -1) {
      store.habitats[idx] = { ...store.habitats[idx], ...data };
      return store.habitats[idx];
    }
  }
  const created = { id: store.nextIds.habitats++, ...data };
  store.habitats.push(created);
  return created;
}

export async function deleteHabitat(id) {
  if (hasPostgresConfig()) {
    const pool = getPool();
    await pool.query('DELETE FROM habitats WHERE id = $1', [Number(id)]);
    return true;
  }
  const store = getMemoryStore();
  store.habitats = store.habitats.filter((h) => h.id !== Number(id));
  return true;
}

export async function getFamilies() {
  if (hasPostgresConfig()) {
    try {
      const pool = getPool();
      const res = await pool.query('SELECT * FROM bird_families ORDER BY name ASC');
      return res.rows;
    } catch (e) {
      console.error('[DB] getFamilies fallback:', e.message);
    }
  }
  return [...getMemoryStore().families];
}

export async function getGalleryImages(category = '') {
  if (hasPostgresConfig()) {
    try {
      const pool = getPool();
      const res = category
        ? await pool.query('SELECT * FROM bird_images WHERE category = $1 ORDER BY is_featured DESC, id DESC', [category])
        : await pool.query('SELECT * FROM bird_images ORDER BY is_featured DESC, id ASC');
      return res.rows;
    } catch (e) {
      console.error('[DB] getGalleryImages fallback:', e.message);
    }
  }
  const list = [...getMemoryStore().gallery];
  return category ? list.filter((g) => g.category === category) : list;
}

export async function addGalleryImage(payload) {
  const data = {
    bird_slug: payload.bird_slug ? String(payload.bird_slug).trim() : null,
    title: String(payload.title).trim(),
    caption: String(payload.caption || '').trim(),
    image_url: String(payload.image_url).trim(),
    alt_text: String(payload.alt_text || payload.title).trim(),
    photographer: String(payload.photographer || 'Bird World Contributor').trim(),
    license: String(payload.license || 'Creative Commons').trim(),
    location: String(payload.location || 'Sri Lanka').trim(),
    category: String(payload.category || 'Wildlife').trim(),
    is_featured: Boolean(payload.is_featured),
  };

  if (hasPostgresConfig()) {
    const pool = getPool();
    const res = await pool.query(
      'INSERT INTO bird_images (bird_slug, title, caption, image_url, alt_text, photographer, license, location, category, is_featured) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *',
      [
        data.bird_slug,
        data.title,
        data.caption,
        data.image_url,
        data.alt_text,
        data.photographer,
        data.license,
        data.location,
        data.category,
        data.is_featured,
      ]
    );
    return res.rows[0];
  }

  const store = getMemoryStore();
  const created = { id: store.nextIds.gallery++, ...data, created_at: new Date().toISOString() };
  store.gallery.unshift(created);
  return created;
}

export async function deleteGalleryImage(id) {
  if (hasPostgresConfig()) {
    const pool = getPool();
    await pool.query('DELETE FROM bird_images WHERE id = $1', [Number(id)]);
    return true;
  }
  const store = getMemoryStore();
  store.gallery = store.gallery.filter((g) => g.id !== Number(id));
  return true;
}

export async function getSiteContent() {
  if (hasPostgresConfig()) {
    try {
      const pool = getPool();
      const res = await pool.query('SELECT key, value FROM site_content');
      if (res.rows.length > 0) {
        const merged = { ...INITIAL_SITE_CONTENT };
        for (const row of res.rows) {
          merged[row.key] = typeof row.value === 'object' && row.value !== null && 'text' in row.value
            ? row.value.text
            : row.value;
        }
        return merged;
      }
    } catch (e) {
      console.error('[DB] getSiteContent fallback:', e.message);
    }
  }
  return { ...getMemoryStore().siteContent };
}

export async function updateSiteContent(updates) {
  const allowedKeys = Object.keys(INITIAL_SITE_CONTENT);
  const cleaned = {};
  for (const key of allowedKeys) {
    if (updates[key] !== undefined) {
      cleaned[key] = String(updates[key]).trim();
    }
  }

  if (hasPostgresConfig()) {
    const pool = getPool();
    for (const [key, val] of Object.entries(cleaned)) {
      await pool.query(
        'INSERT INTO site_content (key, value, updated_at) VALUES ($1, $2, NOW()) ON CONFLICT (key) DO UPDATE SET value = $2, updated_at = NOW()',
        [key, JSON.stringify({ text: val })]
      );
    }
    return getSiteContent();
  }

  const store = getMemoryStore();
  store.siteContent = { ...store.siteContent, ...cleaned };
  return { ...store.siteContent };
}

export function getBirdFacts() {
  return BIRD_FACTS;
}

/* ============================================================================
 * CONTACT MESSAGES & ADMIN USERS
 * ============================================================================ */

export async function saveContactMessage({ name, email, subject, message }) {
  if (hasPostgresConfig()) {
    try {
      const pool = getPool();
      const res = await pool.query(
        'INSERT INTO contact_messages (name, email, subject, message) VALUES ($1,$2,$3,$4) RETURNING *',
        [name.trim(), email.trim(), subject.trim(), message.trim()]
      );
      return res.rows[0];
    } catch (e) {
      console.error('[DB] saveContactMessage fallback:', e.message);
    }
  }
  const store = getMemoryStore();
  const item = {
    id: store.nextIds.contact++,
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    created_at: new Date().toISOString(),
  };
  store.contactMessages.unshift(item);
  return item;
}

export async function getContactMessages() {
  if (hasPostgresConfig()) {
    try {
      const pool = getPool();
      const res = await pool.query('SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 50');
      return res.rows;
    } catch (e) {
      console.error('[DB] getContactMessages fallback:', e.message);
    }
  }
  return [...getMemoryStore().contactMessages];
}

export async function findAdminByEmail(email) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  if (!normalizedEmail) return null;

  if (hasPostgresConfig()) {
    try {
      const pool = getPool();
      const res = await pool.query('SELECT * FROM admin_users WHERE LOWER(email) = $1 LIMIT 1', [
        normalizedEmail,
      ]);
      if (res.rows[0]) return res.rows[0];
    } catch (e) {
      console.error('[DB] findAdminByEmail fallback:', e.message);
    }
  }

  const store = getMemoryStore();
  return store.adminUsers.find((u) => u.email.toLowerCase() === normalizedEmail) || null;
}
