'use client';

import { ArrowLeftRight, Play, Sparkles, Trophy } from 'lucide-react';
import BirdPreview from '@/components/game/BirdPreview';

export default function GameMenu({
  selectedBird,
  bestScore,
  onStart,
  onChangeBird,
}) {
  return (
    <div className="bf-overlay">
      <div className="bf-card space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-100 text-forest-800 text-[11px] font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-ochre-500" />
          Bird World Arcade
        </div>

        {/* Selected Bird Showcase */}
        {selectedBird && (
          <div className="rounded-2xl bg-gradient-to-br from-sky-100/90 via-emerald-50 to-amber-50 border border-forest-900/10 p-3 flex items-center gap-3 text-left">
            <div className="w-20 h-16 rounded-xl bg-white/80 flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
              <BirdPreview birdId={selectedBird.id} width={86} height={60} scale={0.8} />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-forest-600">
                Selected Bird
              </p>
              <p className="font-serif text-lg font-bold text-forest-950 truncate leading-tight">
                {selectedBird.name}
              </p>
              <p className="font-serif italic text-[11px] text-forest-700 truncate">
                {selectedBird.scientificName}
              </p>
            </div>
          </div>
        )}

        <div className="space-y-1">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950 leading-tight">
            Bird Flight Challenge
          </h2>
          <p className="text-xs text-forest-800/85 leading-relaxed">
            Tap, click, or press <strong>SPACE</strong> / <strong>Arrow Up</strong> to
            fly gracefully between the bamboo groves.
          </p>
        </div>

        {bestScore > 0 && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-950 text-xs font-bold">
            <Trophy className="w-3.5 h-3.5 text-ochre-500" />
            <span>Best Score: {bestScore}</span>
          </div>
        )}

        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onStart();
            }}
            className="bf-play-btn"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Play Now</span>
          </button>

          {onChangeBird && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChangeBird();
              }}
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-full border border-forest-900/20 bg-white hover:bg-forest-50 text-forest-900 font-semibold text-xs sm:text-sm transition-colors"
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span>Change Bird Species</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
