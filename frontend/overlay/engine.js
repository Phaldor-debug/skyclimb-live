/**
 * SkyClimb V3 Master Orchestrator Engine
 * - Fixed 120Hz physics + render alpha interpolation
 * - Wider 724px tower (118..842), closer 54px/m mobile framing, Vertigo zoom-out at 80m+
 * - EGO Talking Character + Wall Scars + Nemesis Throne + Viral Highlight Detector
 * - Auto-FPS Guard (degrades fx_quality if FPS < 42 for 3s) + DPR capped <= 1.0
 */
(function () {
  const { clamp, lerp, graphemeTruncate } = window.SkyClimbUtils;
  const { EgoPersona } = window.SkyClimbI18n;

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
      this.towerLeft = 118;
      this.towerRight = 842;
      this.towerCenter = (this.towerLeft + this.towerRight) / 2;
      this.pxPerMeter = 54;
      this.climberScreenY = 1040;

      // Cap DPR <= 1.0 on OBS/Desktop to prevent silent 4K GPU bottlenecks on 150% Windows scaling
      this.dpr = this.isPreview ? 0.5 : 1.0;
      this.canvas.width = Math.round(this.W * this.dpr);
      this.canvas.height = Math.round(this.H * this.dpr);

      this.config = {
        tower_height_meters: 100,
        checkpoint_interval: 25,
        uninterrupted_climb_seconds: 150,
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
        fx_quality: "high",
        photosensitive_safe: true,
        auto_fps_guard: true,
        like_turbo_per_like: 1.4,
        combo_window_sec: 2.5,
        boss_pierces_shield: true,
        cta_text: "🌹 DÜŞÜR  •  🍩 ROKET  •  💎 ASANSÖR  •  🌌 DEPREM",
        stream_title: "SABOTAJ KULESİ",
        streamer_name: "Yayıncı",
        language: "tr",
        pfp_safe_mode: false,
        ego_voice_blips: true,
        ego_chattiness: 1.0,
        idle_hazards_enabled: true,
        team_mode: { enabled: false },
        theme_override: "auto",
      };

      this.towerLevel = 1;
      this.worldSeed = 20261126;
      this.resetEpoch = 0;
      this.checkpointMeters = 0;
      this.highestMeters = 0;
      this.paused = false;
      this.isSimulation = true;
      this.pinnedRival = "";
      this.lastFall = null;
      this.scars = [];
      this.pendingScars = [];
      this.pendingHighlights = [];
      this.highlightSeq = 0;
      this.teamScores = { left: 0, right: 0 };

      // Subsystems
      this.sprites = new window.SkyClimbSprites(this.W, this.towerRight - this.towerLeft);
      this.world = new window.SkyClimbWorld.LedgeField(this.towerLeft, this.towerRight, this.sprites);
      this.world.build(this.config.tower_height_meters, this.config.checkpoint_interval, this.towerLevel, this.worldSeed);
      this.biomes = new window.SkyClimbBiomes(this.W, this.H, this.towerLeft, this.towerRight, this.sprites);
      this.climber = new window.SkyClimbClimber(this.world, this.towerLeft, this.towerRight, this.pxPerMeter, this.climberScreenY, this.sprites);
      this.fx = new window.SkyClimbFX(this.W, this.H, this.SAFE, this.towerLeft, this.towerRight, this.sprites);
      this.hud = new window.SkyClimbHUD(this.W, this.H, this.SAFE, this.towerLeft, this.towerRight);
      this.ego = new EgoPersona();

      this.camMeters = 0;
      this.prevCamMeters = 0;
      this.camVel = 0;
      this.worldZoom = 1.0;
      this.targetZoom = 1.0;
      this.hitStopTimer = 0;
      this.slowMoTimer = 0;
      this.timeScale = 1.0;

      this.feverCharge = 0;
      this.feverMode = "NORMAL";
      this.hyperLockTimer = 0;
      this.hyperCooldown = 0;
      this.likeAbsorbStreak = 0;
      this.comboCount = 0;
      this.comboTimer = 0;
      this.userHitHistory = new Map();
      this.tugHistory = [];
      this.lastViewerEventAt = 0;
      this.nextHazardIn = 11.0;

      this.saboteurs = [];
      this.saviors = [];

      this.heartbeatAcc = 0;
      this.elapsed = 0;
      this.acc = 0;
      this.STEP = 1 / 120;
      this.rafId = null;
      this.lastTs = 0;
      this.onWinCallback = null;

      this.frameTimes = [];
      this.fps = 60;
      this.frameMs = 16.6;
      this.p95Ms = 16.6;
      this.lowFpsDuration = 0;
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
          this.render(this.acc / this.STEP);

          if (this.audio && !this.isPreview) {
            this.audio.updateMusic(this.climber.meters, this.feverMode !== "NORMAL", this.paused);
          }

          const dur = performance.now() - frameStart;
          this.frameTimes.push(dur);
          if (this.frameTimes.length > 60) this.frameTimes.shift();
          this.fps = rawDt > 0.0005 ? lerp(this.fps, Math.min(120, 1 / rawDt), 0.1) : this.fps;
          this.frameMs = dur;
          if (this.frameTimes.length >= 10) {
            const sorted = [...this.frameTimes].sort((a, b) => a - b);
            this.p95Ms = sorted[Math.floor(sorted.length * 0.95)];
          }

          // Auto-FPS Guardrail
          if (this.config.auto_fps_guard && this.config.fx_quality === "high" && !this.isPreview) {
            if (this.fps < 42) {
              this.lowFpsDuration += rawDt;
              if (this.lowFpsDuration > 3.0) {
                this.config.fx_quality = "low";
                this.lowFpsDuration = 0;
              }
            } else {
              this.lowFpsDuration = 0;
            }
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

    consumeSyncExtras() {
      const out = {
        new_scars: this.pendingScars.splice(0, this.pendingScars.length),
        new_highlights: this.pendingHighlights.splice(0, this.pendingHighlights.length),
      };
      return out;
    }

    applyConfig(cfg) {
      if (!cfg) return;
      const rebuildNeeded =
        cfg.tower_height_meters !== this.config.tower_height_meters ||
        cfg.checkpoint_interval !== this.config.checkpoint_interval;
      Object.assign(this.config, cfg);
      if (this.avatars && typeof this.avatars.setSafeMode === "function") {
        this.avatars.setSafeMode(Boolean(this.config.pfp_safe_mode));
      }
      if (rebuildNeeded) {
        this.world.build(this.config.tower_height_meters, this.config.checkpoint_interval, this.towerLevel, this.worldSeed);
        if (this.climber.meters >= this.config.tower_height_meters) {
          this.climber.jumpToMeters(Math.max(0, this.config.tower_height_meters - 10));
        }
      }
      if (this.audio) this.audio.setConfig(this.config);
    }

    applyModerationRedact(data) {
      if (!data) return;
      if (Array.isArray(data.saboteurs)) this.saboteurs = data.saboteurs;
      if (Array.isArray(data.saviors)) this.saviors = data.saviors;
      if (Array.isArray(data.scars)) this.scars = data.scars;
      if (data.last_fall !== undefined) this.lastFall = data.last_fall;
      if (typeof data.pinned_rival === "string") this.pinnedRival = data.pinned_rival;

      const keys = new Set((data.keys || []).map((k) => String(k).toLowerCase()));
      const act = data.action;
      if (act === "scrub_avatars" || keys.size === 0) return;

      const isMatch = (uid, name) =>
        (uid && keys.has(String(uid).toLowerCase())) ||
        (name && keys.has(String(name).toLowerCase()));

      if (act === "shadow_mute") {
        for (let i = 0; i < this.fx.boulders.length; i++) {
          const b = this.fx.boulders[i];
          if (b.active && isMatch(b.seed, b.nickname)) {
            b.nickname = "Gizli İzleyici";
            b.avatarUrl = "";
            b._cachedTag = "";
          }
        }
        this.hud.commentBlocks = this.hud.commentBlocks.filter((c) => !isMatch(c.seed, c.nickname));
        if (this.hud.activeBanner && isMatch(this.hud.activeBanner.seed, "")) {
          this.hud.activeBanner = null;
        }
        this.hud.bannerQueue = this.hud.bannerQueue.filter((b) => !isMatch(b.seed, ""));
      } else {
        // ban or veto: remove all traces from active screen without teleporting climber!
        this.fx.spawnQueue = this.fx.spawnQueue.filter((q) => !isMatch(q.user_id, q.username || q.nickname));
        this.fx.telegraphs = this.fx.telegraphs.filter((t) => !isMatch(t.seed, t.nickname));
        for (let i = 0; i < this.fx.boulders.length; i++) {
          const b = this.fx.boulders[i];
          if (b.active && isMatch(b.seed, b.nickname)) b.active = false;
        }
        this.hud.commentBlocks = this.hud.commentBlocks.filter((c) => !isMatch(c.seed, c.nickname));
        if (this.hud.activeBanner && isMatch(this.hud.activeBanner.seed, "")) {
          this.hud.activeBanner = null;
        }
        this.hud.bannerQueue = this.hud.bannerQueue.filter((b) => !isMatch(b.seed, ""));
        this.pendingScars = this.pendingScars.filter((s) => !isMatch(s.user_id, s.nickname));
        this.pendingHighlights = this.pendingHighlights.filter((h) => !isMatch(h.user_id, h.actor));
      }
    }

    applySnapshot(snap) {
      if (!snap) return;
      if (typeof snap.reset_epoch === "number") this.resetEpoch = snap.reset_epoch;
      if (typeof snap.world_seed === "number") this.worldSeed = snap.world_seed;
      if (typeof snap.tower_level === "number") this.towerLevel = Math.max(1, snap.tower_level);
      if (typeof snap.paused === "boolean") this.paused = snap.paused;
      if (typeof snap.pinned_rival === "string") this.pinnedRival = snap.pinned_rival;
      if (snap.last_fall !== undefined) this.lastFall = snap.last_fall;
      if (Array.isArray(snap.scars)) this.scars = snap.scars;
      if (snap.team_scores) this.teamScores = snap.team_scores;
      if (typeof snap.checkpoint_meters === "number") this.checkpointMeters = snap.checkpoint_meters;
      if (typeof snap.highest_meters === "number") this.highestMeters = snap.highest_meters;
      if (Array.isArray(snap.saboteurs)) this.saboteurs = snap.saboteurs;
      if (Array.isArray(snap.saviors)) this.saviors = snap.saviors;
      if (snap.adapter_status) {
        this.isSimulation = snap.adapter_status.mode === "mock";
      }

      this.world.build(this.config.tower_height_meters, this.config.checkpoint_interval, this.towerLevel, this.worldSeed);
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
        if (typeof data.world_seed === "number") this.worldSeed = data.world_seed;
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
        this.fx.burst(this.climber.x, this.climberScreenY - 50, "#10b981", 28);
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
          power: 2.4,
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
      this.hyperLockTimer = 0;
      this.hyperCooldown = 0;
      this.hitStopTimer = 0;
      this.slowMoTimer = 0;
      this.timeScale = 1.0;
      this.worldZoom = 1.0;
      this.targetZoom = 1.0;
      this.pendingScars = [];
      this.pendingHighlights = [];
      this.comboCount = 0;
      this.comboTimer = 0;
      this.fx.reset();
      this.hud.reset();
      this.ego.reset();
      this.world.build(this.config.tower_height_meters, this.config.checkpoint_interval, this.towerLevel, this.worldSeed);
      this.climber.reset(0, 0);
      this.camMeters = 0;
      this.prevCamMeters = 0;
      this.camVel = 0;
      this.hud.pushBanner("YENİ TUR BAŞLADI!", `Hedef: ${this.config.tower_height_meters}m Zirve 🚀`, "", "round", "#00f0ff", 2.2, 2);
    }

    resetSession() {
      this.towerLevel = 1;
      this.highestMeters = 0;
      this.saboteurs = [];
      this.saviors = [];
      this.scars = [];
      this.teamScores = { left: 0, right: 0 };
      this.tugHistory = [];
      this.userHitHistory.clear();
      this.resetRound();
    }

    enqueueEvent(ev) {
      if (!ev) return;
      this.lastViewerEventAt = this.elapsed;

      if (ev.type === "gift") {
        this._updateLocalLeaderboard(ev);
        const coins = Math.max(1, ev.coins || 1) * Math.max(1, ev.count || 1);
        const isRescue = ev.effect === "rescue_jetpack" || ev.effect === "rescue_elevator";
        this.tugHistory.push({ ts: this.elapsed, isSabotage: !isRescue, coins });
        if (this.tugHistory.length > 200) this.tugHistory.shift();
        if (ev.team_side === "left" || ev.team_side === "right") {
          this.teamScores[ev.team_side] = (this.teamScores[ev.team_side] || 0) + coins * 5;
        } else {
          this.teamScores[isRescue ? "right" : "left"] = (this.teamScores[isRescue ? "right" : "left"] || 0) + coins * 5;
        }
      } else if (ev.type === "like" && (ev.team_side === "left" || ev.team_side === "right")) {
        this.teamScores[ev.team_side] = (this.teamScores[ev.team_side] || 0) + (ev.count || 1);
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
      if (list.length > 200) list.length = 200;
    }

    _drainQueue(rawDt) {
      this.fx.spawnCooldown -= rawDt;
      if (this.fx.spawnCooldown > 0 || this.fx.spawnQueue.length === 0) return;

      const ev = this.fx.spawnQueue.shift();
      this.fx.spawnCooldown = ev.type === "gift" ? 0.09 : 0.03;

      if (ev.type === "gift" && (!ev.effect || ev.effect.startsWith("sabotage") || ev.effect === "earthquake_boss")) {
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
      if (ev.type === "join") {
        this.ego.reactToEvent("join", ev.nickname || ev.username, this.config, this.audio);
        return;
      }
      if (ev.type === "share") {
        this.climber.invulnTimer = Math.max(this.climber.invulnTimer, 2.5);
        this.hud.pushBanner(`📢 @${ev.nickname} PAYLAŞTI!`, "+2.5sn Mini Kalkan Aktif! 🛡️", ev.avatar_url, ev.username, "#38bdf8", 2.5, 3);
        if (this.audio) this.audio.playFollow();
        return;
      }
      if (ev.type === "follow") {
        this.climber.invulnTimer = Math.max(this.climber.invulnTimer, 2.5);
        this.feverCharge = Math.min(100, this.feverCharge + 14);
        this.hud.pushBanner(`⭐ @${ev.nickname} TAKİP ETTİ!`, "+2.5sn Kalkan & Turbo Desteği!", ev.avatar_url, ev.username, "#22d3ee", 2.4, 3);
        if (this.audio) this.audio.playFollow();
        return;
      }
      if (ev.type === "comment") {
        this.hud.addComment(ev, this.config, this.elapsed);
        if (this.audio) this.audio.playComment();
        if (ev.chat_action === "community_push") {
          this.fx.scheduleTelegraph(
            {
              type: "gift",
              user_id: ev.user_id,
              username: ev.username,
              nickname: ev.nickname,
              avatar_url: ev.avatar_url,
              effect: "sabotage_small",
              power: 0.45,
              count: 1,
            },
            this.climber,
            this.config,
            this.audio
          );
        } else if (ev.chat_action === "community_hop") {
          this.feverCharge = Math.min(100, this.feverCharge + 6);
          this.fx.spawnLikeOrbs({ count: 4 });
        }
        return;
      }

      if (ev.type === "gift") {
        const eff = ev.effect || "sabotage_small";
        if (eff === "rescue_jetpack") {
          const savedNearTelegraph = this.fx.telegraphs.some((t) => t.timer < 0.55);
          this.climber.activateJetpack(4.2, ev.nickname);
          this.fx.triggerFlash("#fbbf24", 0.2, this.config.photosensitive_safe);
          this.fx.spawnShockwave(this.climber.x, this.climberScreenY - 60, 175, "#fbbf24");
          this.ego.reactToEvent("save", ev.nickname, this.config, this.audio);

          if (savedNearTelegraph) {
            this.slowMoTimer = 0.35;
            this.timeScale = 0.45;
            this.hud.pushBanner(`⚡ SON SANİYE KURTARIŞ!`, `${ev.nickname} kalkanı tam zamanında açtı!`, ev.avatar_url, ev.username, "#10b981", 2.6, 4);
            this._recordHighlight("clutch_save", `SON SANİYE KURTARIŞI 🚀`, `${ev.nickname} ${Math.floor(this.climber.meters)}m'de kurtardı!`, 85, ev.nickname, ev.user_id);
          } else {
            this.hud.pushBanner(`${ev.nickname} KURTARDI! 🚀`, "Kalkan + Roket aktif!", ev.avatar_url, ev.username, "#10b981", 2.3, 2);
          }
          if (this.audio) this.audio.playJetpack();
          return;
        }
        if (eff === "rescue_elevator") {
          this.climber.activateElevator(22, this.config.tower_height_meters);
          this.fx.triggerFlash("#00f0ff", 0.2, this.config.photosensitive_safe);
          this.fx.spawnShockwave(this.climber.x, this.climberScreenY - 60, 195, "#00f0ff");
          this.ego.reactToEvent("save", ev.nickname, this.config, this.audio);
          this.hud.pushBanner(`${ev.nickname} ASANSÖR ATTI! 💎`, "+22m Işınlanma!", ev.avatar_url, ev.username, "#00f0ff", 2.4, 3);
          if (this.audio) this.audio.playElevator();
          return;
        }
        if (eff === "earthquake_boss") {
          this.fx.addTrauma(0.7);
          this.fx.triggerFlash("#fbbf24", 0.22, this.config.photosensitive_safe);
          this.targetZoom = 1.07;
          this.hud.pulseThrone();
          if (this.audio) this.audio.playEarthquake();
          this.hud.pushBanner(`${ev.nickname} DEPREM BAŞLATTI! 🌌`, "Dev boss meteoru geliyor!!", ev.avatar_url, ev.username, "#fbbf24", 2.8, 4);
        } else if (this.saboteurs[0] && this.saboteurs[0].user_id === ev.user_id) {
          this.hud.pulseThrone();
        }
        this.fx.scheduleTelegraph(ev, this.climber, this.config, this.audio);
      }
    }

    _recordHighlight(kind, title, subtitle, score, actor, userId = "") {
      this.highlightSeq += 1;
      this.pendingHighlights.push({
        id: `${kind}_${Date.now().toString(36)}_${this.highlightSeq}`,
        kind,
        title,
        subtitle,
        score,
        meters: Number(this.climber.meters.toFixed(1)),
        actor: actor || "",
        user_id: userId || "",
        timestamp: Date.now() / 1000,
      });
      if (this.pendingHighlights.length > 12) this.pendingHighlights.shift();
    }

    _step(rawDt) {
      if (this.paused) return;
      this.elapsed += rawDt;
      this.hud.update(rawDt);
      this.ego.update(rawDt, { meters: this.climber.meters }, this.config, this.audio);
      this._drainQueue(rawDt);

      // Autonomous 0-Viewer Tower Hazards when room has been quiet > 12s
      if (this.config.idle_hazards_enabled && this.climber.state !== "CELEBRATE" && this.elapsed - this.lastViewerEventAt > 12.0) {
        this.nextHazardIn -= rawDt;
        if (this.nextHazardIn <= 0) {
          this.nextHazardIn = 9.0 + Math.random() * 5.0;
          this.fx.scheduleTowerHazard(this.climber, this.audio);
        }
      }

      if (this.hitStopTimer > 0) {
        this.hitStopTimer -= rawDt;
        return;
      }

      if (this.slowMoTimer > 0) {
        this.slowMoTimer -= rawDt;
        if (this.slowMoTimer <= 0) {
          this.timeScale = 1.0;
          this.targetZoom = this.climber.meters >= this.config.tower_height_meters * 0.8 ? 0.96 : 1.0;
        }
      }

      const dt = rawDt * this.timeScale;

      if (this.comboTimer > 0) {
        this.comboTimer -= rawDt;
        if (this.comboTimer <= 0) this.comboCount = 0;
      }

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
      const biomeState = this.biomes.getBiomeState(this.climber.meters, this.config.theme_override, this.config.tower_height_meters);
      this.biomes.update(dt, biomeState, this.audio);
      this.world.update(dt, this.elapsed);

      const maxM = this.config.tower_height_meters;
      if (this.climber.meters >= maxM * 0.8 && this.climber.state !== "CELEBRATE") {
        this.heartbeatAcc += rawDt;
        if (this.heartbeatAcc >= 0.72) {
          this.heartbeatAcc = 0;
          if (this.audio) this.audio.playHeartbeat();
        }
        if (this.slowMoTimer <= 0) this.targetZoom = 0.96; // subtle Vertigo zoom-out near summit
      } else if (this.slowMoTimer <= 0) {
        this.targetZoom = 1.0;
      }

      const prevCelebrate = this.climber.state === "CELEBRATE";
      this.climber.step(dt, this.config, speedMult, biomeState.windX, this.audio, this.fx, (m, won) => {
        if (m > this.highestMeters) this.highestMeters = m;
        const cpInt = this.config.checkpoint_interval;
        const nextCp = Math.floor(m / cpInt) * cpInt;
        if (nextCp > this.checkpointMeters && nextCp < maxM) {
          this.checkpointMeters = nextCp;
          this.fx.burst(this.climber.x, this.climberScreenY - 50, "#10b981", 26);
          this.fx.spawnText(this.climber.x, this.climberScreenY - 120, `CHECKPOINT ${nextCp}m! 🔒`, "#10b981", 32);
          if (this.audio) this.audio.playCheckpoint();
        }
        if (won) {
          this.slowMoTimer = 0.65;
          this.timeScale = 0.35;
          this.targetZoom = 1.14;
          this.fx.triggerFlash("#fbbf24", 0.22, this.config.photosensitive_safe);
          this.fx.spawnShockwave(this.climber.x, this.climberScreenY - 60, 290, "#fbbf24");
          this.fx.spawnConfetti(this.towerCenter, 720, 75);
          this.ego.reactToEvent("victory", "", this.config, this.audio);
          this._recordHighlight("summit_win", `KULE #${this.towerLevel} ZİRVE ZAFERİ 🏆`, `100m tamamlandı!`, 100, this.saviors[0]?.nickname || "");
          if (this.audio) this.audio.playVictory();
          if (typeof this.onWinCallback === "function") this.onWinCallback();
        }
      });

      if (prevCelebrate && this.climber.state === "CELEBRATE") {
        if (Math.random() < 0.25) this.fx.spawnConfetti(this.towerCenter, 700, 3);
        if (this.climber.stateTimer <= 0) {
          this.towerLevel += 1;
          this.worldSeed = ((this.worldSeed * 1664525 + 1013904223) >>> 0);
          this.checkpointMeters = 0;
          this.lastFall = null;
          this.world.build(maxM, this.config.checkpoint_interval, this.towerLevel, this.worldSeed);
          this.climber.reset(0, 0);
          this.camMeters = 0;
          this.prevCamMeters = 0;
          this.targetZoom = 1.0;
          this.hud.pushBanner(`KULE #${this.towerLevel} BAŞLADI!`, "Daha dar basamaklar, yeni düzen!", "", "lvl", "#00f0ff", 2.4, 3);
        }
      }

      this.prevCamMeters = this.camMeters;
      const targetCam = this.climber.state === "TUMBLE" ? Math.max(0, this.climber.meters - 2.0) : this.climber.meters;
      const omega = this.climber.state === "TUMBLE" ? 9.5 : 6.5;
      const camAcc = omega * omega * (targetCam - this.camMeters) - 2 * omega * this.camVel;
      this.camVel += camAcc * dt;
      this.camMeters = clamp(this.camMeters + this.camVel * dt, 0, maxM);
      this.worldZoom = lerp(this.worldZoom, this.targetZoom, Math.min(1, rawDt * 5));

      const liveClimberY = this.climberScreenY - (this.climber.meters - this.camMeters) * this.pxPerMeter + this.climber.yOffset - 60;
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

      if (hasShield && !(isBoss && this.config.boss_pierces_shield)) {
        this.fx.burst(b.x, b.y, "#fbbf24", 18);
        this.fx.spawnShockwave(b.x, b.y, 130, "#fbbf24");
        this.fx.spawnText(b.x, b.y - 30, "KALKAN KIRDI! 🛡️", "#fbbf24", 26);
        if (this.audio) this.audio.playShieldDeflect();
        return;
      }

      if (b.kind === "sabotage_big") {
        this.climber.freezeTimer = Math.max(this.climber.freezeTimer, 1.8);
        this.ego.reactToEvent("freeze", b.nickname, this.config, this.audio);
      }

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
        this.fx.burst(this.climber.x, this.climberScreenY - 50, "#10b981", 16);
        const guardTxt = this.checkpointMeters > 0 ? "CHECKPOINT KORUDU! 🔒" : "ZEMİN KORUDU! 🛡️";
        this.fx.spawnText(this.climber.x, this.climberScreenY - 120, guardTxt, "#10b981", 27);
        if (this.audio) this.audio.playShieldDeflect();
        return;
      }

      const hitAtMeters = Number(this.climber.meters.toFixed(1));
      if (!b.isHazard) {
        this.lastFall = {
          meters: hitAtMeters,
          by_nickname: b.nickname,
          user_id: b.seed || "",
          lost_meters: Number(lost.toFixed(1)),
        };

        // Leave permanent Graffiti Wall Scar on major drops (>= 7m or >= 80m!)
        if (lost >= 7.0 || hitAtMeters >= maxM * 0.8) {
          const scar = {
            meters: hitAtMeters,
            side: this.climber.x < this.towerCenter ? -1 : 1,
            user_id: b.seed,
            nickname: b.nickname,
            lost_meters: Number(lost.toFixed(1)),
            avatar_url: b.avatarUrl || "",
            timestamp: Date.now() / 1000,
          };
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
      }

      for (const [uid, arr] of this.userHitHistory.entries()) {
        while (arr.length && this.elapsed - arr[0] > 30) arr.shift();
        if (arr.length === 0) this.userHitHistory.delete(uid);
      }
      const hist = this.userHitHistory.get(b.seed) || [];
      hist.push(this.elapsed);
      this.userHitHistory.set(b.seed, hist);

      const dir = b.x < this.climber.x ? 1 : -1;
      if (this.climber.state === "HIT" || this.climber.state === "TUMBLE" || this.climber.state === "STUNNED") {
        this.climber.addTumbleImpact(newMeters, dir);
      } else {
        this.climber.startHit(newMeters, b.power, dir);
        this.hitStopTimer = isBoss ? 0.11 : 0.08;
        this.slowMoTimer = 0.25;
        this.timeScale = 0.45;
      }

      this.fx.addTrauma(isBoss ? 0.75 : Math.min(0.55, 0.28 + b.power * 0.08));
      this.fx.triggerChroma(isBoss ? 0.18 : 0.1);
      this.fx.triggerFlash("#ff2e63", 0.2, this.config.photosensitive_safe);
      this.fx.spawnShockwave(this.climber.x, this.climberScreenY - 60, isBoss ? 260 : 155, "#ff3b7f");
      this.fx.burst(this.climber.x, this.climberScreenY - 60, "#ff3b7f", 28);
      if (isBoss) this.fx.spawnCrack(this.climber.x, this.climberScreenY);
      this.fx.spawnText(this.climber.x, this.climberScreenY - 125, `-${lost.toFixed(1)}m 😈`, "#ff3b7f", 38);

      if (!b.isHazard) {
        const countTag = b.count > 1 ? ` (x${b.count})` : "";
        if (hitAtMeters >= maxM * 0.85) {
          this.ego.reactToEvent("hit", b.nickname, this.config, this.audio);
          this.hud.pushBanner(`🎯 KESKİN NİŞANCI: ${b.nickname}!`, `${hitAtMeters}m'de -${lost.toFixed(1)}m YIKTI!`, b.avatarUrl, b.seed, "#fbbf24", 2.7, 4);
          this._recordHighlight("sniper_fall", `${hitAtMeters}m'de ${b.nickname} YIKTI 💀`, `-${lost.toFixed(1)}m zirve düşüşü!`, 95, b.nickname, b.seed);
        } else if (hist.length >= 3) {
          this.ego.reactToEvent("sniper", b.nickname, this.config, this.audio);
          this.hud.pushBanner(`😤 YİNE Mİ SEN ${b.nickname}?!`, `30 sn'de 3. kez vurdu (-${lost.toFixed(1)}m)!`, b.avatarUrl, b.seed, "#ff3b7f", 2.5, 3);
        } else {
          this.ego.reactToEvent("hit", b.nickname, this.config, this.audio);
          this.hud.pushBanner(`${b.nickname}${countTag} DÜŞÜRDÜ! 😈`, `-${lost.toFixed(1)}m aşağı yuvarlandı!`, b.avatarUrl, b.seed, "#ff3b7f", 2.2, 2);
        }
      }

      if (this.audio) this.audio.playHit(b.kind);
    }

    render(alpha) {
      const ctx = this.ctx;
      const interpCam = lerp(this.prevCamMeters, this.camMeters, alpha);
      const meterToY = (m) => this.climberScreenY - (m - interpCam) * this.pxPerMeter;

      const biomeState = this.biomes.getBiomeState(interpCam, this.config.theme_override, this.config.tower_height_meters);
      const isDanger = this.climber.meters >= this.config.tower_height_meters * 0.8 && this.climber.state !== "CELEBRATE";

      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.fillStyle = "#060914";
      ctx.fillRect(0, 0, this.W, this.H);

      ctx.save();
      ctx.translate(this.W / 2 + this.fx.shakeX, this.H / 2 + this.fx.shakeY);
      if (Math.abs(this.fx.shakeRot) > 0.0001) ctx.rotate(this.fx.shakeRot);
      if (Math.abs(this.worldZoom - 1.0) > 0.001) ctx.scale(this.worldZoom, this.worldZoom);
      ctx.translate(-this.W / 2, -this.H / 2);

      const billboardData = {
        topSupporter: this.saviors[0] || this.saboteurs[0] || null,
        streamTitle: this.config.stream_title,
        pinnedRival: this.pinnedRival,
        highestMeters: this.highestMeters,
        feverCharge: this.feverCharge,
      };
      this.biomes.render(
        ctx,
        interpCam,
        biomeState,
        this.elapsed,
        this.config.fx_quality,
        this.config.tower_height_meters,
        this.pxPerMeter,
        billboardData,
        this.avatars
      );

      // Clip gameplay platforms, scars, climber, and projectiles cleanly below 424px Top HUD
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 424, this.W, this.H - 424);
      ctx.clip();

      this.world.renderScars(ctx, this.scars, meterToY, interpCam, this.avatars);
      this.world.render(ctx, meterToY, interpCam, this.checkpointMeters, biomeState.accent, biomeState.ledge, this.elapsed);

      const liveClimberY = this.climberScreenY - (this.climber.meters - interpCam) * this.pxPerMeter + this.climber.yOffset - 60;
      this.climber.render(
        ctx,
        alpha,
        this.elapsed,
        biomeState.accent,
        isDanger,
        biomeState.surface,
        meterToY,
        this.feverMode,
        this.ego.activeBubble
      );

      this.fx.renderTelegraphs(ctx, this.avatars, this.elapsed, liveClimberY);
      this.fx.renderBoulders(ctx, alpha, this.avatars, graphemeTruncate);
      this.fx.renderEffects(ctx, this.climber.state);

      ctx.restore();
      ctx.restore();

      this.fx.renderFlashAndChroma(ctx);

      if (isDanger) {
        const a = 0.1 + Math.abs(Math.sin(this.elapsed * 6)) * 0.18;
        ctx.strokeStyle = `rgba(255, 35, 90, ${a.toFixed(2)})`;
        ctx.lineWidth = 28;
        ctx.strokeRect(14, 14, this.W - 28, this.H - 28);
      } else if (this.feverMode !== "NORMAL") {
        const a = 0.08 + Math.abs(Math.sin(this.elapsed * 8)) * 0.12;
        ctx.strokeStyle = this.feverMode === "HYPER" ? `rgba(251, 191, 36, ${a.toFixed(2)})` : `rgba(236, 72, 153, ${a.toFixed(2)})`;
        ctx.lineWidth = 22;
        ctx.strokeRect(11, 11, this.W - 22, this.H - 22);
      }

      const cutoff = this.elapsed - 45;
      let sabCoins = 0, savCoins = 0;
      for (let i = 0; i < this.tugHistory.length; i++) {
        const item = this.tugHistory[i];
        if (item.ts < cutoff) continue;
        if (item.isSabotage) sabCoins += item.coins;
        else savCoins += item.coins;
      }
      const tugRatio = sabCoins + savCoins > 0 ? sabCoins / (sabCoins + savCoins) : 0.5;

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
          teamScores: this.teamScores,
          saboteurs: this.saboteurs,
          saviors: this.saviors,
          lastFall: this.lastFall,
          pinnedRival: this.pinnedRival,
          climberState: this.climber.state,
          celebrateTimer: this.climber.stateTimer,
          paused: this.paused,
          isSimulation: this.isSimulation,
          elapsed: this.elapsed,
        },
        this.avatars
      );
    }
  }

  window.SkyClimbEngine = SkyClimbEngine;
})();
