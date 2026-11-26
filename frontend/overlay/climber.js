/**
 * Procedural 2-Bone IK Climber Rig + Parabolic Ledge-to-Ledge Physics + Verlet Neon Scarf
 */
(function () {
  const { clamp, lerp, easeOutQuad } = window.SkyClimbUtils;
  const { LEDGE_SPRING } = window.SkyClimbWorld;

  const G_JUMP = 2600;
  const G_TUMBLE = 2300;
  const SCARF_NODES = 6;
  const SCARF_SEG = 11;

  function solveIK2(x0, y0, tx, ty, L1, L2, flip = 1) {
    const dx = tx - x0;
    const dy = ty - y0;
    const d = Math.min(L1 + L2 - 0.5, Math.max(2, Math.hypot(dx, dy)));
    const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    const px = x0 + (a * dx) / d;
    const py = y0 + (a * dy) / d;
    return {
      jx: px + flip * ((-h * dy) / d),
      jy: py + flip * ((h * dx) / d),
      ex: x0 + (dx / Math.max(2, Math.hypot(dx, dy))) * d,
      ey: y0 + (dy / Math.max(2, Math.hypot(dx, dy))) * d,
    };
  }

  class ClimberRig {
    constructor(world, towerLeft, towerRight, pxPerMeter, climberScreenY) {
      this.world = world;
      this.towerLeft = towerLeft;
      this.towerRight = towerRight;
      this.towerCenter = (towerLeft + towerRight) / 2;
      this.pxPerMeter = pxPerMeter;
      this.climberScreenY = climberScreenY;

      this.reset(0, 0);
    }

    reset(meters = 0, _checkpoint = 0) {
      this.ledgeIdx = this.world.findNearestIndexAtMeters(meters);
      const startLedge = this.world.getLedge(this.ledgeIdx);
      this.meters = startLedge ? startLedge.meters : meters;
      this.prevMeters = this.meters;

      this.x = startLedge ? startLedge.x : this.towerCenter;
      this.prevX = this.x;
      this.yOffset = 0; // pixels relative to ledge surface (negative = higher)
      this.prevYOffset = 0;

      this.vx = 0;
      this.vy = 0;
      this.tilt = 0;
      this.prevTilt = 0;
      this.facing = 1;

      // State: WALK | CROUCH | AIR | LAND | HIT | TUMBLE | STUNNED | RECOVER | JETPACK | ELEVATOR | CELEBRATE
      this.state = "WALK";
      this.stateTimer = 0;
      this.walkProgress = 0.5;
      this.gaitPhase = 0;
      this.lastStepHalf = 0;

      // Jump solver params
      this.jumpStartX = this.x;
      this.jumpStartM = this.meters;
      this.jumpTargetIdx = this.ledgeIdx;
      this.jumpDur = 0.42;
      this.jumpVy0 = 0;
      this.jumpVx = 0;
      this.jumpElapsed = 0;

      // Squash & stretch spring
      this.sqY = 1.0;
      this.sqVel = 0;

      // Tumble bounce params
      this.tumbleTargetM = this.meters;
      this.tumbleAngVel = 0;
      this.tumbleBounces = 0;
      this.tumbleTime = 0;

      // Buff timers
      this.jetpackTimer = 0;
      this.elevatorTimer = 0;
      this.elevatorTargetM = 0;
      this.invulnTimer = 0;
      this.freezeTimer = 0; // Ice crystal brief chill

      // Blink timer
      this.blinkTimer = 2.5;
      this.isBlinking = false;

      // 6-node Verlet neon scarf (world-relative x, meter-relative y)
      this.scarf = Array.from({ length: SCARF_NODES }, (_, i) => ({
        x: this.x - i * SCARF_SEG,
        y: -22,
        ox: this.x - i * SCARF_SEG,
        oy: -22,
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
      this.walkProgress = 0.5;
      this.jetpackTimer = 0;
      this.elevatorTimer = 0;
      this.invulnTimer = 0.8;
    }

    getPredictedX(secondsAhead) {
      if (this.state === "AIR") {
        return clamp(this.x + this.jumpVx * secondsAhead, this.towerLeft + 40, this.towerRight - 40);
      }
      const nextIdx = Math.min(this.world.ledges.length - 1, this.ledgeIdx + 1);
      const nl = this.world.getLedge(nextIdx);
      return nl ? lerp(this.x, nl.x, clamp(secondsAhead * 1.4, 0, 1)) : this.x;
    }

    activateJetpack(duration = 4.2) {
      if (this.state === "CELEBRATE") return;
      this.jetpackTimer = Math.min(10.0, this.jetpackTimer + duration);
      this.invulnTimer = Math.max(this.invulnTimer, this.jetpackTimer + 0.5);
      this.state = "JETPACK";
      this.tilt = 0;
      this.yOffset = 0;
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
      // Absorb any mid-air vertical offset before starting tumble so scarf/rig stays aligned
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
      this.vy = -(460 + 110 * power); // upward pop before tumbling down!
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

      // Blink update
      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0) {
        this.isBlinking = !this.isBlinking;
        this.blinkTimer = this.isBlinking ? 0.07 : 2.2 + Math.random() * 2.5;
      }

      // Squash & stretch spring (k=520, c=20)
      const sqAcc = -520 * (this.sqY - 1.0) - 20 * this.sqVel;
      this.sqVel += sqAcc * dt;
      this.sqY = clamp(this.sqY + this.sqVel * dt, 0.62, 1.38);

      const towerHeight = config.tower_height_meters;
      const climbRate = (towerHeight / Math.max(30, config.uninterrupted_climb_seconds)) * speedMult * (this.freezeTimer > 0 ? 0.45 : 1.0);
      const curLedge = this.world.getLedge(this.ledgeIdx);
      const nextIdx = Math.min(this.world.ledges.length - 1, this.ledgeIdx + 1);
      const nextLedge = this.world.getLedge(nextIdx);
      const biomeSurface = "metal"; // surface hint passed at render/step

      switch (this.state) {
        case "WALK":
        case "RECOVER": {
          // Track moving ledge smoothly
          if (curLedge) {
            this.meters = curLedge.meters;
            const span = Math.max(20, curLedge.width * 0.35);
            const targetSide = nextLedge && nextLedge.x >= curLedge.x ? 1 : -1;
            this.facing = targetSide;
            const walkTarget = curLedge.x + targetSide * span * 0.45;
            const walkSpeed = 180 * speedMult;
            const dx = walkTarget - this.x;
            if (Math.abs(dx) > 4) {
              this.x += Math.sign(dx) * Math.min(Math.abs(dx), walkSpeed * dt);
              this.gaitPhase += dt * 11 * speedMult;
              const half = Math.floor(this.gaitPhase / Math.PI);
              if (half !== this.lastStepHalf) {
                this.lastStepHalf = half;
                if (audio) audio.playStep(this.currentSurface || biomeSurface);
              }
            }
            // Crumble timer while standing
            if (this.world.stepCrumble(this.ledgeIdx, dt)) {
              if (audio) audio.playCrumble();
              if (fx) fx.burst(this.x, this.climberScreenY + 34, "#f97316", 14);
              this.stateTimer = 0.01; // immediately launch jump!
            }
          }

          if (this.state === "RECOVER" && this.invulnTimer <= 0) {
            this.state = "WALK";
          }

          // Time budget per step: allow up to 6s cycle so TURBO (1.55x) & Chaos Presets scale visibly!
          const cycleSec = clamp(this.world.stepMeters / Math.max(0.2, climbRate), 0.32, 6.0);
          const crouchAndAir = 0.56;
          const walkTime = Math.max(0.04, cycleSec - crouchAndAir);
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
          if (curLedge) {
            this.x += (curLedge.x - this.x) * Math.min(1, dt * 8);
          }
          this.stateTimer += dt;
          const u = clamp(this.stateTimer / 0.12, 0, 1);
          this.sqY = 1 - 0.22 * easeOutQuad(u);
          if (this.stateTimer >= 0.12) {
            this._launchJump(curLedge, nextLedge, nextIdx, audio);
          }
          break;
        }

        case "AIR": {
          // Apex hangtime scaling without altering deterministic landing endpoint!
          const tNorm = this.jumpElapsed / this.jumpDur;
          const estVy = this.jumpVy0 - G_JUMP * this.jumpElapsed;
          const hangScale = 1 - 0.36 * Math.exp(-((estVy / 190) * (estVy / 190)));
          this.jumpElapsed += dt * hangScale;

          const t = clamp(this.jumpElapsed / this.jumpDur, 0, 1);
          const tgt = this.world.getLedge(this.jumpTargetIdx);
          const endX = tgt ? tgt.x : this.jumpStartX;
          this.x = lerp(this.jumpStartX, endX, t);

          const dyMeters = (tgt ? tgt.meters : this.jumpStartM) - this.jumpStartM;
          const dyPx = dyMeters * this.pxPerMeter;
          // Parabolic height relative to start ledge, translated to meters + local yOffset
          const heightPx = this.jumpVy0 * this.jumpElapsed - 0.5 * G_JUMP * this.jumpElapsed * this.jumpElapsed;
          const baseLineMeters = lerp(this.jumpStartM, tgt ? tgt.meters : this.jumpStartM, t);
          const expectedLinePx = dyPx * t;
          this.meters = baseLineMeters;
          this.yOffset = expectedLinePx - heightPx; // negative is above baseline

          // Stretch during ascent/descent
          this.sqY = 1 + clamp(Math.abs(estVy) / 1400, 0, 0.22);
          this.tilt = clamp(this.jumpVx * 0.0003, -0.18, 0.18);

          if (this.jumpElapsed >= this.jumpDur) {
            this.ledgeIdx = this.jumpTargetIdx;
            this.meters = tgt ? tgt.meters : this.meters;
            this.x = tgt ? tgt.x : this.x;
            this.yOffset = 0;
            this.tilt = 0;
            const vLand = Math.abs(this.jumpVy0 - G_JUMP * this.jumpDur);
            this.sqY = 1 - clamp(vLand / 2200, 0.1, 0.3);
            this.sqVel = 0;
            this.world.triggerLandRecoil(this.ledgeIdx, vLand);
            if (audio) audio.playLand(this.currentSurface || "metal", vLand);
            if (fx) fx.burst(this.x, this.climberScreenY + 34, "#94a3b8", 6);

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
          if (fx && Math.random() < 0.7) {
            fx.burst(this.x - 10 + Math.random() * 20, this.climberScreenY + 38, "#fbbf24", 1);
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
          this.meters = Math.min(towerHeight, this.meters + (this.elevatorTargetM - this.meters) * Math.min(1, dt * 4.5) + 5 * dt);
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
          // Handled by world hit-stop; once hit-stop ends, transition to TUMBLE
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

          // Wall bounce inside tower shaft
          if (this.x < this.towerLeft + 34) {
            this.x = this.towerLeft + 34;
            this.vx = Math.abs(this.vx) * 0.65;
            this.tumbleAngVel = -this.tumbleAngVel * 0.7;
            if (audio) audio.playWallBounce();
            if (fx) fx.burst(this.x, this.climberScreenY, "#00f0ff", 10);
          } else if (this.x > this.towerRight - 34) {
            this.x = this.towerRight - 34;
            this.vx = -Math.abs(this.vx) * 0.65;
            this.tumbleAngVel = -this.tumbleAngVel * 0.7;
            if (audio) audio.playWallBounce();
            if (fx) fx.burst(this.x, this.climberScreenY, "#00f0ff", 10);
          }

          // Convert vertical velocity into meter delta
          this.meters -= (this.vy / this.pxPerMeter) * dt;

          // Intermediate bounce halfway down for exciting tumbling feel
          const midM = (this.tumbleTargetM + this.prevMeters) * 0.5;
          if (this.tumbleBounces < 1 && this.vy > 220 && this.meters <= this.tumbleTargetM + 5 && this.meters > this.tumbleTargetM + 2) {
            this.tumbleBounces++;
            this.vy = -Math.abs(this.vy) * 0.36;
            if (audio) audio.playWallBounce();
          }

          // Safety landing on target ledge (or safety magnet at 2.4s)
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
          // Smooth spring recovery of tilt to 0 (no snap!)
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
          this.yOffset = -Math.abs(Math.sin(this.gaitPhase * 1.4)) * 22;
          this.gaitPhase += dt * 7;
          break;
        }
      }

      // Update 6-node Verlet neon scarf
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
      const dy = Math.max(20, (endM - this.jumpStartM) * this.pxPerMeter);

      const H = dy + 32 * heightBoost + Math.min(38, Math.abs(dx) * 0.08);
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
      // Scarf renders inside ctx.translate(0, footY - 34) which already includes yOffset!
      const anchorX = this.x - this.facing * 10;
      const anchorY = -16;
      this.scarf[0].x = anchorX;
      this.scarf[0].y = anchorY;

      const windAcc = windX * 12 - this.vx * 1.4;
      for (let i = 1; i < SCARF_NODES; i++) {
        const n = this.scarf[i];
        const vx = (n.x - n.ox) * 0.94;
        const vy = (n.y - n.oy) * 0.94;
        n.ox = n.x;
        n.oy = n.y;
        n.x += vx + windAcc * dt * dt * 28;
        n.y += vy + 900 * dt * dt; // gravity hangs scarf down in screen-y
      }
      // 3 constraint iterations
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

    render(ctx, alpha, elapsed, accent, isDanger, surface, meterToY, visualMeters) {
      this.currentSurface = surface;
      const drawX = lerp(this.prevX, this.x, alpha);
      const drawM = lerp(this.prevMeters, this.meters, alpha);
      const drawYOff = lerp(this.prevYOffset, this.yOffset, alpha);
      const drawTilt = lerp(this.prevTilt, this.tilt, alpha);

      // Anchor climber right on the ledge top (feet at y=0 in local space -> -34 offset from center)
      const baseScreenY = meterToY(drawM) + drawYOff;
      const curLedge = this.world.getLedge(this.ledgeIdx);
      const recoilOff = this.state === "WALK" || this.state === "CROUCH" || this.state === "LAND" ? (curLedge ? curLedge.recoilY : 0) : 0;
      const footY = baseScreenY + recoilOff;

      ctx.save();

      // Smooth translucent shimmer during RECOVER (NO 9Hz disappearing strobe!)
      if (this.state === "RECOVER") {
        ctx.globalAlpha = 0.55 + Math.sin(elapsed * 22) * 0.28;
      }

      // Draw Verlet Neon Scarf in world-space relative to footY
      ctx.save();
      ctx.translate(0, footY - 34);
      ctx.strokeStyle = "#ff2e93";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(this.scarf[0].x, this.scarf[0].y);
      for (let i = 1; i < SCARF_NODES; i++) {
        ctx.lineTo(this.scarf[i].x, this.scarf[i].y);
      }
      ctx.stroke();
      ctx.strokeStyle = "#fda4af";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Translate to character feet pivot so squash & stretch anchors on the ledge!
      ctx.translate(drawX, footY);
      ctx.rotate(drawTilt);
      const sx = 1 / Math.max(0.65, this.sqY);
      ctx.scale(sx, this.sqY);

      // Tractor beam for ELEVATOR
      if (this.state === "ELEVATOR") {
        ctx.fillStyle = "rgba(0, 240, 255, 0.18)";
        ctx.fillRect(-46, -240, 92, 340);
        ctx.strokeStyle = "#00f0ff";
        ctx.lineWidth = 3;
        ctx.strokeRect(-46, -240, 92, 340);
      }

      // Hexagonal Energy Shield aura (JETPACK / ELEVATOR / RECOVER)
      if (this.state === "JETPACK" || this.state === "ELEVATOR" || this.invulnTimer > 0) {
        const r = 64 + Math.sin(elapsed * 9) * 3;
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = elapsed * 1.4 + (k * Math.PI) / 3;
          const px = Math.cos(a) * r;
          const py = -36 + Math.sin(a) * r;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = this.state === "ELEVATOR" ? "rgba(0, 240, 255, 0.16)" : "rgba(251, 191, 36, 0.16)";
        ctx.fill();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = this.state === "ELEVATOR" ? "#00f0ff" : "#fbbf24";
        ctx.stroke();
      }

      // Jetpack Nozzle + Layered Flame Cone
      if (this.state === "JETPACK") {
        ctx.fillStyle = "#475569";
        ctx.beginPath();
        ctx.roundRect(-this.facing * 20 - 8, -42, 16, 26, 4);
        ctx.fill();

        const flameH = 44 + Math.sin(elapsed * 42) * 12;
        ctx.fillStyle = "#ff6b35";
        ctx.beginPath();
        ctx.moveTo(-this.facing * 20 - 10, -16);
        ctx.lineTo(-this.facing * 20 + 10, -16);
        ctx.lineTo(-this.facing * 20, -16 + flameH);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.moveTo(-this.facing * 20 - 5, -16);
        ctx.lineTo(-this.facing * 20 + 5, -16);
        ctx.lineTo(-this.facing * 20, -16 + flameH * 0.55);
        ctx.closePath();
        ctx.fill();
      }

      // 2-Bone IK Legs (hip at y=-20)
      const stride = this.state === "WALK" ? Math.sin(this.gaitPhase) * 14 : this.state === "AIR" ? 12 : 0;
      const liftL = this.state === "WALK" ? Math.max(0, -Math.cos(this.gaitPhase)) * 8 : this.state === "AIR" ? 10 : 0;
      const liftR = this.state === "WALK" ? Math.max(0, Math.cos(this.gaitPhase)) * 8 : this.state === "AIR" ? 4 : 0;
      const legL = solveIK2(-8, -22, -10 + stride, -liftL, 14, 14, this.facing);
      const legR = solveIK2(8, -22, 10 - stride, -liftR, 14, 14, this.facing);

      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(-8, -22);
      ctx.lineTo(legL.jx, legL.jy);
      ctx.lineTo(legL.ex, legL.ey);
      ctx.moveTo(8, -22);
      ctx.lineTo(legR.jx, legR.jy);
      ctx.lineTo(legR.ex, legR.ey);
      ctx.stroke();

      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      ctx.stroke();

      // Torso (climbing suit + backpack)
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.roundRect(-this.facing * 18 - 6, -48, 12, 24, 4);
      ctx.fill();

      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(-17, -50, 34, 32, 12);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Helmet + Visor (centered around y=-66)
      ctx.fillStyle = "#0b1120";
      ctx.beginPath();
      ctx.roundRect(-21, -84, 42, 36, 15);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.stroke();

      // 6 Vector Facial Expressions
      this._renderFace(ctx, isDanger, elapsed);

      // 2-Bone IK Arms (shoulder at y=-44)
      const armReachX = this.state === "AIR" ? this.facing * 26 : -stride * 0.8;
      const armReachY = this.state === "AIR" ? -68 : this.state === "CELEBRATE" ? -86 : -28;
      const armL = solveIK2(-14, -44, -18 - armReachX * 0.4, armReachY, 12, 12, -1);
      const armR = solveIK2(14, -44, 16 + armReachX, armReachY, 12, 12, 1);

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-14, -44);
      ctx.lineTo(armL.jx, armL.jy);
      ctx.lineTo(armL.ex, armL.ey);
      ctx.moveTo(14, -44);
      ctx.lineTo(armR.jx, armR.jy);
      ctx.lineTo(armR.ex, armR.ey);
      ctx.stroke();

      // Dizzy vector stars when STUNNED
      if (this.state === "STUNNED") {
        ctx.fillStyle = "#fbbf24";
        for (let s = 0; s < 3; s++) {
          const ang = elapsed * 7 + (s * Math.PI * 2) / 3;
          const sxPos = Math.cos(ang) * 32;
          const syPos = -94 + Math.sin(ang) * 9;
          ctx.beginPath();
          ctx.arc(sxPos, syPos, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Golden Crown when CELEBRATE
      if (this.state === "CELEBRATE") {
        ctx.fillStyle = "#fbbf24";
        ctx.beginPath();
        ctx.moveTo(-16, -86);
        ctx.lineTo(-18, -104);
        ctx.lineTo(-6, -94);
        ctx.lineTo(0, -108);
        ctx.lineTo(6, -94);
        ctx.lineTo(18, -104);
        ctx.lineTo(16, -86);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }

    _renderFace(ctx, isDanger, elapsed) {
      const eyeY = -66;
      if (this.state === "HIT") {
        // Shocked wide white flash eyes
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(-8, eyeY, 6.5, 0, Math.PI * 2);
        ctx.arc(8, eyeY, 6.5, 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      if (this.state === "STUNNED" || this.state === "TUMBLE") {
        // Vector X eyes
        ctx.strokeStyle = "#ff3b7f";
        ctx.lineWidth = 3;
        ctx.beginPath();
        [-8, 8].forEach((ex) => {
          ctx.moveTo(ex - 4, eyeY - 4);
          ctx.lineTo(ex + 4, eyeY + 4);
          ctx.moveTo(ex + 4, eyeY - 4);
          ctx.lineTo(ex - 4, eyeY + 4);
        });
        ctx.stroke();
        return;
      }
      if (this.state === "CELEBRATE") {
        // Happy ^ ^ eyes
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(-8, eyeY + 2, 5, Math.PI, 0);
        ctx.moveTo(3, eyeY + 2);
        ctx.arc(8, eyeY + 2, 5, Math.PI, 0);
        ctx.stroke();
        return;
      }
      if (this.isBlinking) {
        ctx.strokeStyle = "#00f0ff";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-12, eyeY);
        ctx.lineTo(-4, eyeY);
        ctx.moveTo(4, eyeY);
        ctx.lineTo(12, eyeY);
        ctx.stroke();
        return;
      }

      // Focused / Hype / Panic eyes
      const eyeColor = this.state === "JETPACK" ? "#fbbf24" : isDanger ? "#ff3b7f" : "#00f0ff";
      ctx.fillStyle = eyeColor;
      const lookX = this.facing * 2;
      ctx.beginPath();
      ctx.arc(-8 + lookX, eyeY, isDanger ? 5.5 : 4.5, 0, Math.PI * 2);
      ctx.arc(8 + lookX, eyeY, isDanger ? 5.5 : 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Sweat drop in Danger Zone
      if (isDanger) {
        ctx.fillStyle = "#38bdf8";
        const dropY = -74 + ((elapsed * 22) % 10);
        ctx.beginPath();
        ctx.arc(-17, dropY, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  window.SkyClimbClimber = ClimberRig;
})();
