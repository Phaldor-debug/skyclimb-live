/**
 * Deterministic LedgeField Generator + Spring Recoil Physics + Crumble State
 * Renders every platform in visible range directly (ZERO parity-blinking!).
 */
(function () {
  const { mulberry32, clamp } = window.SkyClimbUtils;

  const LEDGE_NORMAL = "NORMAL";
  const LEDGE_MOVING = "MOVING";
  const LEDGE_SPRING = "SPRING";
  const LEDGE_CRUMBLE = "CRUMBLE";
  const LEDGE_CHECKPOINT = "CHECKPOINT";
  const LEDGE_SUMMIT = "SUMMIT";

  class LedgeField {
    constructor(towerLeft, towerRight) {
      this.towerLeft = towerLeft;
      this.towerRight = towerRight;
      this.towerCenter = (towerLeft + towerRight) / 2;
      this.ledges = [];
      this.towerHeight = 100;
      this.checkpointInterval = 25;
      this.towerLevel = 1;
      this.seed = 20261126;
      this.stepMeters = 2.5;
    }

    build(towerHeight, checkpointInterval, towerLevel, seed) {
      this.towerHeight = towerHeight;
      this.checkpointInterval = checkpointInterval;
      this.towerLevel = towerLevel;
      this.seed = seed;
      this.ledges = [];

      const rng = mulberry32((seed ^ (towerLevel * 7919)) >>> 0);
      const count = Math.round(towerHeight / this.stepMeters);
      const baseW = Math.max(118, 196 - (towerLevel - 1) * 12);
      const innerPad = 24;
      const minCenter = this.towerLeft + baseW / 2 + innerPad;
      const maxCenter = this.towerRight - baseW / 2 - innerPad;

      let prevCenter = this.towerCenter;
      for (let i = 0; i <= count; i++) {
        const m = Number((i * this.stepMeters).toFixed(2));
        const isStart = i === 0;
        const isSummit = m >= towerHeight;
        const isCp = !isStart && !isSummit && Math.abs(m % checkpointInterval) < 0.01;

        let kind = LEDGE_NORMAL;
        let width = baseW;
        let baseX = prevCenter;
        let amp = 0;
        let speed = 0;
        let phase = rng() * Math.PI * 2;

        if (isStart || isSummit || isCp) {
          kind = isSummit ? LEDGE_SUMMIT : isCp ? LEDGE_CHECKPOINT : LEDGE_NORMAL;
          width = this.towerRight - this.towerLeft - 24;
          baseX = this.towerCenter;
        } else {
          // Reachability invariant: keep jump delta within 230px horizontally
          const maxJumpDx = 215;
          const dir = prevCenter > this.towerCenter + 70 ? -1 : prevCenter < this.towerCenter - 70 ? 1 : (rng() < 0.5 ? -1 : 1);
          const stepDx = dir * (85 + rng() * (maxJumpDx - 85));
          baseX = clamp(prevCenter + stepDx, minCenter, maxCenter);

          const roll = rng();
          if (i > 2 && roll < 0.14) {
            kind = LEDGE_SPRING;
            width = Math.max(106, baseW - 22);
          } else if (i > 4 && roll < 0.30) {
            kind = LEDGE_MOVING;
            amp = 48 + rng() * 44;
            speed = 1.4 + rng() * 1.1;
            baseX = clamp(baseX, minCenter + amp, maxCenter - amp);
          } else if (i > 6 && roll < 0.42 && i < count - 2) {
            kind = LEDGE_CRUMBLE;
          }
        }

        prevCenter = baseX;
        this.ledges.push({
          index: i,
          meters: m,
          kind,
          baseX,
          x: baseX,
          width,
          amp,
          speed,
          phase,
          recoilY: 0,
          recoilVel: 0,
          crumbleTimer: 0,
          broken: false,
          respawnTimer: 0,
          springBounce: 0,
        });
      }
    }

    getLedge(index) {
      if (index < 0) return this.ledges[0];
      if (index >= this.ledges.length) return this.ledges[this.ledges.length - 1];
      return this.ledges[index];
    }

    findNearestIndexAtMeters(meters) {
      const idx = Math.round(meters / this.stepMeters);
      return clamp(idx, 0, this.ledges.length - 1);
    }

    findFirstCheckpointSafeIndex(meters) {
      const idx = this.findNearestIndexAtMeters(meters);
      const ledge = this.getLedge(idx);
      if (ledge && ledge.broken) {
        ledge.broken = false;
        ledge.crumbleTimer = 0;
      }
      return idx;
    }

    triggerLandRecoil(index, vLand) {
      const l = this.getLedge(index);
      if (!l) return;
      l.recoilVel += Math.min(260, vLand * 0.24);
      if (l.kind === LEDGE_SPRING) {
        l.springBounce = 1.0;
      }
    }

    stepCrumble(index, dt) {
      const l = this.getLedge(index);
      if (!l || l.kind !== LEDGE_CRUMBLE || l.broken) return false;
      l.crumbleTimer += dt;
      if (l.crumbleTimer >= 0.85) {
        l.broken = true;
        l.respawnTimer = 4.2;
        l.crumbleTimer = 0;
        return true; // just broke
      }
      return false;
    }

    update(dt, elapsed) {
      for (let i = 0; i < this.ledges.length; i++) {
        const l = this.ledges[i];
        if (l.kind === LEDGE_MOVING) {
          l.x = l.baseX + Math.sin(elapsed * l.speed + l.phase) * l.amp;
        }
        // Damped spring recoil (k=900, c=24)
        if (Math.abs(l.recoilY) > 0.05 || Math.abs(l.recoilVel) > 0.05) {
          const acc = -900 * l.recoilY - 24 * l.recoilVel;
          l.recoilVel += acc * dt;
          l.recoilY += l.recoilVel * dt;
        } else {
          l.recoilY = 0;
          l.recoilVel = 0;
        }
        if (l.springBounce > 0) {
          l.springBounce = Math.max(0, l.springBounce - dt * 3.5);
        }
        if (l.broken) {
          l.respawnTimer -= dt;
          if (l.respawnTimer <= 0) {
            l.broken = false;
          }
        }
      }
    }

    render(ctx, meterToY, visualMeters, checkpointMeters, accent, ledgeColor, elapsed) {
      const minM = visualMeters - 26;
      const maxM = visualMeters + 28;

      for (let i = 0; i < this.ledges.length; i++) {
        const l = this.ledges[i];
        if (l.meters < minM || l.meters > maxM) continue;

        const y = meterToY(l.meters) + l.recoilY;
        const left = l.x - l.width / 2;

        if (l.kind === LEDGE_SUMMIT) {
          // Golden Finish Banner + Pedestal
          ctx.fillStyle = "#fbbf24";
          ctx.beginPath();
          ctx.roundRect(left, y - 8, l.width, 20, 8);
          ctx.fill();

          // Rotating Trophy above summit
          const bob = Math.sin(elapsed * 4) * 8;
          ctx.save();
          ctx.translate(l.x, y - 58 + bob);
          ctx.fillStyle = "#fbbf24";
          ctx.beginPath();
          ctx.arc(0, 0, 26, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#060914";
          ctx.font = "900 26px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("🏆", 0, 2);
          ctx.restore();
          continue;
        }

        if (l.kind === LEDGE_CHECKPOINT) {
          const unlocked = checkpointMeters >= l.meters;
          ctx.strokeStyle = unlocked ? "#10b981" : "rgba(16, 185, 129, 0.55)";
          ctx.lineWidth = 4;
          ctx.setLineDash([16, 10]);
          ctx.beginPath();
          ctx.moveTo(this.towerLeft + 8, y);
          ctx.lineTo(this.towerRight - 8, y);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = unlocked ? "rgba(16, 185, 129, 0.24)" : "rgba(30, 41, 59, 0.7)";
          ctx.beginPath();
          ctx.roundRect(left, y, l.width, 14, 7);
          ctx.fill();

          ctx.fillStyle = unlocked ? "#34d399" : "#94a3b8";
          ctx.font = "800 18px Segoe UI, sans-serif";
          ctx.textAlign = "left";
          ctx.fillText(`🔒 CHECKPOINT ${l.meters}m`, this.towerLeft + 16, y - 10);
          continue;
        }

        if (l.broken) {
          // Ghost outline showing impending respawn
          ctx.strokeStyle = "rgba(248, 113, 113, 0.35)";
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 6]);
          ctx.strokeRect(left, y, l.width, 14);
          ctx.setLineDash([]);
          continue;
        }

        // Regular, Moving, Spring, or Crumble platform
        let fill = ledgeColor;
        let topBar = accent;
        if (l.kind === LEDGE_SPRING) {
          fill = "#3b1d0a";
          topBar = "#fbbf24";
        } else if (l.kind === LEDGE_MOVING) {
          fill = "#162d47";
          topBar = "#38bdf8";
        } else if (l.kind === LEDGE_CRUMBLE) {
          fill = "#3b1525";
          topBar = l.crumbleTimer > 0 ? "#ef4444" : "#f97316";
        }

        const jitterX = l.kind === LEDGE_CRUMBLE && l.crumbleTimer > 0 ? Math.sin(elapsed * 45) * 4 : 0;
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.roundRect(left + jitterX, y, l.width, 16, 8);
        ctx.fill();

        ctx.fillStyle = topBar;
        ctx.fillRect(left + jitterX + 10, y, l.width - 20, 4);

        if (l.kind === LEDGE_SPRING) {
          const coilH = 8 + l.springBounce * 10;
          ctx.fillStyle = "#fbbf24";
          ctx.beginPath();
          ctx.roundRect(l.x - 24 + jitterX, y - coilH, 48, coilH, 4);
          ctx.fill();
        }
      }
    }
  }

  window.SkyClimbWorld = {
    LedgeField,
    LEDGE_NORMAL,
    LEDGE_MOVING,
    LEDGE_SPRING,
    LEDGE_CRUMBLE,
    LEDGE_CHECKPOINT,
    LEDGE_SUMMIT,
  };
})();
