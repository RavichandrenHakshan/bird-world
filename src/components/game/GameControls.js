'use client';

import { ArrowUp, Keyboard, MousePointerClick, Smartphone } from 'lucide-react';

export default function GameControls({ onFlap, disabled }) {
  return (
    <div className="space-y-4">
      {/* Dedicated Touch / Click Flap Button for Mobile & Accessibility */}
      <button
        type="button"
        disabled={disabled}
        onPointerDown={(e) => {
          e.preventDefault();
          onFlap();
        }}
        className="w-full py-3.5 px-6 rounded-2xl bg-forest-900 hover:bg-forest-800 active:scale-[0.98] text-white font-bold text-base shadow-editorial transition-all flex items-center justify-center gap-2.5 touch-manipulation disabled:opacity-50"
      >
        <ArrowUp className="w-5 h-5" />
        <span>Flap Wings (Tap or Space)</span>
      </button>

      {/* Controls Legend */}
      <div className="bg-white border border-forest-900/10 rounded-2xl p-4 grid grid-cols-3 gap-2 text-center text-xs">
        <div className="space-y-1">
          <Keyboard className="w-4 h-4 text-forest-700 mx-auto" />
          <p className="font-bold text-forest-950">Keyboard</p>
          <p className="text-[11px] text-forest-700">Space / Up</p>
        </div>
        <div className="space-y-1 border-x border-forest-900/10">
          <MousePointerClick className="w-4 h-4 text-forest-700 mx-auto" />
          <p className="font-bold text-forest-950">Mouse</p>
          <p className="text-[11px] text-forest-700">Click Stage</p>
        </div>
        <div className="space-y-1">
          <Smartphone className="w-4 h-4 text-forest-700 mx-auto" />
          <p className="font-bold text-forest-950">Mobile</p>
          <p className="text-[11px] text-forest-700">Tap Screen</p>
        </div>
      </div>
    </div>
  );
}
