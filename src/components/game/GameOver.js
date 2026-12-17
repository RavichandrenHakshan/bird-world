'use client';

import Link from 'next/link';
import { ArrowLeftRight, Award, Home, RotateCcw, Trophy } from 'lucide-react';

export default function GameOver({
  selectedBird,
  score,
  bestScore,
  isNewBest,
  onRestart,
  onChangeBird,
}) {
  return (
    <div className="bf-overlay">
      <div className="bf-card space-y-4">
        <div className="space-y-1">
          {isNewBest && score > 0 ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-ochre-500" />
              New Best Record!
            </span>
          ) : (
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-forest-600">
              {selectedBird ? `${selectedBird.name} Flight Complete` : 'Flight Complete'}
            </span>
          )}
          <h2 className="font-serif text-3xl font-bold text-forest-950">Game Over</h2>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white border border-forest-900/10 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
              Final Score
            </p>
            <p className="font-serif text-3xl font-bold text-forest-950 mt-0.5">
              {score}
            </p>
          </div>
          <div className="rounded-2xl bg-forest-900 text-cream-100 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ochre-400 flex items-center justify-center gap-1">
              <Trophy className="w-3 h-3" />
              Best Score
            </p>
            <p className="font-serif text-3xl font-bold text-white mt-0.5">
              {bestScore}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRestart();
            }}
            className="bf-play-btn"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play Again ({selectedBird?.shortName || 'Same Bird'})</span>
          </button>

          {onChangeBird && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChangeBird();
              }}
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-full border border-forest-900/20 bg-sage-50 hover:bg-forest-100 text-forest-900 font-semibold text-xs sm:text-sm transition-colors"
            >
              <ArrowLeftRight className="w-4 h-4" />
              <span>Choose Another Bird</span>
            </button>
          )}

          <Link
            href="/"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center justify-center gap-2 w-full py-2 px-4 rounded-full border border-forest-900/15 bg-white hover:bg-forest-50 text-forest-800 font-semibold text-xs sm:text-sm transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Bird World</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
