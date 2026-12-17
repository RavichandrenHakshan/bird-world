import Link from 'next/link';
import { ArrowRight, Compass, Search, Sparkles } from 'lucide-react';

export default function Hero({ content, stats }) {
  const heroTitle = content?.hero_title || 'Discover the Beautiful World of Birds';
  const heroSubtitle =
    content?.hero_subtitle ||
    'Explore fascinating bird species, their habitats, behaviour and incredible diversity.';
  const heroBadge =
    content?.hero_badge || 'Global Ornithology & Sri Lankan Wildlife Journal';
  const heroImage = content?.hero_image || '/images/gallery/hero-kingfisher.jpg';

  return (
    <section className="bw-hero">
      <img
        src={heroImage}
        alt="Vibrant kingfisher perched amidst serene natural wetland foliage"
        className="bw-hero-image"
        fetchPriority="high"
      />
      <div className="bw-hero-overlay" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
        <div className="max-w-2xl space-y-7 bw-animate-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 border border-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-[0.16em] text-forest-100">
            <Sparkles className="w-3.5 h-3.5 text-ochre-400" />
            <span>{heroBadge}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-tight">
            {heroTitle}
          </h1>

          <p className="text-base sm:text-lg text-cream-100/90 leading-relaxed max-w-xl">
            {heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/birds"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-cream-100 text-forest-950 font-semibold text-sm sm:text-base hover:bg-white transition-all shadow-lg hover:-translate-y-0.5"
            >
              <Search className="w-4 h-4" />
              <span>Search Birds</span>
            </Link>

            <Link
              href="/sri-lanka"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-forest-600/85 hover:bg-forest-500 text-white border border-white/25 backdrop-blur-md font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Sri Lankan Birds</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Editorial Stats Strip */}
          <div className="pt-8 mt-4 border-t border-white/15 grid grid-cols-3 gap-6 max-w-lg">
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {stats?.totalBirds || 18}+
              </p>
              <p className="text-xs text-forest-200 mt-0.5">Curated Species Profiles</p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-ochre-400">
                {stats?.endemicCount || 6}
              </p>
              <p className="text-xs text-forest-200 mt-0.5">Sri Lanka Endemics</p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {stats?.habitatsCount || 6}
              </p>
              <p className="text-xs text-forest-200 mt-0.5">Distinct Ecosystems</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
