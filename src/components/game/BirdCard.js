'use client';

import { CheckCircle2, Sparkles } from 'lucide-react';
import BirdPreview from '@/components/game/BirdPreview';
import SoundButton from '@/components/game/SoundButton';

export default function BirdCard({
  bird,
  isSelected,
  isPlayingSound,
  soundEnabled,
  onSelect,
  onListen,
}) {
  return (
    <article
      onClick={() => onSelect(bird.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(bird.id);
        }
      }}
      aria-pressed={isSelected}
      className={`bf-bird-select-card group cursor-pointer ${
        isSelected ? 'selected' : ''
      }`}
    >
      {/* Top Photograph + Animated Flying Sprite Badge */}
      <div className="relative aspect-[16/10] overflow-hidden bg-forest-950/10">
        <img
          src={bird.photoUrl}
          alt={`${bird.name} (${bird.scientificName}) real photograph`}
          loading="lazy"
          className="w-full h-full object-cover object-[center_22%] transition-transform duration-500 group-hover:scale-105"
        />

        {/* Subtle Dark Scrim for Badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/10 to-transparent" />

        {/* Region / Endemic Tag */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {bird.isEndemicSriLanka ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-ochre-500 text-white shadow-sm">
              <Sparkles className="w-3 h-3" />
              Sri Lanka Endemic
            </span>
          ) : bird.categories.includes('Sri Lankan Birds') ? (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-forest-900/85 text-cream-100 backdrop-blur-sm">
              Sri Lanka
            </span>
          ) : (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-black/55 text-cream-100 backdrop-blur-sm">
              {bird.region}
            </span>
          )}
        </div>

        {/* Selected Check Indicator */}
        {isSelected && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-bold shadow-md">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Selected</span>
          </div>
        )}

        {/* Live Animated Flying Sprite Overlay */}
        <div
          className="absolute bottom-2 right-2 rounded-2xl bg-cream-50/92 backdrop-blur-md border border-white/80 shadow-md px-1.5 py-0.5 flex items-center justify-center"
          title={`Live flight animation preview of ${bird.name}`}
        >
          <BirdPreview birdId={bird.id} width={92} height={60} scale={0.78} />
        </div>

        {/* Bird Name Overlay */}
        <div className="absolute bottom-3 left-3 pr-28">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-white leading-tight drop-shadow">
            {bird.name}
          </h3>
          <p className="font-serif italic text-xs text-cream-200/95 drop-shadow">
            {bird.scientificName}
          </p>
        </div>
      </div>

      {/* Card Body: Traits + Sound Preview + Select Button */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3.5 bg-white">
        <div className="space-y-1.5">
          <p className="text-xs text-forest-800/85 leading-relaxed line-clamp-2">
            {bird.tagline}
          </p>
          <p className="text-[11px] text-forest-600 font-medium">
            Call: <span className="text-forest-800">{bird.callDescription}</span>
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-forest-900/10">
          <SoundButton
            birdName={bird.name}
            isPlaying={isPlayingSound}
            disabled={!soundEnabled}
            onClick={() => onListen(bird.id)}
            compact
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(bird.id);
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              isSelected
                ? 'bg-forest-900 text-white shadow-sm'
                : 'bg-forest-100 text-forest-900 hover:bg-forest-900 hover:text-white'
            }`}
          >
            {isSelected ? 'Selected' : 'Select Bird'}
          </button>
        </div>
      </div>
    </article>
  );
}
