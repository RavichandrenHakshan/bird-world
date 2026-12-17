import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Compass,
  Feather,
  Globe,
  Heart,
  MapPin,
  Ruler,
  ShieldAlert,
  Sparkles,
  Trees,
  Utensils,
} from 'lucide-react';
import BirdCard from '@/components/BirdCard';
import { getBirdBySlugOrId, getRelatedBirds } from '@/lib/database';
import { getConservationMeta } from '@/lib/utilities';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const bird = await getBirdBySlugOrId(slug);
  if (!bird) {
    return { title: 'Species Not Found' };
  }
  return {
    title: `${bird.common_name} (${bird.scientific_name})`,
    description: bird.summary || bird.description.slice(0, 160),
    openGraph: {
      title: `${bird.common_name} — ${bird.scientific_name} | Bird World`,
      description: bird.summary,
      images: [{ url: bird.image_url, alt: bird.image_alt }],
    },
  };
}

export default async function BirdDetailPage({ params }) {
  const { slug } = await params;
  const bird = await getBirdBySlugOrId(slug);
  if (!bird) notFound();

  const relatedBirds = await getRelatedBirds(bird, 3);
  const statusMeta = getConservationMeta(bird.conservation_status);

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-14">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/birds"
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:text-forest-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Explore Birds
        </Link>

        <div className="flex items-center gap-2 text-xs text-forest-700">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span>/</span>
          <Link href="/birds" className="hover:underline">
            Birds
          </Link>
          <span>/</span>
          <span className="font-semibold text-forest-950">{bird.common_name}</span>
        </div>
      </div>

      {/* Hero Split: High-Res Photo & Core Taxonomy */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="bw-detail-hero-frame">
            <img
              src={bird.image_url}
              alt={bird.image_alt || `${bird.common_name} photograph`}
              fetchPriority="high"
            />
          </div>
          {bird.image_credit && (
            <p className="text-xs text-forest-700/75 text-right">
              Photograph: {bird.image_credit}
            </p>
          )}
        </div>

        <div className="lg:col-span-5 space-y-6">
          {/* Status & Regional Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {bird.is_endemic_sri_lanka && (
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-forest-900 text-cream-100">
                Sri Lanka Endemic
              </span>
            )}
            {!bird.is_endemic_sri_lanka && bird.is_sri_lanka && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-forest-100 text-forest-900">
                Found in Sri Lanka
              </span>
            )}
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold border ${statusMeta.badgeClass}`}
            >
              IUCN: {statusMeta.label} ({statusMeta.code})
            </span>
          </div>

          {/* Names */}
          <div className="space-y-1.5">
            <p className="bw-eyebrow">Family: {bird.family_name}</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-forest-950 leading-tight">
              {bird.common_name}
            </h1>
            <p className="font-serif italic text-xl text-forest-700">
              {bird.scientific_name}
            </p>
          </div>

          {/* Local Sri Lankan Names (Sinhala & Tamil) */}
          {(bird.sinhala_name || bird.tamil_name) && (
            <div className="bg-sage-50 border border-forest-900/10 rounded-2xl p-4 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest-600">
                Sri Lankan Vernacular Names
              </p>
              {bird.sinhala_name && (
                <p className="text-sm text-forest-950">
                  <span className="font-semibold text-forest-700">Sinhala:</span>{' '}
                  {bird.sinhala_name}
                </p>
              )}
              {bird.tamil_name && (
                <p className="text-sm text-forest-950">
                  <span className="font-semibold text-forest-700">Tamil:</span>{' '}
                  {bird.tamil_name}
                </p>
              )}
            </div>
          )}

          {/* Overview Description */}
          <p className="text-forest-900/85 text-base leading-relaxed">
            {bird.description}
          </p>

          {/* Quick Field Facts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            <div className="bg-white border border-forest-900/10 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-600 mb-1">
                <Ruler className="w-3.5 h-3.5" />
                Size &amp; Weight
              </div>
              <p className="text-sm text-forest-950 font-medium leading-snug">
                {bird.size_and_weight}
              </p>
            </div>

            <div className="bg-white border border-forest-900/10 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-600 mb-1">
                <MapPin className="w-3.5 h-3.5 text-ochre-500" />
                Primary Region
              </div>
              <p className="text-sm text-forest-950 font-medium leading-snug">
                {bird.location_summary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              href={`/birds?family=${encodeURIComponent(bird.family_name)}`}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-forest-900/15 text-forest-800 hover:bg-forest-900 hover:text-white transition-colors"
            >
              More in {bird.family_name}
            </Link>
            <Link
              href={`/birds?habitat=${encodeURIComponent(bird.habitat_slug)}`}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-forest-900/15 text-forest-800 hover:bg-forest-900 hover:text-white transition-colors"
            >
              Habitat: {bird.habitat_slug.replace('-', ' ')}
            </Link>
          </div>
        </div>
      </div>

      {/* Detailed Ornithological Specifications */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bw-spec-card space-y-2.5">
          <div className="flex items-center gap-2.5 text-forest-800">
            <Feather className="w-5 h-5 text-forest-600" />
            <h2 className="font-serif text-xl font-bold text-forest-950">
              Physical Characteristics
            </h2>
          </div>
          <p className="text-sm text-forest-800/85 leading-relaxed">
            {bird.physical_characteristics}
          </p>
        </div>

        <div className="bw-spec-card space-y-2.5">
          <div className="flex items-center gap-2.5 text-forest-800">
            <Utensils className="w-5 h-5 text-ochre-500" />
            <h2 className="font-serif text-xl font-bold text-forest-950">
              Diet &amp; Foraging
            </h2>
          </div>
          <p className="text-sm text-forest-800/85 leading-relaxed">{bird.diet}</p>
        </div>

        <div className="bw-spec-card space-y-2.5">
          <div className="flex items-center gap-2.5 text-forest-800">
            <Trees className="w-5 h-5 text-forest-600" />
            <h2 className="font-serif text-xl font-bold text-forest-950">
              Natural Habitat
            </h2>
          </div>
          <p className="text-sm text-forest-800/85 leading-relaxed">
            {bird.natural_habitat}
          </p>
        </div>

        <div className="bw-spec-card space-y-2.5">
          <div className="flex items-center gap-2.5 text-forest-800">
            <Globe className="w-5 h-5 text-forest-600" />
            <h2 className="font-serif text-xl font-bold text-forest-950">
              Geographic Distribution
            </h2>
          </div>
          <p className="text-sm text-forest-800/85 leading-relaxed">
            {bird.geographic_distribution}
          </p>
          {Array.isArray(bird.countries) && bird.countries.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {bird.countries.map((country) => (
                <Link
                  key={country}
                  href={`/birds?country=${encodeURIComponent(country)}`}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-sage-50 text-forest-800 border border-forest-900/10 hover:bg-forest-100"
                >
                  {country}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="bw-spec-card space-y-2.5">
          <div className="flex items-center gap-2.5 text-forest-800">
            <Compass className="w-5 h-5 text-forest-600" />
            <h2 className="font-serif text-xl font-bold text-forest-950">
              Behaviour &amp; Ecology
            </h2>
          </div>
          <p className="text-sm text-forest-800/85 leading-relaxed">
            {bird.behaviour}
          </p>
        </div>

        <div className="bw-spec-card space-y-2.5">
          <div className="flex items-center gap-2.5 text-forest-800">
            <Heart className="w-5 h-5 text-rose-600" />
            <h2 className="font-serif text-xl font-bold text-forest-950">
              Breeding Information
            </h2>
          </div>
          <p className="text-sm text-forest-800/85 leading-relaxed">
            {bird.breeding_info}
          </p>
        </div>
      </section>

      {/* Conservation & Interesting Facts */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-forest-900 text-cream-100 rounded-3xl p-7 space-y-4">
          <div className="flex items-center gap-2 text-ochre-400 text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4" />
            Conservation Status
          </div>
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-3xl font-bold text-white">
              {statusMeta.label}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/15 text-cream-100">
              IUCN {statusMeta.code}
            </span>
          </div>
          <p className="text-sm text-forest-200/90 leading-relaxed">
            Protecting intact natural habitats, minimizing pesticide runoff, and
            supporting community-led conservation reserves are vital to ensuring{' '}
            <em>{bird.scientific_name}</em> thrives for future generations.
          </p>
        </div>

        <div className="lg:col-span-8 bg-white border border-forest-900/10 rounded-3xl p-7 space-y-4">
          <div className="flex items-center gap-2 text-forest-600 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-ochre-500" />
            Interesting Facts
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
            Remarkable Traits of the {bird.common_name}
          </h2>
          <ul className="space-y-3 pt-1">
            {(bird.interesting_facts || []).map((fact, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-forest-900/85">
                <span className="w-6 h-6 rounded-full bg-forest-100 text-forest-900 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Bird Recommendations */}
      {relatedBirds.length > 0 && (
        <section className="pt-6 space-y-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="bw-eyebrow">Continue Exploring</span>
              <h2 className="font-serif text-3xl font-bold text-forest-950 mt-1">
                Related Bird Species
              </h2>
            </div>
            <Link
              href="/birds"
              className="text-sm font-semibold text-forest-700 hover:text-forest-950 underline underline-offset-4"
            >
              Browse All Species
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {relatedBirds.map((rel) => (
              <BirdCard key={rel.slug} bird={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
