import { GAME_SETTINGS } from './settings';

/**
 * Compute dynamic difficulty curve that scales smoothly with player score.
 */
export function getDifficultyForScore(score) {
  const speed = Math.min(
    GAME_SETTINGS.maxObstacleSpeed,
    GAME_SETTINGS.obstacleSpeed + score * 2.2
  );
  const gap = Math.max(
    GAME_SETTINGS.minObstacleGap,
    GAME_SETTINGS.obstacleGap - Math.floor(score * 0.85)
  );
  return { speed, gap };
}

/**
 * Spawn a new bamboo/branch obstacle pair just beyond the right edge of the canvas.
 */
export function createObstacle(x, score) {
  const { gap } = getDifficultyForScore(score);
  const playableHeight = GAME_SETTINGS.height - GAME_SETTINGS.groundHeight;
  const maxTopHeight = playableHeight - gap - GAME_SETTINGS.minTopHeight;
  const gapY =
    GAME_SETTINGS.minTopHeight +
    Math.random() * Math.max(20, maxTopHeight - GAME_SETTINGS.minTopHeight);

  return {
    x,
    width: GAME_SETTINGS.obstacleWidth,
    gapY: Math.round(gapY),
    gapHeight: gap,
    passed: false,
    leafOffset: Math.random() * 14,
  };
}

/**
 * Advance all obstacles leftward, spawn new pairs at consistent horizontal intervals,
 * and return the number of obstacles newly cleared by the bird.
 */
export function updateObstacles(obstacles, birdX, dt, score) {
  const { speed } = getDifficultyForScore(score);
  let newlyScored = 0;

  for (const obs of obstacles) {
    obs.x -= speed * dt;
    if (!obs.passed && obs.x + obs.width < birdX) {
      obs.passed = true;
      newlyScored += 1;
    }
  }

  // Remove off-screen obstacles
  while (obstacles.length > 0 && obstacles[0].x + obstacles[0].width < -20) {
    obstacles.shift();
  }

  // Spawn next obstacle pair when rightmost obstacle moves past spawn spacing
  const last = obstacles[obstacles.length - 1];
  if (!last) {
    obstacles.push(createObstacle(GAME_SETTINGS.width + 80, score));
  } else if (
    GAME_SETTINGS.width - (last.x + last.width) >=
    GAME_SETTINGS.obstacleSpawnDistance
  ) {
    obstacles.push(createObstacle(GAME_SETTINGS.width + 24, score));
  }

  return newlyScored;
}
