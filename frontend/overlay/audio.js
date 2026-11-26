/**
 * SkyClimb V2 Web Audio Synthesizer
 * - Pre-baked White, Pink (7-pole), and Brown noise buffers
 * - Graph: sfxBus + musicBus -> duckGain -> glue Compressor -> WaveShaper soft-clip -> masterGain
 * - Context-time scheduling (no setTimeout arpeggio drift) & source.onended voice tracking
 * - Optional 4-layer procedural ambient arcade pulse scaling with altitude & Fever
 */
class SoundEngine {
  constructor(options = {}) {
    const params = new URLSearchParams(window.location.search);
    this.forceMuted = options.forceMuted !== undefined ? Boolean(options.forceMuted) : params.get("muted") === "1";
    this.muted = this.forceMuted;
    this.sfxVolume = 0.85;
    this.musicVolume = 0.35;
    this.ambientMusic = false;

    this.ctx = null;
    this.sfxBus = null;
    this.musicBus = null;
    this.duckGain = null;
    this.masterGain = null;
    this.noiseBuffers = null;

    this.lastPlayed = new Map();
    this.activeVoices = new Map();
    this.maxVoicesPerSound = 6;

    // Procedural music scheduler state
    this.musicNextNoteTime = 0;
    this.musicStep = 0;
  }

  getStateLabel() {
    if (this.muted) return "muted";
    if (!this.ctx) return "locked";
    return this.ctx.state;
  }

