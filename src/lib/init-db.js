/**
 * Standalone PostgreSQL initialization & seeding script.
 * Usage: DATABASE_URL=... npm run db:init
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { Pool } = require('pg');

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const iterations = 120000;
  const derived = crypto.pbkdf2Sync(String(password), salt, iterations, 64, 'sha512').toString('hex');
  return `pbkdf2_sha512$${iterations}$${salt}$${derived}`;
}

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error('Error: DATABASE_URL environment variable is required to initialize PostgreSQL.');
    process.exit(1);
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
  });

  try {
    const schemaPath = path.join(process.cwd(), 'database', 'schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    console.log('Applying database/schema.sql...');
    await pool.query(schemaSql);

    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@birdworld.org').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'BirdWorld2026!';
    const adminName = process.env.ADMIN_NAME || 'Lead Ornithologist';

    await pool.query(
      `INSERT INTO admin_users (email, name, role, password_hash)
       VALUES ($1, $2, 'admin', $3)
       ON CONFLICT (email) DO NOTHING`,
      [adminEmail, adminName, hashPassword(adminPassword)]
    );

    console.log(`PostgreSQL schema initialized and admin account ensured (${adminEmail}).`);
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error('Database initialization failed:', err);
  process.exit(1);
});
