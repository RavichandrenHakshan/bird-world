-- ==============================================================================
-- Bird World — PostgreSQL Relational Database Schema
-- Compatible with PostgreSQL 14+, Neon, Supabase, and Vercel Postgres
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Admin Users
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(160) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'editor',
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_login_at TIMESTAMPTZ
);

-- 2. Bird Families
CREATE TABLE IF NOT EXISTS bird_families (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(120) UNIQUE NOT NULL,
  name VARCHAR(160) NOT NULL,
  scientific_name VARCHAR(160) NOT NULL,
  order_name VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  species_worldwide INTEGER DEFAULT 0,
  cover_image TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Bird Categories
CREATE TABLE IF NOT EXISTS bird_categories (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(120) UNIQUE NOT NULL,
  name VARCHAR(140) NOT NULL,
  description TEXT NOT NULL,
  icon VARCHAR(60) DEFAULT 'Feather',
  cover_image TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Habitats
CREATE TABLE IF NOT EXISTS habitats (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(120) UNIQUE NOT NULL,
  name VARCHAR(140) NOT NULL,
  subtitle VARCHAR(220),
  description TEXT NOT NULL,
  climate VARCHAR(160),
  elevation_range VARCHAR(120),
  sri_lanka_locations TEXT,
  cover_image TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Birds (Main Species Catalog)
CREATE TABLE IF NOT EXISTS birds (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(160) UNIQUE NOT NULL,
  common_name VARCHAR(180) NOT NULL,
  scientific_name VARCHAR(180) NOT NULL,
  sinhala_name VARCHAR(180),
  tamil_name VARCHAR(180),
  family_id INTEGER REFERENCES bird_families(id) ON DELETE SET NULL,
  family_name VARCHAR(160) NOT NULL,
  category_slug VARCHAR(120) REFERENCES bird_categories(slug) ON DELETE SET NULL,
  habitat_slug VARCHAR(120) REFERENCES habitats(slug) ON DELETE SET NULL,
  habitat_summary VARCHAR(220) NOT NULL,
  location_summary VARCHAR(220) NOT NULL,
  countries TEXT[] NOT NULL DEFAULT '{}',
  is_sri_lanka BOOLEAN NOT NULL DEFAULT FALSE,
  is_endemic_sri_lanka BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  conservation_status VARCHAR(60) NOT NULL DEFAULT 'Least Concern',
  iucn_code VARCHAR(10) NOT NULL DEFAULT 'LC',
  summary TEXT NOT NULL,
  description TEXT NOT NULL,
  physical_characteristics TEXT NOT NULL,
  size_and_weight VARCHAR(220) NOT NULL,
  diet TEXT NOT NULL,
  natural_habitat TEXT NOT NULL,
  geographic_distribution TEXT NOT NULL,
  behaviour TEXT NOT NULL,
  breeding_info TEXT NOT NULL,
  interesting_facts JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url TEXT NOT NULL,
  image_alt TEXT NOT NULL,
  image_credit TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Bird Images / Photography Gallery
CREATE TABLE IF NOT EXISTS bird_images (
  id SERIAL PRIMARY KEY,
  bird_id INTEGER REFERENCES birds(id) ON DELETE SET NULL,
  bird_slug VARCHAR(160),
  title VARCHAR(200) NOT NULL,
  caption TEXT,
  image_url TEXT NOT NULL,
  alt_text TEXT NOT NULL,
  photographer VARCHAR(160),
  license VARCHAR(120),
  location VARCHAR(180),
  category VARCHAR(100) DEFAULT 'Wildlife',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Website Content (CMS settings editable from Admin Dashboard)
CREATE TABLE IF NOT EXISTS site_content (
  key VARCHAR(120) PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Contact Inquiries
CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for fast search & filtering
CREATE INDEX IF NOT EXISTS idx_birds_common_name ON birds (LOWER(common_name));
CREATE INDEX IF NOT EXISTS idx_birds_scientific_name ON birds (LOWER(scientific_name));
CREATE INDEX IF NOT EXISTS idx_birds_family_name ON birds (LOWER(family_name));
CREATE INDEX IF NOT EXISTS idx_birds_category_slug ON birds (category_slug);
CREATE INDEX IF NOT EXISTS idx_birds_habitat_slug ON birds (habitat_slug);
CREATE INDEX IF NOT EXISTS idx_birds_conservation ON birds (conservation_status);
CREATE INDEX IF NOT EXISTS idx_birds_sri_lanka ON birds (is_sri_lanka, is_endemic_sri_lanka);
