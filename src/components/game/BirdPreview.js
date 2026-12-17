'use client';

import { useEffect, useRef } from 'react';
import { advanceBirdAnimation } from '@/game/birds/birdAnimation';
import { renderBirdSpecies } from '@/game/birds/birdRenderer';

/**
 * Live animated HTML5 Canvas preview showing the selected bird species's
 * authentic flapping wingbeat and tail animation right inside selection cards & menus.
 */
export default function BirdPreview({
  birdId,
  width = 128,
  height = 84,
  scale = 1.05,
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const birdState = {
      x: width * 0.54,
      y: height * 0.52,
      vy: 0,
      rotation: 0,
      wingPhase: Math.random() * Math.PI * 2,
      tailPhase: Math.random() * Math.PI * 2,
    };

    let rafId = null;
    let last = performance.now();
    let elapsed = 0;

    const draw = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      // Soft natural hover bobbing
      birdState.y = height * 0.52 + Math.sin(elapsed * 3.8) * 4.5;
      birdState.rotation = Math.sin(elapsed * 3.8) * 0.06;

      const anim = advanceBirdAnimation(birdState, dt, false, birdId);
      renderBirdSpecies(ctx, birdState, birdId, anim, scale);

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [birdId, width, height, scale]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width, height }}
      className={className}
      aria-hidden="true"
    />
  );
}
