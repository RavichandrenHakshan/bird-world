import { CONSERVATION_STATUSES } from '@/config/site';

/**
 * Create a clean, SEO-friendly URL slug from arbitrary text.
 */
export function slugify(text = '') {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Retrieve Tailwind badge styling and IUCN code for a conservation status label.
 */
export function getConservationMeta(status) {
  const found = CONSERVATION_STATUSES.find(
    (item) => item.label.toLowerCase() === String(status || '').toLowerCase()
  );
  return (
    found || {
      label: status || 'Least Concern',
      code: 'LC',
      badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    }
  );
}

/**
 * Safely parse a comma-separated list or JSON array into a cleaned string array.
 */
export function normalizeStringArray(input) {
  if (Array.isArray(input)) {
    return input.map((v) => String(v).trim()).filter(Boolean);
  }
  if (typeof input === 'string') {
    const trimmed = input.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((v) => String(v).trim()).filter(Boolean);
        }
      } catch {
        // Fall through to delimiter split
      }
    }
    return trimmed
      .split(/\r?\n|,/)
      .map((v) => v.trim())
      .filter(Boolean);
  }
  return [];
}

/**
 * Validate core fields of a Bird payload for API POST/PUT requests.
 */
export function validateBirdPayload(payload) {
  const errors = [];
  if (!payload || typeof payload !== 'object') {
    return ['Request body must be a JSON object.'];
  }

  const requiredFields = [
    ['common_name', 'Common name'],
    ['scientific_name', 'Scientific name'],
    ['family_name', 'Bird family'],
    ['category_slug', 'Category'],
    ['habitat_slug', 'Habitat'],
    ['description', 'Description'],
    ['image_url', 'Photograph URL'],
  ];

  for (const [key, label] of requiredFields) {
    if (!payload[key] || !String(payload[key]).trim()) {
      errors.push(`${label} is required.`);
    }
  }

  if (payload.image_url) {
    const url = String(payload.image_url).trim();
    const isSafeUrl =
      url.startsWith('/') ||
      url.startsWith('https://') ||
      url.startsWith('http://') ||
      url.startsWith('data:image/');
    if (!isSafeUrl) {
      errors.push('Image URL must be an absolute http(s) URL, relative /images path, or valid image data URI.');
    }
  }

  return errors;
}

/**
 * Validate contact form submission payload.
 */
export function validateContactPayload(payload) {
  const errors = [];
  if (!payload?.name || String(payload.name).trim().length < 2) {
    errors.push('Please enter your full name.');
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!payload?.email || !emailRegex.test(String(payload.email).trim())) {
    errors.push('Please enter a valid email address.');
  }
  if (!payload?.subject || String(payload.subject).trim().length < 3) {
    errors.push('Please include a subject line.');
  }
  if (!payload?.message || String(payload.message).trim().length < 10) {
    errors.push('Please write a message of at least 10 characters.');
  }
  return errors;
}

/**
 * Truncate text neatly on word boundaries.
 */
export function truncateText(text = '', maxLength = 140) {
  const str = String(text);
  if (str.length <= maxLength) return str;
  const sliced = str.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${sliced.slice(0, lastSpace > 40 ? lastSpace : maxLength)}…`;
}
