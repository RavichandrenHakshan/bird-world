import { audioManager } from '@/game/audio/audioManager';
import { getPlayableBirdById } from './birdData';

/**
 * Play or toggle the authentic bird call preview for a bird selection card.
 */
export async function toggleBirdCallPreview(birdId) {
  const state = audioManager.getState();
  if (state.playingBirdId === birdId) {
    audioManager.stopPreview();
    return false;
  }
  const bird = getPlayableBirdById(birdId);
  if (!bird?.soundUrl) return false;
  return audioManager.playPreview(bird.id, bird.soundUrl);
}

/**
 * Play the bird's authentic call once when the player selects that bird.
 */
export async function playBirdSelectionCall(birdId) {
  const bird = getPlayableBirdById(birdId);
  if (!bird?.soundUrl) return false;
  return audioManager.playPreview(bird.id, bird.soundUrl, 4500);
}

/**
 * Play a short, non-overlapping authentic call during gameplay (e.g., takeoff or milestone).
 */
export async function playBirdFlightCall(birdId, options) {
  const bird = getPlayableBirdById(birdId);
  if (!bird?.soundUrl) return false;
  return audioManager.playFlightCall(bird.soundUrl, options);
}

export function stopAllBirdAudio() {
  audioManager.stopAll();
}
