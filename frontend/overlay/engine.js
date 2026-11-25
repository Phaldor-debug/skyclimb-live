/**
 * SkyClimb (Sabotaj Kulesi) — Deterministic 2D Arcade Physics & State Engine
 *
 * - 1080x1920 virtual canvas with TikTok Safe-Zone layout:
 *   Top 0..210px clear (host bar), Right 907..1080px clear (TikTok buttons),
 *   Bottom 1344..1920px atmospheric tower/debris only (chat overlay sits here).
 * - Fixed timestep 120Hz (dt clamped <= 0.05s) + substepping for boulders.
 * - Object pools for boulders (max 25), particles (250), floating texts (20), comment blocks (6).
 */
class SkyClimbEngine {
  constructor(canvas, avatarCache, audioEngine) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.avatars = avatarCache;
    this.audio = audioEngine;

    this.W = 1080;
    this.H = 1920;

    // Safe active gameplay box
    this.SAFE = {
      left: 36,
      right: 888,
      top: 215,
      bottom: 1320,
    };

    // Tower geometry
    this.towerLeft = 175;
    this.towerRight = 765;
    this.towerCenter = (this.towerLeft + this.towerRight) / 2;
    this.pxPerMeter = 42;
    this.climberScreenY = 980; // Climber stays framed right in the mobile eye-line

    // Config (live-updated via WS)
    this.config = {
      tower_height_meters: 100,
      checkpoint_interval: 25,
      uninterrupted_climb_seconds: 220,
      base_rose_drop_min: 2.0,
      base_rose_drop_max: 15.0,
      max_boulders_on_screen: 25,
      max_comment_blocks: 6,
      comment_cooldown_sec: 10,
      sound_volume: 0.8,
      muted: false,
      show_safe_zone: false,
    };

    // Palettes per tower level
    this.palettes = [
      { name: "SİBER KULE", bg1: "#070b1a", bg2: "#131836", accent: "#00f0ff", accent2: "#ff2e93", ledge: "#1e2a55" },
      { name: "GÜN BATIMI", bg1: "#14081a", bg2: "#2b1033", accent: "#ff6b35", accent2: "#ffd166", ledge: "#3b1c47" },
      { name: "MATRİKS", bg1: "#05140e", bg2: "#0a291e", accent: "#10ff88", accent2: "#00e5ff", ledge: "#123d2d" },
      { name: "ALTIN ZİRVE", bg1: "#171104", bg2: "#2e2108", accent: "#fbbf24", accent2: "#f43f5e", ledge: "#42300e" },
    ];

    // Game state
    this.towerLevel = 1;
    this.meters = 0;
    this.visualMeters = 0;
    this.checkpointMeters = 0;
    this.highestMeters = 0;

    // State machine: CLIMB | HIT | FALLING | STUNNED | RECOVER | JETPACK | ELEVATOR | CELEBRATE
    this.state = "CLIMB";
    this.stateTimer = 0;
    this.fallStartMeters = 0;
    this.fallTargetMeters = 0;
    this.fallDuration = 0.65;
    this.jetpackSpeedBoost = 3.2;
    this.elevatorTargetMeters = 0;
    this.likeBoostTimer = 0;
    this.invulnTimer = 0;
    this.dangerPulse = 0;
    this.heartbeatAcc = 0;

    // Climber visual coords
    this.climberX = this.towerCenter;
    this.climberY = this.climberScreenY;
    this.climberDir = 1;
    this.climberTilt = 0;
    this.hopPhase = 0;

    // Camera effects
    this.shakeTime = 0;
    this.shakeMag = 0;
    this.flashAlpha = 0;
    this.flashColor = "#ffffff";
    this.timeScale = 1.0;
    this.slowMoTimer = 0;

    // Leaderboards & Impact banner
    this.saboteurs = [];
    this.saviors = [];
    this.banner = null; // { title, sub, avatarUrl, seed, color, timer, maxTimer }

    // Event / Gift Storm queue
    this.spawnQueue = [];
    this.pendingRoseAgg = new Map(); // user_id -> { event, count }
    this.commentCooldowns = new Map();

    // Object Pools
    this.boulders = Array.from({ length: 40 }, () => ({
      active: false,
      x: 0, y: 0, vx: 0, vy: 0, r: 28,
      rot: 0, vrot: 0,
      kind: "sabotage",
      power: 1,
      count: 1,
      nickname: "",
      avatarUrl: "",
      seed: "u",
      icon: "🌹",
      hitDone: false,
    }));

    this.particles = Array.from({ length: 260 }, () => ({
      active: false,
      x: 0, y: 0, vx: 0, vy: 0,
      size: 6, color: "#00f0ff",
      life: 0, maxLife: 1, gravity: 450,
    }));

    this.floatingTexts = Array.from({ length: 24 }, () => ({
      active: false,
      x: 0, y: 0, vy: -80,
      text: "", color: "#ffffff", size: 32,
      life: 0, maxLife: 1.2,
    }));

    this.commentBlocks = []; // max 6
    this.orbs = []; // like boost orbs

    // Pre-generate starfield for cheap rendering
    this.stars = Array.from({ length: 70 }, (_, i) => ({
      x: (i * 173) % this.W,
      y: (i * 293) % this.H,
      r: (i % 3) + 1.2,
      speed: 12 + (i % 4) * 9,
      alpha: 0.25 + (i % 5) * 0.12,
    }));

