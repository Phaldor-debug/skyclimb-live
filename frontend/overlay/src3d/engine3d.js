import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { createSkyDome, getZoneState } from './theme.js';
import { curveUniforms } from './curvedWorld.js';
import { PfpTextureCache } from './textures.js';
import { TrackSystem, WORLD_SCALE } from './track.js';
import { RunnerMascot3D } from './runner.js';
import { ParticlePool3D } from './particles3d.js';
import { ImpactDirector } from './impactDirector.js';
import { ViewerRacerSwarm } from './viewerRacers.js';

export class SkyClimb3DEngine {
  constructor(webglCanvas, hudCanvas, avatarCache, audioEngine, options = {}) {
    this.webglCanvas = webglCanvas;
    this.hudCanvas = hudCanvas;
    this.hudCtx = hudCanvas.getContext('2d');
    this.avatars = avatarCache;
    this.audio = audioEngine;
    this.isPreview = Boolean(options.isPreview);
    this.is3D = true;

    this.W = 1080;
    this.H = 1920;
    this.SAFE = { left: 36, right: 888, top: 215, bottom: 1320 };

    const { clamp, lerp, graphemeTruncate } = window.SkyClimbUtils;
    const { EgoPersona } = window.SkyClimbI18n;
    this.clamp = clamp;
    this.lerp = lerp;
    this.graphemeTruncate = graphemeTruncate;

    this.hudDpr = this.isPreview ? 0.5 : 1.0;
    this.hudCanvas.width = Math.round(this.W * this.hudDpr);
    this.hudCanvas.height = Math.round(this.H * this.hudDpr);

    this.config = {
      tower_height_meters: 100,
      checkpoint_interval: 25,
      uninterrupted_climb_seconds: 55,
      base_rose_drop_min: 2.0,
      base_rose_drop_max: 15.0,
      max_boulders_on_screen: 25,
      max_comment_blocks: 2,
      comment_cooldown_sec: 8,
      sound_volume: 0.85,
      sfx_volume: 0.85,
      music_volume: 0.35,
      ambient_music: false,
      muted: false,
      show_safe_zone: false,
      fx_quality: 'high',
      photosensitive_safe: true,
      auto_fps_guard: true,
      like_turbo_per_like: 1.4,
      combo_window_sec: 2.5,
      boss_pierces_shield: true,
      cta_text: '💬 YAZ=YARIŞA KATIL • 🌹 DÜŞÜR • 🍩 ROKET • 🌌 BOSS',
      stream_title: 'SABOTAJ PARKURU',
      streamer_name: 'Yayıncı',
      language: 'tr',
      pfp_safe_mode: false,
      ego_voice_blips: true,
      ego_chattiness: 1.0,
      idle_hazards_enabled: true,
      team_mode: { enabled: false },
      theme_override: 'auto',
    };

    this.towerLevel = 1;
    this.worldSeed = 20261126;
    this.resetEpoch = 0;
    this.checkpointMeters = 0;
    this.highestMeters = 0;
    this.paused = false;
    this.isSimulation = true;
    this.pinnedRival = '';
    this.lastFall = null;
    this.scars = [];
    this.pendingScars = [];
    this.pendingHighlights = [];
    this.highlightSeq = 0;
    this.teamScores = { left: 0, right: 0 };

    this.saboteurs = [];
    this.saviors = [];
    this.tugHistory = [];

    this.feverCharge = 0;
    this.feverMode = 'NORMAL';
    this.hyperLockTimer = 0;
    this.hyperCooldown = 0;
    this.comboCount = 0;
    this.comboTimer = 0;

    this.hitStopTimer = 0;
    this.trauma = 0;
    this.fovImpulse = 0;
    this.currentFov = 58;
    this.trackRoll = 0;
    this.trackRollTarget = 0;
    this.elapsed = 0;
    this.acc = 0;
    this.STEP = 1 / 120;
    this.lastViewerEventAt = 0;
    this.nextHazardIn = 11.0;

    this.hud = new window.SkyClimbHUD(this.W, this.H, this.SAFE, 118, 842);
    this.ego = new EgoPersona();

    this.frameTimes = [];
    this.fps = 60;
    this.frameMs = 16.6;
    this.p95Ms = 16.6;
    this.slowDuration = 0;
    this.bloomDegraded = false;
    this.rafId = null;
    this.lastTs = 0;
    this.onWinCallback = null;
    this._lastWonLevel = 0;
    this._projVec = new THREE.Vector3();

    this._initThree();
  }

