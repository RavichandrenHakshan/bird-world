'use client';

import { Square, Volume2 } from 'lucide-react';

export default function SoundButton({
  birdName,
  isPlaying,
  disabled,
  onClick,
  compact = false,
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={isPlaying ? `Stop ${birdName} call` : `Listen to ${birdName} call`}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full font-semibold transition-all disabled:opacity-50 ${
        compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs'
      } ${
        isPlaying
          ? 'bg-ochre-500 text-white shadow-sm ring-2 ring-ochre-400/50'
          : 'bg-forest-50 text-forest-800 border border-forest-900/15 hover:bg-forest-900 hover:text-white'
      }`}
    >
      {isPlaying ? (
        <>
          <Square className="w-3 h-3 fill-current" />
          <span>Playing...</span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5" />
          <span>Listen</span>
        </>
      )}
    </button>
  );
}
