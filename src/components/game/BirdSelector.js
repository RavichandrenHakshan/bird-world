'use client';

import { useMemo, useState } from 'react';
import {
  Feather,
  Play,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BIRD_SELECTION_CATEGORIES,
  PLAYABLE_BIRDS,
  getPlayableBirdById,
} from '@/game/birds/birdData';
import BirdCard from '@/components/game/BirdCard';
import BirdPreview from '@/components/game/BirdPreview';
import SoundButton from '@/components/game/SoundButton';

export default function BirdSelector({
  selectedBirdId,
  audioState,
  onSelectBird,
  onListenBird,
  onToggleSound,
  onVolumeChange,
  onStartFlight,
}) {
  const [activeCategory, setActiveCategory] = useState('All Birds');

  const filteredBirds = useMemo(() => {
    if (activeCategory === 'All Birds') return PLAYABLE_BIRDS;
    return PLAYABLE_BIRDS.filter((bird) =>
      bird.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  const selectedBird = getPlayableBirdById(selectedBirdId);

  return (
    <section className="space-y-7" aria-label="Bird Species Selection">
      {/* Header & Global Audio Controls Bar */}
      <div className="bg-white border border-forest-900/10 rounded-3xl p-5 sm:p-6 shadow-editorial flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <span className="bw-eyebrow">
            <Feather className="w-3.5 h-3.5" />
            Choose Your Real Bird Species
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
            Bird Flight Challenge
          </h1>
          <p className="text-sm text-forest-800/80 max-w-2xl">
            Browse 8 authentic bird species, listen to their genuine wildlife calls,
            and select your favourite bird to soar through the bamboo canopy.
          </p>
        </div>

        {/* Sound ON/OFF + Volume Slider */}
        <div className="flex flex-wrap items-center gap-3 bg-sage-50 border border-forest-900/10 rounded-2xl px-4 py-3 self-start lg:self-center">
          <button
            type="button"
            onClick={() => onToggleSound(!audioState.enabled)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
              audioState.enabled
                ? 'bg-forest-900 text-white'
                : 'bg-white text-forest-700 border border-forest-900/20'
            }`}
            aria-pressed={audioState.enabled}
          >
            {audioState.enabled ? (
              <>
                <Volume2 className="w-4 h-4" />
                <span>Sound ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                <span>Sound OFF</span>
              </>
            )}
          </button>

          <label className="flex items-center gap-2 text-xs font-semibold text-forest-800">
            <span>Volume</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={audioState.volume}
              disabled={!audioState.enabled}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              aria-label="Audio volume"
              className="w-24 accent-forest-800 cursor-pointer disabled:opacity-40"
            />
            <span className="w-8 text-right tabular-nums text-[11px] text-forest-700">
              {Math.round(audioState.volume * 100)}%
            </span>
          </label>
        </div>
      </div>

      {/* Selected Bird Spotlight Banner + Start Game CTA */}
      <div className="bg-forest-900 text-cream-100 rounded-3xl p-5 sm:p-6 shadow-editorial-lg flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-4 sm:gap-5 w-full md:w-auto">
          <div className="w-24 h-20 sm:w-28 sm:h-22 rounded-2xl bg-gradient-to-br from-sky-200 via-emerald-100 to-amber-100 flex items-center justify-center shrink-0 ring-2 ring-white/25 overflow-hidden">
            <BirdPreview birdId={selectedBird.id} width={112} height={82} scale={0.96} />
          </div>
          <div className="space-y-1 min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ochre-400">
              Ready to Fly
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight truncate">
              {selectedBird.name}
            </h2>
            <p className="font-serif italic text-xs sm:text-sm text-forest-200">
              {selectedBird.scientificName} · {selectedBird.region}
            </p>
            <p className="text-[11px] text-forest-300 truncate">
              Audio: {selectedBird.soundCredit}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          <SoundButton
            birdName={selectedBird.name}
            isPlaying={audioState.playingBirdId === selectedBird.id}
            disabled={!audioState.enabled}
            onClick={() => onListenBird(selectedBird.id)}
          />

          <button
            type="button"
            onClick={onStartFlight}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-ochre-400 hover:bg-amber-400 text-forest-950 font-bold text-sm sm:text-base shadow-xl transition-all hover:-translate-y-0.5 flex-1 md:flex-none"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Start Game with {selectedBird.shortName}</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-700 mr-1">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Filter:
        </span>
        {BIRD_SELECTION_CATEGORIES.map((category) => {
          const count =
            category === 'All Birds'
              ? PLAYABLE_BIRDS.length
              : PLAYABLE_BIRDS.filter((b) => b.categories.includes(category)).length;
          const active = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                active
                  ? 'bg-forest-900 text-white border-forest-900 shadow-sm'
                  : 'bg-white text-forest-800 border-forest-900/15 hover:bg-forest-50'
              }`}
            >
              {category}{' '}
              <span className={active ? 'text-forest-200' : 'text-forest-500'}>
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Bird Species Selection Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredBirds.map((bird) => (
          <BirdCard
            key={bird.id}
            bird={bird}
            isSelected={bird.id === selectedBirdId}
            isPlayingSound={audioState.playingBirdId === bird.id}
            soundEnabled={audioState.enabled}
            onSelect={onSelectBird}
            onListen={onListenBird}
          />
        ))}
      </div>
    </section>
  );
}
