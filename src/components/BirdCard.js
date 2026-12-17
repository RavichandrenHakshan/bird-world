import Link from 'next/link';
import { ArrowUpRight, MapPin, Trees } from 'lucide-react';
import { getConservationMeta } from '@/lib/utilities';

export default function BirdCard({ bird }) {
  const statusMeta = getConservationMeta(bird.conservation_status);

  return (
    <article className="bw-bird-card group">
      <Link
        href={`/bird/${bird.slug}`}
        className="bw-bird-card-media block"
        aria-label={`View full profile for ${bird.common_name}`}
      >
        <img
          src={bird.image_url}
          alt={bird.image_alt || `${bird.common_name} (${bird.scientific_name})`}
          loading="lazy"
          className="bw-bird-card-img"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
          {bird.is_endemic_sri_lanka ? (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-forest-900/90 text-cream-100 backdrop-blur-sm shadow-sm">
              Sri Lanka Endemic
            </span>
          ) : bird.is_sri_lanka ? (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 text-forest-900 backdrop-blur-sm shadow-sm">
              Found in Sri Lanka
            </span>
          ) : (
            <span />
          )}

          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-sm ${statusMeta.badgeClass}`}
            title={`IUCN Status: ${statusMeta.label}`}
          >
            {statusMeta.code}
          </span>
        </div>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest-600">
              {bird.family_name}
            </p>
            <h3 className="font-serif text-xl font-bold text-forest-950 mt-0.5 group-hover:text-forest-700 transition-colors">
              <Link href={`/bird/${bird.slug}`}>{bird.common_name}</Link>
            </h3>
            <p className="font-serif italic text-sm text-forest-700/80">
              {bird.scientific_name}
            </p>
          </div>
          <Link
            href={`/bird/${bird.slug}`}
            className="w-8 h-8 rounded-full bg-forest-50 text-forest-800 flex items-center justify-center shrink-0 group-hover:bg-forest-900 group-hover:text-white transition-colors"
            aria-label={`Read about ${bird.common_name}`}
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {(bird.sinhala_name || bird.tamil_name) && (
          <p className="text-xs text-forest-700/85 mt-2 bg-sage-50 rounded-lg px-2.5 py-1.5 border border-forest-900/5 truncate">
            {bird.sinhala_name ? `SI: ${bird.sinhala_name}` : ''}
            {bird.sinhala_name && bird.tamil_name ? ' · ' : ''}
            {bird.tamil_name ? `TA: ${bird.tamil_name}` : ''}
          </p>
        )}

        <div className="mt-4 pt-3.5 border-t border-forest-900/10 space-y-1.5 text-xs text-forest-800/85 mt-auto">
          <div className="flex items-center gap-2">
            <Trees className="w-3.5 h-3.5 text-forest-500 shrink-0" />
            <span className="truncate">{bird.habitat_summary}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-ochre-500 shrink-0" />
            <span className="truncate">{bird.location_summary}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
