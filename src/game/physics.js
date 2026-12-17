import { GAME_SETTINGS } from './settings';

/**
 * Create a fresh bird entity positioned cleanly at the starting hover height.
 */
export function createBird() {
  return {
    x: GAME_SETTINGS.birdX,
    y: GAME_SETTINGS.birdStartY,
    vy: 0,
    radius: GAME_SETTINGS.birdRadius,
    rotation: 0,
    wingPhase: 0,
  };
}

/**
 * Apply upward flap impulse.
 */
export function applyFlap(bird) {
  bird.vy = GAME_SETTINGS.flapVelocity;
  bird.wingPhase = 0;
}

/**
 * Advance bird motion under gravity with delta-time clamping for consistent 60/120Hz play.
 */
export function stepBirdPhysics(bird, dt, isPlaying, elapsedTime) {
  if (!isPlaying) {
    // Gentle hover bobbing animation on the READY screen
    bird.y = GAME_SETTINGS.birdStartY + Math.sin(elapsedTime * 4.2) * 9;
    bird.rotation = Math.sin(elapsedTime * 4.2) * 0.08;
    bird.wingPhase += dt * 9;
    return;
  }

  bird.vy = Math.min(
    bird.vy + GAME_SETTINGS.gravity * dt,
    GAME_SETTINGS.maxFallSpeed
  );
  bird.y += bird.vy * dt;

  // Keep bird cleanly below upper sky ceiling
  if (bird.y - bird.radius < 8) {
    bird.y = bird.radius + 8;
    if (bird.vy < 0) bird.vy = 0;
  }

  // Smooth aerodynamic pitch rotation
  const targetRotation =
    bird.vy < 0
      ? -0.36
      : Math.min(1.05, (bird.vy / GAME_SETTINGS.maxFallSpeed) * 1.15);
  bird.rotation += (targetRotation - bird.rotation) * Math.min(1, dt * 12);

  // Wing flap animation speeds up when ascending
  bird.wingPhase += dt * (bird.vy < 0 ? 18 : 8.5);
}
