/**
 * Centralized Audio Manager for Bird Flight Challenge.
 * Handles authentic bird call playback, single-channel non-overlapping previews,
 * optional in-flight calls, master ON/OFF mute, volume scaling, and autoplay unlock.
 */

const STORAGE_KEY_SETTINGS = 'bird_world_audio_settings';

class AudioManager {
  constructor() {
    this.enabled = true;
    this.flightSoundEnabled = true;
    this.volume = 0.75;

    this.activePreviewAudio = null;
    this.activePreviewId = null;
    this.activeFlightAudio = null;
    this.lastFlightCallAt = 0;

    this.listeners = new Set();
    this.cache = new Map();
    this.loadedPrefs = false;
  }

  initPreferences() {
    if (this.loadedPrefs || typeof window === 'undefined') return;
    this.loadedPrefs = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.enabled === 'boolean') this.enabled = parsed.enabled;
        if (typeof parsed.flightSoundEnabled === 'boolean') {
          this.flightSoundEnabled = parsed.flightSoundEnabled;
        }
        if (typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 1) {
          this.volume = parsed.volume;
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }

  persistPreferences() {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY_SETTINGS,
        JSON.stringify({
          enabled: this.enabled,
          flightSoundEnabled: this.flightSoundEnabled,
          volume: this.volume,
        })
      );
    } catch {
      // Ignore private browsing errors
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    const snapshot = this.getState();
    for (const fn of this.listeners) {
      fn(snapshot);
    }
  }

  getState() {
    this.initPreferences();
    return {
      enabled: this.enabled,
      flightSoundEnabled: this.flightSoundEnabled,
      volume: this.volume,
      playingBirdId: this.activePreviewId,
    };
  }

  setEnabled(enabled) {
    this.initPreferences();
    this.enabled = Boolean(enabled);
    if (!this.enabled) {
      this.stopAll();
    }
    this.persistPreferences();
    this.emit();
  }

  setFlightSoundEnabled(enabled) {
    this.initPreferences();
    this.flightSoundEnabled = Boolean(enabled);
    if (!this.flightSoundEnabled) {
      this.stopFlightAudio();
    }
    this.persistPreferences();
    this.emit();
  }

  setVolume(val) {
    this.initPreferences();
    const clamped = Math.max(0, Math.min(1, Number(val) || 0));
    this.volume = clamped;
    if (this.activePreviewAudio) {
      this.activePreviewAudio.volume = clamped;
    }
    if (this.activeFlightAudio) {
      this.activeFlightAudio.volume = clamped * 0.55;
    }
    this.persistPreferences();
    this.emit();
  }

  getOrCreateAudio(src) {
    if (typeof window === 'undefined' || !src) return null;
    if (!this.cache.has(src)) {
      const audio = new window.Audio(src);
      audio.preload = 'metadata';
      this.cache.set(src, audio);
    }
    return this.cache.get(src);
  }

  stopPreview() {
    if (this.activePreviewAudio) {
      try {
        this.activePreviewAudio.pause();
        this.activePreviewAudio.currentTime = 0;
      } catch {
        // Ignore media state errors
      }
      this.activePreviewAudio = null;
    }
    if (this.activePreviewId !== null) {
      this.activePreviewId = null;
      this.emit();
    }
  }

  stopFlightAudio() {
    if (this.activeFlightAudio) {
      try {
        this.activeFlightAudio.pause();
        this.activeFlightAudio.currentTime = 0;
      } catch {
        // Ignore
      }
      this.activeFlightAudio = null;
    }
  }

  stopAll() {
    this.stopPreview();
    this.stopFlightAudio();
  }

  /**
   * Play a bird's authentic call preview (max ~5 seconds so previews stay crisp).
   * Always stops any previous preview first to prevent overlapping audio.
   */
  async playPreview(birdId, src, maxDurationMs = 5500) {
    this.initPreferences();
    if (!this.enabled || !src || typeof window === 'undefined') return false;

    // Always halt any currently playing audio before starting the new clip
    this.stopAll();

    const audio = this.getOrCreateAudio(src);
    if (!audio) return false;

    try {
      audio.currentTime = 0;
      audio.volume = this.volume;
      this.activePreviewAudio = audio;
      this.activePreviewId = birdId;
      this.emit();

      const cleanupTimer = window.setTimeout(() => {
        if (this.activePreviewAudio === audio) {
          this.stopPreview();
        }
      }, maxDurationMs);

      audio.onended = () => {
        window.clearTimeout(cleanupTimer);
        if (this.activePreviewAudio === audio) {
          this.activePreviewAudio = null;
          this.activePreviewId = null;
          this.emit();
        }
      };

      audio.onerror = () => {
        window.clearTimeout(cleanupTimer);
        if (this.activePreviewAudio === audio) {
          this.activePreviewAudio = null;
          this.activePreviewId = null;
          this.emit();
        }
      };

      await audio.play();
      return true;
    } catch {
      // Browser autoplay restriction before user interaction — fail gracefully
      this.activePreviewAudio = null;
      this.activePreviewId = null;
      this.emit();
      return false;
    }
  }

  /**
   * Play a brief, gentle excerpt of the selected bird's authentic call during flight
   * (on start or score milestones) with cooldown so clips never overlap.
   */
  async playFlightCall(src, { minIntervalMs = 2600, snippetMs = 1500 } = {}) {
    this.initPreferences();
    if (!this.enabled || !this.flightSoundEnabled || !src || typeof window === 'undefined') {
      return false;
    }
    const now = Date.now();
    if (now - this.lastFlightCallAt < minIntervalMs) return false;
    this.lastFlightCallAt = now;

    this.stopFlightAudio();

    const audio = this.getOrCreateAudio(src);
    if (!audio) return false;

    try {
      audio.currentTime = 0;
      audio.volume = Math.max(0.05, this.volume * 0.55);
      this.activeFlightAudio = audio;
      await audio.play();

      window.setTimeout(() => {
        if (this.activeFlightAudio === audio) {
          this.stopFlightAudio();
        }
      }, snippetMs);
      return true;
    } catch {
      return false;
    }
  }
}

export const audioManager = new AudioManager();
