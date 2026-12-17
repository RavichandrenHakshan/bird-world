import Link from 'next/link';
import { ArrowRight, Layers } from 'lucide-react';
import { getBirds, getFamilies } from '@/lib/database';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Bird Families — Taxonomic Avian Guide',
  description:
    'Explore major avian families across the world and Sri Lanka, from Phasianidae and Corvidae to Alcedinidae, Accipitridae, and Trogonidae.',
};

export default async function BirdFamiliesPage() {
  const [families, birds] = await Promise.all([getFamilies(), getBirds()]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
      <div className="max-w-3xl space-y-3">
        <span className="bw-eyebrow">
          <Layers className="w-3.5 h-3.5" />
          Avian Taxonomy
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-forest-950">
          Bird Families of the World
        </h1>
        <p className="text-forest-800/80 text-base sm:text-lg leading-relaxed">
          Ornithologists classify Earth’s ~11,000 bird species into distinct evolutionary
          families sharing anatomical traits, foraging strategies, and genetic lineage.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {families.map((fam) => {
          const matching = birds.filter(
            (b) => b.family_name.toLowerCase() === fam.scientific_name.toLowerCase()
          );
          return (
            <article
              key={fam.slug}
              className="bg-white border border-forest-900/10 rounded-3xl overflow-hidden flex flex-col hover:shadow-editorial transition-all duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden bg-forest-100 relative">
                <img
                  src={fam.cover_image}
                  alt={`${fam.name} (${fam.scientific_name}) representative bird`}
                  loading="lazy"
                  className="w-full h-full object-cover object-[center_22%]"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-forest-950/80 text-cream-100 backdrop-blur-sm">
                  Order: {fam.order_name}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col space-y-3">
                <div>
                  <p className="font-serif italic text-sm text-forest-600 font-semibold">
                    {fam.scientific_name}
                  </p>
                  <h2 className="font-serif text-2xl font-bold text-forest-950 mt-0.5">
                    {fam.name}
                  </h2>
                </div>

                <p className="text-sm text-forest-800/80 leading-relaxed flex-1">
                  {fam.description}
                </p>

                <div className="pt-4 border-t border-forest-900/10 flex items-center justify-between text-xs">
                  <span className="text-forest-700 font-medium">
                    ~{fam.species_worldwide} species worldwide
                  </span>
                  <Link
                    href={`/birds?family=${encodeURIComponent(fam.scientific_name)}`}
                    className="inline-flex items-center gap-1 font-bold text-forest-900 hover:text-forest-600"
                  >
                    <span>
                      View {matching.length} Profile{matching.length === 1 ? '' : 's'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
