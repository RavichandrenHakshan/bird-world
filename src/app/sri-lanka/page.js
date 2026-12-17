import Link from 'next/link';
import { ArrowRight, Compass, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import BirdCard from '@/components/BirdCard';
import { getBirds } from '@/lib/database';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Sri Lankan Birds — Endemics, Residents & Winter Migrants',
  description:
    'Explore the remarkable birds of Sri Lanka including endemic treasures like the Sri Lanka Junglefowl, Sri Lanka Blue Magpie, Hanging Parrot, and Whistling Thrush with Sinhala and Tamil names.',
};

const HOTSPOTS = [
  {
    name: 'Sinharaja Forest Reserve',
    region: 'Southwest Wet Zone · UNESCO World Heritage',
    highlight: 'Home to over 95% of Sri Lanka’s endemic birds including Blue Magpie and Red-faced Malkoha.',
    image: '/images/habitats/rainforests.jpg',
  },
  {
    name: 'Horton Plains & Central Highlands',
    region: 'Montane Cloud Forest · 2,100 m Elevation',
    highlight: 'Sanctuary for endangered highland specialists such as the Sri Lanka Whistling Thrush.',
    image: '/images/habitats/grasslands.jpg',
  },
  {
    name: 'Bundala & Kumana Wetlands',
    region: 'Southeast Dry Zone · Ramsar Wetland',
    highlight: 'Vital winter refuge for Greater Flamingos, Painted Storks, and Central Asian Flyway waders.',
    image: '/images/habitats/wetlands.jpg',
  },
  {
    name: 'Yala & Wilpattu Parks',
    region: 'Coastal Scrub & Dry-Zone Lakes',
    highlight: 'Premier vantage points for Indian Peafowl, White-bellied Sea Eagles, and Sri Lanka Junglefowl.',
    image: '/images/habitats/coastal-areas.jpg',
  },
];

export default async function SriLankaBirdsPage() {
  const sriLankaBirds = await getBirds({ sriLankaOnly: true });
  const endemics = sriLankaBirds.filter((b) => b.is_endemic_sri_lanka);
  const residentsAndMigrants = sriLankaBirds.filter((b) => !b.is_endemic_sri_lanka);

  return (
    <div className="space-y-20 pb-10">
      {/* Editorial Header Banner */}
      <section className="bg-forest-950 text-cream-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-ochre-400 text-xs font-bold uppercase tracking-[0.16em]">
              <Sparkles className="w-3.5 h-3.5" />
              Global Biodiversity Hotspot
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Birds of Sri Lanka
            </h1>
            <p className="text-base sm:text-lg text-forest-100/90 leading-relaxed max-w-2xl">
              Positioned at the southern tip of the Central Asian Flyway, Sri Lanka packs
              extraordinary climatic zones—from misty 2,500-metre cloud forests to lowland
              rainforests and coastal salt pans—sustaining over 450 bird species and 34
              recognized strict island endemics.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/birds?endemic=true"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cream-100 text-forest-950 font-semibold text-sm hover:bg-white transition-colors"
              >
                <Compass className="w-4 h-4" />
                Search Endemics in Directory
              </Link>
              <Link
                href="/habitats"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white border border-white/20 font-semibold text-sm hover:bg-white/20 transition-colors"
              >
                Explore Island Habitats
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden aspect-[4/5] ring-1 ring-white/15">
              <img
                src="/images/birds/sri-lanka-blue-magpie.jpg"
                alt="Sri Lanka Blue Magpie endemic bird"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[4/5] mt-8 ring-1 ring-white/15">
              <img
                src="/images/birds/sri-lanka-junglefowl.jpg"
                alt="Sri Lanka Junglefowl national bird"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Endemic Species Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="bw-eyebrow">
              <ShieldCheck className="w-3.5 h-3.5" />
              Found Nowhere Else on Earth
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
              Endemic Birds of Sri Lanka ({endemics.length})
            </h2>
            <p className="text-forest-800/80 text-base">
              Species that evolved exclusively on the island of Sri Lanka, complete with
              verified Sinhala and Tamil names and conservation status.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {endemics.map((bird) => (
            <BirdCard key={bird.slug} bird={bird} />
          ))}
        </div>
      </section>

      {/* Resident & Migratory Species in Sri Lanka */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 max-w-2xl">
          <span className="bw-eyebrow">Residents &amp; Seasonal Visitors</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
            Iconic Resident &amp; Migratory Species ({residentsAndMigrants.length})
          </h2>
          <p className="text-forest-800/80 text-base">
            Beloved year-round island residents alongside remarkable long-distance migrants
            that enrich Sri Lankan wetlands, parks, and gardens every October through April.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {residentsAndMigrants.map((bird) => (
            <BirdCard key={bird.slug} bird={bird} />
          ))}
        </div>
      </section>

      {/* Premier Birding Sanctuaries of Sri Lanka */}
      <section className="bg-sage-50 border-y border-forest-900/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="bw-eyebrow">
              <MapPin className="w-3.5 h-3.5 text-ochre-500" />
              Key Sanctuaries
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
              Premier Birding Hotspots in Sri Lanka
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOTSPOTS.map((spot) => (
              <div
                key={spot.name}
                className="bg-white border border-forest-900/10 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-forest-100">
                  <img
                    src={spot.image}
                    alt={spot.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                    {spot.region}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-forest-950">
                    {spot.name}
                  </h3>
                  <p className="text-xs text-forest-800/80 leading-relaxed">
                    {spot.highlight}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
