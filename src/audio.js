/**
 * Procedural Web Audio API sound engine with zero external assets.
 * Respects both user mute toggle and platform audio/pause/visibility states.
 */
const PENTATONIC_FREQS = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  1046.5, // C6
  1174.66,// D6
  1318.51,// E6
  1567.98,// G6
  1760.0, // A6
  2093.0, // C7
];

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientGain = null;
    this.ambientOscs = [];
    this.userMuted = false;
    this.platformAudioEnabled = true;
    this.platformPaused = false;
    this.adActive = false;
    this.pageHidden = typeof document !== 'undefined' ? document.hidden : false;
    this.ambientStarted = false;
  }

  get isEffectivelyMuted() {
    return (
      this.userMuted ||
      !this.platformAudioEnabled ||
      this.platformPaused ||
      this.adActive ||
      this.pageHidden
    );
  }

  ensureContext() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isEffectivelyMuted ? 0 : 0.7;
      this.masterGain.connect(this.ctx.destination);
      return true;
    } catch {
      return false;
    }
  }

  unlock() {
    if (!this.ensureContext()) return;
    if (this.ctx.state === 'suspended' && !this.isEffectivelyMuted) {
      this.ctx.resume().catch(() => {});
    }
    this.startAmbientPad();
    this.syncAudioState();
  }

  startAmbientPad() {
    if (this.ambientStarted || !this.ctx || !this.masterGain) return;
    this.ambientStarted = true;
    try {
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = 0.032;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;

      this.ambientGain.connect(filter);
      filter.connect(this.masterGain);

      // Gentle cosmic Cmaj9 drone pad
      const freqs = [130.81, 196.0, 246.94, 293.66];
      for (const f of freqs) {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = f;
        osc.connect(this.ambientGain);
        osc.start();
        this.ambientOscs.push(osc);
      }
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  syncAudioState() {
    if (!this.ctx || !this.masterGain) return;
    const muted = this.isEffectivelyMuted;
    const now = this.ctx.currentTime;
    try {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.7, now, 0.03);
      if (muted && this.ctx.state === 'running') {
        setTimeout(() => {
          if (this.isEffectivelyMuted && this.ctx && this.ctx.state === 'running') {
            this.ctx.suspend().catch(() => {});
          }
        }, 80);
      } else if (!muted && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    } catch {
      // Safe fallback
    }
  }

  setUserMuted(muted) {
    this.userMuted = Boolean(muted);
    this.syncAudioState();
  }

  setPlatformAudioEnabled(enabled) {
    this.platformAudioEnabled = Boolean(enabled);
    this.syncAudioState();
  }

  setPlatformPaused(paused) {
    this.platformPaused = Boolean(paused);
    this.syncAudioState();
  }

  setAdActive(active) {
    this.adActive = Boolean(active);
    this.syncAudioState();
  }

  setPageHidden(hidden) {
    this.pageHidden = Boolean(hidden);
    this.syncAudioState();
  }

  playClick() {
    if (this.isEffectivelyMuted || !this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.045);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  playConnect(comboIndex) {
    if (this.isEffectivelyMuted || !this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const freq = PENTATONIC_FREQS[Math.min(comboIndex, PENTATONIC_FREQS.length - 1)];

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 1.5, now);

    const harmGain = this.ctx.createGain();
    harmGain.gain.value = 0.22;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(gain);
    harmonic.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.26);
    harmonic.stop(now + 0.26);
  }

  playWarp() {
    if (this.isEffectivelyMuted || !this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(1080, now + 0.18);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.23);
  }

  playUndo() {
    if (this.isEffectivelyMuted || !this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.14);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  playError() {
    if (this.isEffectivelyMuted || !this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.setValueAtTime(110, now + 0.07);

    filter.type = 'lowpass';
    filter.frequency.value = 420;

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  playWin() {
    if (this.isEffectivelyMuted || !this.ensureContext()) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.075;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === notes.length - 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.16, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.44);
    });
  }
}
