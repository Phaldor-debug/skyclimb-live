/**
 * SkyClimb V3 "EGO" Climber Rig:
 * - 142px tall chunky arcade silhouette with thick #050814 dark-ink outlines
 * - Pearl-white suit, golden boots/gloves, neon visor, eyebrows, 5 LED mouth shapes
 * - Neck-anchored 8-node tapered Verlet cape/scarf (NEVER detaches during jump/tumble!)
 * - Hexagonal translucent frost shell when chilled by Ice Crystal
 * - Ground contact shadow + Tractor-beam Elevator + Comic Speech Bubble
 */
(function () {
  const { clamp, lerp, easeOutQuad } = window.SkyClimbUtils;
  const { LEDGE_SPRING } = window.SkyClimbWorld;

  const G_JUMP = 2600;
  const G_TUMBLE = 2300;
  const SCARF_NODES = 8;
  const SCARF_SEG = 13;

  function solveIK2(x0, y0, tx, ty, L1, L2, flip = 1) {
    const dx = tx - x0;
    const dy = ty - y0;
    const rawD = Math.hypot(dx, dy);
    const d = Math.min(L1 + L2 - 0.5, Math.max(2, rawD));
    const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    const px = x0 + (a * dx) / d;
    const py = y0 + (a * dy) / d;
    return {
      jx: px + flip * ((-h * dy) / d),
      jy: py + flip * ((h * dx) / d),
      ex: x0 + (dx / Math.max(2, rawD)) * d,
      ey: y0 + (dy / Math.max(2, rawD)) * d,
    };
  }

  class ClimberRig {
    constructor(world, towerLeft, towerRight, pxPerMeter, climberScreenY, sprites) {
      this.world = world;
      this.towerLeft = towerLeft;
      this.towerRight = towerRight;
      this.towerCenter = (towerLeft + towerRight) / 2;
      this.pxPerMeter = pxPerMeter;
      this.climberScreenY = climberScreenY;
      this.sprites = sprites;

      this.reset(0, 0);
    }

    reset(meters = 0, _checkpoint = 0) {
      this.ledgeIdx = this.world.findNearestIndexAtMeters(meters);
      const startLedge = this.world.getLedge(this.ledgeIdx);
      this.meters = startLedge ? startLedge.meters : meters;
      this.prevMeters = this.meters;

      this.x = startLedge ? startLedge.x : this.towerCenter;
      this.prevX = this.x;
      this.yOffset = 0;
      this.prevYOffset = 0;

      this.vx = 0;
      this.vy = 0;
      this.tilt = 0;
      this.prevTilt = 0;
      this.facing = 1;

      this.state = "WALK";
      this.stateTimer = 0;
      this.gaitPhase = 0;
      this.lastStepHalf = 0;

      this.jumpStartX = this.x;
      this.jumpStartM = this.meters;
      this.jumpTargetIdx = this.ledgeIdx;
      this.jumpDur = 0.42;
      this.jumpVy0 = 0;
      this.jumpVx = 0;
      this.jumpElapsed = 0;

      this.sqY = 1.0;
      this.sqVel = 0;

      this.tumbleTargetM = this.meters;
      this.tumbleAngVel = 0;
      this.tumbleBounces = 0;
      this.tumbleTime = 0;

      this.jetpackTimer = 0;
      this.elevatorTimer = 0;
      this.elevatorTargetM = 0;
      this.invulnTimer = 0;
      this.freezeTimer = 0;
      this.saviorLabel = "";

      this.blinkTimer = 2.5;
      this.isBlinking = false;

      // Relative to footY pivot in local screen-like coordinates
      this.scarf = Array.from({ length: SCARF_NODES }, (_, i) => ({
        x: this.x - i * SCARF_SEG,
        y: -78,
        ox: this.x - i * SCARF_SEG,
        oy: -78,
      }));
    }

    jumpToMeters(meters) {
      this.ledgeIdx = this.world.findFirstCheckpointSafeIndex(meters);
      const l = this.world.getLedge(this.ledgeIdx);
      this.meters = l ? l.meters : meters;
      this.prevMeters = this.meters;
      this.x = l ? l.x : this.towerCenter;
      this.prevX = this.x;
      this.yOffset = 0;
      this.prevYOffset = 0;
      this.tilt = 0;
      this.prevTilt = 0;
      this.state = "WALK";
      this.stateTimer = 0;
      this.jetpackTimer = 0;
      this.elevatorTimer = 0;
      this.invulnTimer = 0.8;
    }

    getPredictedX(secondsAhead) {
      if (this.state === "AIR") {
        return clamp(this.x + this.jumpVx * secondsAhead, this.towerLeft + 44, this.towerRight - 44);
      }
      const nextIdx = Math.min(this.world.ledges.length - 1, this.ledgeIdx + 1);
      const nl = this.world.getLedge(nextIdx);
      return nl ? lerp(this.x, nl.x, clamp(secondsAhead * 1.4, 0, 1)) : this.x;
    }

    activateJetpack(duration = 4.2, saviorNick = "") {
      if (this.state === "CELEBRATE") return;
      this.jetpackTimer = Math.min(10.0, this.jetpackTimer + duration);
      this.invulnTimer = Math.max(this.invulnTimer, this.jetpackTimer + 0.5);
      this.state = "JETPACK";
      this.tilt = 0;
      this.yOffset = 0;
      if (saviorNick) this.saviorLabel = saviorNick;
    }

    activateElevator(boostMeters = 22, towerHeight = 100) {
      if (this.state === "CELEBRATE") return;
      const base = this.state === "ELEVATOR" ? this.elevatorTargetM : this.meters;
      this.elevatorTargetM = Math.min(towerHeight, base + boostMeters);
      this.elevatorTimer = 1.35;
      this.invulnTimer = Math.max(this.invulnTimer, 2.2);
      this.state = "ELEVATOR";
      this.tilt = 0;
      this.yOffset = 0;
    }

    startHit(targetMeters, power = 1.0, dir = 1) {
      if (this.yOffset !== 0) {
        this.meters = Math.max(0, this.meters - this.yOffset / this.pxPerMeter);
        this.yOffset = 0;
        this.prevYOffset = 0;
      }
      this.tumbleTargetM = targetMeters;
      this.tumbleAngVel = dir * (9 + power * 4);
      this.tumbleBounces = 0;
      this.tumbleTime = 0;
      this.vx = dir * (360 + 130 * power);
      this.vy = -(460 + 110 * power);
      this.state = "HIT";
      this.stateTimer = 0.085;
    }

    addTumbleImpact(extraTargetM, dir = 1) {
      this.tumbleTargetM = Math.min(this.tumbleTargetM, extraTargetM);
      if (this.state === "STUNNED" || this.state === "HIT") {
        this.state = "TUMBLE";
        this.tumbleTime = 0;
      }
      this.vx += dir * 220;
      this.vy = Math.min(this.vy, -220);
    }

    step(dt, config, speedMult, windX, audio, fx, onMilestone) {
      this.prevX = this.x;
      this.prevYOffset = this.yOffset;
      this.prevMeters = this.meters;
      this.prevTilt = this.tilt;

      if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
      if (this.freezeTimer > 0) this.freezeTimer = Math.max(0, this.freezeTimer - dt);

      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0) {
        this.isBlinking = !this.isBlinking;
        this.blinkTimer = this.isBlinking ? 0.07 : 2.2 + Math.random() * 2.5;
      }

      const sqAcc = -520 * (this.sqY - 1.0) - 20 * this.sqVel;
      this.sqVel += sqAcc * dt;
      this.sqY = clamp(this.sqY + this.sqVel * dt, 0.65, 1.35);

      const towerHeight = config.tower_height_meters;
      const climbRate =
        (towerHeight / Math.max(30, config.uninterrupted_climb_seconds)) *
        speedMult *
        (this.freezeTimer > 0 ? 0.45 : 1.0);
      const curLedge = this.world.getLedge(this.ledgeIdx);
      const nextIdx = Math.min(this.world.ledges.length - 1, this.ledgeIdx + 1);
      const nextLedge = this.world.getLedge(nextIdx);

      switch (this.state) {
        case "WALK":
        case "RECOVER": {
          if (curLedge) {
            this.meters = curLedge.meters;
            const span = Math.max(22, curLedge.width * 0.34);
            const targetSide = nextLedge && nextLedge.x >= curLedge.x ? 1 : -1;
            this.facing = targetSide;
            const walkTarget = curLedge.x + targetSide * span * 0.45;
            const walkSpeed = 195 * speedMult;
            const dx = walkTarget - this.x;
            if (Math.abs(dx) > 4) {
              this.x += Math.sign(dx) * Math.min(Math.abs(dx), walkSpeed * dt);
              this.gaitPhase += dt * 11 * speedMult;
              const half = Math.floor(this.gaitPhase / Math.PI);
              if (half !== this.lastStepHalf) {
                this.lastStepHalf = half;
                if (audio) audio.playStep(this.currentSurface || "metal");
              }
            }
            if (this.world.stepCrumble(this.ledgeIdx, dt)) {
              if (audio) audio.playCrumble();
              if (fx) fx.burst(this.x, this.climberScreenY, "#f97316", 14);
              this.stateTimer = 99;
            }
          }

          if (this.state === "RECOVER" && this.invulnTimer <= 0) this.state = "WALK";

          const cycleSec = clamp(this.world.stepMeters / Math.max(0.2, climbRate), 0.32, 6.0);
          const walkTime = Math.max(0.04, cycleSec - 0.56);
          this.stateTimer += dt;
          if (this.stateTimer >= walkTime) {
            if (this.meters >= towerHeight - 0.05) {
              this._enterCelebrate(onMilestone);
              break;
            }
            this.state = "CROUCH";
            this.stateTimer = 0;
          }
          break;
        }

        case "CROUCH": {
          if (curLedge) this.x += (curLedge.x - this.x) * Math.min(1, dt * 8);
          this.stateTimer += dt;
          const u = clamp(this.stateTimer / 0.12, 0, 1);
          this.sqY = 1 - 0.22 * easeOutQuad(u);
          if (this.stateTimer >= 0.12) {
            this._launchJump(curLedge, nextLedge, nextIdx, audio);
          }
          break;
        }

        case "AIR": {
          const estVy = this.jumpVy0 - G_JUMP * this.jumpElapsed;
          const hangScale = 1 - 0.36 * Math.exp(-((estVy / 190) * (estVy / 190)));
          this.jumpElapsed += dt * hangScale;

          const t = clamp(this.jumpElapsed / this.jumpDur, 0, 1);
          const tgt = this.world.getLedge(this.jumpTargetIdx);
          const endX = tgt ? tgt.x : this.jumpStartX;
          this.x = lerp(this.jumpStartX, endX, t);

          const dyMeters = (tgt ? tgt.meters : this.jumpStartM) - this.jumpStartM;
          const dyPx = dyMeters * this.pxPerMeter;
          const heightPx = this.jumpVy0 * this.jumpElapsed - 0.5 * G_JUMP * this.jumpElapsed * this.jumpElapsed;
          this.meters = lerp(this.jumpStartM, tgt ? tgt.meters : this.jumpStartM, t);
          this.yOffset = dyPx * t - heightPx;

          this.sqY = 1 + clamp(Math.abs(estVy) / 1500, 0, 0.2);
          this.tilt = clamp(this.jumpVx * 0.0003, -0.18, 0.18);

          if (this.jumpElapsed >= this.jumpDur) {
            this.ledgeIdx = this.jumpTargetIdx;
            this.meters = tgt ? tgt.meters : this.meters;
            this.x = tgt ? tgt.x : this.x;
            this.yOffset = 0;
            this.tilt = 0;
            const vLand = Math.abs(this.jumpVy0 - G_JUMP * this.jumpDur);
            this.sqY = 1 - clamp(vLand / 2200, 0.1, 0.28);
            this.sqVel = 0;
            this.world.triggerLandRecoil(this.ledgeIdx, vLand);
            if (audio) audio.playLand(this.currentSurface || "metal", vLand);
            if (fx) fx.burst(this.x, this.climberScreenY, "#94a3b8", 6);
            if (onMilestone) onMilestone(this.meters);

            if (this.meters >= towerHeight - 0.05) {
              this._enterCelebrate(onMilestone);
            } else if (tgt && tgt.kind === LEDGE_SPRING) {
              if (audio) audio.playSpring();
              const springTarget = Math.min(this.world.ledges.length - 1, this.ledgeIdx + 2);
              this._launchJump(tgt, this.world.getLedge(springTarget), springTarget, audio, 1.35);
            } else {
              this.state = "LAND";
              this.stateTimer = 0;
            }
          }
          break;
        }

        case "LAND": {
          if (curLedge) this.x = curLedge.x;
          this.stateTimer += dt;
          if (this.stateTimer >= 0.11) {
            this.state = this.invulnTimer > 0 ? "RECOVER" : "WALK";
            this.stateTimer = 0;
          }
          break;
        }

        case "JETPACK": {
          this.jetpackTimer -= dt;
          this.meters = Math.min(towerHeight, this.meters + 3.8 * dt);
          this.x += (this.towerCenter - this.x) * Math.min(1, dt * 6);
          this.yOffset = Math.sin(this.gaitPhase) * 6;
          this.gaitPhase += dt * 10;
          this.tilt = 0;
          if (fx && Math.random() < 0.75) {
            fx.burst(this.x - 10 + Math.random() * 20, this.climberScreenY + 12, "#fbbf24", 1);
          }
          if (onMilestone) onMilestone(this.meters);
          if (this.meters >= towerHeight - 0.05) {
            this._enterCelebrate(onMilestone);
          } else if (this.jetpackTimer <= 0) {
            this.ledgeIdx = this.world.findNearestIndexAtMeters(this.meters);
            const nl = this.world.getLedge(this.ledgeIdx);
            this.meters = nl ? nl.meters : this.meters;
            this.yOffset = 0;
            this.state = "RECOVER";
            this.invulnTimer = 1.0;
          }
          break;
        }

        case "ELEVATOR": {
          this.elevatorTimer -= dt;
          this.meters = Math.min(
            towerHeight,
            this.meters + (this.elevatorTargetM - this.meters) * Math.min(1, dt * 4.5) + 5 * dt
          );
          this.x += (this.towerCenter - this.x) * Math.min(1, dt * 8);
          this.yOffset = 0;
          this.tilt = 0;
          if (onMilestone) onMilestone(this.meters);
          if (this.meters >= towerHeight - 0.05) {
            this._enterCelebrate(onMilestone);
          } else if (this.elevatorTimer <= 0 || this.meters >= this.elevatorTargetM - 0.25) {
            this.ledgeIdx = this.world.findNearestIndexAtMeters(this.meters);
            const nl = this.world.getLedge(this.ledgeIdx);
            this.meters = nl ? nl.meters : this.meters;
            this.state = "RECOVER";
            this.invulnTimer = 1.2;
          }
          break;
        }

        case "HIT": {
          this.stateTimer -= dt;
          if (this.stateTimer <= 0) {
            this.state = "TUMBLE";
            this.stateTimer = 0;
          }
          break;
        }

        case "TUMBLE": {
          this.tumbleTime += dt;
          this.vy += G_TUMBLE * dt;
          this.x += this.vx * dt;
          this.tilt += this.tumbleAngVel * dt;

          if (this.x < this.towerLeft + 40) {
            this.x = this.towerLeft + 40;
            this.vx = Math.abs(this.vx) * 0.65;
            this.tumbleAngVel = -this.tumbleAngVel * 0.7;
            if (audio) audio.playWallBounce();
            if (fx) fx.burst(this.x, this.climberScreenY - 50, "#00f0ff", 10);
          } else if (this.x > this.towerRight - 40) {
            this.x = this.towerRight - 40;
            this.vx = -Math.abs(this.vx) * 0.65;
            this.tumbleAngVel = -this.tumbleAngVel * 0.7;
            if (audio) audio.playWallBounce();
            if (fx) fx.burst(this.x, this.climberScreenY - 50, "#00f0ff", 10);
          }

          this.meters -= (this.vy / this.pxPerMeter) * dt;

          if (
            this.tumbleBounces < 1 &&
            this.vy > 220 &&
            this.meters <= this.tumbleTargetM + 5 &&
            this.meters > this.tumbleTargetM + 2
          ) {
            this.tumbleBounces++;
            this.vy = -Math.abs(this.vy) * 0.36;
            if (audio) audio.playWallBounce();
          }

          if (this.meters <= this.tumbleTargetM || this.tumbleTime > 2.4) {
            this.ledgeIdx = this.world.findFirstCheckpointSafeIndex(this.tumbleTargetM);
            const landL = this.world.getLedge(this.ledgeIdx);
            this.meters = landL ? landL.meters : this.tumbleTargetM;
            this.x = landL ? landL.x : this.x;
            this.yOffset = 0;
            this.vx = 0;
            this.vy = 0;
            this.sqY = 0.72;
            this.world.triggerLandRecoil(this.ledgeIdx, 800);
            if (audio) audio.playLand(this.currentSurface || "metal", 800);
            this.state = "STUNNED";
            this.stateTimer = 0.85;
          }
          break;
        }

        case "STUNNED": {
          this.tilt *= Math.exp(-14 * dt);
          if (curLedge) this.x += (curLedge.x - this.x) * Math.min(1, dt * 8);
          this.stateTimer -= dt;
          if (this.stateTimer <= 0) {
            this.tilt = 0;
            this.state = "RECOVER";
            this.invulnTimer = 1.25;
            this.stateTimer = 0;
          }
          break;
        }

        case "CELEBRATE": {
          this.stateTimer -= dt;
          this.tilt *= Math.exp(-10 * dt);
          this.x += (this.towerCenter - this.x) * Math.min(1, dt * 8);
          this.yOffset = -Math.abs(Math.sin(this.gaitPhase * 1.4)) * 24;
          this.gaitPhase += dt * 7;
          break;
        }
      }

      this._updateScarf(dt, windX);
    }

    _launchJump(curLedge, nextLedge, nextIdx, audio, heightBoost = 1.0) {
      this.state = "AIR";
      this.jumpStartX = this.x;
      this.jumpStartM = curLedge ? curLedge.meters : this.meters;
      this.jumpTargetIdx = nextIdx;
      const endX = nextLedge ? nextLedge.x : this.x;
      const endM = nextLedge ? nextLedge.meters : this.jumpStartM + 2.5;
      const dx = endX - this.jumpStartX;
      const dy = Math.max(24, (endM - this.jumpStartM) * this.pxPerMeter);

      const H = dy + 36 * heightBoost + Math.min(40, Math.abs(dx) * 0.08);
      this.jumpVy0 = Math.sqrt(2 * G_JUMP * H);
      this.jumpDur = this.jumpVy0 / G_JUMP + Math.sqrt((2 * Math.max(4, H - dy)) / G_JUMP);
      this.jumpVx = dx / Math.max(0.1, this.jumpDur);
      this.jumpElapsed = 0;
      this.facing = dx >= 0 ? 1 : -1;
      if (audio) audio.playJump();
    }

    _enterCelebrate(onMilestone) {
      this.state = "CELEBRATE";
      this.stateTimer = 5.6;
      this.tilt = 0;
      this.yOffset = 0;
      if (onMilestone) onMilestone(this.meters, true);
    }

    _updateScarf(dt, windX) {
      // Anchor at transformed neck position inside local foot pivot!
      const anchorX = this.x + Math.sin(this.tilt) * 80 * this.sqY - this.facing * 12;
      const anchorY = -80 * this.sqY;
      this.scarf[0].x = anchorX;
      this.scarf[0].y = anchorY;

      const windAcc = windX * 13 - this.vx * 1.5 - this.facing * 65;
      for (let i = 1; i < SCARF_NODES; i++) {
        const n = this.scarf[i];
        const vx = (n.x - n.ox) * 0.94;
        const vy = (n.y - n.oy) * 0.94;
        n.ox = n.x;
        n.oy = n.y;
        n.x += vx + windAcc * dt * dt * 26;
        n.y += vy + 820 * dt * dt;
      }
      for (let iter = 0; iter < 3; iter++) {
        this.scarf[0].x = anchorX;
        this.scarf[0].y = anchorY;
        for (let i = 1; i < SCARF_NODES; i++) {
          const a = this.scarf[i - 1];
          const b = this.scarf[i];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.max(0.001, Math.hypot(dx, dy));
          const diff = (d - SCARF_SEG) / d;
          if (i === 1) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else {
            a.x += dx * diff * 0.35;
            a.y += dy * diff * 0.35;
            b.x -= dx * diff * 0.65;
            b.y -= dy * diff * 0.65;
          }
        }
      }
    }

    render(ctx, alpha, elapsed, accent, isDanger, surface, meterToY, feverMode, speechBubble) {
      this.currentSurface = surface;
      const drawX = lerp(this.prevX, this.x, alpha);
      const drawM = lerp(this.prevMeters, this.meters, alpha);
      const drawYOff = lerp(this.prevYOffset, this.yOffset, alpha);
      const drawTilt = lerp(this.prevTilt, this.tilt, alpha);

      const baseScreenY = meterToY(drawM) + drawYOff;
      const curLedge = this.world.getLedge(this.ledgeIdx);
      const recoilOff =
        this.state === "WALK" || this.state === "CROUCH" || this.state === "LAND"
          ? curLedge
            ? curLedge.recoilY
            : 0
          : 0;
      const footY = baseScreenY + recoilOff;
      const chillShakeX = this.freezeTimer > 0 ? Math.sin(elapsed * 55) * 2.5 : 0;

      // 1. Ground Contact Shadow on current platform
      if (this.state !== "TUMBLE" && this.state !== "JETPACK") {
        const shadowScale = 1 - clamp(-drawYOff / 160, 0, 0.65);
        const ledgeTopY = meterToY(drawM) + (curLedge ? curLedge.recoilY : 0);
        ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
        ctx.beginPath();
        ctx.ellipse(drawX, ledgeTopY + 3, 34 * shadowScale, 7 * shadowScale, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Tractor Beam Elevator (replaces debug rectangle!)
      if (this.state === "ELEVATOR" && this.sprites && this.sprites.elevatorStrip) {
        ctx.save();
        ctx.drawImage(this.sprites.elevatorStrip, drawX - 58, 445, 116, 875);
        ctx.strokeStyle = "#67e8f9";
        ctx.lineWidth = 3;
        for (let ring = 0; ring < 5; ring++) {
          const p = ((elapsed * 1.8 + ring * 0.2) % 1);
          const ry = footY + 30 - p * 220;
          ctx.globalAlpha = 1 - p;
          ctx.beginPath();
          ctx.ellipse(drawX, ry, 52 * (1 - p * 0.35), 11, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.save();
      if (this.state === "RECOVER") {
        ctx.globalAlpha = 0.62 + Math.sin(elapsed * 22) * 0.25;
      }

      // 3. Tapered Neck-Anchored Neon Scarf / Cape
      ctx.save();
      ctx.translate(chillShakeX, footY);
      const capeColor = feverMode === "HYPER" ? "#fbbf24" : "#ff2e93";
      for (let i = 0; i < SCARF_NODES - 1; i++) {
        const a = this.scarf[i];
        const b = this.scarf[i + 1];
        const w = lerp(17, 5, i / (SCARF_NODES - 1));
        ctx.strokeStyle = "#050814";
        ctx.lineWidth = w + 5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        ctx.strokeStyle = capeColor;
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.restore();

      // 4. Main 142px EGO Rig Transform
      ctx.save();
      ctx.translate(drawX + chillShakeX, footY);
      ctx.rotate(drawTilt);
      const sx = 1 / Math.max(0.68, this.sqY);
      ctx.scale(sx, this.sqY);

      // Energy Shield Dome (Hexagonal)
      if (this.state === "JETPACK" || this.state === "ELEVATOR" || this.invulnTimer > 0) {
        const r = 82 + Math.sin(elapsed * 9) * 3;
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = elapsed * 1.4 + (k * Math.PI) / 3;
          const px = Math.cos(a) * r;
          const py = -68 + Math.sin(a) * r;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = this.state === "ELEVATOR" ? "rgba(0, 240, 255, 0.16)" : "rgba(251, 191, 36, 0.16)";
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = this.state === "ELEVATOR" ? "#00f0ff" : "#fbbf24";
        ctx.stroke();
      }

      // Twin Jetpack Nozzles + 3-Layer Thruster Flame
      if (this.state === "JETPACK") {
        ctx.fillStyle = "#334155";
        ctx.strokeStyle = "#050814";
        ctx.lineWidth = 3;
        [-24, 12].forEach((nx) => {
          ctx.beginPath();
          ctx.roundRect(nx, -68, 12, 32, 4);
          ctx.fill();
          ctx.stroke();
        });
        const flameH = 54 + Math.sin(elapsed * 44) * 14;
        [-18, 18].forEach((fx) => {
          ctx.fillStyle = "#ff6b35";
          ctx.beginPath();
          ctx.moveTo(fx - 10, -36);
          ctx.lineTo(fx + 10, -36);
          ctx.lineTo(fx, -36 + flameH);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#fef08a";
          ctx.beginPath();
          ctx.moveTo(fx - 5, -36);
          ctx.lineTo(fx + 5, -36);
          ctx.lineTo(fx, -36 + flameH * 0.55);
          ctx.closePath();
          ctx.fill();
        });
      }

      // 2-Bone IK Legs with Dark-Ink Outlines & Chunky Golden Boots
      const stride = this.state === "WALK" ? Math.sin(this.gaitPhase) * 18 : this.state === "AIR" ? 16 : 0;
      const liftL = this.state === "WALK" ? Math.max(0, -Math.cos(this.gaitPhase)) * 10 : this.state === "AIR" ? 14 : 0;
      const liftR = this.state === "WALK" ? Math.max(0, Math.cos(this.gaitPhase)) * 10 : this.state === "AIR" ? 6 : 0;
      const legL = solveIK2(-12, -32, -14 + stride, -liftL, 19, 19, this.facing);
      const legR = solveIK2(12, -32, 14 - stride, -liftR, 19, 19, this.facing);

      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#050814";
      ctx.lineWidth = 17;
      ctx.beginPath();
      ctx.moveTo(-12, -32); ctx.lineTo(legL.jx, legL.jy); ctx.lineTo(legL.ex, legL.ey);
      ctx.moveTo(12, -32); ctx.lineTo(legR.jx, legR.jy); ctx.lineTo(legR.ex, legR.ey);
      ctx.stroke();

      ctx.strokeStyle = "#f1f5f9";
      ctx.lineWidth = 10;
      ctx.stroke();

      // Golden Boots
      [legL, legR].forEach((leg) => {
        ctx.fillStyle = "#fbbf24";
        ctx.strokeStyle = "#050814";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(leg.ex - 11, leg.ey - 6, 22, 13, 6);
        ctx.fill();
        ctx.stroke();
      });

      // Torso: Pearl-White Suit + Accent Chest Harness + Reactor Core
      ctx.fillStyle = "#f1f5f9";
      ctx.strokeStyle = "#050814";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(-26, -84, 52, 52, 18);
      ctx.fill();
      ctx.stroke();

      // Accent chest strap + glowing core
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(-22, -64, 44, 14, 7);
      ctx.fill();
      ctx.fillStyle = feverMode === "HYPER" ? "#fbbf24" : "#ffffff";
      ctx.beginPath();
      ctx.arc(0, -57, 7, 0, Math.PI * 2);
      ctx.fill();

      // Big 66x54 Helmet + Springy Neon Antenna
      const antSway = clamp(-this.vx * 0.02, -10, 10) + Math.sin(elapsed * 8) * 3;
      ctx.strokeStyle = "#050814";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(0, -134);
      ctx.lineTo(antSway, -152);
      ctx.stroke();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.fillStyle = feverMode === "HYPER" ? "#fbbf24" : accent;
      ctx.beginPath();
      ctx.arc(antSway, -153, 6.5, 0, Math.PI * 2);
      ctx.fill();

      // Helmet shell
      ctx.fillStyle = "#e2e8f0";
      ctx.strokeStyle = "#050814";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(-33, -138, 66, 54, 22);
      ctx.fill();
      ctx.stroke();

      // Helmet top racing stripe
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(-10, -136, 20, 10, 5);
      ctx.fill();

      // Dark Visor Oval + Glass Specular Glint
      ctx.fillStyle = "#091128";
      ctx.beginPath();
      ctx.roundRect(-26, -128, 52, 36, 15);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
      ctx.beginPath();
      ctx.ellipse(-12, -121, 10, 4, -0.35, 0, Math.PI * 2);
      ctx.fill();

      // Expressive Face (Eyes, Eyebrows, LED Mouth, Sweat Drop)
      this._renderFace(ctx, isDanger, elapsed);

      // 2-Bone IK Arms + Gloves
      const armReachX = this.state === "AIR" ? this.facing * 32 : -stride * 0.9;
      const armReachY = this.state === "AIR" ? -104 : this.state === "CELEBRATE" ? -128 : -44;
      const armL = solveIK2(-23, -74, -26 - armReachX * 0.4, armReachY, 17, 17, -1);
      const armR = solveIK2(23, -74, 24 + armReachX, armReachY, 17, 17, 1);

      ctx.strokeStyle = "#050814";
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(-23, -74); ctx.lineTo(armL.jx, armL.jy); ctx.lineTo(armL.ex, armL.ey);
      ctx.moveTo(23, -74); ctx.lineTo(armR.jx, armR.jy); ctx.lineTo(armR.ex, armR.ey);
      ctx.stroke();

      ctx.strokeStyle = "#f1f5f9";
      ctx.lineWidth = 8;
      ctx.stroke();

      [armL, armR].forEach((arm) => {
        ctx.fillStyle = accent;
        ctx.strokeStyle = "#050814";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(arm.ex, arm.ey, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Translucent Hexagonal Ice Shell when chilled
      if (this.freezeTimer > 0) {
        ctx.fillStyle = "rgba(125, 211, 252, 0.36)";
        ctx.strokeStyle = "#bae6fd";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.roundRect(-38, -142, 76, 142, 18);
        ctx.fill();
        ctx.stroke();
      }

      // Dizzy vector stars when STUNNED
      if (this.state === "STUNNED") {
        ctx.fillStyle = "#fbbf24";
        ctx.strokeStyle = "#050814";
        ctx.lineWidth = 2;
        for (let s = 0; s < 3; s++) {
          const ang = elapsed * 7 + (s * Math.PI * 2) / 3;
          ctx.beginPath();
          ctx.arc(Math.cos(ang) * 42, -152 + Math.sin(ang) * 11, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Golden Crown when CELEBRATE
      if (this.state === "CELEBRATE") {
        ctx.fillStyle = "#fbbf24";
        ctx.strokeStyle = "#050814";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-22, -140);
        ctx.lineTo(-26, -166);
        ctx.lineTo(-9, -150);
        ctx.lineTo(0, -172);
        ctx.lineTo(9, -150);
        ctx.lineTo(26, -166);
        ctx.lineTo(22, -140);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
      ctx.restore();

      // 5. EGO Comic Speech Bubble (always upright & readable above character!)
      if (speechBubble && speechBubble.text) {
        this._renderSpeechBubble(ctx, drawX, footY, speechBubble);
      }
    }

    _renderFace(ctx, isDanger, elapsed) {
      const eyeY = -113;
      const mouthY = -98;

      if (this.state === "HIT") {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(-11, eyeY, 8.5, 0, Math.PI * 2);
        ctx.arc(11, eyeY, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, mouthY + 2, 6, 0, Math.PI * 2);
        ctx.stroke();
        return;
      }

      if (this.state === "STUNNED" || this.state === "TUMBLE") {
        ctx.strokeStyle = "#ff3b7f";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        [-11, 11].forEach((ex) => {
          ctx.moveTo(ex - 5, eyeY - 5); ctx.lineTo(ex + 5, eyeY + 5);
          ctx.moveTo(ex + 5, eyeY - 5); ctx.lineTo(ex - 5, eyeY + 5);
        });
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, mouthY + 2, 6, 0, Math.PI * 2);
        ctx.stroke();
        return;
      }

      if (this.state === "CELEBRATE") {
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(-11, eyeY + 2, 6.5, Math.PI, 0);
        ctx.moveTo(4.5, eyeY + 2);
        ctx.arc(11, eyeY + 2, 6.5, Math.PI, 0);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, mouthY - 2, 8, 0, Math.PI);
        ctx.stroke();
        return;
      }

      if (this.isBlinking) {
        ctx.strokeStyle = "#00f0ff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-16, eyeY); ctx.lineTo(-6, eyeY);
        ctx.moveTo(6, eyeY); ctx.lineTo(16, eyeY);
        ctx.stroke();
      } else {
        const eyeColor = this.freezeTimer > 0 ? "#7dd3fc" : this.state === "JETPACK" ? "#fbbf24" : isDanger ? "#ff3b7f" : "#00f0ff";
        ctx.fillStyle = eyeColor;
        const lookX = this.facing * 2.5;
        ctx.beginPath();
        ctx.arc(-11 + lookX, eyeY, isDanger ? 7.5 : 6.5, 0, Math.PI * 2);
        ctx.arc(11 + lookX, eyeY, isDanger ? 7.5 : 6.5, 0, Math.PI * 2);
        ctx.fill();

        // White eye sparkle
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(-13 + lookX, eyeY - 2.5, 2.2, 0, Math.PI * 2);
        ctx.arc(9 + lookX, eyeY - 2.5, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dynamic eyebrows
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      if (isDanger) {
        ctx.moveTo(-17, eyeY - 11); ctx.lineTo(-6, eyeY - 7);
        ctx.moveTo(17, eyeY - 11); ctx.lineTo(6, eyeY - 7);
      } else if (this.state === "AIR" || this.state === "JETPACK") {
        ctx.moveTo(-16, eyeY - 12); ctx.lineTo(-6, eyeY - 14);
        ctx.moveTo(6, eyeY - 14); ctx.lineTo(16, eyeY - 12);
      }
      ctx.stroke();

      // LED Mouth
      ctx.strokeStyle = isDanger ? "#ff3b7f" : "#00f0ff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      if (this.freezeTimer > 0) {
        ctx.moveTo(-9, mouthY); ctx.lineTo(9, mouthY);
      } else if (isDanger) {
        ctx.arc(0, mouthY + 5, 6, Math.PI, 0);
      } else {
        ctx.arc(0, mouthY - 2, 7, 0.15 * Math.PI, 0.85 * Math.PI);
      }
      ctx.stroke();

      if (isDanger) {
        ctx.fillStyle = "#38bdf8";
        const dropY = -124 + ((elapsed * 26) % 14);
        ctx.beginPath();
        ctx.arc(-22, dropY, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    _renderSpeechBubble(ctx, drawX, footY, bubble) {
      ctx.save();
      ctx.font = "900 20px Segoe UI, sans-serif";
      const tw = ctx.measureText(bubble.text).width;
      const bw = Math.min(340, Math.max(120, tw + 34));
      const bh = 44;
      const bx = clamp(drawX, this.towerLeft + bw / 2 + 12, this.towerRight - bw / 2 - 12);
      const by = Math.max(465, footY - 178 * this.sqY - 22);

      ctx.globalAlpha = clamp(bubble.timer * 2.5, 0, 1);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#050814";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 15);
      ctx.fill();
      ctx.stroke();

      // Tail pointer with seamless interior join
      ctx.beginPath();
      ctx.moveTo(bx - 8, by + bh / 2 - 2);
      ctx.lineTo(bx + 8, by + bh / 2 - 2);
      ctx.lineTo(bx, by + bh / 2 + 11);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(bx - 7, by + bh / 2 - 5, 14, 6);

      ctx.fillStyle = "#050814";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(bubble.text, bx, by + 1, bw - 24);
      ctx.restore();
    }
  }

  window.SkyClimbClimber = ClimberRig;
})();
