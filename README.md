# Bird World — Modern Bird Discovery & Wildlife Photography Platform

**Bird World** is a full-stack Next.js (App Router) wildlife photography and ornithology platform celebrating bird species from around the globe, with a dedicated spotlight on the rich avifauna and endemic species of **Sri Lanka**—including an original, fully playable HTML5 Canvas arcade game (**Bird Flight Challenge**) and a secure, isolated **Admin CMS Dashboard**.

---

## Key Features

- **Editorial Wildlife Magazine Design**: Deep forest green, warm cream, and soft natural sage palette with Playfair Display serif headlines and Plus Jakarta Sans UI typography.
- **18 Verified Species Profiles (Including 6 Sri Lankan Endemics)**: Scientifically accurate taxonomy, IUCN Red List statuses, measurements, diets, habitats, breeding data, behaviour, Sinhala & Tamil vernacular names, and high-resolution Creative Commons / Wikimedia Commons photography.
- **Interactive Search & Multi-Faceted Filtering** (`/birds`): Search by common name, scientific name, Sinhala/Tamil name, bird family, country, or habitat; filter by ecological category, habitat, family, country, IUCN conservation status, and Sri Lanka / Endemic toggles.
- **Dedicated Discovery Sections**:
  - Home (`/`) with Hero, Featured Birds, Bird Categories, Birds of Sri Lanka, Habitats, Photography Gallery, Interesting Bird Facts, and Take a Break & Play
  - Bird Details (`/bird/[slug]`) with complete ornithological sheets & related species recommendations
  - Sri Lankan Birds (`/sri-lanka`) with endemic showcase & premier island sanctuaries
  - Bird Families (`/families`) & Habitats (`/habitats`)
  - Wildlife Photography Gallery (`/gallery`) with interactive full-screen Lightbox
  - About Us (`/about`) & Functional Contact Us (`/contact`)
- **Secure Admin Dashboard (`/admin`)**:
  - Isolated layout and stylesheet (`src/styles/admin.css`) completely separate from the public site
  - PBKDF2-SHA512 password hashing & HMAC-SHA256 signed HTTP-only session cookies
  - Full CRUD for Birds, Categories, Habitats, Photo Gallery, and editable Website Content
  - Serverless-compatible photo upload (`/api/upload`) supporting Cloudinary or portable database Data URIs (zero local-disk persistence required)
- **Bird Flight Challenge Arcade Game (`/games/bird-flight`)**:
  - Original nature-inspired HTML5 Canvas game engine (`src/game/`) using `requestAnimationFrame`
  - Smooth delta-time gravity physics, accurate circle-vs-AABB collision detection, layered parallax rainforest hills, clouds, bamboo stalks, procedural Web Audio SFX, and tab-visibility auto-pause
  - Desktop (`SPACE`, `Arrow Up`, mouse click) and Mobile (touch/tap) controls with `localStorage` best-score persistence
- **SEO & Production Ready**: Dynamic page metadata, Open Graph tags, `sitemap.xml`, `robots.txt`, responsive images, and PostgreSQL relational schema.

---

## Project Structure