  _initThree() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.webglCanvas,
      antialias: false,
      alpha: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: 'high-performance',
    });

    // Detect software WebGL (SwiftShader/llvmpipe) to choose safe tier
    let isSoftware = false;
    try {
      const gl = this.renderer.getContext();
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        const rend = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
        if (/swiftshader|llvmpipe|software/i.test(rend)) isSoftware = true;
      }
    } catch (_e) {}

    this.qualityTier = this.isPreview ? 2 : isSoftware ? 2 : 0;
    this.useBloom = this.qualityTier === 0;
    const renderScale = this.isPreview ? 0.5 : this.qualityTier === 0 ? 1.0 : 0.85;
    this.renderer.setPixelRatio(renderScale);
    this.renderer.setSize(this.W, this.H, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.9;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = !this.isPreview;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this._reloadTimer = null;
    this.webglCanvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      if (!this._reloadTimer) {
        this._reloadTimer = setTimeout(() => window.location.reload(), 1500);
      }
    });
    this.webglCanvas.addEventListener('webglcontextrestored', () => {
      if (this._reloadTimer) {
        clearTimeout(this._reloadTimer);
        this._reloadTimer = null;
      }
      this._rebuildEnvironment();
    });

    this.scene = new THREE.Scene();
    this.fog = new THREE.FogExp2('#7dd3fc', 0.0028);
    this.scene.fog = this.fog;

    this._rebuildEnvironment();

    this.camera = new THREE.PerspectiveCamera(58, this.W / this.H, 0.3, 500);
    this.camera.position.set(0.55, 4.4, 11.4);

    this.skyDome = createSkyDome();
    this.scene.add(this.skyDome.mesh);

    // Balanced, high-contrast daylight lighting
    this.hemiLight = new THREE.HemisphereLight('#e0f2fe', '#94a3b8', 0.68);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#fffbeb', 1.25);
    this.sunLight.position.set(10, 18, 12);
    this.sunLight.castShadow = !this.isPreview;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 48;
    const d = 12;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.pfpCache = new PfpTextureCache(64);
    this.particles = new ParticlePool3D(this.scene);
    this.track = new TrackSystem(this.scene, this.pfpCache, this.particles);
    this.runner = new RunnerMascot3D(this.scene);
    this.racers = new ViewerRacerSwarm(this.scene, this.pfpCache);
    this.director = new ImpactDirector(this.scene, this.pfpCache, this.particles);
    this._racerWinAnnounced = false;

    // Optional half-res Bloom composer on Tier 0 only (skip in preview iframe to save OBS VRAM)
    this.composer = null;
    this.bloomPass = null;
    if (!this.isPreview && this.qualityTier === 0) {
      this.composer = new EffectComposer(this.renderer);
      this.composer.setSize(this.W, this.H);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(new THREE.Vector2(540, 960), 0.22, 0.3, 1.08);
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(new OutputPass());
    }

    this.pausedEventQueue = [];

    // Pre-compile all shaders to avoid first-gift stutter
    this.renderer.compile(this.scene, this.camera);
  }

  get meters() {
    return this.runner.meters;
  }

  start() {
    this.lastTs = performance.now();
    const tick = (now) => {
      const frameStart = performance.now();
      try {
        const rawDt = (now - this.lastTs) / 1000;
        this.lastTs = now;

        if (rawDt > 0.5) {
          // Recover cleanly after hidden-tab rAF throttling (never strip paused preview strikes)
          if (!this.paused) {
            this.director.resolveInstant(this);
          }
          this.acc = 0;
        } else {
          const clampedDt = this.clamp(rawDt, 0, 0.05);
          this.acc += clampedDt;
          while (this.acc >= this.STEP) {
            this._step(this.STEP);
            this.acc -= this.STEP;
          }
        }

        this.pfpCache.processUploads(1);
        this.render();

        if (this.audio && !this.isPreview) {
          this.audio.updateMusic(this.runner.meters, this.feverMode !== 'NORMAL', this.paused);
        }

        const dur = performance.now() - frameStart;
        this.frameTimes.push(dur);
        if (this.frameTimes.length > 60) this.frameTimes.shift();
        const safeDt = Math.max(0.001, Math.min(0.1, rawDt));
        this.fps = this.lerp(this.fps, Math.min(120, 1 / safeDt), 0.1);
        this.frameMs = dur;
        if (this.frameTimes.length >= 10) {
          const sorted = [...this.frameTimes].sort((a, b) => a - b);
          this.p95Ms = sorted[Math.floor(sorted.length * 0.95)];
        }

        if (this.config.auto_fps_guard && this.useBloom && !this.isPreview) {
          if (this.p95Ms > 20.8 || this.fps < 42) {
            this.slowDuration += safeDt;
            if (this.slowDuration > 3.0) {
              this.useBloom = false;
              this.bloomDegraded = true;
              this.slowDuration = 0;
            }
          } else {
            this.slowDuration = 0;
          }
        }
      } catch (err) {
        console.error('SkyClimb 3D frame error:', err);
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  addTrauma(amount) {
    this.trauma = Math.min(1, this.trauma + amount);
  }

  recordScar(scar) {
    this.pendingScars.push(scar);
    if (this.pendingScars.length > 12) this.pendingScars.shift();
    const band = Math.floor(scar.meters / 5);
    const idx = this.scars.findIndex((s) => Math.floor(s.meters / 5) === band);
    if (idx >= 0) {
      if (scar.lost_meters >= this.scars[idx].lost_meters) this.scars[idx] = scar;
    } else {
      this.scars.push(scar);
      if (this.scars.length > 12) {
        let oldestIdx = 0;
        for (let k = 1; k < this.scars.length; k++) {
          if ((this.scars[k].timestamp || 0) < (this.scars[oldestIdx].timestamp || 0)) oldestIdx = k;
        }
        this.scars.splice(oldestIdx, 1);
      }
    }
  }

  recordHighlight(kind, title, subtitle, score, actor, userId = '') {
    this.highlightSeq += 1;
    this.pendingHighlights.push({
      id: `${kind}_${Date.now().toString(36)}_${this.highlightSeq}`,
      kind,
      title,
      subtitle,
      score,
      meters: Number(this.runner.meters.toFixed(1)),
      actor: actor || '',
      user_id: userId || '',
      timestamp: Date.now() / 1000,
    });
    if (this.pendingHighlights.length > 12) this.pendingHighlights.shift();
  }

  getTelemetry() {
    return {
      fps: Number(this.fps.toFixed(1)),
      frame_ms: Number(this.frameMs.toFixed(2)),
      p95_ms: Number(this.p95Ms.toFixed(2)),
      active_boulders: this.director.activeStrike ? 1 : 0,
      active_particles: this.particles.activeCount,
      audio_state: this.audio ? this.audio.getStateLabel() : 'none',
      climber_state: this.runner.state,
      meters: Number(this.runner.meters.toFixed(1)),
      fever_charge: Number(this.feverCharge.toFixed(1)),
      combo: this.comboCount,
    };
  }

  consumeSyncExtras() {
    return {
      new_scars: this.pendingScars.splice(0, this.pendingScars.length),
      new_highlights: this.pendingHighlights.splice(0, this.pendingHighlights.length),
    };
  }

  _rebuildEnvironment() {
    if (!this.renderer || !this.scene) return;
    if (this.envRT) {
      this.envRT.dispose();
      this.envRT = null;
    }
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.55;
    pmrem.dispose();
  }

  applyConfig(cfg) {
    if (!cfg) return;
    const prevFx = this.config.fx_quality;
    const prevSafe = Boolean(this.config.pfp_safe_mode);
    Object.assign(this.config, cfg);
    if (cfg.fx_quality !== undefined && cfg.fx_quality !== prevFx) {
      this.bloomDegraded = false;
    }
    const nextSafe = Boolean(this.config.pfp_safe_mode);
    this.pfpCache.setSafeMode(nextSafe);
    if (nextSafe && !prevSafe) {
      this.track.resetScarTextures();
      this.racers.resetTextures();
      this.director.pfpMat.map = this.pfpCache.defaultTexture;
    }
    if (this.avatars && typeof this.avatars.setSafeMode === 'function') {
      this.avatars.setSafeMode(nextSafe);
    }
    this.useBloom =
      Boolean(this.composer) && !this.isPreview && !this.bloomDegraded && this.qualityTier === 0 && this.config.fx_quality === 'high';
    if (this.audio) this.audio.setConfig(this.config);
  }

  applySnapshot(snap) {
    if (!snap) return;
    const prevSeed = this.worldSeed;
    if (typeof snap.reset_epoch === 'number') this.resetEpoch = snap.reset_epoch;
    if (typeof snap.world_seed === 'number') this.worldSeed = snap.world_seed;
    if (typeof snap.tower_level === 'number') this.towerLevel = Math.max(1, snap.tower_level);
    this._lastWonLevel = Math.min(this._lastWonLevel, Math.max(0, this.towerLevel - 1));
    if (typeof snap.paused === 'boolean') this.paused = snap.paused;
    if (typeof snap.pinned_rival === 'string') this.pinnedRival = snap.pinned_rival;
    if (snap.last_fall !== undefined) this.lastFall = snap.last_fall;
    if (Array.isArray(snap.scars)) this.scars = snap.scars;
    if (snap.team_scores) this.teamScores = snap.team_scores;
    if (typeof snap.checkpoint_meters === 'number') this.checkpointMeters = snap.checkpoint_meters;
    if (typeof snap.highest_meters === 'number') this.highestMeters = snap.highest_meters;
    if (Array.isArray(snap.saboteurs)) this.saboteurs = snap.saboteurs;
    if (Array.isArray(snap.saviors)) this.saviors = snap.saviors;
    if (snap.adapter_status) this.isSimulation = snap.adapter_status.mode === 'mock';
    if (this.worldSeed !== prevSeed) {
      this.track.buildCourse(this.worldSeed, this.config.tower_height_meters || 100, this.config.checkpoint_interval || 25);
    }
    if (typeof snap.current_meters === 'number') {
      const clamped = this.clamp(snap.current_meters, 0, this.config.tower_height_meters);
      this.director.clearActiveStrikes();
      this.runner.reset(clamped, WORLD_SCALE);
      this.racers.resetCourse(clamped);
      this._racerWinAnnounced = false;
      this._syncSceneToMeters(0);
    }
  }

  applyModerationRedact(data) {
    if (!data) return;
    if (Array.isArray(data.saboteurs)) this.saboteurs = data.saboteurs;
    if (Array.isArray(data.saviors)) this.saviors = data.saviors;
    if (Array.isArray(data.scars)) this.scars = data.scars;
    if (data.last_fall !== undefined) this.lastFall = data.last_fall;
    if (typeof data.pinned_rival === 'string') this.pinnedRival = data.pinned_rival;

    if (data.action === 'unban' || data.action === 'unmute') {
      return;
    }

    const keys = data.keys || [];
    if (data.action === 'scrub_avatars') {
      this.pfpCache.clearAllNonDefault();
      this.track.resetScarTextures();
      this.racers.resetTextures();
      this.director.pfpMat.map = this.pfpCache.defaultTexture;
      return;
    }

    this.pfpCache.redactKeys(keys);
    this.director.redactKeys(keys);
    this.racers.redactKeys(keys);
    this.track.resetScarTextures();
    if (!keys.length) return;

    const keySet = new Set(keys.map((k) => String(k).toLowerCase()));
    const isMatch = (uid, name) =>
      (uid && keySet.has(String(uid).toLowerCase())) ||
      (name && keySet.has(String(name).toLowerCase()));

    this.hud.commentBlocks = this.hud.commentBlocks.filter((c) => !isMatch(c.seed, c.nickname));
    if (this.hud.activeBanner && isMatch(this.hud.activeBanner.seed, '')) {
      this.hud.activeBanner = null;
    }
    this.hud.bannerQueue = this.hud.bannerQueue.filter((b) => !isMatch(b.seed, ''));
    this.pendingScars = this.pendingScars.filter((s) => !isMatch(s.user_id, s.nickname));
    this.pendingHighlights = this.pendingHighlights.filter((h) => !isMatch(h.user_id, h.actor));
  }

  handleControlAction(data) {
    if (!data) return;
    const act = data.action;
    if (act === 'reset_round') {
      if (typeof data.reset_epoch === 'number') this.resetEpoch = data.reset_epoch;
      if (typeof data.world_seed === 'number') this.worldSeed = data.world_seed;
      this.resetRound();
    } else if (act === 'reset_session') {
      if (typeof data.reset_epoch === 'number') this.resetEpoch = data.reset_epoch;
      if (typeof data.world_seed === 'number') this.worldSeed = data.world_seed;
      this.resetSession();
    } else if (act === 'pause' || act === 'panic_freeze') {
      this.paused = true;
      if (act === 'panic_freeze') {
        this.director.clearActiveStrikes();
        this.pausedEventQueue.length = 0;
      }
    } else if (act === 'resume') {
      this.paused = false;
      if (this.pausedEventQueue.length > 0) {
        const queued = this.pausedEventQueue.splice(0, this.pausedEventQueue.length);
        for (let i = 0; i < queued.length; i++) this.enqueueEvent(queued[i]);
      }
    } else if (act === 'set_rival') {
      this.pinnedRival = data.text || '';
    } else if (act === 'clear_rival') {
      this.pinnedRival = '';
    } else if (act === 'jump_to') {
      const target = this.clamp(Number(data.value || 85), 0, this.config.tower_height_meters - 1);
      this.director.reset();
      this._lastWonLevel = Math.min(this._lastWonLevel, Math.max(0, this.towerLevel - 1));
      this.runner.reset(target, WORLD_SCALE);
      this.racers.resetCourse(target);
      this.checkpointMeters = Math.floor(target / this.config.checkpoint_interval) * this.config.checkpoint_interval;
      this._syncSceneToMeters(0);
    } else if (act === 'test_checkpoint') {
      const cp = this.config.checkpoint_interval;
      this.director.reset();
      this._lastWonLevel = Math.min(this._lastWonLevel, Math.max(0, this.towerLevel - 1));
      this.runner.reset(cp, WORLD_SCALE);
      this.racers.resetCourse(cp);
      this.checkpointMeters = cp;
      this._syncSceneToMeters(0);
      this.particles.burst(0, 1.5, -cp * WORLD_SCALE, '#10b981', 28);
      if (this.audio) this.audio.playCheckpoint();
    } else if (act === 'test_victory') {
      const target = Math.max(1, this.config.tower_height_meters - 1.5);
      this.director.reset();
      this._lastWonLevel = Math.min(this._lastWonLevel, Math.max(0, this.towerLevel - 1));
      this.runner.reset(target, WORLD_SCALE);
      this.racers.resetCourse(target);
      this._syncSceneToMeters(0);
    } else if (act === 'test_fever') {
      this.feverCharge = 100;
      this.feverMode = 'HYPER';
      this.hyperLockTimer = 6.0;
      this.hud.pushBanner('🔥 HYPER FEVER AKTİF!', '2.5x Süper Koşu Hızı!', '', 'fever', '#fbbf24', 2.4, 3);
      if (this.audio) this.audio.playFever();
    } else if (act === 'test_boss') {
      this.enqueueEvent({
        type: 'gift',
        event_id: `boss_${Date.now()}`,
        user_id: 'studio_boss',
        username: 'studyotest',
        nickname: 'Stüdyo Boss',
        gift_name: 'Galaxy',
        coins: 1000,
        count: 1,
        effect: 'earthquake_boss',
        power: 2.4,
      });
    } else if (act === 'sound_test') {
      if (this.audio) {
        const ctx = this.audio.unlock();
        if (ctx && ctx.state === 'suspended' && typeof ctx.resume === 'function') {
          ctx.resume().then(() => this.audio.playCheckpoint()).catch(() => {});
        } else {
          this.audio.playCheckpoint();
        }
      }
    }
  }

  resetRound() {
    this.checkpointMeters = 0;
    this.lastFall = null;
    this.feverCharge = 0;
    this.feverMode = 'NORMAL';
    this.hyperLockTimer = 0;
    this.hyperCooldown = 0;
    this.hitStopTimer = 0;
    this.trauma = 0;
    this.fovImpulse = 0;
    this.trackRoll = 0;
    this.trackRollTarget = 0;
    this.comboCount = 0;
    this.comboTimer = 0;
    this.pendingScars = [];
    this.pendingHighlights = [];
    this._lastWonLevel = Math.min(this._lastWonLevel, Math.max(0, this.towerLevel - 1));
    this._racerWinAnnounced = false;
    this.director.reset();
    this.particles.reset();
    this.track.buildCourse(this.worldSeed, this.config.tower_height_meters || 100, this.config.checkpoint_interval || 25);
    this.runner.reset(0, WORLD_SCALE);
    this.racers.resetCourse(0);
    this.hud.reset();
    this.ego.reset();
    this._syncSceneToMeters(0);
    this.hud.pushBanner('YENİ PARKUR BAŞLADI!', `Hedef: ${this.config.tower_height_meters}m Bitiş Kapısı 🏁`, '', 'round', '#00f0ff', 2.2, 2);
  }

  resetSession() {
    this.towerLevel = 1;
    this._lastWonLevel = 0;
    this.highestMeters = 0;
    this.saboteurs = [];
    this.saviors = [];
    this.scars = [];
    this.teamScores = { left: 0, right: 0 };
    this.tugHistory = [];
    this.resetRound();
  }

  _updateLocalLeaderboard(ev) {
    const coins = Math.max(1, ev.coins || 1) * Math.max(1, ev.count || 1);
    const isRescue = ev.effect === 'rescue_jetpack' || ev.effect === 'rescue_elevator';
    const list = isRescue ? this.saviors : this.saboteurs;
    let entry = list.find((item) => item.user_id === ev.user_id);
    if (!entry) {
      entry = {
        user_id: ev.user_id,
        username: ev.username,
        nickname: ev.nickname || ev.username,
        avatar_url: ev.avatar_url,
        total_coins: 0,
        action_count: 0,
      };
      list.push(entry);
    }
    entry.total_coins += coins;
    entry.action_count += Math.max(1, ev.count || 1);
    if (ev.avatar_url) entry.avatar_url = ev.avatar_url;
    list.sort((a, b) => b.total_coins - a.total_coins || b.action_count - a.action_count);
    if (list.length > 200) list.length = 200;
  }

  enqueueEvent(ev) {
    if (!ev) return;
    if (this.paused) {
      if (this.pausedEventQueue.length < 40) this.pausedEventQueue.push(ev);
      return;
    }
    this.lastViewerEventAt = this.elapsed;
    if (ev.user_id && ['gift', 'like', 'follow', 'share', 'comment'].includes(ev.type)) {
      this.racers.joinOrBoostViewer(ev, this.runner.meters);
    }

    if (ev.type === 'gift') {
      this._updateLocalLeaderboard(ev);
      const coins = Math.max(1, ev.coins || 1) * Math.max(1, ev.count || 1);
      const isRescue = ev.effect === 'rescue_jetpack' || ev.effect === 'rescue_elevator';
      this.tugHistory.push({ ts: this.elapsed, isSabotage: !isRescue, coins });
      if (this.tugHistory.length > 200) this.tugHistory.shift();
      if (this.config.team_mode && this.config.team_mode.enabled) {
        if (ev.team_side === 'left' || ev.team_side === 'right') {
          this.teamScores[ev.team_side] = (this.teamScores[ev.team_side] || 0) + coins * 5;
        }
      } else {
        this.teamScores[isRescue ? 'right' : 'left'] = (this.teamScores[isRescue ? 'right' : 'left'] || 0) + coins * 5;
      }

      const eff = ev.effect || 'sabotage_small';
      const isCelebrating = this.runner.state === 'CELEBRATE';
      if (eff === 'rescue_jetpack') {
        const savedNearStrike = !isCelebrating && Boolean(this.director.activeStrike && !this.director.activeStrike.contacted);
        this.director.grantShield(18.0, 24.0);
        if (!isCelebrating) {
          this.runner.triggerJetpack(4.2);
          this.runner.meters = Math.min(this.config.tower_height_meters, this.runner.meters + 5.0);
          this.fovImpulse = 10.0;
        }
        this.particles.burst(this.runner.root.position.x, 1.4, this.runner.root.position.z, '#fbbf24', 24);
        this.ego.reactToEvent('save', ev.nickname, this.config, this.audio);
        if (savedNearStrike) {
          this.hud.pushBanner('⚡ SON SANİYE KALKANI!', `${ev.nickname} kalkanı tam zamanında açtı!`, ev.avatar_url, ev.user_id, '#10b981', 2.5, 4);
          this.recordHighlight('clutch_save', 'SON SANİYE KALKAN KURTARIŞI 🚀', `${ev.nickname} ${Math.floor(this.runner.meters)}m'de kurtardı!`, 85, ev.nickname, ev.user_id);
        } else {
          this.hud.pushBanner(`${ev.nickname} KALKAN + ROKET! 🚀`, '18m Kalkan HP + Turbo aktif!', ev.avatar_url, ev.user_id, '#10b981', 2.3, 2);
        }
        if (this.audio) this.audio.playJetpack();
        return;
      }

      if (eff === 'rescue_elevator') {
        this.director.grantShield(12.0, 24.0);
        if (!isCelebrating) {
          this.director.cancelPendingPush();
          this.runner.triggerElevator(1.0);
          this.runner.meters = Math.min(this.config.tower_height_meters, this.runner.meters + 20.0);
          this.fovImpulse = 13.0;
        }
        this.particles.burst(this.runner.root.position.x, 1.5, this.runner.root.position.z, '#00f0ff', 28);
        this.ego.reactToEvent('save', ev.nickname, this.config, this.audio);
        this.hud.pushBanner(`${ev.nickname} HİPER PORTAL! 💎`, '+20m İleri Işınlanma + Kalkan!', ev.avatar_url, ev.user_id, '#00f0ff', 2.4, 3);
        if (this.audio) this.audio.playElevator();
        return;
      }

      // 100% Guaranteed Knockback Sabotage + Barrel Wave + Crowd Scatter!
      this.comboCount += 1;
      this.comboTimer = this.config.combo_window_sec || 2.5;
      const isBossGift = eff === 'earthquake_boss';
      this.track.spawnGiftBarrelWave(this.runner.meters, isBossGift ? 3 : 1, isBossGift);
      this.racers.scatterNear(this.runner.meters, 5.5, isBossGift ? 4.0 : 2.2, this.particles);
      this.director.scheduleSabotage(ev, this);
      return;
    }

    if (ev.type === 'like') {
      const add = Math.min(20, (ev.count || 1) * this.config.like_turbo_per_like);
      this.feverCharge = Math.min(100, this.feverCharge + add);
      if (this.config.team_mode && this.config.team_mode.enabled && (ev.team_side === 'left' || ev.team_side === 'right')) {
        this.teamScores[ev.team_side] = (this.teamScores[ev.team_side] || 0) + (ev.count || 1);
      }
      if (this.audio) this.audio.playLike(Math.floor(this.feverCharge / 10));
      return;
    }

    if (ev.type === 'follow' || ev.type === 'share') {
      this.director.grantShield(6.0, 24.0);
      this.feverCharge = Math.min(100, this.feverCharge + 10);
      const label = ev.type === 'share' ? 'PAYLAŞTI! 📢' : 'TAKİP ETTİ! ⭐';
      this.hud.pushBanner(`@${ev.nickname} ${label}`, '+6m Kalkan HP & Turbo Desteği!', ev.avatar_url, ev.user_id, '#38bdf8', 2.3, 3);
      if (this.audio) this.audio.playFollow();
      return;
    }

    if (ev.type === 'comment') {
      this.hud.addComment(ev, this.config, this.elapsed);
      if (this.audio) this.audio.playComment();
      if (ev.chat_action === 'community_push') {
        this.director.scheduleSabotage(
          {
            event_id: ev.event_id,
            user_id: ev.user_id,
            username: ev.username,
            nickname: ev.nickname,
            avatar_url: ev.avatar_url,
            effect: 'sabotage_small',
            power: 0.45,
            count: 1,
          },
          this
        );
      } else if (ev.chat_action === 'community_hop') {
        this.feverCharge = Math.min(100, this.feverCharge + 6);
        this.particles.burst(this.runner.root.position.x, 1.2, this.runner.root.position.z, '#38bdf8', 10);
      }
    } else if (ev.type === 'join') {
      this.ego.reactToEvent('join', ev.nickname || ev.username, this.config, this.audio);
    }
  }

  _step(dt) {
    if (this.paused) return;
    this.elapsed += dt;
    this.hud.update(dt);
    this.ego.update(dt, { meters: this.runner.meters }, this.config, this.audio);

    if (this.trauma > 0) this.trauma = Math.max(0, this.trauma - 2.2 * dt);
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.comboCount = 0;
    }

    // Autonomous 0-viewer obstacle so empty rooms look vibrant
    if (this.config.idle_hazards_enabled && this.runner.state !== 'CELEBRATE' && this.elapsed - this.lastViewerEventAt > 11.0) {
      this.nextHazardIn -= dt;
      if (this.nextHazardIn <= 0) {
        this.nextHazardIn = 10.0 + Math.random() * 4.0;
        this.director.scheduleSabotage(
          {
            event_id: `haz_${Math.floor(this.elapsed * 10)}`,
            user_id: 'parkur_engel',
            nickname: '⚡ PARKUR ENGELİ',
            isHazard: true,
            effect: 'sabotage_small',
            power: 0.4,
            count: 1,
          },
          this
        );
      }
    }

    if (this.hitStopTimer > 0) {
      this.hitStopTimer -= dt;
      this.particles.update(dt, this.elapsed);
      return;
    }

    if (this.hyperCooldown > 0) this.hyperCooldown = Math.max(0, this.hyperCooldown - dt);
    if (this.feverMode === 'HYPER') {
      this.hyperLockTimer -= dt;
      if (this.hyperLockTimer <= 0) {
        this.feverMode = 'TURBO';
        this.feverCharge = 55;
        this.hyperCooldown = 4.0;
      }
    } else {
      this.feverCharge = Math.max(0, this.feverCharge - 4.2 * dt);
      if (this.feverCharge >= 100 && this.hyperCooldown <= 0) {
        this.feverMode = 'HYPER';
        this.hyperLockTimer = 6.0;
        this.hud.pushBanner('🔥 HYPER NİTRO!', '2.5x Süper Koşu Hızı!', '', 'fever', '#fbbf24', 2.4, 3);
        if (this.audio) this.audio.playFever();
      } else if (this.feverCharge >= 35) {
        this.feverMode = 'TURBO';
      } else if (this.feverCharge < 28) {
        this.feverMode = 'NORMAL';
      }
    }

    const maxM = this.config.tower_height_meters || 100;
    const speedMult = this.feverMode === 'HYPER' ? 2.45 : this.feverMode === 'TURBO' ? 1.55 : 1.0;
    const baseSpeed = maxM / Math.max(30, this.config.uninterrupted_climb_seconds || 55);

    let aiAdvice = { targetLaneX: this.runner.laneX, shouldJump: false };
    let ground = { hasFloor: true, floorY: 0, isJumpPad: false };

    if (this.runner.state === 'CELEBRATE') {
      if (Math.random() < 0.25) {
        this.particles.confetti(this.runner.root.position.x, 4.0, this.runner.root.position.z - 2, 4);
      }
      if (this.runner.stateTimer <= 0) {
        this.towerLevel += 1;
        this.worldSeed = (this.worldSeed * 1664525 + 1013904223) >>> 0;
        this.checkpointMeters = 0;
        this.lastFall = null;
        this._racerWinAnnounced = false;
        this.director.reset();
        this.track.buildCourse(this.worldSeed, maxM, this.config.checkpoint_interval || 25);
        this.runner.reset(0, WORLD_SCALE);
        this.racers.resetCourse(0);
        this.hud.pushBanner(`PARKUR #${this.towerLevel} BAŞLADI!`, 'Yeni yarışa hazır ol! 🏃', '', 'lvl', '#00f0ff', 2.4, 3);
      }
    } else if (this.runner.state !== 'TUMBLE' && this.runner.state !== 'STUNNED') {
      const jetMult = this.runner.state === 'JETPACK' ? 2.35 : 1.0;
      const chillMult = this.runner.freezeTimer > 0 ? 0.55 : 1.0;
      const prevM = this.runner.meters;
      this.runner.meters = Math.min(maxM, this.runner.meters + baseSpeed * speedMult * jetMult * chillMult * dt);
      if (this.runner.meters > this.highestMeters) this.highestMeters = this.runner.meters;

      const cpInt = this.config.checkpoint_interval || 25;
      const nextCp = Math.floor(this.runner.meters / cpInt) * cpInt;
      if (nextCp > this.checkpointMeters && nextCp < maxM) {
        this.checkpointMeters = nextCp;
        this.particles.burst(0, 2.0, -nextCp * WORLD_SCALE, '#10b981', 26);
        this.director.spawnPopup(this.runner, `CHECKPOINT ${nextCp}m 🔒`, '#10b981', 32);
        if (this.audio) this.audio.playCheckpoint();
      }

      const isNearDanger = prevM >= maxM * 0.8;
      aiAdvice = this.track.getAIAdvice(this.runner.meters, this.runner.laneX, this.elapsed, isNearDanger ? 0.72 : 0.84);
      ground = this.track.sampleGround(this.runner.meters, this.runner.laneX);

      if (this.runner.state === 'WALK') {
        if (ground.fragileSeg && this.runner.y <= 0.15) {
          this.track.shatterGlass(ground.fragileSeg, this.particles);
          if (this.audio) this.audio.playHit('sabotage_small');
        }
        // Sky-gap void fall recovery
        if (this.runner.y < -2.3) {
          this.runner.meters = Math.max(this.checkpointMeters, this.runner.meters - 3.0);
          this.runner.y = 1.6;
          this.runner.vy = 4.5;
          this.runner.triggerObstacleHit(0.42);
          this.addTrauma(0.3);
          this.director.spawnPopup(this.runner, '😱 BOŞLUĞA DÜŞTÜ!', '#ff3b7f', 30);
          this.particles.burst(this.runner.laneX, 0.4, -this.runner.meters * WORLD_SCALE, '#ff3b7f', 18);
          if (this.audio) this.audio.playHit('sabotage_small');
        } else if (this.runner.obstacleInvuln <= 0) {
          const col = this.track.checkObstacleCollisions(this.runner.meters, this.runner.laneX, this.runner.y, this.elapsed);
          if (col.hit) {
            if (this.director.shieldHp > 0.1) {
              this.director.shieldHp = Math.max(0, this.director.shieldHp - col.pushMeters * 0.55);
              this.runner.shieldFlashTimer = 0.25;
              this.runner.obstacleInvuln = 0.85;
              this.director.spawnPopup(this.runner, '🛡️ KALKAN KORUDU!', '#38bdf8', 28);
              this.particles.burst(this.runner.laneX, this.runner.y + 1.2, -this.runner.meters * WORLD_SCALE, '#38bdf8', 16);
              if (this.audio) this.audio.playShieldDeflect();
            } else {
              this.runner.meters = Math.max(this.checkpointMeters, this.runner.meters - col.pushMeters);
              this.runner.triggerObstacleHit(0.46);
              this.addTrauma(0.36);
              const lbl =
                col.kind === 'barrel' ? '🛢️ VARİL ÇARPTI!' : col.kind === 'sweeper' ? '💥 SÜPÜRÜCÜ!' : '🔨 BALYOZ!';
              this.director.spawnPopup(this.runner, lbl, '#ff3b7f', 31);
              this.particles.burst(this.runner.laneX, this.runner.y + 1.0, -this.runner.meters * WORLD_SCALE, '#ff3b7f', 20);
              if (this.audio) this.audio.playHit('sabotage_small');
            }
          }
        }
      }

      if (this.runner.meters >= maxM - 0.05 && this.towerLevel > this._lastWonLevel) {
        this._lastWonLevel = this.towerLevel;
        this.runner.meters = maxM;
        this.runner.triggerCelebrate(4.8);
        this.particles.confetti(0, 4.2, -maxM * WORLD_SCALE, 60);
        this.ego.reactToEvent('victory', '', this.config, this.audio);
        this.recordHighlight('summit_win', `PARKUR #${this.towerLevel} ZAFERİ 🏆`, `${maxM}m bitiş kapısı geçildi!`, 100, this.saviors[0]?.nickname || '', this.saviors[0]?.user_id || '');
        if (this.audio) this.audio.playVictory();
        if (typeof this.onWinCallback === 'function') this.onWinCallback();
      }
    }

    const isDanger = this.runner.meters >= maxM * 0.8 && this.runner.state !== 'CELEBRATE';
    this.director.update(dt, this);
    const racerWinner = this.racers.update(dt, this.elapsed, this.track, this.runner.meters, baseSpeed, maxM, this.particles);
    if (racerWinner && !this._racerWinAnnounced && this.runner.state !== 'CELEBRATE') {
      this._racerWinAnnounced = true;
      this.hud.pushBanner(`🏆 ${racerWinner.nickname} ÖNDE BİTİRDİ!`, 'İzleyici EGO’yu geçti!', racerWinner.avatarUrl, racerWinner.userId, '#fbbf24', 2.4, 3);
    }

    const runnerEvents = this.runner.update(dt, this.elapsed, WORLD_SCALE, {
      shieldHp: this.director.shieldHp,
      shieldMaxHp: this.director.shieldMaxHp,
      speedMult,
      hasSpeech: Boolean(this.ego.activeBubble),
      isDanger,
      ground,
      shouldJump: aiAdvice.shouldJump,
      targetLaneX: aiAdvice.targetLaneX,
    });
    if (runnerEvents && runnerEvents.justStepped && this.audio) this.audio.playStep('metal');
    if (runnerEvents && runnerEvents.padLaunched && this.audio) this.audio.playCheckpoint();
    this.particles.update(dt, this.elapsed);
    this._syncSceneToMeters(dt);
  }

  _syncSceneToMeters(dt = 0) {
    const maxM = this.config.tower_height_meters || 100;
    const zoneState = getZoneState(this.runner.meters, this.config.theme_override, maxM);
    curveUniforms.uCurveOrigin.value.copy(this.runner.root.position);
    curveUniforms.uCurveBend.value = Math.sin(this.elapsed * 0.18) * 0.0007;

    this.track.update(
      this.runner.meters,
      this.checkpointMeters,
      maxM,
      this.config.checkpoint_interval || 25,
      zoneState,
      this.config.team_mode,
      this.scars,
      this.elapsed,
      dt
    );

    const { zone, nextZone, blend } = zoneState;
    this.skyDome.uniforms.uTopColor.value.copy(zone.skyTop).lerp(nextZone.skyTop, blend);
    this.skyDome.uniforms.uMidColor.value.copy(zone.skyMid).lerp(nextZone.skyMid, blend);
    this.skyDome.uniforms.uBotColor.value.copy(zone.skyBot).lerp(nextZone.skyBot, blend);
    this.fog.color.copy(zone.fog).lerp(nextZone.fog, blend);

    const targetFov =
      this.runner.state === 'JETPACK' || this.feverMode === 'HYPER' ? 70 : this.feverMode === 'TURBO' ? 63 : 58;
    if (dt > 0) {
      this.fovImpulse *= Math.pow(0.02, dt);
      this.currentFov = this.lerp(this.currentFov, targetFov + this.fovImpulse, Math.min(1, dt * 8));
      this.trackRollTarget *= Math.pow(0.05, dt);
      this.trackRoll = this.lerp(this.trackRoll, this.trackRollTarget, Math.min(1, dt * 10));
    } else {
      this.fovImpulse = 0;
      this.currentFov = targetFov;
      this.trackRoll = 0;
    }
    this.camera.fov = this.clamp(this.currentFov, 44, 80);
    this.camera.updateProjectionMatrix();

    const shake = dt > 0 ? this.trauma * this.trauma * 0.45 : 0;
    const sx = shake > 0 ? (Math.random() - 0.5) * shake : 0;
    const sy = shake > 0 ? (Math.random() - 0.5) * shake : 0;

    // Calibrated TikTok 9:16 Safe-Zone wide obstacle view (EGO feet ~1257px < 1320 chat limit)
    const rz = this.runner.root.position.z;
    const camX = this.runner.root.position.x * 0.35 + 0.55 + sx;
    const camY = 4.4 + sy;
    const camZ = rz + 11.4;
    this.camera.position.set(camX, camY, camZ);
    this.camera.lookAt(this.runner.root.position.x * 0.25 + 0.1, -0.5, rz - 13.0);
    this.camera.rotation.z += this.trackRoll;

    this.skyDome.mesh.position.copy(this.camera.position);
    this.sunLight.position.set(this.runner.root.position.x + 10, 18, rz + 10);
    this.sunLight.target.position.set(0, 0, rz - 8);
    this.sunLight.target.updateMatrixWorld();
  }

  render() {
    if (this.useBloom && this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    const ctx = this.hudCtx;
    ctx.setTransform(this.hudDpr, 0, 0, this.hudDpr, 0, 0);
    ctx.clearRect(0, 0, this.W, this.H);

    // Radial speedlines during Nitro / Jetpack
    if (this.feverMode !== 'NORMAL' || this.runner.state === 'JETPACK') {
      ctx.save();
      ctx.strokeStyle = this.runner.state === 'JETPACK' ? 'rgba(251, 191, 36, 0.25)' : 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 4;
      const cx = this.W * 0.46;
      const cy = this.H * 0.55;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const ang = (i * Math.PI * 2) / 16 + (this.elapsed * 2.2) % 0.4;
        const r1 = 420 + ((i * 73 + Math.floor(this.elapsed * 600)) % 140);
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.lineTo(cx + Math.cos(ang) * (r1 + 190), cy + Math.sin(ang) * (r1 + 190));
      }
      ctx.stroke();
      ctx.restore();
    }

    const maxM = this.config.tower_height_meters || 100;
    const zoneState = getZoneState(this.runner.meters, this.config.theme_override, maxM);
    const cutoff = this.elapsed - 45;
    let sabCoins = 0;
    let savCoins = 0;
    for (let i = 0; i < this.tugHistory.length; i++) {
      const it = this.tugHistory[i];
      if (it.ts < cutoff) continue;
      if (it.isSabotage) sabCoins += it.coins;
      else savCoins += it.coins;
    }
    const tugRatio = sabCoins + savCoins > 0 ? sabCoins / (sabCoins + savCoins) : 0.5;

    this.hud.render(
      ctx,
      {
        meters: this.runner.meters,
        highestMeters: this.highestMeters,
        checkpointMeters: this.checkpointMeters,
        towerLevel: this.towerLevel,
        config: this.config,
        biomeState: { idx: zoneState.idx, accent: zoneState.zone.accent },
        feverCharge: this.feverCharge,
        feverMode: this.feverMode,
        comboCount: this.comboCount,
        tugRatio,
        teamScores: this.teamScores,
        saboteurs: this.saboteurs,
        saviors: this.saviors,
        lastFall: this.lastFall,
        pinnedRival: this.pinnedRival,
        climberState: this.runner.state,
        celebrateTimer: this.runner.stateTimer,
        paused: this.paused,
        isSimulation: this.isSimulation,
        elapsed: this.elapsed,
        shieldHp: this.director.shieldHp,
        shieldMaxHp: this.director.shieldMaxHp,
        previewDropMeters: this.director.getPreviewDropMeters(),
        raceStandings: this.racers.getStandings(this.runner.meters, 'EGO'),
      },
      this.avatars
    );

    // Compact 2D Nameplates over closest visible 3D viewer racers
    const badges = this.racers.getProjectedBadges(this.camera, this.W, this.H, this.runner.meters);
    for (let i = 0; i < badges.length; i++) {
      const b = badges[i];
      const lbl = this.graphemeTruncate(b.name, 10);
      ctx.save();
      ctx.font = '800 13px Segoe UI, sans-serif';
      const tw = ctx.measureText(lbl).width + 16;
      ctx.fillStyle = b.boost ? 'rgba(6, 182, 212, 0.88)' : 'rgba(8, 12, 26, 0.72)';
      ctx.beginPath();
      ctx.roundRect(b.sx - tw / 2, b.sy - 12, tw, 22, 8);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lbl, b.sx, b.sy - 1);
      ctx.restore();
    }

    // 3D-projected Comic Speech Bubble above EGO's head
    if (this.ego.activeBubble && this.ego.activeBubble.text) {
      this.runner.getHeadWorldPos(this._projVec);
      this._projVec.project(this.camera);
      if (this._projVec.z < 1) {
        const sx = this.clamp((this._projVec.x * 0.5 + 0.5) * this.W, 200, 740);
        const sy = this.clamp((-this._projVec.y * 0.5 + 0.5) * this.H - 46, 470, 1180);
        this._drawSpeechBubble(ctx, sx, sy, this.ego.activeBubble);
      }
    }

    // 3D-projected Impact Popups
    for (let i = 0; i < this.director.popups.length; i++) {
      const p = this.director.popups[i];
      this._projVec.set(p.x, p.y, p.z).project(this.camera);
      if (this._projVec.z >= 1) continue;
      const sx = this.clamp((this._projVec.x * 0.5 + 0.5) * this.W, 200, 720);
      const sy = this.clamp((-this._projVec.y * 0.5 + 0.5) * this.H, 450, 1260);
      ctx.save();
      ctx.globalAlpha = this.clamp((p.life / p.maxLife) * 1.4, 0, 1);
      ctx.font = `900 ${p.size}px Segoe UI, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeStyle = '#050814';
      ctx.lineWidth = 7;
      ctx.strokeText(p.text, sx, sy);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, sx, sy);
      ctx.restore();
    }
  }

  _drawSpeechBubble(ctx, rawBx, by, bubble) {
    ctx.save();
    ctx.font = '900 22px Segoe UI, sans-serif';
    const tw = ctx.measureText(bubble.text).width;
    const bw = Math.min(360, Math.max(130, tw + 36));
    const bh = 48;
    const bx = this.clamp(rawBx, 120 + bw / 2, this.SAFE.right - 12 - bw / 2);

    ctx.globalAlpha = this.clamp(bubble.timer * 2.5, 0, 1);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#050814';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 16);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(bx - 9, by + bh / 2 - 2);
    ctx.lineTo(bx + 9, by + bh / 2 - 2);
    ctx.lineTo(bx, by + bh / 2 + 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bx - 8, by + bh / 2 - 5, 16, 6);

    ctx.fillStyle = '#050814';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(bubble.text, bx, by + 1, bw - 26);
    ctx.restore();
  }
}