  setConfig(cfg = {}) {
    const vol = typeof cfg.sfx_volume === "number" ? cfg.sfx_volume : cfg.sound_volume;
    if (typeof vol === "number") {
      this.sfxVolume = Math.max(0, Math.min(1, vol));
    }
    if (typeof cfg.music_volume === "number") {
      this.musicVolume = Math.max(0, Math.min(1, cfg.music_volume));
    }
    if (typeof cfg.ambient_music === "boolean") {
      this.ambientMusic = cfg.ambient_music;
    }
    this.muted = this.forceMuted || Boolean(cfg.muted);

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 1.0, now, 0.02);
      if (this.sfxBus) this.sfxBus.gain.setTargetAtTime(this.sfxVolume, now, 0.02);
      if (this.musicBus) {
        this.musicBus.gain.setTargetAtTime(this.ambientMusic ? this.musicVolume : 0, now, 0.04);
      }
    }
  }

  unlock() {
    return this._ensureCtx(true);
  }

  _ensureCtx(allowWhenMuted = false) {
    if (this.muted && !allowWhenMuted) return null;
    if (!this.ctx) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();

        this.sfxBus = this.ctx.createGain();
        this.sfxBus.gain.value = this.sfxVolume;

        this.musicBus = this.ctx.createGain();
        this.musicBus.gain.value = this.ambientMusic ? this.musicVolume : 0;

        this.duckGain = this.ctx.createGain();
        this.duckGain.gain.value = 1.0;

        const glue = this.ctx.createDynamicsCompressor();
        glue.threshold.value = -14;
        glue.knee.value = 8;
        glue.ratio.value = 4;
        glue.attack.value = 0.003;
        glue.release.value = 0.12;

        // Soft clipper WaveShaper (tanh curve)
        const shaper = this.ctx.createWaveShaper();
        const curve = new Float32Array(256);
        for (let i = 0; i < 256; i++) {
          const x = (i * 2) / 255 - 1;
          curve[i] = Math.tanh(x * 1.4);
        }
        shaper.curve = curve;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 1.0;

        this.musicBus.connect(this.duckGain);
        this.duckGain.connect(glue);
        this.sfxBus.connect(glue);
        glue.connect(shaper);
        shaper.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);

        this.noiseBuffers = this._buildNoiseBuffers(this.ctx);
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

  _buildNoiseBuffers(ctx) {
    const len = ctx.sampleRate * 2;
    const white = ctx.createBuffer(1, len, ctx.sampleRate);
    const pink = ctx.createBuffer(1, len, ctx.sampleRate);
    const brown = ctx.createBuffer(1, len, ctx.sampleRate);

    const wData = white.getChannelData(0);
    const pData = pink.getChannelData(0);
    const bData = brown.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    let lastOut = 0;
    for (let i = 0; i < len; i++) {
      const r = Math.random() * 2 - 1;
      wData[i] = r;

      b0 = 0.99886 * b0 + r * 0.0555179;
      b1 = 0.99332 * b1 + r * 0.0750759;
      b2 = 0.96900 * b2 + r * 0.1538520;
      b3 = 0.86650 * b3 + r * 0.3104856;
      b4 = 0.55000 * b4 + r * 0.5329522;
      b5 = -0.7616 * b5 - r * 0.0168980;
      pData[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + r * 0.5362) * 0.11;
      b6 = r * 0.115926;

      lastOut = (lastOut + 0.02 * r) / 1.02;
      bData[i] = lastOut * 3.5;
    }
    return { white, pink, brown };
  }

  _canPlay(key, cooldownMs) {
    if (this.muted) return false;
    const ctx = this._ensureCtx(false);
    if (!ctx || ctx.state !== "running") return false;

    const nowMs = performance.now();
    const prev = this.lastPlayed.get(key) || 0;
    if (nowMs - prev < cooldownMs) return false;
    if ((this.activeVoices.get(key) || 0) >= this.maxVoicesPerSound) return false;
    this.lastPlayed.set(key, nowMs);
    return true;
  }

  _bindVoice(key, node) {
    this.activeVoices.set(key, (this.activeVoices.get(key) || 0) + 1);
    node.onended = () => {
      const cur = this.activeVoices.get(key) || 0;
      this.activeVoices.set(key, Math.max(0, cur - 1));
    };
  }

  _osc(key, { type = "sine", f1 = 440, f2 = 440, dur = 0.12, gain = 0.22, delay = 0, bus = null }) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    const jitter = 1 + (Math.random() - 0.5) * 0.03;
    osc.frequency.setValueAtTime(Math.max(25, f1 * jitter), t0);
    if (f2 !== f1) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(25, f2 * jitter), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(bus || this.sfxBus);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
    this._bindVoice(key, osc);
  }

  _noise(key, { color = "pink", filterType = "bandpass", freq = 1000, q = 1.2, dur = 0.14, gain = 0.2, delay = 0 }) {
    const ctx = this.ctx;
    if (!ctx || !this.noiseBuffers) return;
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffers[color] || this.noiseBuffers.pink;
    const filt = ctx.createBiquadFilter();
    filt.type = filterType;
    filt.frequency.setValueAtTime(freq, t0);
    filt.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.sfxBus);
    src.start(t0, Math.random() * 0.8, dur + 0.02);
    this._bindVoice(key, src);
  }

  _duckMusic(dip = 0.35, recoverSec = 0.45) {
    if (!this.ctx || !this.duckGain) return;
    const now = this.ctx.currentTime;
    this.duckGain.gain.cancelScheduledValues(now);
    this.duckGain.gain.setTargetAtTime(dip, now, 0.015);
    this.duckGain.gain.setTargetAtTime(1.0, now + 0.08, recoverSec);
  }

  playStep(surface = "metal") {
    if (!this._canPlay("step", 110)) return;
    const map = {
      metal: { f1: 520, f2: 340, nfreq: 2100 },
      concrete: { f1: 240, f2: 140, nfreq: 1200 },
      wet: { f1: 420, f2: 680, nfreq: 3200 },
      crystal: { f1: 960, f2: 1320, nfreq: 4200 },
    };
    const p = map[surface] || map.metal;
    this._osc("step", { type: "triangle", f1: p.f1, f2: p.f2, dur: 0.045, gain: 0.07 });
    this._noise("step", { color: "white", filterType: "bandpass", freq: p.nfreq, q: 2.5, dur: 0.035, gain: 0.06 });
  }

  playLand(surface = "metal", vLand = 500) {
    if (!this._canPlay("land", 90)) return;
    const weight = Math.min(1.5, Math.max(0.5, vLand / 650));
    this._osc("land", { type: "sine", f1: 150 * weight, f2: 68, dur: 0.09, gain: 0.13 * weight });
    this._noise("land", {
      color: "pink",
      filterType: "lowpass",
      freq: surface === "crystal" ? 2600 : 1100,
      dur: 0.08,
      gain: 0.1 * weight,
    });
  }

  playJump() {
    if (!this._canPlay("jump", 120)) return;
    this._osc("jump", { type: "triangle", f1: 280, f2: 520, dur: 0.09, gain: 0.09 });
  }

  playSpring() {
    if (!this._canPlay("spring", 180)) return;
    this._osc("spring", { type: "sine", f1: 320, f2: 1120, dur: 0.24, gain: 0.24 });
    this._osc("spring", { type: "triangle", f1: 480, f2: 1420, dur: 0.2, gain: 0.14, delay: 0.03 });
  }

  playCrumble() {
    if (!this._canPlay("crumble", 160)) return;
    this._noise("crumble", { color: "brown", filterType: "bandpass", freq: 450, q: 0.8, dur: 0.26, gain: 0.25 });
  }

  playLike(comboPitch = 0) {
    if (!this._canPlay("like", 80)) return;
    const base = 660 * Math.pow(2, Math.min(12, comboPitch) / 12);
    this._osc("like", { type: "sine", f1: base, f2: base * 1.4, dur: 0.11, gain: 0.13 });
  }

  playComment() {
    if (!this._canPlay("comment", 150)) return;
    this._osc("comment", { type: "triangle", f1: 540, f2: 720, dur: 0.08, gain: 0.11 });
  }

  playFollow() {
    if (!this._canPlay("follow", 250)) return;
    this._osc("follow", { type: "sine", f1: 587, f2: 880, dur: 0.18, gain: 0.18 });
  }

  playTelegraph(kind = "sabotage_small") {
    if (!this._canPlay("telegraph", 110)) return;
    const isBoss = kind === "earthquake_boss";
    this._osc("telegraph", {
      type: isBoss ? "sawtooth" : "triangle",
      f1: isBoss ? 220 : 420,
      f2: isBoss ? 680 : 840,
      dur: isBoss ? 0.42 : 0.22,
      gain: isBoss ? 0.2 : 0.1,
    });
  }

  playHit(kind = "sabotage_small") {
    if (!this._canPlay("hit", 95)) return;
    this._duckMusic(0.3, 0.4);
    const isBoss = kind === "earthquake_boss";
    this._osc("hit", { type: "sine", f1: isBoss ? 110 : 140, f2: 38, dur: isBoss ? 0.45 : 0.28, gain: 0.42 });
    this._osc("hit", { type: "sawtooth", f1: 380, f2: 95, dur: 0.26, gain: 0.22 });
    this._noise("hit", { color: "white", filterType: "highpass", freq: 950, dur: 0.16, gain: 0.24 });
  }

  playWallBounce() {
    if (!this._canPlay("wall", 100)) return;
    this._osc("wall", { type: "square", f1: 210, f2: 110, dur: 0.08, gain: 0.14 });
  }

  playShieldDeflect() {
    if (!this._canPlay("deflect", 80)) return;
    this._osc("deflect", { type: "sine", f1: 920, f2: 1580, dur: 0.16, gain: 0.22 });
    this._osc("deflect", { type: "triangle", f1: 1380, f2: 2100, dur: 0.12, gain: 0.12 });
  }

  playJetpack() {
    if (!this._canPlay("jetpack", 220)) return;
    this._osc("jetpack", { type: "sawtooth", f1: 180, f2: 640, dur: 0.36, gain: 0.22 });
    this._noise("jetpack", { color: "pink", filterType: "bandpass", freq: 900, dur: 0.42, gain: 0.25 });
  }

  playElevator() {
    if (!this._canPlay("elev", 220)) return;
    [440, 554.37, 659.25, 880].forEach((f, i) => {
      this._osc("elev", { type: "triangle", f1: f, f2: f * 1.04, dur: 0.22, gain: 0.17, delay: i * 0.055 });
    });
  }

  playEarthquake() {
    if (!this._canPlay("quake", 350)) return;
    this._duckMusic(0.2, 0.7);
    this._osc("quake", { type: "sawtooth", f1: 88, f2: 36, dur: 0.7, gain: 0.42 });
    this._noise("quake", { color: "brown", filterType: "lowpass", freq: 280, dur: 0.75, gain: 0.4 });
  }

  playThunder() {
    if (!this._canPlay("thunder", 1800)) return;
    this._noise("thunder", { color: "brown", filterType: "lowpass", freq: 220, dur: 0.9, gain: 0.28 });
  }

  playCheckpoint() {
    if (!this._canPlay("cp", 450)) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this._osc("cp", { type: "triangle", f1: f, f2: f, dur: 0.18, gain: 0.18, delay: i * 0.065 });
    });
  }

  playFever() {
    if (!this._canPlay("fever", 800)) return;
    [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
      this._osc("fever", { type: "sawtooth", f1: f, f2: f * 1.03, dur: 0.2, gain: 0.16, delay: i * 0.055 });
    });
  }

  playVictory() {
    if (!this._canPlay("win", 1200)) return;
    this._duckMusic(0.2, 1.0);
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => {
      this._osc("win", { type: "triangle", f1: f, f2: f * 1.01, dur: 0.32, gain: 0.24, delay: i * 0.085 });
    });
  }

  playHeartbeat() {
    if (!this._canPlay("hb", 520)) return;
    // Audible 65Hz + 130Hz harmonic lub-dub even on phone speakers
    this._osc("hb", { type: "sine", f1: 72, f2: 48, dur: 0.11, gain: 0.22 });
    this._osc("hb", { type: "triangle", f1: 135, f2: 85, dur: 0.08, gain: 0.12 });
    this._osc("hb", { type: "sine", f1: 76, f2: 52, dur: 0.11, gain: 0.18, delay: 0.16 });
  }

  playVoiceBlip(mood = "normal") {
    if (!this._canPlay("blip", 220)) return;
    const base = mood === "panic" ? 560 : mood === "hype" ? 480 : mood === "smug" ? 360 : 420;
    for (let i = 0; i < 3; i++) {
      const f = base * (1 + ((i * 7) % 5) * 0.07);
      this._osc("blip", {
        type: "triangle",
        f1: f,
        f2: f * (mood === "panic" ? 1.15 : 0.94),
        dur: 0.048,
        gain: 0.11,
        delay: i * 0.055,
      });
    }
  }

  updateMusic(meters = 0, feverActive = false, paused = false) {
    if (!this.ambientMusic || this.muted || paused) return;
    const ctx = this._ensureCtx(false);
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime;
    if (this.musicNextNoteTime < now - 0.2) {
      this.musicNextNoteTime = now + 0.04;
    }

    const bpm = 96 + (Math.min(100, meters) / 100) * 34 + (feverActive ? 12 : 0);
    const sixteenth = 60 / bpm / 4;
    const scale = [130.81, 155.56, 174.61, 196.0, 233.08, 261.63];

    while (this.musicNextNoteTime < now + 0.12) {
      const step = this.musicStep % 16;
      const delay = Math.max(0, this.musicNextNoteTime - now);

      // Layer 1 (0m+): Deep Bass pulse on 8ths
      if (step % 2 === 0) {
        const note = scale[(step >> 1) % 4] * 0.5;
        this._osc("mus", {
          type: "triangle",
          f1: note,
          f2: note * 0.99,
          dur: sixteenth * 1.6,
          gain: 0.18,
          delay,
          bus: this.musicBus,
        });
      }

      // Layer 2 (25m+): Neon Arp
      if (meters >= 25 && (step % 2 === 1 || feverActive)) {
        const note = scale[(this.musicStep * 3) % scale.length] * 2;
        this._osc("mus", {
          type: "sine",
          f1: note,
          f2: note,
          dur: sixteenth * 0.9,
          gain: 0.08,
          delay,
          bus: this.musicBus,
        });
      }

      // Layer 3 (50m+): Crisp Hi-Hat
      if (meters >= 50 && step % 2 === 1) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffers.white;
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 6500;
        const g = ctx.createGain();
        const t0 = now + delay;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.07, t0 + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.045);
        src.connect(hp);
        hp.connect(g);
        g.connect(this.musicBus);
        src.start(t0, Math.random() * 0.5, 0.06);
      }

      // Layer 4 (75m+ or Fever): Punchy Kick on quarter notes
      if ((meters >= 75 || feverActive) && step % 4 === 0) {
        this._osc("mus", {
          type: "sine",
          f1: 120,
          f2: 42,
          dur: 0.14,
          gain: 0.28,
          delay,
          bus: this.musicBus,
        });
      }

      this.musicNextNoteTime += sixteenth;
      this.musicStep++;
    }
  }
}

window.SkyClimbAudio = SoundEngine;
