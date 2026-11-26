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
import { ParticlePool3D } from './particles3d.js';
import { CrowdRacerSystem } from './crowdRacers.js';
import { AICommentator } from './commentator.js';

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
    this.clamp = clamp;
    this.lerp = lerp;
    this.graphemeTruncate = graphemeTruncate;

    this.hudDpr = this.isPreview ? 0.5 : 1.0;
    this.hudCanvas.width = Math.round(this.W * this.hudDpr);
    this.hudCanvas.height = Math.round(this.H * this.hudDpr);

    this.config = {
      tower_height_meters: 450,
      checkpoint_interval: 90,
      uninterrupted_climb_seconds: 90,
      crowd_size: 100,
      entry_mode: 'comment_or_coin',
      min_entry_coins: 1,
      commentator_enabled: true,
      commentator_tts_enabled: true,
      commentator_volume: 0.95,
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
      cta_text: '💬 YAZ=KATIL • 🪙 JETON=ROKET & ZAFER • 🏆 İLK 10 CANLI',
      stream_title: 'BÜYÜK PARKUR YARIŞI',
      streamer_name: 'Yayıncı',
      language: 'tr',
      pfp_safe_mode: false,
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
    this.winners = [];
    this.tugHistory = [];

    this.raceState = 'RACE'; // RACE | CELEBRATE
    this.celebrateTimer = 0;
    this.currentWinner = null;
    this._finalSprintAnnounced = false;

    this.feverCharge = 0;
    this.feverMode = 'NORMAL';
    this.hyperLockTimer = 0;
    this.hyperCooldown = 0;
    this.comboCount = 0;
    this.comboTimer = 0;

    this.trauma = 0;
    this.fovImpulse = 0;
    this.currentFov = 52;
    this.camFocusM = 0;
    this.camFocusX = 0;
    this.elapsed = 0;
    this.acc = 0;
    this.STEP = 1 / 60;

    this.hud = new window.SkyClimbHUD(this.W, this.H, this.SAFE, 100, 860);
    this.commentator = new AICommentator({
      forceMuted: this.isPreview || Boolean(this.audio && this.audio.forceMuted),
    });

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
    this.commentator.onRaceStart(this.towerLevel, this.crowd.activeCount, 0);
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
    this.renderer.toneMappingExposure = 0.92;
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
    this.fog = new THREE.FogExp2('#7dd3fc', 0.0021);
    this.scene.fog = this.fog;

    this._rebuildEnvironment();

    this.camera = new THREE.PerspectiveCamera(52, this.W / this.H, 0.5, 650);
    this.camera.position.set(0, 16.5, 24.5);

    this.skyDome = createSkyDome();
    this.scene.add(this.skyDome.mesh);

    this.hemiLight = new THREE.HemisphereLight('#e0f2fe', '#64748b', 0.72);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#fffbeb', 1.3);
    this.sunLight.position.set(16, 28, 18);
    this.sunLight.castShadow = !this.isPreview;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 95;
    const d = 28;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.pfpCache = new PfpTextureCache(64);
    this.particles = new ParticlePool3D(this.scene);
    this.track = new TrackSystem(this.scene, this.pfpCache, this.particles);
    this.crowd = new CrowdRacerSystem(this.scene, this.pfpCache, this.config.crowd_size || 100);

    this.composer = null;
    this.bloomPass = null;
    if (!this.isPreview && this.qualityTier === 0) {
      this.composer = new EffectComposer(this.renderer);
      this.composer.setSize(this.W, this.H);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(new THREE.Vector2(540, 960), 0.2, 0.3, 1.1);
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(new OutputPass());
    }

    this.pausedEventQueue = [];
    this.renderer.compile(this.scene, this.camera);
    this._syncSceneToMeters(0);
  }

  get meters() {
    const leader = this.crowd ? this.crowd.getLeader() : null;
    return leader ? leader.meters : 0;
  }

  set meters(val) {
    const target = Number(val || 0);
    const leader = this.crowd ? this.crowd.getLeader() : null;
    if (leader) {
      leader.meters = target;
      leader.progressAnchorM = target;
    }
  }

  start() {
    this.lastTs = performance.now();
    const tick = (now) => {
      const frameStart = performance.now();
      try {
        const rawDt = (now - this.lastTs) / 1000;
        this.lastTs = now;

        if (rawDt > 0.5) {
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
          this.audio.updateMusic(this.meters, this.feverMode !== 'NORMAL', this.paused);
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

  recordHighlight(kind, title, subtitle, score, actor, userId = '') {
    this.highlightSeq += 1;
    this.pendingHighlights.push({
      id: `${kind}_${Date.now().toString(36)}_${this.highlightSeq}`,
      kind,
      title,
      subtitle,
      score,
      meters: Number(this.meters.toFixed(1)),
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
      active_boulders: this.track.boulders.filter((b) => b.active).length,
      active_particles: this.particles.activeCount,
      audio_state: this.audio ? this.audio.getStateLabel() : 'none',
      climber_state: this.raceState,
      meters: Number(this.meters.toFixed(1)),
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
    this.scene.environmentIntensity = 0.58;
    pmrem.dispose();
  }

  applyConfig(cfg) {
    if (!cfg) return;
    const prevFx = this.config.fx_quality;
    const prevSafe = Boolean(this.config.pfp_safe_mode);
    const prevMaxM = this.config.tower_height_meters;
    const prevCp = this.config.checkpoint_interval;
    Object.assign(this.config, cfg);
    if (cfg.fx_quality !== undefined && cfg.fx_quality !== prevFx) {
      this.bloomDegraded = false;
    }
    if (cfg.crowd_size !== undefined && this.crowd) {
      this.crowd.setCrowdSize(cfg.crowd_size);
    }
    if (this.track && (this.config.tower_height_meters !== prevMaxM || this.config.checkpoint_interval !== prevCp)) {
      this.track.buildCourse(
        this.worldSeed,
        this.config.tower_height_meters || 450,
        this.config.checkpoint_interval || 90
      );
    }
    const nextSafe = Boolean(this.config.pfp_safe_mode);
    this.pfpCache.setSafeMode(nextSafe);
    if (nextSafe && !prevSafe) {
      this.track.resetScarTextures();
    }
    if (this.avatars && typeof this.avatars.setSafeMode === 'function') {
      this.avatars.setSafeMode(nextSafe);
    }
    this.useBloom =
      Boolean(this.composer) && !this.isPreview && !this.bloomDegraded && this.qualityTier === 0 && this.config.fx_quality === 'high';
    if (this.audio) this.audio.setConfig(this.config);
    if (this.commentator) this.commentator.setConfig(this.config);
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
    if (Array.isArray(snap.winners)) this.winners = snap.winners;
    if (snap.adapter_status) this.isSimulation = snap.adapter_status.mode === 'mock';
    if (this.worldSeed !== prevSeed) {
      this.track.buildCourse(
        this.worldSeed,
        this.config.tower_height_meters || 450,
        this.config.checkpoint_interval || 90
      );
    }
    if (typeof snap.current_meters === 'number' && Math.abs(snap.current_meters - this.meters) > 12) {
      const maxM = this.config.tower_height_meters || 450;
      if (snap.current_meters >= maxM - 0.2) {
        this._lastWonLevel = Math.max(this._lastWonLevel, this.towerLevel);
      }
      const clamped = this.clamp(snap.current_meters, 0, Math.max(0, maxM - 7));
      this.crowd.resetCourse(clamped, maxM);
      this.camFocusM = Math.max(0, clamped - 6);
      this._syncSceneToMeters(0);
    }
  }

  applyModerationRedact(data) {
    if (!data) return;
    if (Array.isArray(data.saboteurs)) this.saboteurs = data.saboteurs;
    if (Array.isArray(data.saviors)) this.saviors = data.saviors;
    if (Array.isArray(data.scars)) this.scars = data.scars;
    if (Array.isArray(data.winners)) this.winners = data.winners;
    if (data.last_fall !== undefined) this.lastFall = data.last_fall;
    if (typeof data.pinned_rival === 'string') this.pinnedRival = data.pinned_rival;

    if (data.action === 'unban' || data.action === 'unmute') return;
    const keys = data.keys || [];
    if (data.action === 'scrub_avatars') {
      this.pfpCache.clearAllNonDefault();
      this.track.resetScarTextures();
      return;
    }
    this.pfpCache.redactKeys(keys);
    this.track.resetScarTextures();
    if (!keys.length) return;

    const keySet = new Set(keys.map((k) => String(k).toLowerCase()));
    const isMatch = (uid, name) =>
      (uid && keySet.has(String(uid).toLowerCase())) || (name && keySet.has(String(name).toLowerCase()));

    this.hud.commentBlocks = this.hud.commentBlocks.filter((c) => !isMatch(c.seed, c.nickname));
    if (this.hud.activeBanner && isMatch(this.hud.activeBanner.seed, '')) {
      this.hud.activeBanner = null;
    }
    this.hud.bannerQueue = this.hud.bannerQueue.filter((b) => !isMatch(b.seed, ''));
    for (let i = 0; i < this.crowd.racers.length; i++) {
      const r = this.crowd.racers[i];
      if (isMatch(r.userId, r.nickname) || isMatch(r.username, '')) {
        r.nickname = `Yarışçı_${r.slot + 1}`;
        r.avatarUrl = '';
      }
    }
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
      if (act === 'panic_freeze') this.pausedEventQueue.length = 0;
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
      const maxM = this.config.tower_height_meters || 450;
      const target = this.clamp(Number(data.value || maxM * 0.78), 0, maxM - 2);
      this._lastWonLevel = Math.min(this._lastWonLevel, Math.max(0, this.towerLevel - 1));
      this.raceState = 'RACE';
      this.crowd.resetCourse(target, maxM);
      this.camFocusM = Math.max(0, target - 6);
      this.checkpointMeters = Math.floor(target / (this.config.checkpoint_interval || 90)) * (this.config.checkpoint_interval || 90);
      this._syncSceneToMeters(0);
    } else if (act === 'test_checkpoint') {
      const cp = this.config.checkpoint_interval || 90;
      const maxM = this.config.tower_height_meters || 450;
      this.raceState = 'RACE';
      this.crowd.resetCourse(cp, maxM);
      this.camFocusM = Math.max(0, cp - 6);
      this.checkpointMeters = cp;
      this._syncSceneToMeters(0);
      this.particles.burst(0, 2.0, -cp * WORLD_SCALE, '#10b981', 30);
      if (this.audio) this.audio.playCheckpoint();
    } else if (act === 'test_victory') {
      const maxM = this.config.tower_height_meters || 450;
      const target = Math.max(10, maxM - 8.5);
      this._lastWonLevel = Math.min(this._lastWonLevel, Math.max(0, this.towerLevel - 1));
      this.raceState = 'RACE';
      this.crowd.resetCourse(target, maxM);
      this.camFocusM = Math.max(0, target - 6);
      this._syncSceneToMeters(0);
    } else if (act === 'test_fever') {
      this.feverCharge = 100;
      this.feverMode = 'HYPER';
      this.hyperLockTimer = 6.0;
      this.hud.pushBanner('🔥 HYPER NİTRO!', 'Tüm parkurda 1.8x süper hız!', '', 'fever', '#fbbf24', 2.4, 3);
      if (this.audio) this.audio.playFever();
    } else if (act === 'test_boss') {
      this.enqueueEvent({
        type: 'gift',
        event_id: `boss_${Date.now()}`,
        user_id: 'studio_boss',
        username: 'studyotest',
        nickname: 'Stüdyo Şampiyonu',
        gift_name: 'Hand Hearts',
        coins: 100,
        count: 1,
        effect: 'earthquake_boss',
        power: 2.0,
      });
    } else if (act === 'test_commentator') {
      this.commentator.testSpeak(this.elapsed);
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
    const maxM = this.config.tower_height_meters || 450;
    const cpInt = this.config.checkpoint_interval || 90;
    this.checkpointMeters = 0;
    this.lastFall = null;
    this.raceState = 'RACE';
    this.celebrateTimer = 0;
    this.currentWinner = null;
    this._finalSprintAnnounced = false;
    this.feverCharge = 0;
    this.feverMode = 'NORMAL';
    this.hyperLockTimer = 0;
    this.hyperCooldown = 0;
    this.trauma = 0;
    this.fovImpulse = 0;
    this.comboCount = 0;
    this.comboTimer = 0;
    this.camFocusM = 0;
    this.camFocusX = 0;
    this.pendingScars = [];
    this.pendingHighlights = [];
    this._lastWonLevel = Math.min(this._lastWonLevel, Math.max(0, this.towerLevel - 1));
    this.particles.reset();
    this.track.buildCourse(this.worldSeed, maxM, cpInt);
    this.crowd.resetCourse(0);
    this.hud.reset();
    this._syncSceneToMeters(0);
    this.hud.pushBanner(`YARIŞ #${this.towerLevel} BAŞLADI!`, `${this.crowd.activeCount} Yarışçı • Hedef ${maxM}m 🏁`, '', 'round', '#22d3ee', 2.4, 2);
    this.commentator.onRaceStart(this.towerLevel, this.crowd.activeCount, this.elapsed);
  }

  resetSession() {
    this.towerLevel = 1;
    this._lastWonLevel = 0;
    this.highestMeters = 0;
    this.saboteurs = [];
    this.saviors = [];
    this.winners = [];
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

  _recordLocalWinner(winner) {
    if (!winner) return 1;
    const key = (winner.userId || winner.username || winner.nickname).toLowerCase();
    let entry = this.winners.find(
      (w) => (w.user_id || w.username || w.nickname || '').toLowerCase() === key
    );
    if (!entry) {
      entry = {
        user_id: winner.userId || key,
        username: winner.username || winner.nickname || key,
        nickname: winner.nickname || winner.username || key,
        avatar_url: winner.avatarUrl || '',
        wins: 1,
        total_coins: Math.round(winner.coinsSpent || 0),
      };
      this.winners.push(entry);
    } else {
      entry.wins = (entry.wins || 1) + 1;
      entry.total_coins = Math.max(entry.total_coins || 0, Math.round(winner.coinsSpent || 0));
    }
    this.winners.sort((a, b) => (b.wins || 0) - (a.wins || 0) || (b.total_coins || 0) - (a.total_coins || 0));
    if (this.winners.length > 12) this.winners.length = 12;
    return entry.wins;
  }

  enqueueEvent(ev) {
    if (!ev) return;
    if (this.paused) {
      if (this.pausedEventQueue.length < 40) this.pausedEventQueue.push(ev);
      return;
    }

    const joinRes = ev.user_id
      ? this.crowd.joinOrBoostViewer(ev, 0, {
          entryMode: this.config.entry_mode || 'comment_or_coin',
          minEntryCoins: this.config.min_entry_coins || 1,
        })
      : { accepted: false };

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

      this.comboCount += 1;
      this.comboTimer = this.config.combo_window_sec || 2.5;
      this.feverCharge = Math.min(100, this.feverCharge + Math.min(25, coins * 1.5));

      const rankNow = joinRes.racer ? joinRes.racer.rank : 1;
      const tier = joinRes.tier || 1;
      if (tier >= 3) {
        this.fovImpulse = 7.0;
        this.addTrauma(0.35);
        this.track.spawnGiftBarrelWave(this.meters, 3, true);
        this.crowd.scatterNear(this.meters, 7.5, 2.8);
        this.hud.pushBanner(
          `🚀 ${ev.nickname} (${coins}🪙)`,
          `Kalkan + Süper Roket! #${rankNow}. sıraya uçtu!`,
          ev.avatar_url,
          ev.user_id,
          '#fbbf24',
          2.6,
          4
        );
        if (this.audio) this.audio.playJetpack();
      } else {
        this.track.spawnGiftBarrelWave(this.meters, 1, false);
        this.hud.pushBanner(
          `🪙 ${ev.nickname} +TURBO!`,
          `+${coins} Jeton desteğiyle #${rankNow}. sırada!`,
          ev.avatar_url,
          ev.user_id,
          '#22d3ee',
          2.1,
          2
        );
        if (this.audio) this.audio.playLike(8);
      }

      this.commentator.onCoinSurge(ev.nickname, coins, rankNow, tier, this.elapsed);
      return;
    }

    if (ev.type === 'like') {
      const add = Math.min(16, (ev.count || 1) * (this.config.like_turbo_per_like || 1.4));
      this.feverCharge = Math.min(100, this.feverCharge + add);
      if (this.audio) this.audio.playLike(Math.floor(this.feverCharge / 10));
      return;
    }

    if (ev.type === 'follow' || ev.type === 'share') {
      this.feverCharge = Math.min(100, this.feverCharge + 10);
      const label = ev.type === 'share' ? 'PAYLAŞTI! 📢' : 'TAKİP ETTİ! ⭐';
      this.hud.pushBanner(`@${ev.nickname} ${label}`, 'Yarışa Turbo Desteği!', ev.avatar_url, ev.user_id, '#38bdf8', 2.2, 2);
      if (this.audio) this.audio.playFollow();
      return;
    }

    if (ev.type === 'comment') {
      this.hud.addComment(ev, this.config, this.elapsed);
      if (this.audio) this.audio.playComment();
      if (joinRes.accepted && joinRes.joinedNew) {
        this.commentator.onNewChallenger(ev.nickname || ev.username, this.elapsed);
      }
      if (ev.chat_action === 'community_push') {
        this.track.spawnGiftBarrelWave(this.meters, 2, false);
      } else if (ev.chat_action === 'community_hop') {
        this.feverCharge = Math.min(100, this.feverCharge + 5);
      }
    }
  }

  _step(dt) {
    if (this.paused) return;
    this.elapsed += dt;
    this.hud.update(dt);
    this.commentator.update(dt, this.elapsed);

    if (this.trauma > 0) this.trauma = Math.max(0, this.trauma - 2.2 * dt);
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.comboCount = 0;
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
      this.feverCharge = Math.max(0, this.feverCharge - 3.6 * dt);
      if (this.feverCharge >= 100 && this.hyperCooldown <= 0) {
        this.feverMode = 'HYPER';
        this.hyperLockTimer = 6.0;
        this.hud.pushBanner('🔥 HYPER NİTRO!', 'Tüm kalabalığa Süper Hız!', '', 'fever', '#fbbf24', 2.3, 3);
        if (this.audio) this.audio.playFever();
      } else if (this.feverCharge >= 35) {
        this.feverMode = 'TURBO';
      } else if (this.feverCharge < 28) {
        this.feverMode = 'NORMAL';
      }
    }

    const maxM = this.config.tower_height_meters || 450;
    const cpInt = this.config.checkpoint_interval || 90;

    if (this.raceState === 'CELEBRATE') {
      this.celebrateTimer -= dt;
      const w = this.currentWinner || this.crowd.getLeader();
      if (w && Math.random() < 0.35) {
        this.particles.confetti(w.laneX, 4.5, -w.meters * WORLD_SCALE - 2, 5);
      }
      if (this.celebrateTimer <= 0) {
        this.towerLevel += 1;
        this.worldSeed = (this.worldSeed * 1664525 + 1013904223) >>> 0;
        this.resetRound();
      }
      this.particles.update(dt, this.elapsed);
      this._syncSceneToMeters(dt);
      return;
    }

    const speedMult = this.feverMode === 'HYPER' ? 1.75 : this.feverMode === 'TURBO' ? 1.3 : 1.0;
    const baseSpeed = maxM / Math.max(30, this.config.uninterrupted_climb_seconds || 90);

    const res = this.crowd.update(dt, this.elapsed, this.track, baseSpeed, maxM, this.particles, speedMult);
    const leader = res.leader;

    if (leader) {
      if (leader.meters > this.highestMeters) this.highestMeters = leader.meters;
      const nextCp = Math.floor(leader.meters / cpInt) * cpInt;
      if (nextCp > this.checkpointMeters && nextCp < maxM) {
        this.checkpointMeters = nextCp;
        this.particles.burst(0, 2.5, -nextCp * WORLD_SCALE, '#10b981', 30);
        if (this.audio) this.audio.playCheckpoint();
      }
      if (!this._finalSprintAnnounced && leader.meters >= maxM - 75 && maxM >= 120) {
        this._finalSprintAnnounced = true;
        this.commentator.onFinalSprint(leader.nickname, maxM - leader.meters, this.elapsed);
      }
    }

    if (res.leadChange) {
      this.commentator.onLeadChange(res.leadChange.nickname, res.leadChange.meters, this.elapsed);
    }
    if (res.wipeouts >= 2) {
      this.commentator.onMassWipeout(res.wipeouts, res.wipeoutKind, this.elapsed);
    }

    if (res.winner && this.towerLevel > this._lastWonLevel) {
      this._lastWonLevel = this.towerLevel;
      this.raceState = 'CELEBRATE';
      this.celebrateTimer = 5.5;
      this.currentWinner = res.winner;
      const winCount = this._recordLocalWinner(res.winner);
      this.particles.confetti(0, 5.5, -maxM * WORLD_SCALE, 75);
      this.recordHighlight(
        'summit_win',
        `YARIŞ #${this.towerLevel} ŞAMPİYONU: ${res.winner.nickname} 🏆`,
        `${maxM}m parkuru ${winCount}. kez kazandı!`,
        100,
        res.winner.nickname,
        res.winner.userId
      );
      this.commentator.onWinner(res.winner.nickname, winCount, this.elapsed);
      if (this.audio) this.audio.playVictory();
      if (typeof this.onWinCallback === 'function') this.onWinCallback(res.winner);
    }

    this.particles.update(dt, this.elapsed);
    this._syncSceneToMeters(dt);
  }

  _syncSceneToMeters(dt = 0) {
    const maxM = this.config.tower_height_meters || 450;
    const leader = this.crowd.getLeader();
    const targetM = leader ? leader.meters : 0;
    const targetX = leader ? leader.laneX : 0;

    if (dt > 0) {
      this.camFocusM = this.lerp(this.camFocusM, Math.max(0, targetM - 6.0), Math.min(1, dt * 4.5));
      this.camFocusX = this.lerp(this.camFocusX, targetX * 0.22, Math.min(1, dt * 3.0));
    } else {
      this.camFocusM = Math.max(0, targetM - 6.0);
      this.camFocusX = targetX * 0.22;
    }

    const zoneState = getZoneState(targetM, this.config.theme_override, maxM);
    const focusZ = -this.camFocusM * WORLD_SCALE;
    curveUniforms.uCurveOrigin.value.set(0, 0, focusZ);
    curveUniforms.uCurveBend.value = Math.sin(this.elapsed * 0.14) * 0.00022;

    this.track.update(
      this.camFocusM,
      this.checkpointMeters,
      maxM,
      this.config.checkpoint_interval || 90,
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

    const targetFov = this.feverMode === 'HYPER' ? 56 : this.feverMode === 'TURBO' ? 54 : 52;
    if (dt > 0) {
      this.fovImpulse *= Math.pow(0.02, dt);
      this.currentFov = this.lerp(this.currentFov, targetFov + this.fovImpulse, Math.min(1, dt * 8));
    } else {
      this.fovImpulse = 0;
      this.currentFov = targetFov;
    }
    this.camera.fov = this.clamp(this.currentFov, 44, 72);
    this.camera.updateProjectionMatrix();

    const shake = dt > 0 ? this.trauma * this.trauma * 0.45 : 0;
    const sx = shake > 0 ? (Math.random() - 0.5) * shake : 0;
    const sy = shake > 0 ? (Math.random() - 0.5) * shake : 0;

    // Elevated semi-bird's-eye broadcast stadium angle showing 30-60+ racers & obstacles ahead
    this.camera.position.set(this.camFocusX + sx, 16.8 + sy, focusZ + 27.5);
    this.camera.lookAt(this.camFocusX * 0.4, 0.5, focusZ - 11.5);

    this.skyDome.mesh.position.copy(this.camera.position);
    this.sunLight.position.set(this.camFocusX + 16, 28, focusZ + 12);
    this.sunLight.target.position.set(0, 0, focusZ - 14);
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

    if (this.feverMode !== 'NORMAL') {
      ctx.save();
      ctx.strokeStyle = this.feverMode === 'HYPER' ? 'rgba(251, 191, 36, 0.22)' : 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = 4;
      const cx = this.W * 0.44;
      const cy = this.H * 0.55;
      ctx.beginPath();
      for (let i = 0; i < 14; i++) {
        const ang = (i * Math.PI * 2) / 14 + (this.elapsed * 2.2) % 0.4;
        const r1 = 420 + ((i * 73 + Math.floor(this.elapsed * 600)) % 140);
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.lineTo(cx + Math.cos(ang) * (r1 + 180), cy + Math.sin(ang) * (r1 + 180));
      }
      ctx.stroke();
      ctx.restore();
    }

    const maxM = this.config.tower_height_meters || 450;
    const leader = this.crowd.getLeader();
    const standings = this.crowd.getTopStandings(10);
    const zoneState = getZoneState(leader ? leader.meters : 0, this.config.theme_override, maxM);

    // Compact 2D Nameplates over Top-5 & active coin viewers on track
    const badges = this.crowd.getProjectedBadges(this.camera, this.W, this.H, 6);
    for (let i = 0; i < badges.length; i++) {
      const b = badges[i];
      const lbl = `${b.isLeader ? '👑 ' : `#${b.rank} `}${this.graphemeTruncate(b.name, 10)}`;
      ctx.save();
      ctx.font = b.isLeader ? '900 14px Segoe UI, sans-serif' : '800 12px Segoe UI, sans-serif';
      const tw = ctx.measureText(lbl).width + 16;
      ctx.fillStyle = b.isLeader
        ? 'rgba(245, 158, 11, 0.92)'
        : b.boost
        ? 'rgba(6, 182, 212, 0.88)'
        : 'rgba(8, 12, 26, 0.74)';
      ctx.beginPath();
      ctx.roundRect(b.sx - tw / 2, b.sy - 12, tw, 22, 8);
      ctx.fill();
      ctx.fillStyle = b.isLeader ? '#050814' : '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lbl, b.sx, b.sy - 1);
      ctx.restore();
    }

    this.hud.render(
      ctx,
      {
        meters: leader ? leader.meters : 0,
        highestMeters: this.highestMeters,
        checkpointMeters: this.checkpointMeters,
        towerLevel: this.towerLevel,
        config: this.config,
        biomeState: { idx: zoneState.idx, accent: zoneState.zone.accent },
        feverCharge: this.feverCharge,
        feverMode: this.feverMode,
        comboCount: this.comboCount,
        crowdCount: this.crowd.activeCount,
        saboteurs: this.saboteurs,
        saviors: this.saviors,
        winners: this.winners,
        raceStandings: standings,
        runnerUpMeters: standings[1] ? standings[1].meters : 0,
        leader,
        winner: this.currentWinner,
        commentator: this.commentator.getDisplayState(),
        lastFall: this.lastFall,
        pinnedRival: this.pinnedRival,
        climberState: this.raceState,
        celebrateTimer: this.celebrateTimer,
        paused: this.paused,
        isSimulation: this.isSimulation,
        elapsed: this.elapsed,
      },
      this.avatars
    );
  }
}
