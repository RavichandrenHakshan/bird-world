/**
 * Species-specific wingbeat, hover, and tail animation profiles.
 * NOTE: Visual animations vary authentically by species (e.g., ultra-fast
 * hummingbird blur vs. majestic eagle flaps) while game physics and hitbox
 * remain 100% identical across all birds for fair gameplay.
 */

export const BIRD_ANIMATION_PROFILES = {
  kingfisher: {
    hoverWingSpeed: 13,
    flapWingSpeed: 24,
    glideWingSpeed: 10,
    wingAmplitude: 1.0,
    tailWaveSpeed: 6,
    tailWaveAmp: 1.5,
    particleColors: ['#23B9D6', '#F49D52'],
  },
  peacock: {
    hoverWingSpeed: 7.5,
    flapWingSpeed: 15,
    glideWingSpeed: 6,
    wingAmplitude: 1.15,
    tailWaveSpeed: 5.5,
    tailWaveAmp: 5.5,
    particleColors: ['#27A86A', '#E3B33A'],
  },
  parrot: {
    hoverWingSpeed: 11,
    flapWingSpeed: 20,
    glideWingSpeed: 9,
    wingAmplitude: 1.05,
    tailWaveSpeed: 6.5,
    tailWaveAmp: 3.0,
    particleColors: ['#46C152', '#EA5B7B'],
  },
  hummingbird: {
    hoverWingSpeed: 42,
    flapWingSpeed: 58,
    glideWingSpeed: 38,
    wingAmplitude: 1.25,
    tailWaveSpeed: 12,
    tailWaveAmp: 2.0,
    particleColors: ['#3AD6A6', '#F44369'],
  },
  eagle: {
    hoverWingSpeed: 5.5,
    flapWingSpeed: 12,
    glideWingSpeed: 3.5,
    wingAmplitude: 1.35,
    tailWaveSpeed: 3.8,
    tailWaveAmp: 2.0,
    particleColors: ['#C9973E', '#7D5429'],
  },
  owl: {
    hoverWingSpeed: 6.5,
    flapWingSpeed: 13.5,
    glideWingSpeed: 4.8,
    wingAmplitude: 1.2,
    tailWaveSpeed: 4.0,
    tailWaveAmp: 1.8,
    particleColors: ['#EBDCC6', '#9A6E4A'],
  },
  junglefowl: {
    hoverWingSpeed: 10.5,
    flapWingSpeed: 21,
    glideWingSpeed: 8.5,
    wingAmplitude: 1.1,
    tailWaveSpeed: 7.0,
    tailWaveAmp: 4.0,
    particleColors: ['#F29B24', '#DC2626'],
  },
  'blue-magpie': {
    hoverWingSpeed: 9.5,
    flapWingSpeed: 18,
    glideWingSpeed: 7.5,
    wingAmplitude: 1.1,
    tailWaveSpeed: 6.2,
    tailWaveAmp: 5.2,
    particleColors: ['#3BA4F0', '#E94B3C'],
  },
};

export function getBirdAnimationProfile(birdId) {
  return BIRD_ANIMATION_PROFILES[birdId] || BIRD_ANIMATION_PROFILES.kingfisher;
}

/**
 * Compute smooth wing flap phase and tail wave offset for the current frame.
 */
export function advanceBirdAnimation(bird, dt, isPlaying, birdId) {
  const profile = getBirdAnimationProfile(birdId);
  const speed = !isPlaying
    ? profile.hoverWingSpeed
    : bird.vy < 0
    ? profile.flapWingSpeed
    : profile.glideWingSpeed;

  bird.wingPhase = (bird.wingPhase || 0) + dt * speed;
  bird.tailPhase = (bird.tailPhase || 0) + dt * profile.tailWaveSpeed;

  return {
    wingAngle: Math.sin(bird.wingPhase) * 0.62 * profile.wingAmplitude,
    wingLift: Math.sin(bird.wingPhase) * 7.5 * profile.wingAmplitude,
    tailWave: Math.sin(bird.tailPhase) * profile.tailWaveAmp,
    isHummingbird: birdId === 'hummingbird',
  };
}