```text
bird-world/
├── database/
│   └── schema.sql               # PostgreSQL relational schema (8 tables + indexes)
├── public/
│   ├── images/
│   │   ├── birds/               # Unique species-verified bird photography
│   │   ├── habitats/            # Authentic Sri Lankan & global ecosystem photos
│   │   └── gallery/             # Hero & curated wildlife gallery photos
│   ├── icons/
│   └── logo/
├── src/
│   ├── app/
│   │   ├── page.js              # Editorial Homepage
│   │   ├── layout.js            # Root Layout & SEO Metadata
│   │   ├── globals.css          # Core theme tokens & Tailwind directives
│   │   ├── birds/               # Explore Birds with live search & filters
│   │   ├── bird/[slug]/         # Individual Bird Detail pages
│   │   ├── families/            # Taxonomic Bird Families guide
│   │   ├── habitats/            # Global & Sri Lankan Habitats guide
│   │   ├── sri-lanka/           # Dedicated Sri Lankan Birds & Endemics showcase
│   │   ├── gallery/             # Interactive Lightbox Photography Gallery
│   │   ├── about/               # About Us
│   │   ├── contact/             # Working Contact Form
│   │   ├── games/bird-flight/   # Playable Bird Flight Challenge game
│   │   ├── admin/               # Protected Admin Dashboard (separate CSS & UI)
│   │   └── api/                 # RESTful API routes (birds, categories, habitats, gallery, content, contact, upload, auth)
│   ├── components/              # Public UI, Admin CMS, and Game React components
│   ├── game/                    # Standalone Canvas engine (engine, physics, collision, obstacles, settings)
│   ├── lib/                     # PostgreSQL-ready database adapter, auth crypto, utilities, seed data
│   ├── styles/                  # Separated CSS modules (home, birds, components, admin, game)
│   └── config/                  # Site config, navigation & IUCN badge mapping
├── .env.example
├── .gitignore
├── jsconfig.json
├── next.config.js
├── package.json
└── README.md
```

---

## Local Installation & Running

### Prerequisites
- Node.js **18.18+** (Node 20/22 LTS recommended)
- npm **9+**
- Optional: PostgreSQL 14+ (or free cloud PostgreSQL on [Neon](https://neon.tech) / [Supabase](https://supabase.com))

### 1. Install Dependencies
```bash
cd bird-world
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
- **Instant Demo Mode**: If you leave `DATABASE_URL` empty, Bird World automatically runs with its curated in-memory seed store so every public page, search filter, and Admin CRUD action works immediately.
- **PostgreSQL Mode**: Set `DATABASE_URL` to your PostgreSQL connection string and run:
  ```bash
  npm run db:init
  ```
  This applies `database/schema.sql` and seeds your initial admin account using PBKDF2-SHA512 password hashing.

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

- **Admin Dashboard**: Visit `/admin`
  - Default dev email: `admin@birdworld.org`
  - Default dev password: `BirdWorld2026!` *(change via `ADMIN_EMAIL` and `ADMIN_PASSWORD` in production)*
- **Bird Flight Challenge Game**: Visit `/games/bird-flight`

### 4. Production Build Check
```bash
npm run build
npm run start
```

---

## Deploying to GitHub & Vercel

1. **Push to GitHub**:
   ```bash
   cd bird-world
   git init
   git add .
   git commit -m "Initial commit: Bird World platform"
   git branch -M main
   git remote add origin https://github.com/<your-username>/bird-world.git
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Import the GitHub repository in the [Vercel Dashboard](https://vercel.com/new).
   - Set **Framework Preset** to `Next.js` (auto-detected).
   - Add the following **Environment Variables** in Vercel Project Settings:
     - `DATABASE_URL` — PostgreSQL connection string (Neon, Supabase, or Vercel Postgres)
     - `DATABASE_SSL` — `true` (for managed cloud PostgreSQL)
     - `AUTH_SECRET` — Strong 64-character random string (`openssl rand -hex 32`)
     - `ADMIN_EMAIL` — Your admin email address
     - `ADMIN_PASSWORD` — Strong production password
     - `NEXT_PUBLIC_SITE_URL` — Your live Vercel domain (e.g., `https://bird-world.vercel.app`)
     - *(Optional)* `CLOUDINARY_CLOUD_NAME` & `CLOUDINARY_UPLOAD_PRESET` for external CDN image storage
   - Click **Deploy**. Every push to `main` triggers an automatic production build and deployment.

---

## License & Image Attribution
Wildlife species photographs are sourced from Wikimedia Commons under Creative Commons Attribution / Share-Alike or Public Domain licenses. The **Bird Flight Challenge** arcade game features 100% original procedural Canvas artwork and synthesized Web Audio sound effects.
