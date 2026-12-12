/**
 * Safe Playgama Bridge SDK wrapper with offline/standalone fallback.
 * Follows the mandatory Plain JS startup order:
 *   1. bridge.gameVersion -> bridge.initialize()
 *   2. bridge.setGameLoadingProgress(percent)
 *   3. bridge.platform.sendMessage('game_ready')
 */

const GAME_VERSION = '1.0.0';
const STORAGE_KEYS = ['highest_level', 'sound_muted', 'hints_count', 'levels_completed'];
const FALLBACK_PREFIX = 'one_line_neon_';

function readFallbackStorage() {
  try {
    const out = {};
    for (const k of STORAGE_KEYS) {
      const raw = window.localStorage.getItem(FALLBACK_PREFIX + k);
      out[k] = raw !== null ? JSON.parse(raw) : null;
    }
    return out;
  } catch {
    return {};
  }
}

function writeFallbackStorage(keys, values) {
  try {
    for (let i = 0; i < keys.length; i++) {
      window.localStorage.setItem(FALLBACK_PREFIX + keys[i], JSON.stringify(values[i]));
    }
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export class BridgeManager {
  constructor() {
    this.bridge = null;
    this.initialized = false;
    this.listeners = {
      audioChange: [],
      pauseChange: [],
      adStateChange: [],
      resize: [],
    };
    this.isAdOpen = false;
    this._rewardedResolve = null;
  }

  get available() {
    return Boolean(this.bridge && this.initialized);
  }

  async init(onProgress) {
    const rawBridge = typeof window !== 'undefined' ? window.bridge : null;
    if (!rawBridge || typeof rawBridge.initialize !== 'function') {
      if (onProgress) onProgress(100);
      return { initialized: false, language: 'en', isAudioEnabled: true, deviceType: this._detectFallbackDevice() };
    }

    this.bridge = rawBridge;
    try {
      this.bridge.gameVersion = GAME_VERSION;
    } catch {
      // Ignore if read-only
    }

    if (onProgress) onProgress(20);

    try {
      await Promise.race([
        this.bridge.initialize(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Bridge init timeout')), 8000)),
      ]);
      this.initialized = true;
    } catch {
      this.initialized = false;
    }

    this.setLoadingProgress(60);

    if (this.initialized) {
      this._wireEvents();
    }

    return {
      initialized: this.initialized,
      language: this.getLanguage(),
      isAudioEnabled: this.isPlatformAudioEnabled(),
      deviceType: this.getDeviceType(),
      isRewardedSupported: this.isRewardedSupported(),
      isInterstitialSupported: this.isInterstitialSupported(),
      safeArea: this.getSafeArea(),
    };
  }

  _detectFallbackDevice() {
    const coarse = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    return coarse ? 'mobile' : 'desktop';
  }

  _wireEvents() {
    const b = this.bridge;
    const EV = b.EVENT_NAME || {};

    try {
      if (b.platform && typeof b.platform.on === 'function') {
        b.platform.on(EV.AUDIO_STATE_CHANGED || 'audio_state_changed', (enabled) => {
          this.listeners.audioChange.forEach((cb) => cb(Boolean(enabled)));
        });
        b.platform.on(EV.PAUSE_STATE_CHANGED || 'pause_state_changed', (paused) => {
          this.listeners.pauseChange.forEach((cb) => cb(Boolean(paused)));
        });
      }

      if (b.advertisement && typeof b.advertisement.on === 'function') {
        b.advertisement.on(EV.INTERSTITIAL_STATE_CHANGED || 'interstitial_state_changed', (state) => {
          const active = state === 'loading' || state === 'opened';
          this.isAdOpen = active;
          this.listeners.adStateChange.forEach((cb) => cb({ type: 'interstitial', state, active }));
        });

        b.advertisement.on(EV.REWARDED_STATE_CHANGED || 'rewarded_state_changed', (state) => {
          const active = state === 'loading' || state === 'opened';
          this.isAdOpen = active;
          this.listeners.adStateChange.forEach((cb) => cb({ type: 'rewarded', state, active }));

          if (this._rewardedResolve) {
            if (state === 'rewarded') {
              const res = this._rewardedResolve;
              this._rewardedResolve = null;
              res({ rewarded: true, state });
            } else if (state === 'closed' || state === 'failed') {
              const res = this._rewardedResolve;
              this._rewardedResolve = null;
              res({ rewarded: false, state });
            }
          }
        });
      }

      if (b.device && typeof b.device.on === 'function') {
        b.device.on(EV.SCREEN_SIZE_CHANGED || 'screen_size_changed', (size) => {
          this.listeners.resize.forEach((cb) => cb(size));
        });
      }
    } catch {
      // Safe fallback
    }
  }

  setLoadingProgress(percent) {
    try {
      if (this.bridge && typeof this.bridge.setGameLoadingProgress === 'function') {
        this.bridge.setGameLoadingProgress(Math.max(0, Math.min(100, Math.round(percent))));
      }
    } catch {
      // Ignore
    }
  }

  sendGameReady() {
    try {
      if (this.available && this.bridge.platform && typeof this.bridge.platform.sendMessage === 'function') {
        this.bridge.platform.sendMessage('game_ready');
      }
    } catch {
      // Ignore
    }
  }

  getLanguage() {
    try {
      if (this.available && this.bridge.platform && this.bridge.platform.language) {
        return this.bridge.platform.language;
      }
    } catch {
      // Ignore
    }
    return 'en';
  }

  isPlatformAudioEnabled() {
    try {
      if (this.available && this.bridge.platform && typeof this.bridge.platform.isAudioEnabled === 'boolean') {
        return this.bridge.platform.isAudioEnabled;
      }
    } catch {
      // Ignore
    }
    return true;
  }

  getDeviceType() {
    try {
      if (this.available && this.bridge.device && this.bridge.device.type) {
        return this.bridge.device.type;
      }
    } catch {
      // Ignore
    }
    return this._detectFallbackDevice();
  }

  getSafeArea() {
    try {
      if (this.available && this.bridge.device && this.bridge.device.safeArea) {
        return this.bridge.device.safeArea;
      }
    } catch {
      // Ignore
    }
    return { top: 0, bottom: 0, left: 0, right: 0 };
  }

  isInterstitialSupported() {
    try {
      if (this.available && this.bridge.advertisement) {
        return Boolean(this.bridge.advertisement.isInterstitialSupported);
      }
    } catch {
      // Ignore
    }
    return false;
  }

  isRewardedSupported() {
    try {
      if (this.available && this.bridge.advertisement) {
        return Boolean(this.bridge.advertisement.isRewardedSupported);
      }
    } catch {
      // Ignore
    }
    return false;
  }

  isInitialAdOpen() {
    try {
      if (this.available && this.bridge.advertisement) {
        return (
          this.bridge.advertisement.interstitialState === 'opened' ||
          this.bridge.advertisement.rewardedState === 'opened'
        );
      }
    } catch {
      // Ignore
    }
    return false;
  }

  async loadProgress() {
    const defaults = {
      highest_level: 1,
      sound_muted: false,
      hints_count: 3,
      levels_completed: 0,
    };

    if (!this.available || !this.bridge.storage) {
      const fb = readFallbackStorage();
      return {
        highest_level: typeof fb.highest_level === 'number' && fb.highest_level >= 1 ? fb.highest_level : defaults.highest_level,
        sound_muted: typeof fb.sound_muted === 'boolean' ? fb.sound_muted : defaults.sound_muted,
        hints_count: typeof fb.hints_count === 'number' && fb.hints_count >= 0 ? fb.hints_count : defaults.hints_count,
        levels_completed: typeof fb.levels_completed === 'number' && fb.levels_completed >= 0 ? fb.levels_completed : defaults.levels_completed,
      };
    }

    try {
      const data = await this.bridge.storage.get(STORAGE_KEYS);
      const val = (idx, fallback, check) => (Array.isArray(data) && check(data[idx]) ? data[idx] : fallback);
      return {
        highest_level: val(0, defaults.highest_level, (v) => typeof v === 'number' && v >= 1),
        sound_muted: val(1, defaults.sound_muted, (v) => typeof v === 'boolean'),
        hints_count: val(2, defaults.hints_count, (v) => typeof v === 'number' && v >= 0),
        levels_completed: val(3, defaults.levels_completed, (v) => typeof v === 'number' && v >= 0),
      };
    } catch {
      return defaults;
    }
  }

  async saveProgress(patch) {
    const keys = [];
    const values = [];
    for (const [k, v] of Object.entries(patch)) {
      if (STORAGE_KEYS.includes(k)) {
        keys.push(k);
        values.push(v);
      }
    }
    if (keys.length === 0) return;

    if (!this.available || !this.bridge.storage) {
      writeFallbackStorage(keys, values);
      return;
    }

    try {
      await this.bridge.storage.set(keys, values);
    } catch {
      // Do not crash on transient storage failure
    }
  }

  showInterstitial(placement = 'level_completed') {
    if (!this.available || !this.isInterstitialSupported()) return false;
    try {
      this.bridge.advertisement.showInterstitial(placement);
      return true;
    } catch {
      return false;
    }
  }

  showRewardedForHints(placement = 'free_hints') {
    if (!this.available || !this.isRewardedSupported()) {
      return Promise.resolve({ rewarded: false, state: 'unsupported' });
    }
    return new Promise((resolve) => {
      if (this._rewardedResolve) {
        this._rewardedResolve({ rewarded: false, state: 'cancelled' });
      }
      this._rewardedResolve = resolve;
      try {
        this.bridge.advertisement.showRewarded(placement);
      } catch {
        this._rewardedResolve = null;
        resolve({ rewarded: false, state: 'failed' });
      }
      // Safety timeout in case host never transitions out
      setTimeout(() => {
        if (this._rewardedResolve === resolve) {
          this._rewardedResolve = null;
          resolve({ rewarded: false, state: 'timeout' });
        }
      }, 45000);
    });
  }

  sendAnalytics(eventName, data = {}) {
    try {
      if (this.available && this.bridge.analytics && typeof this.bridge.analytics.send === 'function') {
        this.bridge.analytics.send(eventName, data);
      }
    } catch {
      // Ignore
    }
  }

  sendPlatformLevelEvent(msgName, levelNum) {
    try {
      if (this.available && this.bridge.platform && typeof this.bridge.platform.sendMessage === 'function') {
        this.bridge.platform.sendMessage(msgName, { level: String(levelNum) });
      }
    } catch {
      // Ignore
    }
  }

  onAudioChange(cb) { this.listeners.audioChange.push(cb); }
  onPauseChange(cb) { this.listeners.pauseChange.push(cb); }
  onAdStateChange(cb) { this.listeners.adStateChange.push(cb); }
  onResize(cb) { this.listeners.resize.push(cb); }
}

/**
 * Lightweight 30s performance telemetry sampler per Playgama telemetry guide.
 */
export class PerformanceSampler {
  constructor(bridgeManager) {
    this.bridgeManager = bridgeManager;
    this.resetWindow();
    this.lastSendTime = performance.now();
  }

  resetWindow() {
    this.frameTimes = [];
    this.activeMs = 0;
    this.windowStart = performance.now();
    this.over50 = 0;
    this.over100 = 0;
    this.over250 = 0;
    this.over500 = 0;
    this.over1000 = 0;
    this.maxFrame = 0;
  }

  recordFrame(dtMs, isActiveGameplay) {
    if (!isActiveGameplay || dtMs <= 0) return;
    // Clamp background spikes (> 2000ms) only if tab woke up, wait: activeGameplay excludes hidden/paused
    this.frameTimes.push(dtMs);
    this.activeMs += dtMs;
    if (dtMs > this.maxFrame) this.maxFrame = dtMs;
    if (dtMs > 50) this.over50 += 1;
    if (dtMs > 100) this.over100 += 1;
    if (dtMs > 250) this.over250 += 1;
    if (dtMs > 500) this.over500 += 1;
    if (dtMs > 1000) this.over1000 += 1;

    const now = performance.now();
    if (now - this.windowStart >= 30000 && this.frameTimes.length >= 10) {
      this.flush(now);
    }
  }

  flush(now) {
    const sorted = this.frameTimes.slice().sort((a, b) => a - b);
    const len = sorted.length;
    const pct = (p) => sorted[Math.min(len - 1, Math.floor(p * (len - 1)))];
    const fpsObs = this.frameTimes.map((ms) => (ms > 0 ? Math.min(240, 1000 / ms) : 60)).sort((a, b) => a - b);
    const fpsAvg = this.activeMs > 0 ? Number(((len * 1000) / this.activeMs).toFixed(1)) : 60;
    const fpsP10 = Number(fpsObs[Math.floor(0.1 * (fpsObs.length - 1))].toFixed(1));

    this.bridgeManager.sendAnalytics('performance_sample', {
      target_fps: 60,
      window_ms: Math.round(now - this.windowStart),
      active_ms: Math.round(this.activeMs),
      frame_count: len,
      fps_avg: fpsAvg,
      fps_p10: fpsP10,
      frame_time_p50_ms: Number(pct(0.5).toFixed(1)),
      frame_time_p95_ms: Number(pct(0.95).toFixed(1)),
      frame_time_p99_ms: Number(pct(0.99).toFixed(1)),
      frame_time_max_ms: Number(this.maxFrame.toFixed(1)),
      frames_over_50ms: this.over50,
      frames_over_100ms: this.over100,
      frames_over_250ms: this.over250,
      frames_over_500ms: this.over500,
      frames_over_1000ms: this.over1000,
      game_version: GAME_VERSION,
    });

    this.resetWindow();
  }
}
