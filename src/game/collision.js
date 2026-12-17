import { GAME_SETTINGS } from './settings';

/**
 * Circle-vs-AABB accurate intersection check.
 */
function circleIntersectsRect(cx, cy, radius, rx, ry, rw, rh) {
  const closestX = Math.max(rx, Math.min(cx, rx + rw));
  const closestY = Math.max(ry, Math.min(cy, ry + rh));
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy < radius * radius;
}

/**
 * Determine whether the bird collided with the mossy forest floor or any obstacle pair.
 */
export function checkCollisions(bird, obstacles) {
  const effectiveRadius = Math.max(8, bird.radius - GAME_SETTINGS.hitboxInset);
  const floorY = GAME_SETTINGS.height - GAME_SETTINGS.groundHeight;

  // Ground collision
  if (bird.y + effectiveRadius >= floorY) {
    bird.y = floorY - effectiveRadius;
    return true;
  }

  // Bamboo / branch obstacle collisions
  for (const obs of obstacles) {
    const topHeight = obs.gapY;
    const bottomY = obs.gapY + obs.gapHeight;
    const bottomHeight = floorY - bottomY;

    if (
      circleIntersectsRect(
        bird.x,
        bird.y,
        effectiveRadius,
        obs.x,
        0,
        obs.width,
        topHeight
      )
    ) {
      return true;
    }

    if (
      circleIntersectsRect(
        bird.x,
        bird.y,
        effectiveRadius,
        obs.x,
        bottomY,
        obs.width,
        bottomHeight
      )
    ) {
      return true;
    }
  }

  return false;
}
