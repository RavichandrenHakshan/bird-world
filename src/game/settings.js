export const GAME_STATES = {
  READY: 'READY',
  PLAYING: 'PLAYING',
  GAME_OVER: 'GAME_OVER',
};

export const GAME_SETTINGS = {
  // Logical canvas resolution (scaled cleanly to any screen DPR & viewport)
  width: 480,
  height: 640,
  groundHeight: 84,

  // Bird physical attributes
  birdX: 132,
  birdStartY: 270,
  birdRadius: 17,
  hitboxInset: 3.5, // Fair, forgiving hitbox inside visual feathers

  // Smooth gravity & impulse (units per second / second^2 for frame-rate independence)
  gravity: 1280,
  flapVelocity: -415,
  maxFallSpeed: 560,

  // Bamboo / woodland branch obstacles
  obstacleWidth: 68,
  obstacleGap: 162,
  minObstacleGap: 134,
  obstacleSpeed: 185,
  maxObstacleSpeed: 245,
  obstacleSpawnDistance: 245,
  minTopHeight: 74,

  // Persistence
  storageKey: 'bird_world_flight_best_score',
};
