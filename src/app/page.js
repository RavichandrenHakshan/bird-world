import Link from 'next/link';
import {
  ArrowRight,
  Camera,
  Compass,
  Feather,
  Gamepad2,
  MapPin,
  Sparkles,
  Trees,
} from 'lucide-react';
import Hero from '@/components/Hero';
import BirdCard from '@/components/BirdCard';
import {
  getBirdFacts,
  getBirds,
  getCategories,
  getGalleryImages,
  getHabitats,
  getSiteContent,
} from '@/lib/database';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [allBirds, categories, habitats, gallery, content] = await Promise.all([
    getBirds(),
    getCategories(),
    getHabitats(),
    getGalleryImages(),
    getSiteContent(),
  ]);

  const facts = getBirdFacts();
  const featuredBirds = allBirds.filter((b) => b.is_featured).slice(0, 6);
  const sriLankaEndemics = allBirds.filter((b) => b.is_endemic_sri_lanka).slice(0, 4);
  const sriLankaTotal = allBirds.filter((b) => b.is_sri_lanka).length;
  const galleryPreview = gallery.slice(0, 6);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <Hero
        content={content}
        stats={{
          totalBirds: allBirds.length,
          endemicCount: allBirds.filter((b) => b.is_endemic_sri_lanka).length,
          habitatsCount: habitats.length,
        }}
      />

      {/* 2. FEATURED BIRDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2.5 max-w-2xl">
            <span className="bw-eyebrow">
              <Feather className="w-3.5 h-3.5" />
              Curated Field Selection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-950">
              Featured Birds of the World
            </h2>
            <p className="text-forest-800/80 text-base leading-relaxed">
              Hand-picked species profiles pairing authentic wildlife photography with
              verified ornithological research, taxonomy, and conservation insight.
            </p>
          </div>

          <Link
            href="/birds"
            className="bw-btn-secondary shrink-0 self-start md:self-auto"
          >
            <span>Explore All {allBirds.length} Species</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredBirds.map((bird) => (
            <BirdCard key={bird.slug} bird={bird} />
          ))}
        </div>
      </section>

      {/* 3. EXPLORE BIRD CATEGORIES */}
      <section className="bg-sage-50 border-y border-forest-900/10 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="bw-eyebrow justify-center">
              <Compass className="w-3.5 h-3.5" />
              Browse by Ecological Guild
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-950">
              Explore Bird Categories
            </h2>
            <p className="text-forest-800/80 text-base">
              Journey from soaring coastal raptors and intercontinental migrants to rare
              island endemics and familiar garden companions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => {
              const speciesCount = allBirds.filter(
                (b) => b.category_slug === cat.slug
              ).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/birds?category=${cat.slug}`}
                  className="bw-category-card group p-6"
                >
                  <img
                    src={cat.cover_image}
                    alt={`${cat.name} wildlife category photograph`}
                    loading="lazy"
                  />
                  <div className="relative z-10 w-full space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/18 text-cream-100 backdrop-blur-md">
                        {speciesCount} {speciesCount === 1 ? 'Species' : 'Species'}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white/15 text-white flex items-center justify-center backdrop-blur-md group-hover:bg-cream-100 group-hover:text-forest-950 transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-white">
                      {cat.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-cream-100/85 line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BIRDS OF SRI LANKA (DEDICATED SPOTLIGHT) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="bg-forest-900 rounded-[2rem] p-8 sm:p-12 lg:p-14 text-cream-100 shadow-editorial-lg overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-ochre-400 text-xs font-bold uppercase tracking-[0.16em]">
                <Sparkles className="w-3.5 h-3.5" />
                Island Biodiversity Spotlight
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                {content?.sri_lanka_title || 'Birds of Sri Lanka'}
              </h2>
              <p className="text-forest-100/90 text-base leading-relaxed">
                {content?.sri_lanka_subtitle ||
                  'A tropical sanctuary hosting over 450 resident and migratory species, including 34 recognized strict endemics found nowhere else on Earth.'}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-white/8 border border-white/12 p-4">
                  <p className="font-serif text-2xl font-bold text-white">450+</p>
                  <p className="text-xs text-forest-200 mt-0.5">
                    Recorded Island Species
                  </p>
                </div>
                <div className="rounded-2xl bg-white/8 border border-white/12 p-4">
                  <p className="font-serif text-2xl font-bold text-ochre-400">
                    {sriLankaTotal} Profiled
                  </p>
                  <p className="text-xs text-forest-200 mt-0.5">
                    With Sinhala &amp; Tamil Names
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/sri-lanka"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cream-100 text-forest-950 font-semibold text-sm hover:bg-white transition-all"
                >
                  <span>Explore Sri Lankan Birds</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/birds?endemic=true"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm transition-all"
                >
                  <span>Filter Endemics Only</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {sriLankaEndemics.map((bird) => (
                <Link
                  key={bird.slug}
                  href={`/bird/${bird.slug}`}
                  className="group bg-white/8 hover:bg-white/14 border border-white/12 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden relative bg-forest-950">
                    <img
                      src={bird.image_url}
                      alt={bird.image_alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-[center_22%] group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-ochre-500 text-white">
                      Endemic
                    </span>
                  </div>
                  <div className="p-4 space-y-1">
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-cream-200">
                      {bird.common_name}
                    </h3>
                    <p className="font-serif italic text-xs text-forest-200">
                      {bird.scientific_name}
                    </p>
                    {bird.sinhala_name && (
                      <p className="text-xs text-ochre-400/95 pt-1 truncate">
                        {bird.sinhala_name}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. BIRD HABITATS */}
      <section className="bg-white border-y border-forest-900/10 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2.5 max-w-2xl">
              <span className="bw-eyebrow">
                <Trees className="w-3.5 h-3.5" />
                Living Ecosystems
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-950">
                Bird Habitats Around the Globe
              </h2>
              <p className="text-forest-800/80 text-base">
                Every plumage pattern, beak shape, and song evolves in dialogue with its
                landscape—from Sinharaja’s wet canopy to coastal cliffs and mountain streams.
              </p>
            </div>
            <Link href="/habitats" className="bw-btn-secondary shrink-0">
              <span>Explore All Habitats</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {habitats.map((habitat) => (
              <Link
                key={habitat.slug}
                href={`/birds?habitat=${habitat.slug}`}
                className="bw-habitat-card group flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-forest-100">
                  <img
                    src={habitat.cover_image}
                    alt={`${habitat.name} bird habitat landscape`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-forest-950 group-hover:text-forest-700 transition-colors">
                    {habitat.name}
                  </h3>
                  <p className="text-sm text-forest-800/80 line-clamp-2 leading-relaxed">
                    {habitat.subtitle || habitat.description}
                  </p>
                  {habitat.sri_lanka_locations && (
                    <p className="text-xs text-forest-600 font-medium flex items-center gap-1.5 pt-2 mt-auto">
                      <MapPin className="w-3.5 h-3.5 text-ochre-500 shrink-0" />
                      <span className="truncate">{habitat.sri_lanka_locations}</span>
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BIRD PHOTOGRAPHY GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2.5 max-w-2xl">
            <span className="bw-eyebrow">
              <Camera className="w-3.5 h-3.5" />
              Editorial Photography Archive
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-950">
              Bird Photography Gallery
            </h2>
            <p className="text-forest-800/80 text-base">
              High-resolution field photography capturing rare endemics, coastal raptors,
              and luminous migratory visitors in their natural light.
            </p>
          </div>
          <Link href="/gallery" className="bw-btn-primary shrink-0">
            <span>Open Full Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryPreview.map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="bw-gallery-tile group block"
            >
              <img
                src={item.image_url}
                alt={item.alt_text}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-ochre-400">
                  {item.category}
                </span>
                <h3 className="font-serif text-xl font-bold text-white mt-0.5">
                  {item.title}
                </h3>
                <p className="text-xs text-cream-200/85 mt-0.5">{item.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. INTERESTING BIRD FACTS */}
      <section className="bg-sage-50 border-y border-forest-900/10 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="bw-eyebrow justify-center">
              <Sparkles className="w-3.5 h-3.5" />
              Ornithology Highlights
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-950">
              Interesting Bird Facts
            </h2>
            <p className="text-forest-800/80 text-base">
              Verified evolutionary wonders from aerial aerodynamics to island endemism.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facts.map((item) => (
              <div key={item.id} className="bw-fact-card flex flex-col">
                <span className="inline-block self-start px-3 py-1 rounded-full text-xs font-bold bg-forest-100 text-forest-800">
                  {item.stat}
                </span>
                <h3 className="font-serif text-xl font-bold text-forest-950 mt-4">
                  {item.title}
                </h3>
                <p className="text-sm text-forest-800/85 leading-relaxed mt-2.5 flex-1">
                  {item.fact}
                </p>
                <Link
                  href={`/bird/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-700 hover:text-forest-950 mt-4 pt-3 border-t border-forest-900/10"
                >
                  <span>Read about {item.species}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TAKE A BREAK & PLAY (BIRD FLIGHT CHALLENGE INTEGRATION) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="bw-game-banner p-8 sm:p-12 lg:p-14 text-white shadow-editorial-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 text-amber-300 text-xs font-bold uppercase tracking-[0.16em]">
                <Gamepad2 className="w-4 h-4" />
                Take a Break &amp; Play
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                Bird Flight Challenge
              </h2>
              <p className="text-forest-100/90 text-base max-w-2xl leading-relaxed">
                Guide our cheerful forest sunbird through bamboo groves and sunlit canopy
                branches in a smooth, nature-inspired browser arcade game. Play with
                Spacebar, Arrow Up, mouse click, or mobile tap and beat your personal best!
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/games/bird-flight"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-ochre-400 hover:bg-amber-400 text-forest-950 font-bold text-base shadow-xl transition-all hover:-translate-y-0.5"
              >
                <Gamepad2 className="w-5 h-5" />
                <span>Play Bird Flight</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
