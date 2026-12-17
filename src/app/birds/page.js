import { Compass } from 'lucide-react';
import BirdSearch from '@/components/BirdSearch';
import { getBirds, getCategories, getHabitats } from '@/lib/database';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Explore Birds — Global & Sri Lankan Species Directory',
  description:
    'Search and filter bird species from around the world and Sri Lanka by common name, scientific name, bird family, habitat, country, category, and IUCN conservation status.',
};

export default async function ExploreBirdsPage({ searchParams }) {
  const params = await searchParams;
  const [birds, categories, habitats] = await Promise.all([
    getBirds(),
    getCategories(),
    getHabitats(),
  ]);

  const initialFilters = {
    q: params?.q || '',
    category: params?.category || '',
    habitat: params?.habitat || '',
    family: params?.family || '',
    status: params?.status || '',
    country: params?.country || '',
    sriLanka: params?.sriLanka === 'true',
    endemic: params?.endemic === 'true',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      <div className="max-w-3xl space-y-3">
        <span className="bw-eyebrow">
          <Compass className="w-3.5 h-3.5" />
          Global Ornithology Directory
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-forest-950">
          Explore Birds of the World
        </h1>
        <p className="text-forest-800/80 text-base sm:text-lg leading-relaxed">
          Search across global and Sri Lankan species by common or scientific name,
          local Sinhala or Tamil name, taxonomic family, habitat, country, or IUCN
          conservation status.
        </p>
      </div>

      <BirdSearch
        initialBirds={birds}
        categories={categories}
        habitats={habitats}
        initialFilters={initialFilters}
      />
    </div>
  );
}
