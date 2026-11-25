/**
 * Procedural Web Audio API synthesizer with:
 * - Per-sound cooldown (prevents gift-storm distortion)
 * - Per-sound polyphony cap (voice stealing)
 * - Master DynamicsCompressorNode brickwall limiter (-3dB, ratio 20)
 */
class SoundEngine {
  constructor() {
    const params = new URLSearchParams(window.location.search);
    this.forceMuted = params.get("muted") === "1";
    this.muted = this.forceMuted;
    this.volume = 0.8;

    this.ctx = null;
    this.masterGain = null;
    this.limiter = null;

    this.lastPlayed = new Map();
    this.activeVoices = new Map();
    this.maxVoicesPerSound = 5;
  }

  setConfig(volume, muted) {
    if (typeof volume === "number") {
      this.volume = Math.max(0, Math.min(1, volume));
    }
    this.muted = this.forceMuted || Boolean(muted);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.02
      );
    }
  }

  _ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();

        this.limiter = this.ctx.createDynamicsCompressor();
        this.limiter.threshold.setValueAtTime(-3, this.ctx.currentTime);
        this.limiter.knee.setValueAtTime(6, this.ctx.currentTime);
        this.limiter.ratio.setValueAtTime(20, this.ctx.currentTime);
        this.limiter.attack.setValueAtTime(0.002, this.ctx.currentTime);
        this.limiter.release.setValueAtTime(0.08, this.ctx.currentTime);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime);

        this.masterGain.connect(this.limiter);
        this.limiter.connect(this.ctx.destination);
      } catch (_err) {
        this.ctx = null;
        return null;
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _canPlay(key, cooldownMs) {
    if (this.muted) return false;
    const now = performance.now();
    const prev = this.lastPlayed.get(key) || 0;
    if (now - prev < cooldownMs) return false;
    this.lastPlayed.set(key, now);

    const active = this.activeVoices.get(key) || 0;
    if (active >= this.maxVoicesPerSound) return false;
    return true;
  }

  _trackVoice(key, durationSec) {
    this.activeVoices.set(key, (this.activeVoices.get(key) || 0) + 1);
    setTimeout(() => {
      const cur = this.activeVoices.get(key) || 0;
      this.activeVoices.set(key, Math.max(0, cur - 1));
    }, durationSec * 1000 + 30);
  }

  _tone(key, { type = "sine", f1 = 440, f2 = 440, dur = 0.12, gain = 0.25, cooldown = 90 }) {
    if (!this._canPlay(key, cooldown)) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, now);
    if (f2 !== f1) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, f2), now + dur);
    }
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(gain, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.02);
    this._trackVoice(key, dur);
  }

  playStep() {
    this._tone("step", { type: "triangle", f1: 310, f2: 390, dur: 0.06, gain: 0.08, cooldown: 220 });
  }

  playLike() {
    this._tone("like", { type: "sine", f1: 680, f2: 980, dur: 0.1, gain: 0.14, cooldown: 120 });
  }

  playComment() {
    this._tone("comment", { type: "triangle", f1: 520, f2: 640, dur: 0.09, gain: 0.12, cooldown: 160 });
  }

  playBoulderLaunch() {
    this._tone("launch", { type: "sawtooth", f1: 280, f2: 140, dur: 0.11, gain: 0.12, cooldown: 85 });
  }

  playHit() {
    this._tone("hit_sub", { type: "sawtooth", f1: 160, f2: 48, dur: 0.28, gain: 0.4, cooldown: 110 });
    this._tone("hit_slide", { type: "square", f1: 520, f2: 110, dur: 0.35, gain: 0.18, cooldown: 110 });
  }

  playShieldDeflect() {
    this._tone("deflect", { type: "sine", f1: 880, f2: 1420, dur: 0.14, gain: 0.22, cooldown: 80 });
  }

  playJetpack() {
    this._tone("jetpack", { type: "sawtooth", f1: 180, f2: 620, dur: 0.38, gain: 0.26, cooldown: 250 });
  }

  playElevator() {
    this._tone("elev1", { type: "triangle", f1: 440, f2: 880, dur: 0.26, gain: 0.25, cooldown: 250 });
    this._tone("elev2", { type: "sine", f1: 660, f2: 1320, dur: 0.3, gain: 0.22, cooldown: 250 });
  }

  playEarthquake() {
    this._tone("quake", { type: "sawtooth", f1: 95, f2: 42, dur: 0.65, gain: 0.45, cooldown: 350 });
  }

  playCheckpoint() {
    if (!this._canPlay("cp", 500)) return;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      setTimeout(() => {
        this._tone(`cp_${i}`, { type: "triangle", f1: freq, f2: freq * 1.02, dur: 0.18, gain: 0.2, cooldown: 50 });
      }, i * 75);
    });
  }

  playVictory() {
    if (!this._canPlay("win", 1000)) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      setTimeout(() => {
        this._tone(`win_${i}`, { type: "triangle", f1: freq, f2: freq, dur: 0.26, gain: 0.25, cooldown: 40 });
      }, i * 95);
    });
  }

  playHeartbeat() {
    this._tone("hb", { type: "sine", f1: 85, f2: 52, dur: 0.14, gain: 0.16, cooldown: 550 });
  }
}

window.SkyClimbAudio = SoundEngine;
