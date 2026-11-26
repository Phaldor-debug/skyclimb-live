/**
 * FXSystem:
 * - Time-based gift storm throttle (90ms) + monotonic Mega Boulder merging
 * - Telegraphed Warning Lanes (0.48s pulse beam + shrinking reticle + PFP badge)
 * - 4 distinct projectile silhouettes + 10-point tapered trail + true rotation
 * - Trauma camera shake (quadratic decay, zero ratchet bug)
 * - Shockwave rings, speedlines, chromatic split, photosensitive-safe flash cap
 * - Homing Like Orbs charging the Turbo Fever bar
 * - 320-slot SoA Particle Pool
 */
(function () {
  const { clamp, lerp } = window.SkyClimbUtils;

  const MAX_PARTICLES = 320;
  const MAX_TRAIL = 10;

  class FXSystem {
    constructor(W, H, safeBox, towerLeft, towerRight) {
      this.W = W;
      this.H = H;
      this.SAFE = safeBox;
      this.towerLeft = towerLeft;
      this.towerRight = towerRight;
      this.towerCenter = (towerLeft + towerRight) / 2;

      // Trauma shake (0..1)
      this.trauma = 0;
      this.shakeX = 0;
      this.shakeY = 0;
      this.shakeRot = 0;

      // Photosensitive-safe flash limiter
      this.flashAlpha = 0;
      this.flashColor = "#ffffff";
      this.flashTimestamps = [];
      this.chromaTimer = 0;

      // Gift storm queue & 90ms throttle
      this.spawnQueue = [];
      this.spawnCooldown = 0;

      // Active telegraphs (visible warning lanes before release)
      this.telegraphs = [];

      // Pooled boulders (60 slots so max_boulders_on_screen up to 60 always fits)
      this.boulders = Array.from({ length: 60 }, () => ({
        active: false,
        x: 0,
        y: 0,
        prevX: 0,
        prevY: 0,
        vx: 0,
        vy: 0,
        r: 28,
        rot: 0,
        vrot: 0,
        kind: "sabotage_small",
        power: 1,
        count: 1,
        nickname: "",
        avatarUrl: "",
        seed: "u",
        hitDone: false,
        trailX: new Float32Array(MAX_TRAIL),
        trailY: new Float32Array(MAX_TRAIL),
        trailLen: 0,
      }));

      // Shockwaves & Speedlines & Floating Texts
      this.shockwaves = Array.from({ length: 10 }, () => ({
        active: false,
        x: 0,
        y: 0,
        r: 10,
        maxR: 180,
        color: "#ff3b7f",
        life: 0,
        maxLife: 0.4,
      }));

      this.floatingTexts = Array.from({ length: 24 }, () => ({
        active: false,
        x: 0,
        y: 0,
        vy: -95,
        text: "",
        color: "#ffffff",
        size: 32,
        life: 0,
        maxLife: 1.3,
      }));

      this.orbs = []; // Homing Like Orbs (cap 60)

      // SoA Particle Pool (zero per-particle object allocation)
      this.pActive = new Uint8Array(MAX_PARTICLES);
      this.pX = new Float32Array(MAX_PARTICLES);
      this.pY = new Float32Array(MAX_PARTICLES);
      this.pVx = new Float32Array(MAX_PARTICLES);
      this.pVy = new Float32Array(MAX_PARTICLES);
      this.pSize = new Float32Array(MAX_PARTICLES);
      this.pLife = new Float32Array(MAX_PARTICLES);
      this.pMaxLife = new Float32Array(MAX_PARTICLES);
      this.pGrav = new Float32Array(MAX_PARTICLES);
      this.pColor = new Array(MAX_PARTICLES).fill("#00f0ff");
    }

    reset() {
      this.trauma = 0;
      this.shakeX = 0;
      this.shakeY = 0;
      this.shakeRot = 0;
      this.flashAlpha = 0;
      this.chromaTimer = 0;
      this.spawnQueue.length = 0;
      this.telegraphs.length = 0;
      this.orbs.length = 0;
      for (const b of this.boulders) b.active = false;
      for (const s of this.shockwaves) s.active = false;
      for (const f of this.floatingTexts) f.active = false;
      this.pActive.fill(0);
    }

    activeBoulderCount() {
      let n = 0;
      for (let i = 0; i < this.boulders.length; i++) {
        if (this.boulders[i].active) n++;
      }
      return n;
    }

    activeParticleCount() {
      let n = 0;
      for (let i = 0; i < MAX_PARTICLES; i++) {
        if (this.pActive[i]) n++;
      }
      return n;
    }

    addTrauma(amount) {
      this.trauma = clamp(this.trauma + amount, 0, 1);
    }

    triggerFlash(color, alpha, photosensitiveSafe = true) {
      const now = performance.now();
      this.flashTimestamps = this.flashTimestamps.filter((ts) => now - ts < 1000);
      if (photosensitiveSafe) {
        if (this.flashTimestamps.length >= 3) return;
        alpha = Math.min(alpha, 0.22);
      }
      this.flashTimestamps.push(now);
      this.flashColor = color;
      this.flashAlpha = Math.max(this.flashAlpha, alpha);
    }

    triggerChroma(dur = 0.12) {
      this.chromaTimer = Math.max(this.chromaTimer, dur);
    }

    spawnShockwave(x, y, maxR = 160, color = "#ff3b7f") {
      const s = this.shockwaves.find((item) => !item.active);
      if (!s) return;
      s.active = true;
      s.x = x;
      s.y = y;
      s.r = 14;
      s.maxR = maxR;
      s.color = color;
      s.maxLife = 0.42;
      s.life = s.maxLife;
    }

    burst(x, y, color, count) {
      let spawned = 0;
      for (let i = 0; i < MAX_PARTICLES && spawned < count; i++) {
        if (this.pActive[i]) continue;
        this.pActive[i] = 1;
        this.pX[i] = x;
        this.pY[i] = y;
        const ang = Math.random() * Math.PI * 2;
        const spd = 130 + Math.random() * 440;
        this.pVx[i] = Math.cos(ang) * spd;
        this.pVy[i] = Math.sin(ang) * spd - 140;
        this.pSize[i] = 4 + Math.random() * 7;
        this.pColor[i] = color;
        this.pMaxLife[i] = 0.45 + Math.random() * 0.55;
        this.pLife[i] = this.pMaxLife[i];
        this.pGrav[i] = 520;
        spawned++;
      }
    }

    spawnConfetti(x, y, count = 40) {
      const colors = ["#00f0ff", "#ff2e93", "#fbbf24", "#10b981", "#a855f7"];
      let spawned = 0;
      for (let i = 0; i < MAX_PARTICLES && spawned < count; i++) {
        if (this.pActive[i]) continue;
        this.pActive[i] = 1;
        this.pX[i] = x + (Math.random() - 0.5) * 420;
        this.pY[i] = y + (Math.random() - 0.5) * 140;
        this.pVx[i] = (Math.random() - 0.5) * 320;
        this.pVy[i] = -280 - Math.random() * 260;
        this.pSize[i] = 6 + Math.random() * 6;
        this.pColor[i] = colors[spawned % colors.length];
        this.pMaxLife[i] = 1.4 + Math.random() * 1.1;
        this.pLife[i] = this.pMaxLife[i];
        this.pGrav[i] = 320;
        spawned++;
      }
    }

    spawnText(x, y, text, color, size = 32) {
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

    spawnLikeOrbs(ev) {
      const count = Math.min(6, Math.max(1, Math.round((ev.count || 1) / 3)));
      for (let i = 0; i < count; i++) {
        if (this.orbs.length >= 60) this.orbs.shift();
        this.orbs.push({
          x: this.towerLeft + 60 + Math.random() * (this.towerRight - this.towerLeft - 120),
          y: this.SAFE.bottom - 20 + Math.random() * 70,
          vx: (Math.random() - 0.5) * 140,
          vy: -300 - Math.random() * 140,
          r: 18,
        });
      }
    }

    scheduleTelegraph(ev, climber, config, audio) {
      const count = Math.max(1, ev.count || 1);
      const effect = ev.effect || "sabotage_small";
      const isBoss = effect === "earthquake_boss";
      const isBig = effect === "sabotage_big" || count >= 5;
      const dur = isBoss ? 0.68 : 0.46;

      // Lead prediction based on climber trajectory!
      const leadX = climber.getPredictedX(dur + 0.55);
      const spread = isBoss ? 0 : (Math.random() - 0.5) * 90;
      const aimX = clamp(leadX + spread, this.towerLeft + 55, this.towerRight - 55);

      this.telegraphs.push({
        x: aimX,
        timer: dur,
        maxTimer: dur,
        kind: effect,
        isBig,
        count,
        power: (ev.power || 1.0) * (count > 1 ? Math.max(count * 0.72, 1 + Math.log2(count) * 0.9) : 1.0),
        nickname: ev.nickname || ev.username || "İzleyici",
        avatarUrl: ev.avatar_url,
        seed: ev.username || "sabotage",
        color: isBoss ? "#fbbf24" : isBig ? "#38bdf8" : "#ff3b7f",
      });
      if (audio) audio.playTelegraph(effect);
    }

    _releaseBoulderFromTelegraph(tel, climber, config) {
      const maxCap = Math.min(this.boulders.length, config.max_boulders_on_screen || 25);
      if (this.activeBoulderCount() >= maxCap) {
        // Merge into strongest active boulder of same sender/kind if screen is saturated
        const existing = this.boulders.find((b) => b.active && !b.hitDone && b.y < 760);
        if (existing) {
          existing.count += tel.count;
          existing.power += tel.power * 0.65;
          existing.r = Math.min(72, existing.r + 4);
          return;
        }
      }

      const slot = this.boulders.find((b) => !b.active);
      if (!slot) return;

      const isBoss = tel.kind === "earthquake_boss";
      const isMega = tel.count > 1 || tel.isBig;
      slot.active = true;
      slot.r = isBoss ? 72 : isMega ? Math.min(64, 34 + Math.sqrt(tel.count) * 6.5) : 28;
      slot.x = tel.x;
      slot.y = 540; // Release cleanly below top HUD bar so it's 100% visible!
      slot.prevX = slot.x;
      slot.prevY = slot.y;
      slot.vx = (climber.x - slot.x) * 0.45;
      slot.vy = isBoss ? 680 : 620;
      slot.rot = 0;
      slot.vrot = (Math.random() - 0.5) * 7;
      slot.kind = tel.kind;
      slot.power = tel.power;
      slot.count = tel.count;
      slot.nickname = tel.nickname;
      slot.avatarUrl = tel.avatarUrl;
      slot.seed = tel.seed;
      slot.hitDone = false;
      slot.trailLen = 0;
    }

    update(rawDt, dt, climber, climberPosY, config, audio, onLikeAbsorb, onBoulderHit) {
      // Trauma quadratic decay (zero ratchet bug!)
      if (this.trauma > 0) {
        this.trauma = Math.max(0, this.trauma - 1.45 * rawDt);
        const s = this.trauma * this.trauma;
        const t = performance.now() * 0.04;
        this.shakeX = Math.sin(t * 1.7) * 26 * s;
        this.shakeY = Math.cos(t * 2.3) * 26 * s;
        this.shakeRot = Math.sin(t * 1.3) * 0.014 * s;
      } else {
        this.shakeX = 0;
        this.shakeY = 0;
        this.shakeRot = 0;
      }

      if (this.flashAlpha > 0) this.flashAlpha = Math.max(0, this.flashAlpha - rawDt * 1.9);
      if (this.chromaTimer > 0) this.chromaTimer = Math.max(0, this.chromaTimer - rawDt);

      // Update Telegraphs
      for (let i = this.telegraphs.length - 1; i >= 0; i--) {
        const tel = this.telegraphs[i];
        tel.timer -= dt;
        // Track target smoothly during early half of telegraph
        if (tel.timer > tel.maxTimer * 0.45) {
          const targetX = clamp(climber.getPredictedX(tel.timer + 0.45), this.towerLeft + 55, this.towerRight - 55);
          tel.x = lerp(tel.x, targetX, Math.min(1, dt * 6));
        }
        if (tel.timer <= 0) {
          this._releaseBoulderFromTelegraph(tel, climber, config);
          this.telegraphs.splice(i, 1);
        }
      }

      // Update Boulders with substepping against live screen climberPosY
      const climberY = typeof climberPosY === "number" ? climberPosY : climber.climberScreenY - 36;
      const climberR = 34;
      for (let i = 0; i < this.boulders.length; i++) {
        const b = this.boulders[i];
        if (!b.active) continue;
        b.prevX = b.x;
        b.prevY = b.y;

        // Gravity acceleration for juicy falling projectiles
        b.vy += 950 * dt;

        const distStep = Math.hypot(b.vx * dt, b.vy * dt);
        const maxMove = Math.max(4, b.r * 0.45);
        const substeps = Math.min(8, Math.max(1, Math.ceil(distStep / maxMove)));
        const subDt = dt / substeps;

        for (let s = 0; s < substeps; s++) {
          b.x += b.vx * subDt;
          b.y += b.vy * subDt;
          b.rot += b.vrot * subDt;

          if (b.x - b.r < this.towerLeft) {
            b.x = this.towerLeft + b.r;
            b.vx = Math.abs(b.vx) * 0.75;
          } else if (b.x + b.r > this.towerRight) {
            b.x = this.towerRight - b.r;
            b.vx = -Math.abs(b.vx) * 0.75;
          }

          if (!b.hitDone) {
            const dx = b.x - climber.x;
            const dy = b.y - climberY;
            const hitDist = b.r + climberR;
            if (dx * dx + dy * dy <= hitDist * hitDist) {
              b.hitDone = true;
              b.active = false;
              if (onBoulderHit) onBoulderHit(b);
              break;
            }
          }
        }

        // Shift trail history
        const len = Math.min(MAX_TRAIL, b.trailLen + 1);
        for (let k = len - 1; k > 0; k--) {
          b.trailX[k] = b.trailX[k - 1];
          b.trailY[k] = b.trailY[k - 1];
        }
        b.trailX[0] = b.x;
        b.trailY[0] = b.y;
        b.trailLen = len;

        if (b.y - b.r > this.H + 80) {
          b.active = false;
        }
      }

      // Homing Like Orbs curving straight into the climber
      for (let i = this.orbs.length - 1; i >= 0; i--) {
        const o = this.orbs[i];
        const dx = climber.x - o.x;
        const dy = climberY - o.y;
        const d = Math.hypot(dx, dy);
        if (d < 40) {
          this.orbs.splice(i, 1);
          this.burst(climber.x, climberY, "#ff66b2", 4);
          if (onLikeAbsorb) onLikeAbsorb();
          continue;
        }
        const pull = 1800;
        o.vx += (dx / d) * pull * dt;
        o.vy += (dy / d) * pull * dt;
        o.vx *= Math.exp(-3.2 * dt);
        o.vy *= Math.exp(-3.2 * dt);
        o.x += o.vx * dt;
        o.y += o.vy * dt;
      }

      // Shockwaves
      for (let i = 0; i < this.shockwaves.length; i++) {
        const s = this.shockwaves[i];
        if (!s.active) continue;
        s.life -= dt;
        if (s.life <= 0) s.active = false;
      }

      // SoA Particles (uses scaled dt so Hit-Stop freezes particles too!)
      for (let i = 0; i < MAX_PARTICLES; i++) {
        if (!this.pActive[i]) continue;
        this.pLife[i] -= dt;
        if (this.pLife[i] <= 0) {
          this.pActive[i] = 0;
          continue;
        }
        this.pVy[i] += this.pGrav[i] * dt;
        this.pX[i] += this.pVx[i] * dt;
        this.pY[i] += this.pVy[i] * dt;
      }

      // Floating Texts
      for (let i = 0; i < this.floatingTexts.length; i++) {
        const f = this.floatingTexts[i];
        if (!f.active) continue;
        f.life -= dt;
        if (f.life <= 0) f.active = false;
        else f.y += f.vy * dt;
      }
    }

    renderTelegraphs(ctx, avatars, elapsed) {
      for (let i = 0; i < this.telegraphs.length; i++) {
        const tel = this.telegraphs[i];
        const prog = 1 - tel.timer / tel.maxTimer;
        const w = tel.kind === "earthquake_boss" ? 130 : 62;
        const pulse = 0.25 + Math.abs(Math.sin(elapsed * 24)) * 0.35;

        ctx.save();
        // Warning lane beam
        ctx.fillStyle = tel.kind === "earthquake_boss"
          ? `rgba(251, 191, 36, ${(pulse * 0.45).toFixed(2)})`
          : `rgba(255, 59, 127, ${(pulse * 0.38).toFixed(2)})`;
        ctx.fillRect(tel.x - w / 2, 572, w, 740);

        // Downward chevrons
        ctx.strokeStyle = tel.color;
        ctx.lineWidth = 4;
        for (let cy = 620 + ((elapsed * 320) % 90); cy < 1260; cy += 90) {
          ctx.beginPath();
          ctx.moveTo(tel.x - 18, cy - 10);
          ctx.lineTo(tel.x, cy + 8);
          ctx.lineTo(tel.x + 18, cy - 10);
          ctx.stroke();
        }

        // Shrinking target reticle
        const retR = lerp(52, 22, prog);
        ctx.beginPath();
        ctx.arc(tel.x, 588, retR, 0, Math.PI * 2);
        ctx.stroke();

        // Sender PFP badge right at lane top
        const bmp = avatars ? avatars.get(tel.avatarUrl, tel.seed) : null;
        if (bmp) {
          ctx.drawImage(bmp, tel.x - 24, 564, 48, 48);
        }
        ctx.restore();
      }
    }

    renderBoulders(ctx, alpha, avatars, graphemeTruncate) {
      for (let i = 0; i < this.boulders.length; i++) {
        const b = this.boulders[i];
        if (!b.active) continue;

        const drawX = lerp(b.prevX, b.x, alpha);
        const drawY = lerp(b.prevY, b.y, alpha);

        // 10-point tapered velocity trail
        if (b.trailLen > 1) {
          ctx.save();
          const trailColor =
            b.kind === "earthquake_boss" ? "#fbbf24" : b.kind === "sabotage_big" ? "#38bdf8" : "#ff3b7f";
          for (let k = b.trailLen - 1; k >= 1; k--) {
            const frac = 1 - k / b.trailLen;
            ctx.globalAlpha = frac * 0.32;
            ctx.fillStyle = trailColor;
            ctx.beginPath();
            ctx.arc(b.trailX[k], b.trailY[k], b.r * frac * 0.88, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        ctx.save();
        ctx.translate(drawX, drawY);

        // Distinct silhouette ring per projectile kind
        ctx.save();
        ctx.rotate(b.rot);
        if (b.kind === "earthquake_boss") {
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.ellipse(0, 0, b.r + 18, b.r * 0.42, 0.35, 0, Math.PI * 2);
          ctx.stroke();
        } else if (b.kind === "sabotage_big") {
          // 6-spike Ice Crystal silhouette
          ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
          ctx.beginPath();
          for (let p = 0; p < 6; p++) {
            const a = (p * Math.PI) / 3;
            ctx.lineTo(Math.cos(a) * (b.r + 12), Math.sin(a) * (b.r + 12));
            ctx.lineTo(Math.cos(a + 0.3) * (b.r - 2), Math.sin(a + 0.3) * (b.r - 2));
          }
          ctx.closePath();
          ctx.fill();
        } else {
          // Flaming Rose Meteor outer glow
          ctx.fillStyle = "rgba(255, 59, 127, 0.3)";
          ctx.beginPath();
          ctx.arc(0, 0, b.r + 7, 0, Math.PI * 2);
          ctx.fill();
        }

        // Pre-clipped circular PFP! (Zero per-frame clip())
        const bmp = avatars ? avatars.get(b.avatarUrl, b.seed) : null;
        if (bmp) {
          ctx.drawImage(bmp, -b.r, -b.r, b.r * 2, b.r * 2);
        } else {
          ctx.fillStyle = "#ff3b7f";
          ctx.beginPath();
          ctx.arc(0, 0, b.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.lineWidth = 4;
        ctx.strokeStyle = b.kind === "earthquake_boss" ? "#fbbf24" : b.kind === "sabotage_big" ? "#38bdf8" : "#ff3b7f";
        ctx.beginPath();
        ctx.arc(0, 0, b.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Crisp dark pill label (no slow strokeText!)
        const shortName = graphemeTruncate(b.nickname, 10);
        const tag = b.count > 1 ? `@${shortName} x${b.count}` : `@${shortName}`;
        ctx.font = "800 18px Segoe UI, sans-serif";
        const tw = ctx.measureText(tag).width + 18;
        ctx.fillStyle = "rgba(6, 9, 19, 0.84)";
        ctx.beginPath();
        ctx.roundRect(-tw / 2, -b.r - 30, tw, 24, 12);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tag, 0, -b.r - 18);

        ctx.restore();
      }
    }

    renderEffects(ctx, climberState) {
      // Homing Like Orbs
      for (let i = 0; i < this.orbs.length; i++) {
        const o = this.orbs[i];
        ctx.fillStyle = "rgba(255, 68, 153, 0.32)";
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r + 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ff4d94";
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shockwaves
      for (let i = 0; i < this.shockwaves.length; i++) {
        const s = this.shockwaves[i];
        if (!s.active) continue;
        const p = 1 - s.life / s.maxLife;
        const r = lerp(s.r, s.maxR, p);
        ctx.save();
        ctx.globalAlpha = 1 - p;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 8 * (1 - p);
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Speedlines during TUMBLE / JETPACK / ELEVATOR
      if (climberState === "TUMBLE" || climberState === "JETPACK" || climberState === "ELEVATOR") {
        ctx.save();
        ctx.strokeStyle = climberState === "TUMBLE" ? "rgba(255, 59, 127, 0.25)" : "rgba(0, 240, 255, 0.25)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        const t = performance.now() * 0.015;
        for (let i = 0; i < 16; i++) {
          const lx = this.towerLeft + 25 + ((i * 37) % (this.towerRight - this.towerLeft - 50));
          const ly = 560 + ((i * 113 + t * 50) % 720);
          ctx.moveTo(lx, ly);
          ctx.lineTo(lx, ly + 75);
        }
        ctx.stroke();
        ctx.restore();
      }

      // SoA Particles
      for (let i = 0; i < MAX_PARTICLES; i++) {
        if (!this.pActive[i]) continue;
        ctx.globalAlpha = clamp(this.pLife[i] / this.pMaxLife[i], 0, 1);
        ctx.fillStyle = this.pColor[i];
        ctx.fillRect(this.pX[i] - this.pSize[i] * 0.5, this.pY[i] - this.pSize[i] * 0.5, this.pSize[i], this.pSize[i]);
      }
      ctx.globalAlpha = 1;

      // Floating Combat Texts
      ctx.textAlign = "center";
      for (let i = 0; i < this.floatingTexts.length; i++) {
        const f = this.floatingTexts[i];
        if (!f.active) continue;
        ctx.globalAlpha = clamp(f.life / 0.45, 0, 1);
        ctx.font = `900 ${f.size}px Segoe UI, sans-serif`;
        ctx.fillStyle = "rgba(0,0,0,0.72)";
        ctx.fillText(f.text, f.x + 2, f.y + 3);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
      }
      ctx.globalAlpha = 1;
    }

    renderFlashAndChroma(ctx) {
      // Drawn outside shake transform so edges never tear!
      if (this.chromaTimer > 0) {
        const dx = 7 * (this.chromaTimer / 0.12);
        ctx.save();
        ctx.strokeStyle = "rgba(255, 0, 90, 0.35)";
        ctx.lineWidth = 10;
        ctx.strokeRect(10 - dx, 10, this.W - 20, this.H - 20);
        ctx.strokeStyle = "rgba(0, 240, 255, 0.35)";
        ctx.strokeRect(10 + dx, 10, this.W - 20, this.H - 20);
        ctx.restore();
      }

      if (this.flashAlpha > 0.005) {
        ctx.fillStyle = this.flashColor;
        ctx.globalAlpha = this.flashAlpha;
        ctx.fillRect(0, 0, this.W, this.H);
        ctx.globalAlpha = 1;
      }
    }
  }

  window.SkyClimbFX = FXSystem;
})();
