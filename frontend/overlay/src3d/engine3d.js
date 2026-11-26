import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { ZONES, buildEnvScene, createSkyDome, getZoneState } from './theme.js';
import { curveUniforms } from './curvedWorld.js';
import { PfpTextureCache } from './textures.js';
import { TrackSystem, WORLD_SCALE } from './track.js';
import { ParticlePool3D } from './particles3d.js';
import { CrowdRacerSystem } from './crowdRacers.js';
import { AICommentator } from './commentator.js';
import { GiftFxSystem } from './giftFx.js';

function smoothDamp(current, target, velObj, key, smoothTime, dt) {
  const st = Math.max(0.0001, smoothTime);
  const omega = 2 / st;
  const x = omega * dt;
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const change = current - target;
  const temp = (velObj[key] + omega * change) * dt;
  velObj[key] = (velObj[key] - omega * temp) * exp;
  return target + (change + temp) * exp;
}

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

    const params = typeof window !== 'undefined' && window.location ? new URLSearchParams(window.location.search) : null;
    this._qaSeed = params && params.get('seed') ? Number(params.get('seed')) : null;
    this._qaCrowd = params && params.get('crowd') ? Number(params.get('crowd')) : null;
    this._qaWarpTo = params && params.get('qa') === '1' && params.get('warpTo') ? Number(params.get('warpTo')) : null;
    this._qaFreeze = params && params.get('qa') === '1' && params.get('freeze') === '1';

    this.towerLevel = 1;
    this.worldSeed = this._qaSeed || 20261126;
    if (this._qaCrowd) this.config.crowd_size = this._qaCrowd;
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

    this.raceState = 'RACE';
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
    this.currentFov = 50;
    this.camFocusM = 0;
    this.camFocusX = 0;
    this._camVel = { m: 0, x: 0 };
    this._camZoom = 0;
    this._crownBeatTimer = 0;
    this._lastCrownBeatAt = -99;
    this._leaderY = 0;
    this._surgeCamTimer = 0;
    this._surgeUserId = '';
    this._plateSmooth = new Map();
    this.worldPopups = [];
    this._scratchCol = new THREE.Color();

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
    if (this._qaWarpTo && this._qaWarpTo > 0) {
      this._warpHeadlessly(this._qaWarpTo);
      if (this._qaFreeze) this.paused = true;
    } else {
      this.commentator.onRaceStart(this.towerLevel, this.crowd.activeCount, 0);
    }
  }

  _warpHeadlessly(targetMeters) {
    const dt = this.STEP;
    const clampedTarget = this.clamp(targetMeters, 1, (this.config.tower_height_meters || 450) - 2);
    for (let i = 0; i < 7500; i++) {
      this._step(dt);
      if (this.meters >= clampedTarget) break;
    }
    this.acc = 0;
    this.crowd.syncInstances(this.elapsed, 1.0, this.camFocusM);
    this._syncSceneToMeters(0);
  }

  _initThree() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.webglCanvas,
      antialias: true,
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
    const renderScale = this.isPreview ? 0.5 : this.qualityTier === 0 ? 1.0 : 0.9;
    this.renderer.setPixelRatio(renderScale);
    this.renderer.setSize(this.W, this.H, false);
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = !this.isPreview;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.info.autoReset = false;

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
    this.fog = new THREE.FogExp2('#7dd3fc', 0.0017);
    this.scene.fog = this.fog;

    this.envTargets = [];
    this._rebuildEnvironment();

    this.camera = new THREE.PerspectiveCamera(50, this.W / this.H, 0.5, 720);
    // Offset horizontal projection so track centerline sits right in SAFE center (x=462 instead of 540!)
    this.camera.setViewOffset(this.W, this.H, 78, 0, this.W, this.H);
    this.camera.position.set(0, 20.0, 88.0);
    this.camera.lookAt(0, 0.5, 42.9);

    this.skyDome = createSkyDome();
    this.scene.add(this.skyDome.mesh);

    this.hemiLight = new THREE.HemisphereLight('#e0f2fe', '#64748b', 0.65);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#fff4e0', 2.4);
    this.sunLight.position.set(16, 36, 22);
    this.sunLight.castShadow = !this.isPreview;
    const sSize = this.qualityTier === 0 ? 2048 : 1024;
    this.sunLight.shadow.mapSize.set(sSize, sSize);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 120;
    const d = 28;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Front rim light illuminating racers' shoulders & helmets cleanly from camera side
    this.rimLight = new THREE.DirectionalLight('#9fd8ff', 1.2);
    this.rimLight.position.set(-10, 12, 48);
    this.scene.add(this.rimLight);
    this.scene.add(this.rimLight.target);

    this.pfpCache = new PfpTextureCache(64);
    this.particles = new ParticlePool3D(this.scene);
    this.track = new TrackSystem(this.scene, this.pfpCache, this.particles);
    this.track.buildCourse(this.worldSeed, this.config.tower_height_meters || 450, this.config.checkpoint_interval || 90);
    this.crowd = new CrowdRacerSystem(this.scene, this.pfpCache, this.config.crowd_size || 100);
    this.crowd.deferSync = true;

    this.composer = null;
    this.bloomPass = null;
    if (!this.isPreview && this.qualityTier === 0) {
      const rt = new THREE.WebGLRenderTarget(this.W, this.H, {
        samples: 4,
        type: THREE.HalfFloatType,
      });
      this.composer = new EffectComposer(this.renderer, rt);
      this.composer.setSize(this.W, this.H);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(new THREE.Vector2(540, 960), 0.45, 0.4, 0.92);
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(new OutputPass());
    }

    this.pausedEventQueue = [];
    this.giftFx = new GiftFxSystem(this.scene);
    this.renderer.compile(this.scene, this.camera);
    this.crowd.syncInstances(0, 1.0, 0);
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
      leader.prevMeters = target;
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
    for (let i = 0; i < this.envTargets.length; i++) {
      if (this.envTargets[i]) this.envTargets[i].dispose();
    }
    this.envTargets.length = 0;

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    for (let i = 0; i < ZONES.length; i++) {
      const envScene = buildEnvScene(ZONES[i]);
      const rt = pmrem.fromScene(envScene, 0.02);
      this.envTargets.push(rt);
      envScene.traverse((obj) => {
        if (obj.isMesh) {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) obj.material.dispose();
        }
      });
    }
    pmrem.dispose();
    if (this.envTargets[0]) {
      this.scene.environment = this.envTargets[0].texture;
      this.scene.environmentIntensity = 0.72;
    }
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
    if (this._qaWarpTo) return;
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
    if (typeof snap.current_meters === 'number' && Math.abs(snap.current_meters - this.meters) > 14) {
      const maxM = this.config.tower_height_meters || 450;
      if (snap.current_meters >= maxM - 0.2) {
        this._lastWonLevel = Math.max(this._lastWonLevel, this.towerLevel);
      }
      const clamped = this.clamp(snap.current_meters, 0, Math.max(0, maxM - 7));
      this.crowd.resetCourse(clamped, maxM);
      this.camFocusM = Math.max(0, clamped - 2);
      this.crowd.syncInstances(this.elapsed, 1.0, this.camFocusM);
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
      this.camFocusM = Math.max(0, target - 2);
      this.checkpointMeters = Math.floor(target / (this.config.checkpoint_interval || 90)) * (this.config.checkpoint_interval || 90);
      this.crowd.syncInstances(this.elapsed, 1.0, this.camFocusM);
      this._syncSceneToMeters(0);
    } else if (act === 'test_checkpoint') {
      const cp = this.config.checkpoint_interval || 90;
      const maxM = this.config.tower_height_meters || 450;
      this.raceState = 'RACE';
      this.crowd.resetCourse(cp, maxM);
      this.camFocusM = Math.max(0, cp - 2);
      this.checkpointMeters = cp;
      this.crowd.syncInstances(this.elapsed, 1.0, this.camFocusM);
      this._syncSceneToMeters(0);
      this.particles.burst(0, 2.0, -cp * WORLD_SCALE, '#10b981', 30);
      if (this.audio) this.audio.playCheckpoint();
    } else if (act === 'test_victory') {
      const maxM = this.config.tower_height_meters || 450;
      const target = Math.max(10, maxM - 8.5);
      this._lastWonLevel = Math.min(this._lastWonLevel, Math.max(0, this.towerLevel - 1));
      this.raceState = 'RACE';
      this.crowd.resetCourse(target, maxM);
      this.camFocusM = Math.max(0, target - 2);
      this.crowd.syncInstances(this.elapsed, 1.0, this.camFocusM);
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
    this._camVel.m = 0;
    this._camVel.x = 0;
    this._camZoom = 0;
    this._crownBeatTimer = 0;
    this._leaderY = 0;
    this._surgeCamTimer = 0;
    this._surgeUserId = '';
    this._plateSmooth.clear();
    this.worldPopups.length = 0;
    if (this.giftFx) this.giftFx.reset();
    this.pendingScars = [];
    this.pendingHighlights = [];
    this._lastWonLevel = Math.min(this._lastWonLevel, Math.max(0, this.towerLevel - 1));
    this.particles.reset();
    this.track.buildCourse(this.worldSeed, maxM, cpInt);
    this.crowd.resetCourse(0, maxM);
    this.hud.reset();
    this.crowd.syncInstances(0, 1.0, 0);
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

    const maxM = this.config.tower_height_meters || 450;
    const joinRes = ev.user_id
      ? this.crowd.joinOrBoostViewer(ev, 0, {
          entryMode: this.config.entry_mode || 'comment_or_coin',
          minEntryCoins: this.config.min_entry_coins || 1,
          maxM,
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

      const r = joinRes.racer;
      const rankNow = r ? r.rank : 1;
      const tier = joinRes.tier || 1;
      const launchM = Math.round(joinRes.launchMeters || Math.min(18, coins * 5));
      const gEmoji = joinRes.giftEmoji || (coins < 5 ? '🌹' : '🪙');
      const gColor = joinRes.giftColor || '#fb7185';

      if (r) {
        if (this.giftFx) this.giftFx.spawnLaunchBeam(r.laneX, r.meters, gColor);
        this.particles.burst(r.laneX, r.y + 1.2, -r.meters * WORLD_SCALE, gColor, 26, 8, 16);
        this._pushWorldPopup(r.laneX, r.meters, 3.0, `${gEmoji} +${launchM}m!`, gColor);
      }

      let blastHits = 0;
      let blastPush = 0;
      const isExplicitPush = ev.effect === 'push_medium' || ev.effect === 'boss_wave';
      if (coins >= 100) {
        blastPush = 10;
        const centerM = r ? Math.max(this.meters, r.meters) : this.meters;
        const blast = this.crowd.blastRivals(r ? r.userId : '', centerM, 16.0, 10.0, 24);
        blastHits = blast.hitCount;
        if (this.giftFx) this.giftFx.spawnShockwave(r ? r.laneX : 0, centerM, '#ef4444', 16.0);
        this.track.spawnGiftBarrelWave(this.meters, 3, true);
        this._pushWorldPopup(0, centerM + 1.0, 3.8, `🌌 -10m ŞOK! (${blastHits} RAKİP)`, '#f43f5e');
      } else if (coins >= 20 || ev.effect === 'boss_wave') {
        blastPush = 7;
        const centerM = r ? Math.max(this.meters - 2, r.meters + 2) : this.meters;
        const blast = this.crowd.blastRivals(r ? r.userId : '', centerM, 12.0, 7.0, 12);
        blastHits = blast.hitCount;
        if (this.giftFx) this.giftFx.spawnShockwave(r ? r.laneX : 0, centerM, '#f97316', 12.0);
        this.track.spawnGiftBarrelWave(this.meters, 2, false);
        this._pushWorldPopup(r ? r.laneX : 0, centerM + 1.0, 3.4, `💥 -7m GERİ! (${blastHits} RAKİP)`, '#fb923c');
      } else if (coins >= 5 || isExplicitPush) {
        blastPush = 4;
        const centerM = r ? r.meters + 2 : this.meters;
        const blast = this.crowd.blastRivals(r ? r.userId : '', centerM, 8.5, 4.0, 6);
        blastHits = blast.hitCount;
        if (this.giftFx) this.giftFx.spawnShockwave(r ? r.laneX : 0, centerM, '#fbbf24', 8.5);
        this.track.spawnGiftBarrelWave(this.meters, 1, false);
        if (blastHits > 0) {
          this._pushWorldPopup(r ? r.laneX : 0, centerM + 0.8, 3.2, `⚡ -4m İTİLDİ! (${blastHits})`, '#fde047');
        }
      }

      if (tier >= 3) {
        this.fovImpulse = 5.5;
        this._surgeCamTimer = 3.0;
        this._surgeUserId = r ? r.userId : '';
        this.addTrauma(0.35);
        this.hud.pushBanner(
          `${gEmoji} ${ev.nickname} (${coins}🪙)`,
          blastHits > 0 ? `+${launchM}m FIRLADI • ${blastHits} rakip -${blastPush}m atıldı!` : `+${launchM}m Süper Fırlatma • #${rankNow}. sıra!`,
          ev.avatar_url,
          ev.user_id,
          '#fbbf24',
          2.8,
          4
        );
        if (this.audio) this.audio.playJetpack();
      } else {
        this.hud.pushBanner(
          `${gEmoji} ${ev.nickname} +${launchM}m!`,
          blastHits > 0 ? `${coins}🪙 • ${blastHits} rakip -${blastPush}m geri • #${rankNow}. sıra` : `${coins}🪙 Gül/Jeton Fırlatması • #${rankNow}. sıra`,
          ev.avatar_url,
          ev.user_id,
          gColor,
          2.3,
          2
        );
        if (this.audio) this.audio.playLike(8);
      }

      this.commentator.onCoinSurge(ev.nickname, coins, rankNow, tier, this.elapsed, launchM, blastHits);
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

  _pushWorldPopup(x, meters, y, text, color = '#fbbf24') {
    if (this.worldPopups.length >= 16) this.worldPopups.shift();
    this.worldPopups.push({ x, meters, y, text, color, life: 1.45, maxLife: 1.45 });
  }

  _step(dt) {
    if (this.paused) return;
    this.elapsed += dt;
    this.hud.update(dt);
    this.commentator.update(dt, this.elapsed);
    if (this.giftFx) this.giftFx.update(dt);
    for (let i = this.worldPopups.length - 1; i >= 0; i--) {
      const p = this.worldPopups[i];
      p.life -= dt;
      p.y += dt * 2.2;
      if (p.life <= 0) this.worldPopups.splice(i, 1);
    }

    if (this._surgeCamTimer > 0) this._surgeCamTimer = Math.max(0, this._surgeCamTimer - dt);
    if (this._crownBeatTimer > 0) this._crownBeatTimer = Math.max(0, this._crownBeatTimer - dt);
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
      if (
        (res.leadChange.coinsSpent > 0 || res.leadChange.isReal) &&
        this.elapsed - this._lastCrownBeatAt >= 5.5
      ) {
        this._crownBeatTimer = 1.2;
        this._lastCrownBeatAt = this.elapsed;
        this.fovImpulse = -4.5;
        if (this.giftFx) this.giftFx.spawnLaunchBeam(res.leadChange.laneX, res.leadChange.meters, '#fbbf24');
        this.particles.confetti(res.leadChange.laneX, 3.8, -res.leadChange.meters * WORLD_SCALE, 28);
        this.hud.pushBanner(
          `👑 TAHTTA: ${res.leadChange.nickname}!`,
          res.leadChange.coinsSpent > 0
            ? `1. sırayı devraldı! (${res.leadChange.coinsSpent}🪙)`
            : '1. sırayı devraldı!',
          res.leadChange.avatarUrl,
          res.leadChange.userId,
          '#fbbf24',
          2.2,
          5
        );
      }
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
    const leaderM = leader ? leader.meters : 0;

    let focusTargetM = leaderM;
    let focusTargetX = leader ? leader.laneX : 0;

    if (this._surgeCamTimer > 0 && this._surgeUserId) {
      const vip = this.crowd.racers.find((r) => r.userId === this._surgeUserId);
      if (vip && vip.meters >= leaderM - 10.0) {
        focusTargetM = Math.max(vip.meters, leaderM - 2.0);
        focusTargetX = vip.laneX;
      }
    }

    const spread14 = Math.max(0, leaderM - this.crowd.getRankMeters(3));
    const spreadT = this.clamp((spread14 - 3.0) / 8.0, 0, 1);
    const blastT = this.fovImpulse > 0.5 ? this.clamp(this.fovImpulse / 5.5, 0, 1) : 0;
    const targetZoom = Math.max(spreadT, blastT);

    if (dt > 0) {
      this.camFocusM = smoothDamp(this.camFocusM, focusTargetM, this._camVel, 'm', 0.34, dt);
      this.camFocusX = smoothDamp(this.camFocusX, focusTargetX * 0.24, this._camVel, 'x', 0.32, dt);
      this._camZoom = this.lerp(this._camZoom, targetZoom, Math.min(1, dt * 4.5));
      this._leaderY = this.lerp(
        this._leaderY,
        leader ? Math.min(3.5, leader.y * 0.45) : 0,
        Math.min(1, dt * 7)
      );
    } else {
      this.camFocusM = focusTargetM;
      this.camFocusX = focusTargetX * 0.24;
      this._camZoom = targetZoom;
      this._leaderY = leader ? Math.min(3.5, leader.y * 0.45) : 0;
      this._camVel.m = 0;
      this._camVel.x = 0;
    }

    const zoneState = getZoneState(this.camFocusM, this.config.theme_override, maxM);
    const Zf = -this.camFocusM * WORLD_SCALE;
    curveUniforms.uCurveOrigin.value.set(0, 0, Zf);
    curveUniforms.uCurveBend.value = Math.sin(this.elapsed * 0.14) * 0.00012;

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
    this.fog.density = this.lerp(zone.fogDensity || 0.0017, nextZone.fogDensity || 0.0017, blend);
    this.renderer.toneMappingExposure = this.lerp(zone.exposure || 1.0, nextZone.exposure || 1.0, blend);

    // Swap outdoor sky PMREM cleanly around blend 0.5 with subtle dip
    const envIdx = blend > 0.5 ? zoneState.nextIdx : zoneState.idx;
    if (this.envTargets[envIdx]) {
      this.scene.environment = this.envTargets[envIdx].texture;
      this.scene.environmentIntensity = 0.72 * (1.0 - 0.35 * Math.sin(Math.PI * blend));
    }

    this.sunLight.color.set(zone.sunColor).lerp(this._scratchCol.set(nextZone.sunColor), blend);
    this.sunLight.intensity = this.lerp(zone.sunIntensity, nextZone.sunIntensity, blend);
    this.hemiLight.color.set(zone.hemiSky).lerp(this._scratchCol.set(nextZone.hemiSky), blend);
    this.hemiLight.groundColor.set(zone.hemiGround).lerp(this._scratchCol.set(nextZone.hemiGround), blend);
    if (this.rimLight) {
      this.rimLight.color.set(zone.rimColor).lerp(this._scratchCol.set(nextZone.rimColor), blend);
      this.rimLight.intensity = this.lerp(zone.rimIntensity, nextZone.rimIntensity, blend);
    }

    const camH = this.lerp(12.6, 14.6, this._camZoom) + this._leaderY * 0.5;
    const camD = this.lerp(47.0, 60.0, this._camZoom);
    const lookZOff = this.lerp(-2.0, 8.0, this._camZoom);
    const targetFov =
      this.lerp(41.0, 49.0, this._camZoom) +
      (this.feverMode === 'HYPER' ? 3.5 : this.feverMode === 'TURBO' ? 1.8 : 0);
    if (dt > 0) {
      this.fovImpulse *= Math.pow(0.02, dt);
      this.currentFov = this.lerp(this.currentFov, targetFov + this.fovImpulse, Math.min(1, dt * 8));
    } else {
      this.fovImpulse = 0;
      this.currentFov = targetFov;
    }
    this.camera.fov = this.clamp(this.currentFov, 36, 56);
    this.camera.updateProjectionMatrix();

    const shake = dt > 0 ? this.trauma * this.trauma * 0.45 : 0;
    const sx = shake > 0 ? (Math.random() - 0.5) * shake : 0;
    const sy = shake > 0 ? (Math.random() - 0.5) * shake : 0;

    // V8 Hero-Chase framing: #1 fills lower-mid-center (~2.5x larger), #2-#8 chase behind, clears all gantries!
    this.camera.position.set(this.camFocusX + sx, camH + sy, Zf + camD);
    this.camera.lookAt(this.camFocusX * 0.45, 1.0 + this._leaderY * 0.35, Zf + lookZOff);

    this.skyDome.mesh.position.copy(this.camera.position);
    this.sunLight.position.set(this.camFocusX + 18, 36, Zf + 22);
    this.sunLight.target.position.set(0, 0, Zf - 14);
    this.sunLight.target.updateMatrixWorld();
    if (this.rimLight) {
      this.rimLight.position.set(this.camFocusX - 10, 12, Zf + 48);
      this.rimLight.target.position.set(0, 1, Zf);
      this.rimLight.target.updateMatrixWorld();
    }
  }

  render() {
    const alpha = this.paused ? 1.0 : this.clamp(this.acc / this.STEP, 0, 1);
    this.crowd.syncInstances(this.elapsed, alpha, this.camFocusM);
    this.renderer.info.reset();

    if (this.useBloom && this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    const ctx = this.hudCtx;
    ctx.setTransform(this.hudDpr, 0, 0, this.hudDpr, 0, 0);
    ctx.clearRect(0, 0, this.W, this.H);

    // Subtle non-flashing radial speed vignette during Turbo / Hyper
    if (this.feverMode !== 'NORMAL') {
      ctx.save();
      ctx.strokeStyle = this.feverMode === 'HYPER' ? 'rgba(251, 191, 36, 0.16)' : 'rgba(56, 189, 248, 0.14)';
      ctx.lineWidth = 3;
      const cx = 462;
      const cy = 760;
      ctx.beginPath();
      for (let i = 0; i < 12; i++) {
        const ang = (i * Math.PI * 2) / 12 + (this.elapsed * 2.0) % 0.5;
        const r1 = 440 + ((i * 73 + Math.floor(this.elapsed * 500)) % 120);
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.lineTo(cx + Math.cos(ang) * (r1 + 140), cy + Math.sin(ang) * (r1 + 140));
      }
      ctx.stroke();
      ctx.restore();
    }

    const maxM = this.config.tower_height_meters || 450;
    const leader = this.crowd.getLeader();
    const standings = this.crowd.getTopStandings(10);
    const zoneState = getZoneState(leader ? leader.meters : 0, this.config.theme_override, maxM);
    const occupiedRects = this.hud.getOccupiedRects();
    const spots =
      typeof this.crowd.getActiveSpotlights === 'function'
        ? this.crowd.getActiveSpotlights(this.camera, this.W, this.H, 3)
        : [];
    const spotIdSet = new Set();
    for (let i = 0; i < spots.length; i++) spotIdSet.add(spots[i].userId);

    // Non-overlapping circular-PFP nameplates on track (Hero-focused max 4 regular badges)
    const rawBadges = this.crowd.getProjectedBadges(this.camera, this.W, this.H, 10, occupiedRects);
    const badges = [];
    for (let i = 0; i < rawBadges.length && badges.length < 4; i++) {
      if (!spotIdSet.has(rawBadges[i].userId)) badges.push(rawBadges[i]);
    }
    for (let i = 0; i < badges.length; i++) {
      const b = badges[i];
      let ps = this._plateSmooth.get(b.userId);
      if (!ps) {
        ps = { sx: b.sx, sy: b.sy };
        this._plateSmooth.set(b.userId, ps);
      } else {
        ps.sx += (b.sx - ps.sx) * 0.35;
        ps.sy += (b.sy - ps.sy) * 0.35;
      }
      const coinTag = b.isLeader && leader && leader.coinsSpent > 0 ? ` · ${leader.coinsSpent}🪙` : '';
      const lbl = `${b.isLeader ? '👑 ' : `#${b.rank} `}${this.graphemeTruncate(b.name, b.isLeader ? 11 : 9)}${coinTag}`;
      ctx.save();
      ctx.font = b.isLeader ? '900 16px Segoe UI, sans-serif' : '800 12px Segoe UI, sans-serif';
      const padX = b.isLeader ? 48 : 38;
      const badgeH = b.isLeader ? 32 : 24;
      const tw = ctx.measureText(lbl).width + padX;
      const px = ps.sx - tw / 2;
      const py = ps.sy - (b.isLeader ? 24 : 13);
      ctx.fillStyle = b.isLeader
        ? 'rgba(245, 158, 11, 0.96)'
        : b.boost
        ? 'rgba(6, 182, 212, 0.90)'
        : 'rgba(8, 12, 26, 0.78)';
      ctx.beginPath();
      ctx.roundRect(px, py, tw, badgeH, badgeH * 0.5);
      ctx.fill();
      if (b.isLeader) {
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Circular PFP mini-orb inside nameplate!
      const bmp = this.avatars ? this.avatars.get(b.avatarUrl, b.name) : null;
      const pfpSz = b.isLeader ? 26 : 20;
      const pfpY = py + (badgeH - pfpSz) * 0.5;
      if (bmp) {
        ctx.drawImage(bmp, px + 3, pfpY, pfpSz, pfpSz);
      } else {
        ctx.fillStyle = b.isLeader ? '#050814' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(px + 3 + pfpSz * 0.5, py + badgeH * 0.5, pfpSz * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = b.isLeader ? '#050814' : '#ffffff';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(lbl, px + pfpSz + 10, py + badgeH * 0.5);
      ctx.restore();
    }

    // Off-screen leader edge indicator if leader runs out ahead of camera
    let leaderVisibleInSafe = false;
    let leaderScreenPos = null;
    if (leader) {
      this._projVec.set(leader.laneX, leader.y + 1.4, -leader.meters * WORLD_SCALE).project(this.camera);
      const lx = (this._projVec.x * 0.5 + 0.5) * this.W;
      const ly = (-this._projVec.y * 0.5 + 0.5) * this.H;
      leaderScreenPos = { x: Math.round(lx), y: Math.round(ly) };
      leaderVisibleInSafe =
        this._projVec.z < 1 &&
        lx >= this.SAFE.left &&
        lx <= this.SAFE.right &&
        ly >= this.SAFE.top &&
        ly <= this.SAFE.bottom;
      if (!leaderVisibleInSafe && this._projVec.z < 1) {
        const edgeX = this.clamp(lx, 120, 620);
        const pillY = this.hud.activeBanner ? 404 : 342;
        ctx.save();
        ctx.fillStyle = 'rgba(245, 158, 11, 0.94)';
        ctx.beginPath();
        ctx.roundRect(edgeX - 58, pillY, 116, 26, 13);
        ctx.fill();
        ctx.fillStyle = '#050814';
        ctx.font = '900 13px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`👑 ↑ ${Math.floor(leader.meters)}m`, edgeX, pillY + 13);
        ctx.restore();
      }
    }

    // Active Gift Spotlight Halos & Non-Overlapping Priority Action Badges on launching racers
    if (spots.length > 0) {
      const placedBoxes = [];
      for (let i = 0; i < spots.length; i++) {
        const sp = spots[i];
        const pulse = 1.0 + Math.sin(this.elapsed * 14.0 + i) * 0.14;
        const alpha = this.clamp(sp.timer / 0.8, 0.35, 1.0);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = sp.color || '#fb7185';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(sp.sx, sp.sy + 14, 34 * pulse, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
        const lbl = `${sp.emoji} ${this.graphemeTruncate(sp.name, 9)} ${sp.label}`;
        ctx.font = '900 14px Segoe UI, sans-serif';
        const bw = ctx.measureText(lbl).width + 44;
        const bx = this.clamp(sp.sx - bw * 0.5, 44, this.SAFE.right - bw - 8);
        let by = Math.max(338, sp.sy - 54);
        for (let pi = 0; pi < placedBoxes.length; pi++) {
          const prev = placedBoxes[pi];
          if (Math.abs(by - prev.by) < 32 && bx < prev.bx + prev.bw && bx + bw > prev.bx) {
            by = prev.by - 34;
          }
        }
        placedBoxes.push({ bx, by, bw });
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, 28, 14);
        ctx.fill();
        ctx.strokeStyle = sp.color || '#fb7185';
        ctx.lineWidth = 2;
        ctx.stroke();

        const bmp = this.avatars ? this.avatars.get(sp.avatarUrl, sp.name) : null;
        if (bmp) {
          ctx.drawImage(bmp, bx + 4, by + 3, 22, 22);
        }
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(lbl, bx + 32, by + 14);
        ctx.restore();
      }
    }

    // Rising 3D->2D Gift Action Popups (+5m!, -7m GERİ!)
    for (let i = 0; i < this.worldPopups.length; i++) {
      const p = this.worldPopups[i];
      this._projVec.set(p.x, p.y, -p.meters * WORLD_SCALE).project(this.camera);
      if (this._projVec.z >= 1 || this._projVec.z < -1) continue;
      const px = (this._projVec.x * 0.5 + 0.5) * this.W;
      const py = (-this._projVec.y * 0.5 + 0.5) * this.H;
      if (px < 40 || px > 880 || py < 220 || py > 1300) continue;
      ctx.save();
      ctx.globalAlpha = this.clamp(p.life / 0.55, 0, 1);
      ctx.font = '900 22px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(2, 6, 23, 0.92)';
      ctx.strokeText(p.text, px, py);
      ctx.fillStyle = p.color || '#fbbf24';
      ctx.fillText(p.text, px, py);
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

    // Expose live telemetry & QA inspection metrics cleanly on window.__SKYCLIMB_QA__
    if (typeof window !== 'undefined') {
      let visSafe = 0;
      let top8Safe = 0;
      for (let i = 0; i < this.crowd.activeCount; i++) {
        const r = this.crowd.racers[i];
        this._projVec.set(r.laneX, r.y + 1.0, -r.meters * WORLD_SCALE).project(this.camera);
        if (this._projVec.z >= 1 || this._projVec.z < -1) continue;
        const sx = (this._projVec.x * 0.5 + 0.5) * this.W;
        const sy = (-this._projVec.y * 0.5 + 0.5) * this.H;
        if (sx >= this.SAFE.left && sx <= this.SAFE.right && sy >= this.SAFE.top && sy <= this.SAFE.bottom) {
          visSafe += 1;
          if (r.rank <= 8) top8Safe += 1;
        }
      }
      window.__SKYCLIMB_QA__ = {
        drawCalls: this.renderer.info.render.calls,
        triangles: this.renderer.info.render.triangles,
        fps: Number(this.fps.toFixed(1)),
        p95Ms: Number(this.p95Ms.toFixed(2)),
        visibleRacersInSafe: visSafe,
        top8VisibleInSafe: top8Safe,
        leaderMeters: Number((leader ? leader.meters : 0).toFixed(1)),
        leaderScreen: leaderScreenPos,
        packSpreadTop10: Number(((leader ? leader.meters : 0) - this.crowd.getRankMeters(9)).toFixed(1)),
        hudCoverage: Number(this.hud.getHudCoverageRatio().toFixed(3)),
      };
    }
  }
}
