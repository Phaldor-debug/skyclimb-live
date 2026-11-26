/**
 * SkyClimb V2 Master Orchestrator Engine
 * - Fixed 120Hz physics + render alpha interpolation (buttery 60/120fps)
 * - Critically-damped smooth camera + world zoom on big impacts & summit
 * - HiDPI backing store (preview mode uses 0.5x to cut GPU cost by 75%)
 * - Like Turbo Fever, 45s Tug-of-War, Sabotage Combo, Last-Fall Ghost Marker
 */
(function () {
  const { clamp, lerp, graphemeTruncate } = window.SkyClimbUtils;

  class SkyClimbEngine {
    constructor(canvas, avatarCache, audioEngine, options = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d", { alpha: false });
      this.avatars = avatarCache;
      this.audio = audioEngine;
      this.isPreview = Boolean(options.isPreview);

      this.W = 1080;
      this.H = 1920;
      this.SAFE = { left: 36, right: 888, top: 215, bottom: 1320 };
      this.towerLeft = 175;
      this.towerRight = 785;
      this.towerCenter = (this.towerLeft + this.towerRight) / 2;
      this.pxPerMeter = 46;
      this.climberScreenY = 980;

      // HiDPI scaling (preview runs at 0.5x to save GPU)
      this.dpr = this.isPreview ? 0.5 : Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.W * this.dpr);
      this.canvas.height = Math.round(this.H * this.dpr);

      this.config = {
        tower_height_meters: 100,
        checkpoint_interval: 25,
        uninterrupted_climb_seconds: 150,
        base_rose_drop_min: 2.0,
        base_rose_drop_max: 15.0,
        max_boulders_on_screen: 25,
        max_comment_blocks: 6,
        comment_cooldown_sec: 8,
        sound_volume: 0.85,
        sfx_volume: 0.85,
        music_volume: 0.35,
        ambient_music: false,
        muted: false,
        show_safe_zone: false,
        fx_quality: "high",
        photosensitive_safe: true,
        like_turbo_per_like: 1.4,
        combo_window_sec: 2.5,
        boss_pierces_shield: true,
        cta_text: "🌹 DÜŞÜR  •  🍩 ROKET  •  💎 ASANSÖR  •  🌌 DEPREM",
        theme_override: "auto",
      };

      this.towerLevel = 1;
      this.worldSeed = 20261126;
      this.resetEpoch = 0;
      this.checkpointMeters = 0;
      this.highestMeters = 0;
      this.paused = false;
      this.pinnedRival = "";
      this.lastFall = null;

      // Subsystems
      this.world = new window.SkyClimbWorld.LedgeField(this.towerLeft, this.towerRight);
      this.world.build(this.config.tower_height_meters, this.config.checkpoint_interval, this.towerLevel, this.worldSeed);
      this.biomes = new window.SkyClimbBiomes(this.W, this.H, this.towerLeft, this.towerRight);
      this.climber = new window.SkyClimbClimber(this.world, this.towerLeft, this.towerRight, this.pxPerMeter, this.climberScreenY);
      this.fx = new window.SkyClimbFX(this.W, this.H, this.SAFE, this.towerLeft, this.towerRight);
      this.hud = new window.SkyClimbHUD(this.W, this.H, this.SAFE, this.towerLeft, this.towerRight);

      // Camera & Time-Scale
      this.camMeters = 0;
      this.prevCamMeters = 0;
      this.camVel = 0;
      this.worldZoom = 1.0;
      this.targetZoom = 1.0;
      this.hitStopTimer = 0;
      this.slowMoTimer = 0;
      this.timeScale = 1.0;

      // Viral Mechanics
      this.feverCharge = 0;
      this.feverMode = "NORMAL"; // NORMAL | TURBO | HYPER
      this.hyperLockTimer = 0;
      this.hyperCooldown = 0;
      this.likeAbsorbStreak = 0;
      this.comboCount = 0;
      this.comboTimer = 0;
      this.userHitHistory = new Map(); // user_id -> [timestamps]
      this.tugHistory = []; // { ts, isSabotage, coins }

      // Leaderboards
      this.saboteurs = [];
      this.saviors = [];

      // Heartbeat & loop state
      this.heartbeatAcc = 0;
      this.elapsed = 0;
      this.acc = 0;
      this.STEP = 1 / 120;
      this.rafId = null;
      this.lastTs = 0;
      this.onWinCallback = null;

      // Telemetry tracking
      this.frameTimes = [];
      this.fps = 60;
      this.frameMs = 16.6;
      this.p95Ms = 16.6;
      this.lastErrLog = 0;
    }

    get meters() {
      return this.climber.meters;
    }

    start() {
      this.lastTs = performance.now();
      const tick = (now) => {
        const frameStart = performance.now();
        try {
          const rawDt = clamp((now - this.lastTs) / 1000, 0, 0.05);
          this.lastTs = now;
          this.acc += rawDt;
          while (this.acc >= this.STEP) {
            this._step(this.STEP);
            this.acc -= this.STEP;
          }
          const alpha = this.acc / this.STEP;
          this.render(alpha);

          // Update ambient music scheduler
          if (this.audio && !this.isPreview) {
            this.audio.updateMusic(this.climber.meters, this.feverMode !== "NORMAL", this.paused);
          }

          // Track frame metrics
          const dur = performance.now() - frameStart;
          this.frameTimes.push(dur);
          if (this.frameTimes.length > 60) this.frameTimes.shift();
          this.fps = rawDt > 0.0005 ? lerp(this.fps, Math.min(120, 1 / rawDt), 0.1) : this.fps;
          this.frameMs = dur;
          if (this.frameTimes.length >= 10) {
            const sorted = [...this.frameTimes].sort((a, b) => a - b);
            this.p95Ms = sorted[Math.floor(sorted.length * 0.95)];
          }
        } catch (err) {
          if (now - this.lastErrLog > 2000) {
            this.lastErrLog = now;
            console.error("SkyClimb frame error:", err);
          }
        }
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    stop() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
    }

    getTelemetry() {
      return {
        fps: Number(this.fps.toFixed(1)),
        frame_ms: Number(this.frameMs.toFixed(2)),
        p95_ms: Number(this.p95Ms.toFixed(2)),
        active_boulders: this.fx.activeBoulderCount(),
        active_particles: this.fx.activeParticleCount(),
        audio_state: this.audio ? this.audio.getStateLabel() : "none",
        climber_state: this.climber.state,
        meters: Number(this.climber.meters.toFixed(1)),
        fever_charge: Number(this.feverCharge.toFixed(1)),
        combo: this.comboCount,
      };
    }

    applyConfig(cfg) {
      if (!cfg) return;
      const rebuildNeeded =
        cfg.tower_height_meters !== this.config.tower_height_meters ||
        cfg.checkpoint_interval !== this.config.checkpoint_interval;
      Object.assign(this.config, cfg);
      if (rebuildNeeded) {
        this.world.build(
          this.config.tower_height_meters,
          this.config.checkpoint_interval,
          this.towerLevel,
          this.worldSeed
        );
        if (this.climber.meters >= this.config.tower_height_meters) {
          this.climber.jumpToMeters(Math.max(0, this.config.tower_height_meters - 10));
        }
      }
      if (this.audio) {
        this.audio.setConfig(this.config);
      }
    }

    applySnapshot(snap) {
      if (!snap) return;
      if (typeof snap.reset_epoch === "number") this.resetEpoch = snap.reset_epoch;
      if (typeof snap.world_seed === "number") this.worldSeed = snap.world_seed;
      if (typeof snap.tower_level === "number") this.towerLevel = Math.max(1, snap.tower_level);
      if (typeof snap.paused === "boolean") this.paused = snap.paused;
      if (typeof snap.pinned_rival === "string") this.pinnedRival = snap.pinned_rival;
      if (snap.last_fall) this.lastFall = snap.last_fall;
      if (typeof snap.checkpoint_meters === "number") this.checkpointMeters = snap.checkpoint_meters;
      if (typeof snap.highest_meters === "number") this.highestMeters = snap.highest_meters;
      if (Array.isArray(snap.saboteurs)) this.saboteurs = snap.saboteurs;
      if (Array.isArray(snap.saviors)) this.saviors = snap.saviors;

      this.world.build(
        this.config.tower_height_meters,
        this.config.checkpoint_interval,
        this.towerLevel,
        this.worldSeed
      );
      if (typeof snap.current_meters === "number") {
        const m = clamp(snap.current_meters, 0, this.config.tower_height_meters);
        this.climber.jumpToMeters(m);
        this.camMeters = m;
        this.prevCamMeters = m;
      }
    }

    handleControlAction(data) {
      if (!data) return;
      const act = data.action;
      if (act === "reset_round") {
        if (typeof data.reset_epoch === "number") this.resetEpoch = data.reset_epoch;
        this.resetRound();
      } else if (act === "reset_session") {
        if (typeof data.reset_epoch === "number") this.resetEpoch = data.reset_epoch;
        if (typeof data.world_seed === "number") this.worldSeed = data.world_seed;
        this.resetSession();
      } else if (act === "pause" || act === "panic_freeze") {
        this.paused = true;
        if (act === "panic_freeze") this.fx.spawnQueue.length = 0;
      } else if (act === "resume") {
        this.paused = false;
      } else if (act === "set_rival") {
        this.pinnedRival = data.text || "";
      } else if (act === "clear_rival") {
        this.pinnedRival = "";
      } else if (act === "jump_to") {
        const target = clamp(Number(data.value || 85), 0, this.config.tower_height_meters - 1);
        this.climber.jumpToMeters(target);
        this.checkpointMeters = Math.floor(target / this.config.checkpoint_interval) * this.config.checkpoint_interval;
        this.camMeters = this.climber.meters;
      } else if (act === "test_checkpoint") {
        const cp = this.config.checkpoint_interval;
        this.climber.jumpToMeters(cp);
        this.checkpointMeters = cp;
        this.fx.burst(this.climber.x, this.climberScreenY - 30, "#10b981", 28);
        if (this.audio) this.audio.playCheckpoint();
      } else if (act === "test_victory") {
        const target = Math.max(1, this.config.tower_height_meters - 1.5);
        this.climber.jumpToMeters(target);
        this.camMeters = target;
      } else if (act === "test_fever") {
        this.feverCharge = 100;
        this.feverMode = "HYPER";
        this.hyperLockTimer = 6.0;
        this.fx.triggerFlash("#fbbf24", 0.2, this.config.photosensitive_safe);
        this.hud.pushBanner("🔥 HYPER FEVER AKTİF!", "2.5x Süper Tırmanış Hızı!", "", "fever", "#fbbf24", 2.4, 3);
        if (this.audio) this.audio.playFever();
      } else if (act === "test_boss") {
        this.enqueueEvent({
          type: "gift",
          user_id: "studio_boss",
          username: "studyotest",
          nickname: "Stüdyo Boss",
          gift_name: "Galaxy",
          coins: 1000,
          count: 1,
          effect: "earthquake_boss",
          power: 2.2,
        });
      } else if (act === "sound_test") {
        if (this.audio) {
          this.audio.unlock();
          this.audio.playCheckpoint();
        }
      }
    }

    resetRound() {
      this.checkpointMeters = 0;
      this.lastFall = null;
      this.feverCharge = 0;
      this.feverMode = "NORMAL";
      this.comboCount = 0;
      this.fx.reset();
      this.hud.reset();
      this.world.build(this.config.tower_height_meters, this.config.checkpoint_interval, this.towerLevel, this.worldSeed);
      this.climber.reset(0, 0);
      this.camMeters = 0;
      this.prevCamMeters = 0;
      this.hud.pushBanner("YENİ TUR BAŞLADI!", `Hedef: ${this.config.tower_height_meters}m Zirve 🚀`, "", "round", "#00f0ff", 2.2, 2);
    }

    resetSession() {
      this.towerLevel = 1;
      this.highestMeters = 0;
      this.saboteurs = [];
      this.saviors = [];
      this.tugHistory = [];
      this.userHitHistory.clear();
      this.resetRound();
    }

    enqueueEvent(ev) {
      if (!ev) return;
      if (ev.type === "gift") {
        this._updateLocalLeaderboard(ev);
        const coins = Math.max(1, ev.coins || 1) * Math.max(1, ev.count || 1);
        const isRescue = ev.effect === "rescue_jetpack" || ev.effect === "rescue_elevator";
        this.tugHistory.push({ ts: this.elapsed, isSabotage: !isRescue, coins });
        if (this.tugHistory.length > 200) this.tugHistory.shift();
      }
      if (this.fx.spawnQueue.length >= 300) {
        if (ev.type === "like" || ev.type === "comment") return;
        this.fx.spawnQueue.shift();
      }
      this.fx.spawnQueue.push(ev);
    }

    _updateLocalLeaderboard(ev) {
      const coins = Math.max(1, ev.coins || 1) * Math.max(1, ev.count || 1);
      const isRescue = ev.effect === "rescue_jetpack" || ev.effect === "rescue_elevator";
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
      if (list.length > 5) list.length = 5;
    }

    _drainQueue(rawDt) {
      this.fx.spawnCooldown -= rawDt;
      if (this.fx.spawnCooldown > 0 || this.fx.spawnQueue.length === 0) return;

      // Time-based 90ms throttle so 100-Rose bursts never dump into a single frame wall!
      const ev = this.fx.spawnQueue.shift();
      this.fx.spawnCooldown = ev.type === "gift" ? 0.09 : 0.03;

      if (ev.type === "gift" && (!ev.effect || ev.effect.startsWith("sabotage") || ev.effect === "earthquake_boss")) {
        // Coalesce additional pending Rose gifts in queue from same user/type into one mega telegraph
        let mergedCount = ev.count || 1;
        for (let i = this.fx.spawnQueue.length - 1; i >= 0 && mergedCount < 30; i--) {
          const q = this.fx.spawnQueue[i];
          if (q.type === "gift" && q.user_id === ev.user_id && q.effect === ev.effect) {
            mergedCount += q.count || 1;
            this.fx.spawnQueue.splice(i, 1);
          }
        }
        ev.count = mergedCount;
      }

      this._dispatchEvent(ev);
    }

    _dispatchEvent(ev) {
      if (ev.type === "like") {
        this.fx.spawnLikeOrbs(ev);
        return;
      }
      if (ev.type === "comment") {
        this.hud.addComment(ev, this.climber.x, this.config, this.elapsed);
        if (this.audio) this.audio.playComment();
        return;
      }
      if (ev.type === "follow") {
        this.fx.spawnText(this.climber.x, this.climberScreenY - 95, `+TAKİP! ${graphemeTruncate(ev.nickname, 12)}`, "#22d3ee", 28);
        this.feverCharge = Math.min(100, this.feverCharge + 10);
        if (this.audio) this.audio.playFollow();
        return;
      }
      if (ev.type === "gift") {
        const eff = ev.effect || "sabotage_small";
        if (eff === "rescue_jetpack") {
          const savedNearTelegraph = this.fx.telegraphs.some((t) => t.timer < 0.55);
          this.climber.activateJetpack(4.2);
          this.fx.triggerFlash("#fbbf24", 0.2, this.config.photosensitive_safe);
          this.fx.spawnShockwave(this.climber.x, this.climberScreenY - 35, 170, "#fbbf24");
          if (savedNearTelegraph) {
            this.slowMoTimer = 0.35;
            this.timeScale = 0.45;
            this.hud.pushBanner(`⚡ SON SANİYE KURTARIŞ!`, `${ev.nickname} kalkanı tam zamanında açtı!`, ev.avatar_url, ev.username, "#10b981", 2.6, 4);
          } else {
            this.hud.pushBanner(`${ev.nickname} KURTARDI! 🚀`, "Kalkan + Roket aktif!", ev.avatar_url, ev.username, "#10b981", 2.3, 2);
          }
          if (this.audio) this.audio.playJetpack();
          return;
        }
        if (eff === "rescue_elevator") {
          this.climber.activateElevator(22, this.config.tower_height_meters);
          this.fx.triggerFlash("#00f0ff", 0.2, this.config.photosensitive_safe);
          this.fx.spawnShockwave(this.climber.x, this.climberScreenY - 35, 190, "#00f0ff");
          this.hud.pushBanner(`${ev.nickname} ASANSÖR ATTI! 💎`, "+22m Işınlanma!", ev.avatar_url, ev.username, "#00f0ff", 2.4, 3);
          if (this.audio) this.audio.playElevator();
          return;
        }
        if (eff === "earthquake_boss") {
          this.fx.addTrauma(0.68);
          this.fx.triggerFlash("#fbbf24", 0.22, this.config.photosensitive_safe);
          this.targetZoom = 1.08;
          if (this.audio) this.audio.playEarthquake();
          this.hud.pushBanner(`${ev.nickname} DEPREM BAŞLATTI! 🌌`, "Dev boss meteoru geliyor!!", ev.avatar_url, ev.username, "#fbbf24", 2.8, 4);
        }
        this.fx.scheduleTelegraph(ev, this.climber, this.config, this.audio);
      }
    }

    _step(rawDt) {
      if (this.paused) return;
      this.elapsed += rawDt;
      this.hud.update(rawDt);
      this._drainQueue(rawDt);

      // Hit-Stop freezes the entire physics + particle simulation for 85ms!
      if (this.hitStopTimer > 0) {
        this.hitStopTimer -= rawDt;
        return;
      }

      if (this.slowMoTimer > 0) {
        this.slowMoTimer -= rawDt;
        if (this.slowMoTimer <= 0) {
          this.timeScale = 1.0;
          this.targetZoom = 1.0;
        }
      }

      const dt = rawDt * this.timeScale;

      // Combo decay
      if (this.comboTimer > 0) {
        this.comboTimer -= rawDt;
        if (this.comboTimer <= 0) this.comboCount = 0;
      }

      // Fever decay & Hysteresis state machine
      if (this.hyperCooldown > 0) this.hyperCooldown = Math.max(0, this.hyperCooldown - rawDt);
      if (this.feverMode === "HYPER") {
        this.hyperLockTimer -= rawDt;
        if (this.hyperLockTimer <= 0) {
          this.feverMode = "TURBO";
          this.feverCharge = 55;
          this.hyperCooldown = 4.0;
        }
      } else {
        this.feverCharge = Math.max(0, this.feverCharge - 4.5 * rawDt);
        if (this.feverCharge >= 100 && this.hyperCooldown <= 0) {
          this.feverMode = "HYPER";
          this.hyperLockTimer = 6.0;
          this.hud.pushBanner("🔥 HYPER FEVER!", "2.5x Zirve Hızı Aktif!", "", "fever", "#fbbf24", 2.4, 3);
          if (this.audio) this.audio.playFever();
        } else if (this.feverCharge >= 35) {
          this.feverMode = "TURBO";
        } else if (this.feverCharge < 28) {
          this.feverMode = "NORMAL";
        }
      }

      const speedMult = this.feverMode === "HYPER" ? 2.45 : this.feverMode === "TURBO" ? 1.55 : 1.0;

      // Biome & World updates
      const biomeState = this.biomes.getBiomeState(this.climber.meters, this.config.theme_override, this.config.tower_height_meters);
      this.biomes.update(dt, biomeState, this.audio);
      this.world.update(dt, this.elapsed);

      // Danger zone heartbeat (80%+)
      const maxM = this.config.tower_height_meters;
      if (this.climber.meters >= maxM * 0.8 && this.climber.state !== "CELEBRATE") {
        this.heartbeatAcc += rawDt;
        if (this.heartbeatAcc >= 0.72) {
          this.heartbeatAcc = 0;
          if (this.audio) this.audio.playHeartbeat();
        }
      }

      // Step Climber Rig
      const prevCelebrate = this.climber.state === "CELEBRATE";
      this.climber.step(dt, this.config, speedMult, biomeState.windX, this.audio, this.fx, (m, won) => {
        if (m > this.highestMeters) this.highestMeters = m;
        const cpInt = this.config.checkpoint_interval;
        const nextCp = Math.floor(m / cpInt) * cpInt;
        if (nextCp > this.checkpointMeters && nextCp < maxM) {
          this.checkpointMeters = nextCp;
          this.fx.burst(this.climber.x, this.climberScreenY - 30, "#10b981", 26);
          this.fx.spawnText(this.climber.x, this.climberScreenY - 80, `CHECKPOINT ${nextCp}m! 🔒`, "#10b981", 32);
          if (this.audio) this.audio.playCheckpoint();
        }
        if (won) {
          this.slowMoTimer = 0.65;
          this.timeScale = 0.35;
          this.targetZoom = 1.15;
          this.fx.triggerFlash("#fbbf24", 0.22, this.config.photosensitive_safe);
          this.fx.spawnShockwave(this.climber.x, this.climberScreenY - 40, 280, "#fbbf24");
          this.fx.spawnConfetti(this.towerCenter, 720, 70);
          if (this.audio) this.audio.playVictory();
          if (typeof this.onWinCallback === "function") this.onWinCallback();
        }
      });

      // Handle Celebrate end -> smooth transition to next tower level
      if (prevCelebrate && this.climber.state === "CELEBRATE") {
        if (Math.random() < 0.25) {
          this.fx.spawnConfetti(this.towerCenter, 700, 3);
        }
        if (this.climber.stateTimer <= 0) {
          this.towerLevel += 1;
          this.checkpointMeters = 0;
          this.lastFall = null;
          this.world.build(maxM, this.config.checkpoint_interval, this.towerLevel, this.worldSeed);
          this.climber.reset(0, 0);
          this.camMeters = 0;
          this.prevCamMeters = 0;
          this.targetZoom = 1.0;
          this.hud.pushBanner(`KULE #${this.towerLevel} BAŞLADI!`, "Daha dar platformlar, daha büyük kaos!", "", "lvl", "#00f0ff", 2.4, 3);
        }
      }

      // Critically damped camera tracking
      this.prevCamMeters = this.camMeters;
      const targetCam = this.climber.state === "TUMBLE" ? Math.max(0, this.climber.meters - 2.2) : this.climber.meters;
      const omega = this.climber.state === "TUMBLE" ? 9.5 : 6.5;
      const camAcc = omega * omega * (targetCam - this.camMeters) - 2 * omega * this.camVel;
      this.camVel += camAcc * dt;
      this.camMeters = clamp(this.camMeters + this.camVel * dt, 0, maxM);
      this.worldZoom = lerp(this.worldZoom, this.targetZoom, Math.min(1, rawDt * 5));

      // Step FX + Homing Like Orbs + Boulder collisions using live climber screen Y
      const liveClimberY = this.climberScreenY - (this.climber.meters - this.camMeters) * this.pxPerMeter + this.climber.yOffset - 36;
      this.fx.update(
        rawDt,
        dt,
        this.climber,
        liveClimberY,
        this.config,
        this.audio,
        () => {
          this.feverCharge = Math.min(100, this.feverCharge + this.config.like_turbo_per_like);
          this.likeAbsorbStreak = (this.likeAbsorbStreak + 1) % 12;
          if (this.audio) this.audio.playLike(this.likeAbsorbStreak);
        },
        (boulder) => this._handleBoulderHit(boulder)
      );
    }

    _handleBoulderHit(b) {
      if (this.climber.state === "CELEBRATE") return;

      const isBoss = b.kind === "earthquake_boss";
      const hasShield = this.climber.state === "JETPACK" || this.climber.state === "ELEVATOR" || this.climber.invulnTimer > 0;

      // Shield protection (unless Boss pierces shield!)
      if (hasShield && !(isBoss && this.config.boss_pierces_shield)) {
        this.fx.burst(b.x, b.y, "#fbbf24", 18);
        this.fx.spawnShockwave(b.x, b.y, 130, "#fbbf24");
        this.fx.spawnText(b.x, b.y - 30, "KALKAN KIRDI! 🛡️", "#fbbf24", 26);
        if (this.audio) this.audio.playShieldDeflect();
        return;
      }

      // If Ice crystal (sabotage_big), briefly chill movement speed too
      if (b.kind === "sabotage_big") {
        this.climber.freezeTimer = Math.max(this.climber.freezeTimer, 1.4);
      }

      // Combo multiplier + height-scaled sabotage drop
      this.comboCount += 1;
      this.comboTimer = this.config.combo_window_sec || 2.5;
      const comboMult = 1 + Math.min(0.5, 0.08 * (this.comboCount - 1));

      const maxM = this.config.tower_height_meters;
      const ratio = clamp(this.climber.meters / maxM, 0, 1);
      const baseDrop = lerp(this.config.base_rose_drop_min, this.config.base_rose_drop_max, ratio);
      const rawDrop = baseDrop * b.power * comboMult;

      let floorLimit = this.checkpointMeters;
      if (isBoss && this.checkpointMeters >= this.config.checkpoint_interval) {
        floorLimit = Math.max(0, this.checkpointMeters - this.config.checkpoint_interval);
        this.checkpointMeters = floorLimit;
      }

      const newMeters = Math.max(floorLimit, this.climber.meters - rawDrop);
      const lost = this.climber.meters - newMeters;
      if (lost <= 0.1) {
        this.fx.burst(this.climber.x, this.climberScreenY - 30, "#10b981", 16);
        const guardTxt = this.checkpointMeters > 0 ? "CHECKPOINT KORUDU! 🔒" : "ZEMİN KORUDU! 🛡️";
        this.fx.spawnText(this.climber.x, this.climberScreenY - 70, guardTxt, "#10b981", 27);
        if (this.audio) this.audio.playShieldDeflect();
        return;
      }

      // Record Last-Fall Ghost Marker!
      this.lastFall = {
        meters: Number(this.climber.meters.toFixed(1)),
        by_nickname: b.nickname,
        lost_meters: Number(lost.toFixed(1)),
      };

      // Track repeat sniper / rivalry callouts & clean stale keys
      for (const [uid, arr] of this.userHitHistory.entries()) {
        while (arr.length && this.elapsed - arr[0] > 30) arr.shift();
        if (arr.length === 0) this.userHitHistory.delete(uid);
      }
      const hist = this.userHitHistory.get(b.seed) || [];
      hist.push(this.elapsed);
      this.userHitHistory.set(b.seed, hist);

      // Stacking Fix: if already tumbling, extend tumble target & add kick instead of stunlocking!
      const dir = b.x < this.climber.x ? 1 : -1;
      if (this.climber.state === "HIT" || this.climber.state === "TUMBLE" || this.climber.state === "STUNNED") {
        this.climber.addTumbleImpact(newMeters, dir);
      } else {
        this.climber.startHit(newMeters, b.power, dir);
        this.hitStopTimer = isBoss ? 0.1 : 0.075;
        this.slowMoTimer = 0.25;
        this.timeScale = 0.45;
      }

      this.fx.addTrauma(isBoss ? 0.72 : Math.min(0.55, 0.28 + b.power * 0.08));
      this.fx.triggerChroma(isBoss ? 0.18 : 0.1);
      this.fx.triggerFlash("#ff2e63", 0.2, this.config.photosensitive_safe);
      this.fx.spawnShockwave(this.climber.x, this.climberScreenY - 35, isBoss ? 240 : 150, "#ff3b7f");
      this.fx.burst(this.climber.x, this.climberScreenY - 35, "#ff3b7f", 26);
      this.fx.spawnText(this.climber.x, this.climberScreenY - 85, `-${lost.toFixed(1)}m 😈`, "#ff3b7f", 38);

      // Priority Callout Banner
      const countTag = b.count > 1 ? ` (x${b.count})` : "";
      if (this.lastFall.meters >= maxM * 0.88) {
        this.hud.pushBanner(`🎯 KESKİN NİŞANCI: ${b.nickname}!`, `Zirveye ramak kala -${lost.toFixed(1)}m düşürdü!`, b.avatarUrl, b.seed, "#fbbf24", 2.7, 4);
      } else if (hist.length >= 3) {
        this.hud.pushBanner(`😤 YİNE Mİ SEN ${b.nickname}?!`, `30 saniyede 3. kez vurdu (-${lost.toFixed(1)}m)!`, b.avatarUrl, b.seed, "#ff3b7f", 2.5, 3);
      } else {
        this.hud.pushBanner(`${b.nickname}${countTag} DÜŞÜRDÜ! 😈`, `-${lost.toFixed(1)}m aşağı yuvarlandı!`, b.avatarUrl, b.seed, "#ff3b7f", 2.2, 2);
      }

      if (this.audio) this.audio.playHit(b.kind);
    }

    render(alpha) {
      const ctx = this.ctx;
      const interpCam = lerp(this.prevCamMeters, this.camMeters, alpha);
      const meterToY = (m) => this.climberScreenY - (m - interpCam) * this.pxPerMeter;

      const biomeState = this.biomes.getBiomeState(interpCam, this.config.theme_override, this.config.tower_height_meters);
      const isDanger = this.climber.meters >= this.config.tower_height_meters * 0.8 && this.climber.state !== "CELEBRATE";

      // Reset transform with HiDPI & clear BEFORE shake (ZERO edge smearing!)
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.fillStyle = "#060914";
      ctx.fillRect(0, 0, this.W, this.H);

      // Apply trauma camera shake + dynamic world zoom to world layers
      ctx.save();
      ctx.translate(this.W / 2 + this.fx.shakeX, this.H / 2 + this.fx.shakeY);
      if (Math.abs(this.fx.shakeRot) > 0.0001) ctx.rotate(this.fx.shakeRot);
      if (Math.abs(this.worldZoom - 1.0) > 0.001) ctx.scale(this.worldZoom, this.worldZoom);
      ctx.translate(-this.W / 2, -this.H / 2);

      // 1. Sky, Biomes, Parallax, Rain, Tower Shaft
      this.biomes.render(ctx, interpCam, biomeState, this.elapsed, this.config.fx_quality, this.config.tower_height_meters);

      // Clip gameplay platforms, climber, and projectiles cleanly below top HUD bar (y >= 488)
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 488, this.W, this.H - 488);
      ctx.clip();

      // 2. Discrete Platforms & Checkpoints & Summit Trophy
      this.world.render(ctx, meterToY, interpCam, this.checkpointMeters, biomeState.accent, biomeState.ledge, this.elapsed);

      // 3. Climber Procedural IK Rig + Scarf
      this.climber.render(ctx, alpha, this.elapsed, biomeState.accent, isDanger, biomeState.surface, meterToY, interpCam);

      // 4. Telegraph Warning Lanes + Boulders + Particles + Shockwaves
      this.fx.renderTelegraphs(ctx, this.avatars, this.elapsed);
      this.fx.renderBoulders(ctx, alpha, this.avatars, graphemeTruncate);
      this.fx.renderEffects(ctx, this.climber.state);

      ctx.restore();
      ctx.restore();

      // Full-screen flash & chromatic split outside shake so edges never tear
      this.fx.renderFlashAndChroma(ctx);

      // 5. Danger Zone Vignette + Fever Edge Pulse (outside shake so edges stay crisp!)
      if (isDanger) {
        const a = 0.1 + Math.abs(Math.sin(this.elapsed * 6)) * 0.18;
        ctx.strokeStyle = `rgba(255, 35, 90, ${a.toFixed(2)})`;
        ctx.lineWidth = 30;
        ctx.strokeRect(15, 15, this.W - 30, this.H - 30);
      } else if (this.feverMode !== "NORMAL") {
        const a = 0.08 + Math.abs(Math.sin(this.elapsed * 8)) * 0.12;
        ctx.strokeStyle = this.feverMode === "HYPER" ? `rgba(251, 191, 36, ${a.toFixed(2)})` : `rgba(236, 72, 153, ${a.toFixed(2)})`;
        ctx.lineWidth = 22;
        ctx.strokeRect(11, 11, this.W - 22, this.H - 22);
      }

      // 6. Compute 45s Tug-of-War Ratio
      const cutoff = this.elapsed - 45;
      let sabCoins = 0;
      let savCoins = 0;
      for (let i = 0; i < this.tugHistory.length; i++) {
        const item = this.tugHistory[i];
        if (item.ts < cutoff) continue;
        if (item.isSabotage) sabCoins += item.coins;
        else savCoins += item.coins;
      }
      const tugRatio = sabCoins + savCoins > 0 ? sabCoins / (sabCoins + savCoins) : 0.5;

      // 7. Crisp Fixed-Position Safe-Zone HUD
      this.hud.render(
        ctx,
        {
          meters: this.climber.meters,
          highestMeters: this.highestMeters,
          checkpointMeters: this.checkpointMeters,
          towerLevel: this.towerLevel,
          config: this.config,
          biomeState,
          feverCharge: this.feverCharge,
          feverMode: this.feverMode,
          comboCount: this.comboCount,
          tugRatio,
          saboteurs: this.saboteurs,
          saviors: this.saviors,
          lastFall: this.lastFall,
          pinnedRival: this.pinnedRival,
          climberState: this.climber.state,
          celebrateTimer: this.climber.stateTimer,
          paused: this.paused,
          elapsed: this.elapsed,
        },
        this.avatars
      );
    }
  }

  window.SkyClimbEngine = SkyClimbEngine;
})();
