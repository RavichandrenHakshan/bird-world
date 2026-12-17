import Link from 'next/link';
import { ArrowRight, CloudRain, MapPin, Mountain, Trees } from 'lucide-react';
import BirdCard from '@/components/BirdCard';
import { getBirds, getHabitats } from '@/lib/database';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Bird Habitats — Rainforests, Wetlands, Mountains & Coasts',
  description:
    'Discover the six major avian habitats—rainforests, wetlands, grasslands, coastal areas, mountains, and gardens—and the species adapted to thrive in each.',
};

export default async function HabitatsPage() {
  const [habitats, birds] = await Promise.all([getHabitats(), getBirds()]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      <div className="max-w-3xl space-y-3">
        <span className="bw-eyebrow">
          <Trees className="w-3.5 h-3.5" />
          Global &amp; Sri Lankan Ecosystems
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-forest-950">
          Bird Habitats
        </h1>
        <p className="text-forest-800/80 text-base sm:text-lg leading-relaxed">
          From multi-tiered tropical rainforests like Sinharaja to salt-rimmed coastal
          lagoons and misty mountain streams, each ecosystem nurtures specialized bird
          communities.
        </p>
      </div>

      <div className="space-y-16">
        {habitats.map((habitat, idx) => {
          const habitatBirds = birds.filter((b) => b.habitat_slug === habitat.slug);

          return (
            <section
              key={habitat.slug}
              id={habitat.slug}
              className="scroll-mt-24 space-y-8 pb-14 border-b border-forest-900/10 last:border-b-0"
            >
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                  idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className="lg:col-span-6 rounded-3xl overflow-hidden aspect-[16/10] shadow-editorial bg-forest-100">
                  <img
                    src={habitat.cover_image}
                    alt={`${habitat.name} natural landscape`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <span className="bw-eyebrow">Ecosystem 0{idx + 1}</span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
                    {habitat.name}
                  </h2>
                  {habitat.subtitle && (
                    <p className="font-serif italic text-lg text-forest-700">
                      {habitat.subtitle}
                    </p>
                  )}
                  <p className="text-forest-800/85 leading-relaxed">
                    {habitat.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                    <div className="bg-white border border-forest-900/10 rounded-xl p-3.5 flex items-start gap-2.5">
                      <CloudRain className="w-4 h-4 text-forest-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-forest-950 block">Climate</span>
                        <span className="text-forest-700">{habitat.climate}</span>
                      </div>
                    </div>
                    <div className="bg-white border border-forest-900/10 rounded-xl p-3.5 flex items-start gap-2.5">
                      <Mountain className="w-4 h-4 text-forest-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-forest-950 block">Elevation</span>
                        <span className="text-forest-700">{habitat.elevation_range}</span>
                      </div>
                    </div>
                  </div>

                  {habitat.sri_lanka_locations && (
                    <p className="text-sm text-forest-800 flex items-center gap-2 pt-1">
                      <MapPin className="w-4 h-4 text-ochre-500 shrink-0" />
                      <span>
                        <strong>Key Sri Lankan Sites:</strong> {habitat.sri_lanka_locations}
                      </span>
                    </p>
                  )}

                  <div className="pt-2">
                    <Link
                      href={`/birds?habitat=${habitat.slug}`}
                      className="bw-btn-secondary text-sm py-2.5 px-5"
                    >
                      <span>Filter Birds in {habitat.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {habitatBirds.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-serif text-xl font-bold text-forest-950">
                    Representative Species in {habitat.name}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {habitatBirds.slice(0, 3).map((bird) => (
                      <BirdCard key={bird.slug} bird={bird} />
                    ))}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
