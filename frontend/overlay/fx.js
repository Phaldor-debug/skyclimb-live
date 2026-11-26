/**
 * SkyClimb V3 FXSystem:
 * - Upright PFPs on all projectiles (outer shell rotates, face stays 0 rad!)
 * - Continuous tapered polygon flame tails + additive glowAtlas bloom
 * - Telegraph cap (<= 12) + 90ms storm throttle + safe multi-user merge labeling
 * - Autonomous 0-viewer Tower Hazards ("⚡ KULE TUZAĞI" — never fake viewer names)
 * - Shaped Particles (0=glow spark, 1=velocity streak, 2=spinning confetti ribbon)
 */
(function () {
  const { clamp, lerp } = window.SkyClimbUtils;

  const MAX_PARTICLES = 320;
  const MAX_TRAIL = 10;

  class FXSystem {
    constructor(W, H, safeBox, towerLeft, towerRight, sprites) {
      this.W = W;
      this.H = H;
      this.SAFE = safeBox;
      this.towerLeft = towerLeft;
      this.towerRight = towerRight;
      this.towerCenter = (towerLeft + towerRight) / 2;
      this.sprites = sprites;

      this.trauma = 0;
      this.shakeX = 0;
      this.shakeY = 0;
      this.shakeRot = 0;

      this.flashAlpha = 0;
      this.flashColor = "#ffffff";
      this.flashTimestamps = [];
      this.chromaTimer = 0;

      this.spawnQueue = [];
      this.spawnCooldown = 0;
      this.telegraphs = [];
      this.cracks = []; // floor/wall seismic cracks on boss hit

      this.boulders = Array.from({ length: 60 }, () => ({
        active: false,
        x: 0,
        y: 0,
        prevX: 0,
        prevY: 0,
        vx: 0,
        vy: 0,
        r: 32,
        rot: 0,
        vrot: 0,
        kind: "sabotage_small",
        power: 1,
        count: 1,
        nickname: "",
        avatarUrl: "",
        seed: "u",
        isHazard: false,
        hitDone: false,
        trailX: new Float32Array(MAX_TRAIL),
        trailY: new Float32Array(MAX_TRAIL),
        trailLen: 0,
        _cachedTag: "",
        _tagW: 0,
      }));

      this.shockwaves = Array.from({ length: 10 }, () => ({
        active: false,
        x: 0,
        y: 0,
        r: 14,
        maxR: 180,
        color: "#ff3b7f",
        life: 0,
        maxLife: 0.42,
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

      this.orbs = [];

      // SoA Particle Pool with pShape (0=glow dot, 1=streak, 2=confetti)
      this.pActive = new Uint8Array(MAX_PARTICLES);
      this.pShape = new Uint8Array(MAX_PARTICLES);
      this.pX = new Float32Array(MAX_PARTICLES);
      this.pY = new Float32Array(MAX_PARTICLES);
      this.pVx = new Float32Array(MAX_PARTICLES);
      this.pVy = new Float32Array(MAX_PARTICLES);
      this.pSize = new Float32Array(MAX_PARTICLES);
      this.pLife = new Float32Array(MAX_PARTICLES);
      this.pMaxLife = new Float32Array(MAX_PARTICLES);
      this.pGrav = new Float32Array(MAX_PARTICLES);
      this.pRot = new Float32Array(MAX_PARTICLES);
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
      this.cracks.length = 0;
      this.orbs.length = 0;
      for (const b of this.boulders) b.active = false;
      for (const s of this.shockwaves) s.active = false;
      for (const f of this.floatingTexts) f.active = false;
      this.pActive.fill(0);
    }

    activeBoulderCount() {
      let n = 0;
      for (let i = 0; i < this.boulders.length; i++) if (this.boulders[i].active) n++;
      return n;
    }

    activeParticleCount() {
      let n = 0;
      for (let i = 0; i < MAX_PARTICLES; i++) if (this.pActive[i]) n++;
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

    spawnCrack(x, y) {
      if (this.cracks.length >= 6) this.cracks.shift();
      const segs = [];
      for (let branch = 0; branch < 5; branch++) {
        const ang = (branch / 5) * Math.PI * 2 + Math.random() * 0.4;
        const r1 = 35 + Math.random() * 35;
        const r2 = 85 + Math.random() * 65;
        segs.push({
          x1: x + Math.cos(ang) * r1,
          y1: y + Math.sin(ang) * r1,
          x2: x + Math.cos(ang + 0.22) * r2,
          y2: y + Math.sin(ang + 0.22) * r2,
        });
      }
      this.cracks.push({ x, y, segs, life: 0.9, maxLife: 0.9 });
    }

    burst(x, y, color, count, shape = 1) {
      let spawned = 0;
      for (let i = 0; i < MAX_PARTICLES && spawned < count; i++) {
        if (this.pActive[i]) continue;
        this.pActive[i] = 1;
        this.pShape[i] = shape;
        this.pX[i] = x;
        this.pY[i] = y;
        const ang = Math.random() * Math.PI * 2;
        const spd = 140 + Math.random() * 440;
        this.pVx[i] = Math.cos(ang) * spd;
        this.pVy[i] = Math.sin(ang) * spd - 140;
        this.pSize[i] = 4 + Math.random() * 7;
        this.pColor[i] = color;
        this.pMaxLife[i] = 0.45 + Math.random() * 0.55;
        this.pLife[i] = this.pMaxLife[i];
        this.pGrav[i] = 520;
        this.pRot[i] = Math.random() * Math.PI * 2;
        spawned++;
      }
    }

    spawnConfetti(x, y, count = 40) {
      const colors = ["#00f0ff", "#ff2e93", "#fbbf24", "#10b981", "#a855f7"];
      let spawned = 0;
      for (let i = 0; i < MAX_PARTICLES && spawned < count; i++) {
        if (this.pActive[i]) continue;
        this.pActive[i] = 1;
        this.pShape[i] = 2;
        this.pX[i] = x + (Math.random() - 0.5) * 460;
        this.pY[i] = y + (Math.random() - 0.5) * 140;
        this.pVx[i] = (Math.random() - 0.5) * 340;
        this.pVy[i] = -300 - Math.random() * 260;
        this.pSize[i] = 8 + Math.random() * 6;
        this.pColor[i] = colors[spawned % colors.length];
        this.pMaxLife[i] = 1.5 + Math.random() * 1.1;
        this.pLife[i] = this.pMaxLife[i];
        this.pGrav[i] = 300;
        this.pRot[i] = Math.random() * Math.PI * 2;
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
          vy: -310 - Math.random() * 140,
          r: 18,
        });
      }
    }

    scheduleTowerHazard(climber, audio) {
      if (this.telegraphs.length >= 4) return;
      const aimX = clamp(climber.getPredictedX(0.95) + (Math.random() - 0.5) * 70, this.towerLeft + 55, this.towerRight - 55);
      this.telegraphs.push({
        x: aimX,
        timer: 0.65,
        maxTimer: 0.65,
        kind: "sabotage_small",
        isBig: false,
        count: 1,
        power: 0.85,
        nickname: "KULE TUZAĞI",
        avatarUrl: "",
        seed: "hazard",
        isHazard: true,
        color: "#f97316",
      });
      if (audio) audio.playTelegraph("sabotage_small");
    }

    scheduleTelegraph(ev, climber, config, audio) {
      const count = Math.max(1, ev.count || 1);
      const effect = ev.effect || "sabotage_small";
      const isBoss = effect === "earthquake_boss";
      const isBig = effect === "sabotage_big" || count >= 5;
      const dur = isBoss ? 0.68 : 0.48;
      const extraPower = count > 1 ? Math.max(count * 0.72, 1 + Math.log2(count) * 0.9) : 1.0;

      // Cap active telegraphs <= 12; merge excess raids safely
      if (this.telegraphs.length >= 12) {
        const existing = this.telegraphs.find((t) => t.kind === effect && !t.isHazard);
        if (existing) {
          existing.count += count;
          existing.power += (ev.power || 1.0) * extraPower * 0.65;
          if (existing.seed !== (ev.username || "sabotage")) {
            existing.nickname = "KAOS SÜRÜSÜ";
          }
          return;
        }
      }

      const leadX = climber.getPredictedX(dur + 0.55);
      const spread = isBoss ? 0 : (Math.random() - 0.5) * 85;
      const aimX = clamp(leadX + spread, this.towerLeft + 55, this.towerRight - 55);

      this.telegraphs.push({
        x: aimX,
        timer: dur,
        maxTimer: dur,
        kind: effect,
        isBig,
        count,
        power: (ev.power || 1.0) * extraPower,
        nickname: ev.nickname || ev.username || "İzleyici",
        avatarUrl: ev.avatar_url,
        seed: ev.username || "sabotage",
        isHazard: Boolean(ev.isHazard),
        color: isBoss ? "#fbbf24" : isBig ? "#38bdf8" : "#ff3b7f",
      });
      if (audio) audio.playTelegraph(effect);
    }

    _releaseBoulderFromTelegraph(tel, climber, config) {
      const maxCap = Math.min(this.boulders.length, config.max_boulders_on_screen || 25);
      if (this.activeBoulderCount() >= maxCap) {
        const existing = this.boulders.find((b) => b.active && !b.hitDone && b.y < 760 && !b.isHazard);
        if (existing) {
          existing.count += tel.count;
          existing.power += tel.power * 0.65;
          existing.r = Math.min(82, existing.r + 5);
          if (existing.seed !== tel.seed) {
            existing.nickname = "KAOS SÜRÜSÜ";
          }
          existing._cachedTag = "";
          return;
        }
      }

      const slot = this.boulders.find((b) => !b.active);
      if (!slot) return;

      const isBoss = tel.kind === "earthquake_boss";
      const isMega = tel.count > 1 || tel.isBig;
      slot.active = true;
      slot.r = isBoss ? 82 : isMega ? Math.min(76, 38 + Math.sqrt(tel.count) * 7.5) : 34;
      slot.x = tel.x;
      slot.y = 458; // cleanly visible right below 424px top HUD!
      slot.prevX = slot.x;
      slot.prevY = slot.y;
      slot.vx = (climber.x - slot.x) * 0.48;
      slot.vy = isBoss ? 680 : 620;
      slot.rot = 0;
      slot.vrot = (Math.random() - 0.5) * 7;
      slot.kind = tel.kind;
      slot.power = tel.power;
      slot.count = tel.count;
      slot.nickname = tel.nickname;
      slot.avatarUrl = tel.avatarUrl;
      slot.seed = tel.seed;
      slot.isHazard = tel.isHazard;
      slot.hitDone = false;
      slot.trailLen = 0;
      slot._cachedTag = "";
      slot._tagW = 0;
    }

    update(rawDt, dt, climber, climberPosY, config, audio, onLikeAbsorb, onBoulderHit) {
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

      for (let i = this.cracks.length - 1; i >= 0; i--) {
        this.cracks[i].life -= rawDt;
        if (this.cracks[i].life <= 0) this.cracks.splice(i, 1);
      }

      for (let i = this.telegraphs.length - 1; i >= 0; i--) {
        const tel = this.telegraphs[i];
        tel.timer -= dt;
        if (tel.timer > tel.maxTimer * 0.45) {
          const targetX = clamp(climber.getPredictedX(tel.timer + 0.45), this.towerLeft + 55, this.towerRight - 55);
          tel.x = lerp(tel.x, targetX, Math.min(1, dt * 6));
        }
        if (tel.timer <= 0) {
          this._releaseBoulderFromTelegraph(tel, climber, config);
          this.telegraphs.splice(i, 1);
        }
      }

      const climberY = typeof climberPosY === "number" ? climberPosY : climber.climberScreenY - 60;
      const climberR = 42;
      for (let i = 0; i < this.boulders.length; i++) {
        const b = this.boulders[i];
        if (!b.active) continue;
        b.prevX = b.x;
        b.prevY = b.y;
        b.vy += 960 * dt;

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

        const len = Math.min(MAX_TRAIL, b.trailLen + 1);
        for (let k = len - 1; k > 0; k--) {
          b.trailX[k] = b.trailX[k - 1];
          b.trailY[k] = b.trailY[k - 1];
        }
        b.trailX[0] = b.x;
        b.trailY[0] = b.y;
        b.trailLen = len;

        if (b.y - b.r > this.H + 80) b.active = false;
      }

      for (let i = this.orbs.length - 1; i >= 0; i--) {
        const o = this.orbs[i];
        const dx = climber.x - o.x;
        const dy = climberY - o.y;
        const d = Math.hypot(dx, dy);
        if (d < 44) {
          this.orbs.splice(i, 1);
          this.burst(climber.x, climberY, "#ff66b2", 5, 0);
          if (onLikeAbsorb) onLikeAbsorb();
          continue;
        }
        const pull = 1900;
        o.vx += (dx / d) * pull * dt;
        o.vy += (dy / d) * pull * dt;
        o.vx *= Math.exp(-3.2 * dt);
        o.vy *= Math.exp(-3.2 * dt);
        o.x += o.vx * dt;
        o.y += o.vy * dt;
      }

      for (let i = 0; i < this.shockwaves.length; i++) {
        const s = this.shockwaves[i];
        if (!s.active) continue;
        s.life -= dt;
        if (s.life <= 0) s.active = false;
      }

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
        if (this.pShape[i] === 2) this.pRot[i] += 7 * dt;
      }

      for (let i = 0; i < this.floatingTexts.length; i++) {
        const f = this.floatingTexts[i];
        if (!f.active) continue;
        f.life -= dt;
        if (f.life <= 0) f.active = false;
        else f.y += f.vy * dt;
      }
    }

    renderTelegraphs(ctx, avatars, elapsed, climberY = 1000) {
      for (let i = 0; i < this.telegraphs.length; i++) {
        const tel = this.telegraphs[i];
        const prog = 1 - tel.timer / tel.maxTimer;
        const w = tel.kind === "earthquake_boss" ? 156 : 68;
        const pulse = 0.25 + Math.abs(Math.sin(elapsed * 24)) * 0.35;

        ctx.save();
        ctx.fillStyle =
          tel.kind === "earthquake_boss"
            ? `rgba(251, 191, 36, ${(pulse * 0.45).toFixed(2)})`
            : tel.isHazard
            ? `rgba(249, 115, 22, ${(pulse * 0.36).toFixed(2)})`
            : `rgba(255, 59, 127, ${(pulse * 0.38).toFixed(2)})`;
        ctx.fillRect(tel.x - w / 2, 445, w, 875);

        ctx.strokeStyle = tel.color;
        ctx.lineWidth = 4.5;
        for (let cy = 500 + ((elapsed * 340) % 90); cy < 1270; cy += 90) {
          ctx.beginPath();
          ctx.moveTo(tel.x - 20, cy - 10);
          ctx.lineTo(tel.x, cy + 9);
          ctx.lineTo(tel.x + 20, cy - 10);
          ctx.stroke();
        }

        // Crosshair at climber elevation + top badge
        const retR = lerp(54, 24, prog);
        ctx.beginPath();
        ctx.arc(tel.x, climberY, retR, 0, Math.PI * 2);
        ctx.stroke();

        if (!tel.isHazard) {
          const bmp = avatars ? avatars.get(tel.avatarUrl, tel.seed) : null;
          if (bmp) ctx.drawImage(bmp, tel.x - 26, 452, 52, 52);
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

        // Continuous tapered polygon flame tail!
        if (b.trailLen > 2) {
          ctx.save();
          const tailColor =
            b.kind === "earthquake_boss"
              ? "rgba(251, 191, 36, 0.42)"
              : b.kind === "sabotage_big"
              ? "rgba(56, 189, 248, 0.42)"
              : b.isHazard
              ? "rgba(249, 115, 22, 0.40)"
              : "rgba(255, 59, 127, 0.42)";
          ctx.fillStyle = tailColor;
          ctx.beginPath();
          for (let k = 0; k < b.trailLen; k++) {
            const w = b.r * (1 - k / b.trailLen) * 0.92;
            if (k === 0) ctx.moveTo(b.trailX[k] - w, b.trailY[k]);
            else ctx.lineTo(b.trailX[k] - w, b.trailY[k]);
          }
          for (let k = b.trailLen - 1; k >= 0; k--) {
            const w = b.r * (1 - k / b.trailLen) * 0.92;
            ctx.lineTo(b.trailX[k] + w, b.trailY[k]);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }

        ctx.save();
        ctx.translate(drawX, drawY);

        // Additive glow sprite behind projectile
        if (this.sprites && this.sprites.glow) {
          const glowKey = b.kind === "earthquake_boss" ? "gold" : b.kind === "sabotage_big" ? "cyan" : "pink";
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          ctx.drawImage(this.sprites.glow[glowKey], -b.r * 1.7, -b.r * 1.7, b.r * 3.4, b.r * 3.4);
          ctx.restore();
        }

        // Rotate ONLY the outer shell/rings (keep PFP upright!)
        ctx.save();
        ctx.rotate(b.rot);
        if (b.kind === "earthquake_boss") {
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.ellipse(0, 0, b.r + 22, b.r * 0.42, 0.35, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = "#a855f7";
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.ellipse(0, 0, b.r + 18, b.r * 0.38, -0.55, 0, Math.PI * 2);
          ctx.stroke();
        } else if (b.kind === "sabotage_big") {
          ctx.fillStyle = "rgba(56, 189, 248, 0.48)";
          ctx.strokeStyle = "#e0f2fe";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let p = 0; p < 8; p++) {
            const a = (p * Math.PI) / 4;
            const rx = Math.cos(a) * (b.r + 14);
            const ry = Math.sin(a) * (b.r + 14);
            if (p === 0) ctx.moveTo(rx, ry);
            else ctx.lineTo(rx, ry);
            ctx.lineTo(Math.cos(a + 0.2) * (b.r - 2), Math.sin(a + 0.2) * (b.r - 2));
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          // Spiked Rose/Magma Halo
          ctx.fillStyle = b.isHazard ? "#f97316" : "#ff3b7f";
          ctx.beginPath();
          const spikes = b.count > 1 ? 8 : 5;
          for (let p = 0; p < spikes; p++) {
            const a = (p * Math.PI * 2) / spikes;
            ctx.lineTo(Math.cos(a) * (b.r + 10), Math.sin(a) * (b.r + 10));
            ctx.lineTo(Math.cos(a + Math.PI / spikes) * (b.r - 2), Math.sin(a + Math.PI / spikes) * (b.r - 2));
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Draw upright PFP (0 rad!) or Hazard Emblem
        if (b.isHazard) {
          ctx.fillStyle = "#431407";
          ctx.beginPath();
          ctx.arc(0, 0, b.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#fb923c";
          ctx.font = "900 32px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("⚡", 0, 2);
        } else {
          const bmp = avatars ? avatars.get(b.avatarUrl, b.seed) : null;
          if (bmp) {
            ctx.drawImage(bmp, -b.r, -b.r, b.r * 2, b.r * 2);
          } else {
            ctx.fillStyle = "#ff3b7f";
            ctx.beginPath();
            ctx.arc(0, 0, b.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.lineWidth = 4.5;
        ctx.strokeStyle =
          b.kind === "earthquake_boss" ? "#fbbf24" : b.kind === "sabotage_big" ? "#38bdf8" : b.isHazard ? "#fb923c" : "#ff3b7f";
        ctx.beginPath();
        ctx.arc(0, 0, b.r, 0, Math.PI * 2);
        ctx.stroke();

        // Cached tag pill (21px readable bold!)
        if (!b._cachedTag) {
          const shortName = graphemeTruncate(b.nickname, 11);
          b._cachedTag = b.isHazard
            ? "⚡ KULE TUZAĞI"
            : b.count > 1
            ? `🔥 ${shortName} x${b.count}`
            : `@${shortName}`;
          ctx.font = "900 20px Segoe UI, sans-serif";
          b._tagW = ctx.measureText(b._cachedTag).width + 22;
        }
        ctx.font = "900 20px Segoe UI, sans-serif";
        ctx.fillStyle = "rgba(6, 9, 19, 0.88)";
        ctx.beginPath();
        ctx.roundRect(-b._tagW / 2, -b.r - 36, b._tagW, 28, 14);
        ctx.fill();
        ctx.strokeStyle = b.count > 1 ? "#fbbf24" : "#050814";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = b.count > 1 ? "#fde047" : "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b._cachedTag, 0, -b.r - 22);

        ctx.restore();
      }
    }

    renderEffects(ctx, climberState) {
      // Seismic floor/wall cracks
      for (let i = 0; i < this.cracks.length; i++) {
        const c = this.cracks[i];
        ctx.save();
        ctx.globalAlpha = clamp(c.life / c.maxLife, 0, 1);
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (const s of c.segs) {
          ctx.moveTo(c.x, c.y);
          ctx.lineTo(s.x1, s.y1);
          ctx.lineTo(s.x2, s.y2);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Homing Like Orbs
      for (let i = 0; i < this.orbs.length; i++) {
        const o = this.orbs[i];
        if (this.sprites && this.sprites.glow && this.sprites.glow.pink) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          ctx.drawImage(this.sprites.glow.pink, o.x - 26, o.y - 26, 52, 52);
          ctx.restore();
        }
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
        ctx.lineWidth = 9 * (1 - p);
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Speedlines during TUMBLE / JETPACK / ELEVATOR
      if (climberState === "TUMBLE" || climberState === "JETPACK" || climberState === "ELEVATOR") {
        ctx.save();
        ctx.strokeStyle = climberState === "TUMBLE" ? "rgba(255, 59, 127, 0.28)" : "rgba(0, 240, 255, 0.28)";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        const t = performance.now() * 0.015;
        for (let i = 0; i < 18; i++) {
          const lx = this.towerLeft + 25 + ((i * 39) % (this.towerRight - this.towerLeft - 50));
          const ly = 500 + ((i * 113 + t * 50) % 760);
          ctx.moveTo(lx, ly);
          ctx.lineTo(lx, ly + 85);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Shaped Particles
      for (let i = 0; i < MAX_PARTICLES; i++) {
        if (!this.pActive[i]) continue;
        ctx.globalAlpha = clamp(this.pLife[i] / this.pMaxLife[i], 0, 1);
        const shape = this.pShape[i];
        const sz = this.pSize[i];
        if (shape === 1) {
          ctx.strokeStyle = this.pColor[i];
          ctx.lineWidth = Math.max(2.5, sz * 0.45);
          ctx.beginPath();
          ctx.moveTo(this.pX[i], this.pY[i]);
          ctx.lineTo(this.pX[i] - this.pVx[i] * 0.03, this.pY[i] - this.pVy[i] * 0.03);
          ctx.stroke();
        } else if (shape === 2) {
          ctx.save();
          ctx.translate(this.pX[i], this.pY[i]);
          ctx.rotate(this.pRot[i]);
          ctx.fillStyle = this.pColor[i];
          ctx.fillRect(-sz, -sz * 0.45, sz * 2, sz * 0.9);
          ctx.restore();
        } else {
          ctx.fillStyle = this.pColor[i];
          ctx.beginPath();
          ctx.arc(this.pX[i], this.pY[i], sz * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // Floating Combat Texts
      ctx.textAlign = "center";
      for (let i = 0; i < this.floatingTexts.length; i++) {
        const f = this.floatingTexts[i];
        if (!f.active) continue;
        ctx.globalAlpha = clamp(f.life / 0.45, 0, 1);
        ctx.font = `900 ${f.size}px Segoe UI, sans-serif`;
        ctx.fillStyle = "#050814";
        ctx.fillText(f.text, f.x + 2.5, f.y + 3.5);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
      }
      ctx.globalAlpha = 1;
    }

    renderFlashAndChroma(ctx) {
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