    this.onWinCallback = null;
    this.rafId = null;
    this.lastTs = 0;
    this.acc = 0;
    this.STEP = 1 / 120;
    this.elapsed = 0;
  }

  start() {
    this.lastTs = performance.now();
    const tick = (now) => {
      try {
        const rawDt = (now - this.lastTs) / 1000;
        this.lastTs = now;
        const dt = Math.min(Math.max(rawDt, 0), 0.05);
        this.acc += dt;
        while (this.acc >= this.STEP) {
          this._step(this.STEP);
          this.acc -= this.STEP;
        }
        this.render();
      } catch (err) {
        console.error("SkyClimb frame error:", err);
      }
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  applyConfig(cfg) {
    if (!cfg) return;
    Object.assign(this.config, cfg);
    if (this.audio) {
      this.audio.setConfig(this.config.sound_volume, this.config.muted);
    }
  }

  applySnapshot(snap) {
    if (!snap) return;
    if (typeof snap.tower_level === "number") this.towerLevel = Math.max(1, snap.tower_level);
    if (typeof snap.current_meters === "number") {
      this.meters = Math.max(0, Math.min(this.config.tower_height_meters, snap.current_meters));
      this.visualMeters = this.meters;
    }
    if (typeof snap.checkpoint_meters === "number") this.checkpointMeters = snap.checkpoint_meters;
    if (typeof snap.highest_meters === "number") this.highestMeters = snap.highest_meters;
    if (Array.isArray(snap.saboteurs)) this.saboteurs = snap.saboteurs;
    if (Array.isArray(snap.saviors)) this.saviors = snap.saviors;
  }

  resetRound() {
    this.meters = 0;
    this.visualMeters = 0;
    this.checkpointMeters = 0;
    this.state = "CLIMB";
    this.stateTimer = 0;
    this.invulnTimer = 0;
    this.likeBoostTimer = 0;
    this.spawnQueue.length = 0;
    this.pendingRoseAgg.clear();
    for (const b of this.boulders) b.active = false;
    this.orbs.length = 0;
    this.commentBlocks.length = 0;
    this._showBanner("YENİ TUR BAŞLADI!", `Hedef: ${this.config.tower_height_meters}m Zirve 🚀`, "", "round", "#00f0ff", 2.2);
  }

  resetSession() {
    this.towerLevel = 1;
    this.highestMeters = 0;
    this.saboteurs = [];
    this.saviors = [];
    this.resetRound();
  }

  enqueueEvent(ev) {
    if (!ev) return;
    if (ev.type === "gift") {
      this._updateLocalLeaderboard(ev);
    }
    if (this.spawnQueue.length >= 300) {
      if (ev.type === "like" || ev.type === "comment") return;
      this.spawnQueue.shift();
    }
    this.spawnQueue.push(ev);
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

  _drainSpawnQueue() {
    if (this.spawnQueue.length === 0) return;

    // Max 3 event spawns per physics tick batch (prevents gift storm freeze)
    let budget = 3;
    while (budget > 0 && this.spawnQueue.length > 0) {
      const ev = this.spawnQueue.shift();
      budget--;
      this._dispatchEvent(ev);
    }
  }

  _activeBoulderCount() {
    let n = 0;
    for (let i = 0; i < this.boulders.length; i++) {
      if (this.boulders[i].active) n++;
    }
    return n;
  }

  _dispatchEvent(ev) {
    if (ev.type === "like") {
      const count = Math.min(6, Math.max(1, Math.round((ev.count || 1) / 3)));
      for (let i = 0; i < count; i++) {
        if (this.orbs.length >= 60) this.orbs.shift();
        this.orbs.push({
          x: this.towerLeft + 60 + Math.random() * (this.towerRight - this.towerLeft - 120),
          y: this.SAFE.bottom - 20 + Math.random() * 80,
          vy: -360 - Math.random() * 140,
          r: 22,
          avatarUrl: ev.avatar_url,
          seed: ev.username || "like",
        });
      }
      this.likeBoostTimer = Math.min(4.0, this.likeBoostTimer + 0.7);
      if (this.audio) this.audio.playLike();
      return;
    }

    if (ev.type === "comment") {
      const nowSec = this.elapsed;
      const last = this.commentCooldowns.get(ev.user_id) || -999;
      if (nowSec - last < this.config.comment_cooldown_sec) return;
      this.commentCooldowns.set(ev.user_id, nowSec);
      if (this.commentCooldowns.size > 300) {
        const firstKey = this.commentCooldowns.keys().next().value;
        this.commentCooldowns.delete(firstKey);
      }

      if (this.commentBlocks.length >= this.config.max_comment_blocks) {
        this.commentBlocks.shift();
      }
      this.commentBlocks.push({
        x: this.SAFE.left + 18 + Math.random() * 440,
        y: 690 + Math.random() * 320,
        text: (ev.comment_text || "").slice(0, 34),
        nickname: (ev.nickname || ev.username || "İzleyici").slice(0, 16),
        avatarUrl: ev.avatar_url,
        seed: ev.username || "chat",
        life: 6.0,
        maxLife: 6.0,
      });
      if (this.audio) this.audio.playComment();
      return;
    }

    if (ev.type === "follow") {
      this._spawnFloatingText(this.towerCenter, this.climberY - 90, `+TAKİP! ${ev.nickname}`, "#22d3ee", 30);
      this.likeBoostTimer = Math.min(4.0, this.likeBoostTimer + 1.2);
      return;
    }

    if (ev.type === "gift") {
      const effect = ev.effect || "sabotage_small";
      const count = Math.max(1, ev.count || 1);

      if (effect === "rescue_jetpack") {
        this._activateJetpack(ev);
        return;
      }
      if (effect === "rescue_elevator") {
        this._activateElevator(ev);
        return;
      }
      if (effect === "earthquake_boss") {
        this._spawnEarthquakeBoss(ev);
        return;
      }

      // Sabotage boulders (small / big) — merge if storm exceeds cap
      const maxCap = Math.min(this.boulders.length, this.config.max_boulders_on_screen);
      const activeNow = this._activeBoulderCount();
      if (activeNow >= maxCap || count >= 5) {
        // Spawn one dramatic Mega Boulder representing the entire streak!
        this._spawnBoulder(ev, count, effect === "sabotage_big");
      } else {
        const toSpawn = Math.min(count, maxCap - activeNow);
        const remainder = count - toSpawn;
        for (let i = 0; i < toSpawn; i++) {
          const batchCount = i === 0 && remainder > 0 ? 1 + remainder : 1;
          this._spawnBoulder(ev, batchCount, effect === "sabotage_big");
        }
      }
    }
  }

  _spawnBoulder(ev, count, isBig) {
    const slot = this.boulders.find((b) => !b.active);
    if (!slot) return;

    const isMega = count > 1 || isBig;
    slot.active = true;
    slot.r = isMega ? Math.min(68, 36 + Math.sqrt(count) * 7) : 28;
    // Aim near climber with slight spread so hits feel exciting & readable
    const spread = (Math.random() - 0.5) * 260;
    slot.x = Math.max(this.towerLeft + 40, Math.min(this.towerRight - 40, this.climberX + spread));
    slot.y = this.SAFE.top + 110;
    slot.vx = (this.climberX - slot.x) * 0.65;
    slot.vy = isMega ? 720 : 620 + Math.random() * 160;
    slot.rot = 0;
    slot.vrot = (Math.random() - 0.5) * 6;
    slot.kind = isBig ? "sabotage_big" : "sabotage_small";
    slot.power = (ev.power || 1.0) * (1 + Math.log2(count) * 0.55);
    slot.count = count;
    slot.nickname = ev.nickname || ev.username || "İzleyici";
    slot.avatarUrl = ev.avatar_url;
    slot.seed = ev.username || "sabotage";
    slot.icon = isBig ? "☄️" : "🌹";
    slot.hitDone = false;

    if (this.audio) this.audio.playBoulderLaunch();
  }

  _spawnEarthquakeBoss(ev) {
    this._triggerShake(0.95, 24);
    this._triggerFlash("#ff2e63", 0.38);
    if (this.audio) this.audio.playEarthquake();

    // Giant PFP Boss Meteor
    const slot = this.boulders.find((b) => !b.active);
    if (slot) {
      slot.active = true;
      slot.r = 74;
      slot.x = this.climberX;
      slot.y = this.SAFE.top + 90;
      slot.vx = 0;
      slot.vy = 780;
      slot.rot = 0;
      slot.vrot = 3;
      slot.kind = "earthquake_boss";
      slot.power = ev.power || 2.2;
      slot.count = ev.count || 1;
      slot.nickname = ev.nickname || ev.username;
      slot.avatarUrl = ev.avatar_url;
      slot.seed = ev.username || "boss";
      slot.icon = "🌌";
      slot.hitDone = false;
    }
    this._showBanner(
      `${ev.nickname} DEPREM BAŞLATTI! 🌌`,
      "Zirve sallanıyor — tutunun!!",
      ev.avatar_url,
      ev.username,
      "#ff2e63",
      3.0
    );
  }

  _activateJetpack(ev) {
    if (this.state === "CELEBRATE") return;
    this.state = "JETPACK";
    this.stateTimer = 4.2;
    this.invulnTimer = 4.5;
    this.timeScale = 1.0;
    this.slowMoTimer = 0;
    this._triggerFlash("#fbbf24", 0.25);
    this._burstParticles(this.climberX, this.climberY, "#fbbf24", 26);
    this._showBanner(
      `${ev.nickname} KURTARDI! 🚀`,
      "Kalkan + Roket aktif! (+14m)",
      ev.avatar_url,
      ev.username,
      "#10b981",
      2.6
    );
    if (this.audio) this.audio.playJetpack();
  }

  _activateElevator(ev) {
    if (this.state === "CELEBRATE") return;
    const maxM = this.config.tower_height_meters;
    this.elevatorTargetMeters = Math.min(maxM, this.meters + 22);
    this.state = "ELEVATOR";
    this.stateTimer = 1.45;
    this.invulnTimer = 2.5;
    this.timeScale = 1.0;
    this.slowMoTimer = 0;
    this._triggerFlash("#00f0ff", 0.28);
    this._burstParticles(this.climberX, this.climberY, "#00f0ff", 32);
    this._showBanner(
      `${ev.nickname} ASANSÖR ATTI! 💎`,
      "+22m Işınlanma!",
      ev.avatar_url,
      ev.username,
      "#00f0ff",
      2.6
    );
    if (this.audio) this.audio.playElevator();
  }

  _showBanner(title, sub, avatarUrl, seed, color, duration = 2.4) {
    this.banner = {
      title,
      sub,
      avatarUrl,
      seed: seed || "user",
      color,
      timer: duration,
      maxTimer: duration,
    };
  }

  _triggerShake(duration, mag) {
    this.shakeTime = Math.max(this.shakeTime, duration);
    this.shakeMag = Math.max(this.shakeMag, mag);
  }

  _triggerFlash(color, alpha) {
    this.flashColor = color;
    this.flashAlpha = Math.max(this.flashAlpha, alpha);
  }

  _burstParticles(x, y, color, count) {
    let spawned = 0;
    for (let i = 0; i < this.particles.length && spawned < count; i++) {
      const p = this.particles[i];
      if (p.active) continue;
      p.active = true;
      p.x = x;
      p.y = y;
      const ang = Math.random() * Math.PI * 2;
      const spd = 120 + Math.random() * 440;
      p.vx = Math.cos(ang) * spd;
      p.vy = Math.sin(ang) * spd - 140;
      p.size = 4 + Math.random() * 8;
      p.color = color;
      p.maxLife = 0.45 + Math.random() * 0.55;
      p.life = p.maxLife;
      p.gravity = 520;
      spawned++;
    }
  }

  _spawnFloatingText(x, y, text, color, size = 32) {
    const slot = this.floatingTexts.find((f) => !f.active);
    if (!slot) return;
    slot.active = true;
    slot.x = x;
    slot.y = y;
    slot.vy = -95;
    slot.text = text;
    slot.color = color;
    slot.size = size;
    slot.maxLife = 1.35;
    slot.life = slot.maxLife;
  }

  _step(rawDt) {
    this.elapsed += rawDt;
    this._drainSpawnQueue();

    // Handle hit-stop & dramatic slow-motion smoothly
    if (this.slowMoTimer > 0) {
      this.slowMoTimer -= rawDt;
      if (this.slowMoTimer <= 0) this.timeScale = 1.0;
    }
    const dt = rawDt * this.timeScale;

    if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - rawDt);
    if (this.flashAlpha > 0) this.flashAlpha = Math.max(0, this.flashAlpha - rawDt * 1.4);
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - rawDt);
    if (this.likeBoostTimer > 0) this.likeBoostTimer = Math.max(0, this.likeBoostTimer - rawDt);

    if (this.banner) {
      this.banner.timer -= rawDt;
      if (this.banner.timer <= 0) this.banner = null;
    }

    // Update Danger Zone pulse (80m+)
    const maxM = this.config.tower_height_meters;
    if (this.meters >= maxM * 0.8 && this.state !== "CELEBRATE") {
      this.dangerPulse += rawDt * 6;
      this.heartbeatAcc += rawDt;
      if (this.heartbeatAcc >= 0.72) {
        this.heartbeatAcc = 0;
        if (this.audio) this.audio.playHeartbeat();
      }
    } else {
      this.dangerPulse = 0;
    }

    // Update climber state machine
    this._updateClimber(rawDt, dt);

    // Smooth camera tracking
    this.visualMeters += (this.meters - this.visualMeters) * Math.min(1, rawDt * 12);

    // Update boulders with substepping to prevent tunneling
    this._updateBoulders(dt);

    // Update like orbs
    for (let i = this.orbs.length - 1; i >= 0; i--) {
      const o = this.orbs[i];
      o.y += o.vy * dt;
      o.x += Math.sin(this.elapsed * 5 + i) * 35 * dt;
      if (o.y < this.SAFE.top + 40) {
        this.orbs.splice(i, 1);
      }
    }

    // Update comment blocks
    for (let i = this.commentBlocks.length - 1; i >= 0; i--) {
      const cb = this.commentBlocks[i];
      cb.life -= rawDt;
      if (cb.life <= 0) this.commentBlocks.splice(i, 1);
    }

    // Update pooled particles
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      p.life -= rawDt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.vy += p.gravity * rawDt;
      p.x += p.vx * rawDt;
      p.y += p.vy * rawDt;
    }

    // Update floating texts
    for (let i = 0; i < this.floatingTexts.length; i++) {
      const f = this.floatingTexts[i];
      if (!f.active) continue;
      f.life -= rawDt;
      if (f.life <= 0) {
        f.active = false;
        continue;
      }
      f.y += f.vy * rawDt;
    }
  }

  _updateClimber(rawDt, dt) {
    const maxM = this.config.tower_height_meters;
    const baseRate = maxM / Math.max(30, this.config.uninterrupted_climb_seconds);
    const boostMult = this.likeBoostTimer > 0 ? 1.55 : 1.0;

    switch (this.state) {
      case "CLIMB":
      case "RECOVER": {
        this.meters = Math.min(maxM, this.meters + baseRate * boostMult * dt);
        this.hopPhase += dt * (7.5 * boostMult);
        // Zig-zag across tower ledges
        const span = (this.towerRight - this.towerLeft - 170) * 0.5;
        this.climberX = this.towerCenter + Math.sin(this.meters * 0.42) * span;
        this.climberTilt = Math.cos(this.meters * 0.42) * 0.14;

        if (this.state === "RECOVER") {
          this.stateTimer -= rawDt;
          if (this.stateTimer <= 0) this.state = "CLIMB";
        }
        this._checkProgressMilestones();
        break;
      }

      case "JETPACK": {
        this.stateTimer -= rawDt;
        this.meters = Math.min(maxM, this.meters + this.jetpackSpeedBoost * dt);
        this.climberX += (this.towerCenter - this.climberX) * Math.min(1, dt * 6);
        this.climberTilt = 0;
        if (Math.random() < 0.55) {
          this._burstParticles(this.climberX, this.climberY + 42, "#fbbf24", 1);
        }
        this._checkProgressMilestones();
        if (this.state !== "CELEBRATE" && this.stateTimer <= 0) {
          this.state = "RECOVER";
          this.stateTimer = 1.0;
        }
        break;
      }

      case "ELEVATOR": {
        this.stateTimer -= rawDt;
        this.meters = Math.min(maxM, this.meters + (this.elevatorTargetMeters - this.meters) * Math.min(1, dt * 4.5) + 4 * dt);
        this.climberX += (this.towerCenter - this.climberX) * Math.min(1, dt * 8);
        this.climberTilt = 0;
        this._checkProgressMilestones();
        if (this.state !== "CELEBRATE" && (this.stateTimer <= 0 || this.meters >= this.elevatorTargetMeters - 0.2)) {
          this.state = "RECOVER";
          this.stateTimer = 1.2;
        }
        break;
      }

      case "HIT": {
        // 100ms freeze frame (hit-stop) for visceral impact!
        this.stateTimer -= rawDt;
        if (this.stateTimer <= 0) {
          this.state = "FALLING";
          this.stateTimer = 0;
          this.timeScale = 0.35; // 0.3s dramatic slow-mo right as fall begins
          this.slowMoTimer = 0.28;
        }
        break;
      }

      case "FALLING": {
        this.stateTimer += rawDt;
        const t = Math.min(1, this.stateTimer / this.fallDuration);
        const eased = 1 - Math.pow(1 - t, 2);
        this.meters = this.fallStartMeters + (this.fallTargetMeters - this.fallStartMeters) * eased;
        this.climberTilt += dt * 14;
        if (t >= 1) {
          this.meters = this.fallTargetMeters;
          this.climberTilt = 0;
          this.state = "STUNNED";
          this.stateTimer = 0.85;
        }
        break;
      }

      case "STUNNED": {
        this.stateTimer -= rawDt;
        if (this.stateTimer <= 0) {
          this.state = "RECOVER";
          this.stateTimer = 1.35;
          this.invulnTimer = 1.35;
        }
        break;
      }

      case "CELEBRATE": {
        this.stateTimer -= rawDt;
        if (Math.random() < 0.35) {
          const colors = ["#00f0ff", "#ff2e93", "#fbbf24", "#10b981"];
          this._burstParticles(
            this.SAFE.left + Math.random() * (this.SAFE.right - this.SAFE.left),
            450 + Math.random() * 400,
            colors[Math.floor(Math.random() * colors.length)],
            3
          );
        }
        if (this.stateTimer <= 0) {
          this.towerLevel += 1;
          this.meters = 0;
          this.visualMeters = 0;
          this.checkpointMeters = 0;
          this.state = "CLIMB";
          this.invulnTimer = 2.0;
          this._showBanner(`KULE #${this.towerLevel} BAŞLADI!`, "Daha zorlu tırmanış!", "", "lvl", "#00f0ff", 2.4);
        }
        break;
      }
    }
  }

  _checkProgressMilestones() {
    const maxM = this.config.tower_height_meters;
    if (this.meters > this.highestMeters) {
      this.highestMeters = this.meters;
    }

    const cpInterval = this.config.checkpoint_interval;
    const nextCp = Math.floor(this.meters / cpInterval) * cpInterval;
    if (nextCp > this.checkpointMeters && nextCp < maxM) {
      this.checkpointMeters = nextCp;
      this._burstParticles(this.climberX, this.climberY, "#10b981", 28);
      this._spawnFloatingText(this.climberX, this.climberY - 70, `CHECKPOINT ${nextCp}m! 🔒`, "#10b981", 34);
      if (this.audio) this.audio.playCheckpoint();
    }

    if (this.meters >= maxM && this.state !== "CELEBRATE") {
      this.meters = maxM;
      this.state = "CELEBRATE";
      this.stateTimer = 5.5;
      this._triggerFlash("#fbbf24", 0.45);
      this._burstParticles(this.climberX, this.climberY - 40, "#fbbf24", 65);
      if (this.audio) this.audio.playVictory();
      if (typeof this.onWinCallback === "function") {
        this.onWinCallback();
      }
    }
  }

  _updateBoulders(dt) {
    const climberR = 34;
    for (let i = 0; i < this.boulders.length; i++) {
      const b = this.boulders[i];
      if (!b.active) continue;

      const distStep = Math.hypot(b.vx * dt, b.vy * dt);
      const maxMove = Math.max(4, b.r * 0.45);
      const substeps = Math.min(8, Math.max(1, Math.ceil(distStep / maxMove)));
      const subDt = dt / substeps;

      for (let s = 0; s < substeps; s++) {
        b.x += b.vx * subDt;
        b.y += b.vy * subDt;
        b.rot += b.vrot * subDt;

        // Bounce softly inside tower walls
        if (b.x - b.r < this.towerLeft) {
          b.x = this.towerLeft + b.r;
          b.vx = Math.abs(b.vx) * 0.8;
        } else if (b.x + b.r > this.towerRight) {
          b.x = this.towerRight - b.r;
          b.vx = -Math.abs(b.vx) * 0.8;
        }

        if (!b.hitDone) {
          const dx = b.x - this.climberX;
          const dy = b.y - this.climberY;
          const hitDist = b.r + climberR;
          if (dx * dx + dy * dy <= hitDist * hitDist) {
            this._handleBoulderHit(b);
            break;
          }
        }
      }

      if (b.y - b.r > this.H + 80) {
        b.active = false;
      }
    }
  }

  _handleBoulderHit(b) {
    b.hitDone = true;
    b.active = false;

    // Shielded / Invulnerable (Jetpack or Elevator) shatters boulders!
    if (this.state === "JETPACK" || this.state === "ELEVATOR" || this.invulnTimer > 0) {
      this._burstParticles(b.x, b.y, "#fbbf24", 18);
      this._spawnFloatingText(b.x, b.y - 30, "KALKAN KIRDI! 🛡️", "#fbbf24", 26);
      if (this.audio) this.audio.playShieldDeflect();
      return;
    }

    if (this.state === "CELEBRATE") return;

    // Height-scaled drop math (small drop near bottom, dramatic drop near top!)
    const ratio = Math.min(1, Math.max(0, this.meters / this.config.tower_height_meters));
    const baseDrop =
      this.config.base_rose_drop_min +
      (this.config.base_rose_drop_max - this.config.base_rose_drop_min) * ratio;
    const rawDrop = baseDrop * b.power;

    // Earthquake boss can break 1 checkpoint back; normal gifts respect current checkpoint
    let floorLimit = this.checkpointMeters;
    if (b.kind === "earthquake_boss" && this.checkpointMeters >= this.config.checkpoint_interval) {
      floorLimit = Math.max(0, this.checkpointMeters - this.config.checkpoint_interval);
      this.checkpointMeters = floorLimit;
    }

    const newMeters = Math.max(floorLimit, this.meters - rawDrop);
    const lost = this.meters - newMeters;
    if (lost <= 0.05) {
      this._burstParticles(this.climberX, this.climberY, "#10b981", 16);
      const guardText = this.checkpointMeters > 0 ? "CHECKPOINT KORUDU! 🔒" : "ZEMİN KORUDU! 🛡️";
      this._spawnFloatingText(this.climberX, this.climberY - 65, guardText, "#10b981", 28);
      if (this.audio) this.audio.playShieldDeflect();
      return;
    }

    this.fallStartMeters = this.meters;
    this.fallTargetMeters = newMeters;
    this.fallDuration = Math.min(0.9, 0.35 + lost * 0.025);
    this.state = "HIT";
    this.stateTimer = 0.095; // 95ms hit-stop!

    this._triggerShake(0.35, b.kind === "earthquake_boss" ? 22 : 13);
    this._triggerFlash("#ff2e63", 0.28);
    this._burstParticles(this.climberX, this.climberY, "#ff3b7f", 26);
    this._spawnFloatingText(this.climberX, this.climberY - 75, `-${lost.toFixed(1)}m 😈`, "#ff3b7f", 38);

    const countTag = b.count > 1 ? ` (x${b.count})` : "";
    this._showBanner(
      `${b.nickname}${countTag} DÜŞÜRDÜ! 😈`,
      `-${lost.toFixed(1)}m aşağı yuvarlandı!`,
      b.avatarUrl,
      b.seed,
      "#ff3b7f",
      2.3
    );

    if (this.audio) this.audio.playHit();
  }

  /* ===================== RENDERING ===================== */

  render() {
    const ctx = this.ctx;
    const pal = this.palettes[(this.towerLevel - 1) % this.palettes.length];

    ctx.save();
    // Apply screen shake
    if (this.shakeTime > 0) {
      const sx = (Math.random() - 0.5) * 2 * this.shakeMag;
      const sy = (Math.random() - 0.5) * 2 * this.shakeMag;
      ctx.translate(sx, sy);
    }

    // 1. Background gradient + scrolling stars
    const grad = ctx.createLinearGradient(0, 0, 0, this.H);
    grad.addColorStop(0, pal.bg1);
    grad.addColorStop(1, pal.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.W, this.H);

    for (let i = 0; i < this.stars.length; i++) {
      const st = this.stars[i];
      const y = (st.y + this.visualMeters * st.speed) % this.H;
      ctx.fillStyle = `rgba(255,255,255,${st.alpha})`;
      ctx.beginPath();
      ctx.arc(st.x, y, st.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Tower Shaft & Checkpoints & Ledges
    this._renderTower(ctx, pal);

    // 3. Like Orbs & Comment Blocks
    this._renderOrbs(ctx);
    this._renderCommentBlocks(ctx);

    // 4. Climber Avatar
    this._renderClimber(ctx, pal);

    // 5. Boulders (with PFP)
    this._renderBoulders(ctx);

    // 6. Particles & Floating Combat Text
    this._renderParticles(ctx);
    this._renderFloatingTexts(ctx);

    // 7. Danger Zone Vignette (80m+)
    if (this.dangerPulse > 0) {
      const a = 0.12 + Math.abs(Math.sin(this.dangerPulse)) * 0.22;
      ctx.strokeStyle = `rgba(255, 35, 90, ${a})`;
      ctx.lineWidth = 36;
      ctx.strokeRect(18, 18, this.W - 36, this.H - 36);
    }

    // 8. Impact Flash
    if (this.flashAlpha > 0) {
      ctx.fillStyle = this.flashColor;
      ctx.globalAlpha = this.flashAlpha;
      ctx.fillRect(0, 0, this.W, this.H);
      ctx.globalAlpha = 1;
    }

    // 9. Safe-Zone HUD (Top CTA, Giant Meter Counter, Mini-Leaderboard, Impact Banner, Celebrate Overlay)
    this._renderHUD(ctx, pal);

    // 10. Optional TikTok Safe-Zone Guide Overlay
    if (this.config.show_safe_zone) {
      this._renderSafeZoneGuide(ctx);
    }

    ctx.restore();
  }

  _meterToY(m) {
    return this.climberScreenY - (m - this.visualMeters) * this.pxPerMeter;
  }

  _renderTower(ctx, pal) {
    // Tower interior shadow
    ctx.fillStyle = "rgba(8, 12, 28, 0.72)";
    ctx.fillRect(this.towerLeft, 0, this.towerRight - this.towerLeft, this.H);

    // Side neon rails
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(this.towerLeft, 0);
    ctx.lineTo(this.towerLeft, this.H);
    ctx.moveTo(this.towerRight, 0);
    ctx.lineTo(this.towerRight, this.H);
    ctx.stroke();

    // Meter grid lines & Ledges
    const minVisibleM = Math.max(0, Math.floor(this.visualMeters - 24));
    const maxVisibleM = Math.min(this.config.tower_height_meters, Math.ceil(this.visualMeters + 24));

    for (let m = minVisibleM; m <= maxVisibleM; m += 2) {
      const y = this._meterToY(m);
      const isCp = m > 0 && m % this.config.checkpoint_interval === 0;
      const isTop = m === this.config.tower_height_meters;

      if (isTop) {
        // Finish Line Banner at 100m
        ctx.fillStyle = "#fbbf24";
        ctx.fillRect(this.towerLeft, y - 10, this.towerRight - this.towerLeft, 18);
        ctx.fillStyle = "#070913";
        ctx.font = "900 22px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`🏆 ZİRVE ${this.config.tower_height_meters}m — KUPAYI KAP! 🏆`, this.towerCenter, y + 6);
      } else if (isCp) {
        const unlocked = this.checkpointMeters >= m;
        ctx.strokeStyle = unlocked ? "#10b981" : "rgba(16, 185, 129, 0.45)";
        ctx.lineWidth = 4;
        ctx.setLineDash([14, 10]);
        ctx.beginPath();
        ctx.moveTo(this.towerLeft + 6, y);
        ctx.lineTo(this.towerRight - 6, y);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = unlocked ? "#10b981" : "#94a3b8";
        ctx.font = "800 20px Segoe UI, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(`🔒 CHECKPOINT ${m}m`, this.towerLeft + 16, y - 10);
      } else if (m % 4 === 0) {
        // Zig-zag climbing ledges
        const ledgeW = Math.max(115, 195 - (this.towerLevel - 1) * 12);
        const span = (this.towerRight - this.towerLeft - ledgeW - 40) * 0.5;
        const lx = this.towerCenter + Math.sin(m * 0.42) * span - ledgeW * 0.5;
        ctx.fillStyle = pal.ledge;
        this._roundRect(ctx, lx, y, ledgeW, 14, 7, true, false);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(lx + 10, y, ledgeW - 20, 3);
      }

      if (m % 10 === 0 && m > 0) {
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.font = "700 20px Segoe UI, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(`${m}m`, this.towerLeft - 14, y + 7);
      }
    }
  }

  _renderClimber(ctx, pal) {
    // Blink during recovery i-frames
    if (this.state === "RECOVER" && Math.floor(this.elapsed * 18) % 2 === 0) {
      return;
    }

    const x = this.climberX;
    const hop = this.state === "CLIMB" ? Math.abs(Math.sin(this.hopPhase)) * 12 : 0;
    const y = this.climberY - hop;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(this.climberTilt);

    // Shield aura during Jetpack / Elevator / i-frames
    if (this.state === "JETPACK" || this.state === "ELEVATOR" || this.invulnTimer > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, 56 + Math.sin(this.elapsed * 10) * 4, 0, Math.PI * 2);
      ctx.fillStyle = this.state === "ELEVATOR" ? "rgba(0, 240, 255, 0.2)" : "rgba(251, 191, 36, 0.22)";
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = this.state === "ELEVATOR" ? "#00f0ff" : "#fbbf24";
      ctx.stroke();
    }

    // Jetpack flame
    if (this.state === "JETPACK") {
      ctx.fillStyle = "#ff6b35";
      ctx.beginPath();
      ctx.moveTo(-18, 28);
      ctx.lineTo(18, 28);
      ctx.lineTo(0, 74 + Math.random() * 24);
      ctx.closePath();
      ctx.fill();
    }

    // Body (cute neon capsule climber)
    ctx.fillStyle = pal.accent;
    this._roundRect(ctx, -26, -12, 52, 50, 18, true, false);
    // Visor / Face
    ctx.fillStyle = "#0b1120";
    this._roundRect(ctx, -22, -46, 44, 38, 16, true, false);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Eyes (expressive based on state!)
    ctx.fillStyle = this.state === "FALLING" || this.state === "HIT" ? "#ff2e63" : "#00f0ff";
    if (this.state === "STUNNED") {
      ctx.font = "900 18px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("X   X", 0, -21);
    } else {
      ctx.beginPath();
      ctx.arc(-9, -27, 5, 0, Math.PI * 2);
      ctx.arc(9, -27, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Stunned spinning stars
    if (this.state === "STUNNED") {
      for (let k = 0; k < 3; k++) {
        const ang = this.elapsed * 7 + (k * Math.PI * 2) / 3;
        ctx.font = "22px Segoe UI, sans-serif";
        ctx.fillText("⭐", Math.cos(ang) * 34, -58 + Math.sin(ang) * 10);
      }
    }

    ctx.restore();
  }

  _renderBoulders(ctx) {
    for (let i = 0; i < this.boulders.length; i++) {
      const b = this.boulders[i];
      if (!b.active) continue;

      ctx.save();
      ctx.translate(b.x, b.y);

      // Outer danger glow
      ctx.beginPath();
      ctx.arc(0, 0, b.r + 6, 0, Math.PI * 2);
      ctx.fillStyle =
        b.kind === "earthquake_boss"
          ? "rgba(255, 46, 99, 0.35)"
          : "rgba(255, 59, 127, 0.25)";
      ctx.fill();

      // Circular PFP inside boulder
      const bmp = this.avatars ? this.avatars.get(b.avatarUrl, b.seed) : null;
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.clip();
      if (bmp) {
        ctx.drawImage(bmp, -b.r, -b.r, b.r * 2, b.r * 2);
      } else {
        ctx.fillStyle = "#ff3b7f";
        ctx.fillRect(-b.r, -b.r, b.r * 2, b.r * 2);
      }
      ctx.restore();

      // Crisp border
      ctx.beginPath();
      ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.lineWidth = 4;
      ctx.strokeStyle = b.kind === "earthquake_boss" ? "#fbbf24" : "#ff3b7f";
      ctx.stroke();

      // Tag above boulder
      const label = b.count > 1 ? `@${b.nickname.slice(0, 10)} x${b.count} ${b.icon}` : b.icon;
      ctx.font = "800 20px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "rgba(0,0,0,0.85)";
      ctx.lineWidth = 4;
      ctx.strokeText(label, 0, -b.r - 10);
      ctx.fillText(label, 0, -b.r - 10);

      ctx.restore();
    }
  }

  _renderOrbs(ctx) {
    for (let i = 0; i < this.orbs.length; i++) {
      const o = this.orbs[i];
      ctx.save();
      ctx.translate(o.x, o.y);
      ctx.beginPath();
      ctx.arc(0, 0, o.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 46, 147, 0.28)";
      ctx.fill();
      ctx.strokeStyle = "#ff66b2";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.font = "22px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("❤️", 0, 1);
      ctx.restore();
    }
  }

  _renderCommentBlocks(ctx) {
    for (let i = 0; i < this.commentBlocks.length; i++) {
      const cb = this.commentBlocks[i];
      const alpha = Math.min(1, cb.life / 1.0);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      this._roundRect(ctx, cb.x, cb.y, 350, 56, 16, true, false);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
      ctx.lineWidth = 2;
      ctx.stroke();

      const bmp = this.avatars ? this.avatars.get(cb.avatarUrl, cb.seed) : null;
      this._drawCircleAvatar(ctx, bmp, cb.x + 28, cb.y + 28, 18, "#38bdf8");

      ctx.textAlign = "left";
      ctx.fillStyle = "#38bdf8";
      ctx.font = "800 17px Segoe UI, sans-serif";
      ctx.fillText(cb.nickname, cb.x + 54, cb.y + 23);

      ctx.fillStyle = "#f8fafc";
      ctx.font = "600 18px Segoe UI, sans-serif";
      ctx.fillText(cb.text, cb.x + 54, cb.y + 45);
      ctx.restore();
    }
  }

  _renderParticles(ctx) {
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  _renderFloatingTexts(ctx) {
    ctx.textAlign = "center";
    for (let i = 0; i < this.floatingTexts.length; i++) {
      const f = this.floatingTexts[i];
      if (!f.active) continue;
      ctx.globalAlpha = Math.min(1, f.life / 0.5);
      ctx.font = `900 ${f.size}px Segoe UI, sans-serif`;
      ctx.strokeStyle = "rgba(0,0,0,0.85)";
      ctx.lineWidth = 6;
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;
  }

  _renderHUD(ctx, pal) {
    const safeCenter = (this.SAFE.left + this.SAFE.right) * 0.5;
    const maxM = this.config.tower_height_meters;

    // 1. Top CTA Legend Pill + Tower Level (y: 222..294)
    ctx.fillStyle = "rgba(9, 13, 28, 0.88)";
    this._roundRect(ctx, this.SAFE.left, 222, this.SAFE.right - this.SAFE.left, 72, 22, true, false);
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Level pill inside left
    ctx.fillStyle = pal.accent;
    this._roundRect(ctx, this.SAFE.left + 14, 236, 150, 44, 14, true, false);
    ctx.fillStyle = "#070913";
    ctx.font = "900 22px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`KULE #${this.towerLevel}`, this.SAFE.left + 89, 266);

    // Clear 2-second CTA
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 24px Segoe UI, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("🌹 DÜŞÜR   •   🍩 ROKET   •   🌌 DEPREM", this.SAFE.left + 184, 267);

    // 2. Giant Pulsing Meter Counter + Progress Bar (y: 318..456)
    const isDanger = this.meters >= maxM * 0.8 && this.state !== "CELEBRATE";
    const pulseScale = isDanger ? 1 + Math.sin(this.elapsed * 10) * 0.045 : 1;

    ctx.save();
    ctx.translate(safeCenter, 392);
    ctx.scale(pulseScale, pulseScale);
    ctx.textAlign = "center";
    ctx.font = "900 80px Segoe UI, sans-serif";
    ctx.strokeStyle = "rgba(0,0,0,0.85)";
    ctx.lineWidth = 10;
    const mStr = `${Math.floor(this.meters)}m`;
    ctx.strokeText(mStr, 0, 0);
    ctx.fillStyle = isDanger ? "#ff3b7f" : "#ffffff";
    ctx.fillText(mStr, 0, 0);

    if (isDanger) {
      const leftM = Math.max(1, Math.ceil(maxM - this.meters));
      ctx.font = "900 24px Segoe UI, sans-serif";
      ctx.fillStyle = "#fbbf24";
      ctx.fillText(`⚠️ ZİRVEYE ${leftM}m KALDI!`, 0, 32);
    } else {
      ctx.font = "700 21px Segoe UI, sans-serif";
      ctx.fillStyle = "#94a3b8";
      ctx.fillText(
        this.likeBoostTimer > 0 ? "❤️ BEĞENİ HIZI AKTİF! ❤️" : `HEDEF: ${maxM}m  •  REKOR: ${Math.floor(this.highestMeters)}m`,
        0,
        30
      );
    }
    ctx.restore();

    // Progress Bar (y: 438..458)
    const barW = this.SAFE.right - this.SAFE.left - 80;
    const barX = this.SAFE.left + 40;
    const barY = 438;
    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    this._roundRect(ctx, barX, barY, barW, 20, 10, true, false);
    const fillW = Math.max(16, (this.meters / maxM) * barW);
    const barGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    barGrad.addColorStop(0, pal.accent);
    barGrad.addColorStop(1, isDanger ? "#ff2e63" : "#fbbf24");
    ctx.fillStyle = barGrad;
    this._roundRect(ctx, barX, barY, fillW, 20, 10, true, false);

    // 3. Compact Top-2 Mini-Leaderboard (y: 474..548)
    this._renderMiniLeader(
      ctx,
      this.SAFE.left,
      474,
      412,
      "😈 TOP SABOTAJCI",
      this.saboteurs[0],
      "#ff3b7f"
    );
    this._renderMiniLeader(
      ctx,
      this.SAFE.left + 432,
      474,
      418,
      "🚀 TOP KURTARICI",
      this.saviors[0],
      "#10b981"
    );

    // 4. Dramatic Impact Banner (y: 566..670)
    if (this.banner) {
      const b = this.banner;
      const fade = Math.min(1, b.timer * 2.5);
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.fillStyle = "rgba(10, 15, 32, 0.94)";
      this._roundRect(ctx, this.SAFE.left + 30, 566, this.SAFE.right - this.SAFE.left - 60, 104, 24, true, false);
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 4;
      ctx.stroke();

      const bmp = this.avatars ? this.avatars.get(b.avatarUrl, b.seed) : null;
      this._drawCircleAvatar(ctx, bmp, this.SAFE.left + 94, 618, 36, b.color);

      ctx.textAlign = "left";
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 28px Segoe UI, sans-serif";
      ctx.fillText(b.title.slice(0, 30), this.SAFE.left + 148, 610);
      ctx.fillStyle = b.color;
      ctx.font = "800 22px Segoe UI, sans-serif";
      ctx.fillText(b.sub, this.SAFE.left + 148, 646);
      ctx.restore();
    }

    // 5. 100m Victory Celebration Modal
    if (this.state === "CELEBRATE") {
      ctx.save();
      ctx.fillStyle = "rgba(7, 9, 19, 0.86)";
      this._roundRect(ctx, this.SAFE.left + 40, 680, this.SAFE.right - this.SAFE.left - 80, 360, 32, true, false);
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 5;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = "#fbbf24";
      ctx.font = "900 46px Segoe UI, sans-serif";
      ctx.fillText("🏆 ZİRVEYE ULAŞILDI! 🏆", safeCenter, 755);

      ctx.fillStyle = "#ffffff";
      ctx.font = "700 26px Segoe UI, sans-serif";
      const mvpSav = this.saviors[0] ? `${this.saviors[0].nickname} (${this.saviors[0].total_coins} jeton)` : "Henüz yok";
      const mvpSab = this.saboteurs[0] ? `${this.saboteurs[0].nickname} (${this.saboteurs[0].total_coins} jeton)` : "Henüz yok";
      ctx.fillText(`🚀 MVP Kurtarıcı: ${mvpSav}`, safeCenter, 830);
      ctx.fillText(`😈 MVP Sabotajcı: ${mvpSab}`, safeCenter, 882);

      ctx.fillStyle = "#00f0ff";
      ctx.font = "800 24px Segoe UI, sans-serif";
      ctx.fillText(`Kule #${this.towerLevel + 1} birazdan başlıyor (${Math.ceil(this.stateTimer)}sn)...`, safeCenter, 975);
      ctx.restore();
    }
  }

  _renderMiniLeader(ctx, x, y, w, title, entry, accent) {
    ctx.fillStyle = "rgba(10, 15, 32, 0.82)";
    this._roundRect(ctx, x, y, w, 74, 18, true, false);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    const bmp = entry && this.avatars ? this.avatars.get(entry.avatar_url, entry.username) : null;
    this._drawCircleAvatar(ctx, bmp, x + 38, y + 37, 24, accent);

    ctx.textAlign = "left";
    ctx.fillStyle = accent;
    ctx.font = "800 16px Segoe UI, sans-serif";
    ctx.fillText(title, x + 74, y + 27);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 21px Segoe UI, sans-serif";
    const text = entry ? `${entry.nickname.slice(0, 13)} • ${entry.total_coins}🪙` : "İlk sen ol!";
    ctx.fillText(text, x + 74, y + 55);
  }

  _renderSafeZoneGuide(ctx) {
    ctx.save();
    ctx.fillStyle = "rgba(239, 68, 68, 0.28)";
    // Top TikTok host bar
    ctx.fillRect(0, 0, this.W, this.SAFE.top);
    // Bottom TikTok chat area
    ctx.fillRect(0, this.SAFE.bottom, this.W, this.H - this.SAFE.bottom);
    // Right TikTok action buttons
    ctx.fillRect(this.SAFE.right, this.SAFE.top, this.W - this.SAFE.right, this.SAFE.bottom - this.SAFE.top);

    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 4;
    ctx.setLineDash([12, 8]);
    ctx.strokeRect(
      this.SAFE.left,
      this.SAFE.top,
      this.SAFE.right - this.SAFE.left,
      this.SAFE.bottom - this.SAFE.top
    );
    ctx.setLineDash([]);

    ctx.fillStyle = "#fecaca";
    ctx.font = "900 28px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("TIKTOK ÜST BAR ALANI (BURAYA YAZI KOYMA)", this.W / 2, 115);
    ctx.fillText("TIKTOK CANLI SOHBET ALANI (ALT %30)", this.W / 2, 1600);
    ctx.restore();
  }

  _drawCircleAvatar(ctx, bmp, cx, cy, r, ringColor) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    if (bmp) {
      ctx.drawImage(bmp, cx - r, cy - r, r * 2, r * 2);
    } else {
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    ctx.restore();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.lineWidth = 3;
    ctx.strokeStyle = ringColor;
    ctx.stroke();
  }

  _roundRect(ctx, x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  }
}

window.SkyClimbEngine = SkyClimbEngine;
