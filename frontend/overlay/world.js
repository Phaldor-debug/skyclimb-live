/**
 * SkyClimb V3 World:
 * - Chunky 28px 3D-beveled platforms with dark ink outline + rivets + shadows
 * - Moving track rails, 4-segment zigzag Spring coils, cracking Crumble plates
 * - Pure Canvas 2D vector Golden Championship Trophy (no system font emoji!)
 * - Permanent Graffiti Wall Scars (splat + tilted stencil plaque + upright PFP)
 */
(function () {
  const { mulberry32, clamp, graphemeTruncate } = window.SkyClimbUtils;

  const LEDGE_NORMAL = "NORMAL";
  const LEDGE_MOVING = "MOVING";
  const LEDGE_SPRING = "SPRING";
  const LEDGE_CRUMBLE = "CRUMBLE";
  const LEDGE_CHECKPOINT = "CHECKPOINT";
  const LEDGE_SUMMIT = "SUMMIT";

  class LedgeField {
    constructor(towerLeft, towerRight, sprites) {
      this.towerLeft = towerLeft;
      this.towerRight = towerRight;
      this.towerCenter = (towerLeft + towerRight) / 2;
      this.sprites = sprites;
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
      const baseW = Math.max(130, 214 - (towerLevel - 1) * 12);
      const innerPad = 30;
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
          width = this.towerRight - this.towerLeft - 28;
          baseX = this.towerCenter;
        } else {
          const maxJumpDx = 240;
          const dir = prevCenter > this.towerCenter + 85 ? -1 : prevCenter < this.towerCenter - 85 ? 1 : (rng() < 0.5 ? -1 : 1);
          const stepDx = dir * (95 + rng() * (maxJumpDx - 95));
          baseX = clamp(prevCenter + stepDx, minCenter, maxCenter);

          const roll = rng();
          if (i > 2 && roll < 0.14) {
            kind = LEDGE_SPRING;
            width = Math.max(122, baseW - 18);
          } else if (i > 4 && roll < 0.30) {
            kind = LEDGE_MOVING;
            amp = 52 + rng() * 48;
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
      l.recoilVel += Math.min(280, vLand * 0.25);
      if (l.kind === LEDGE_SPRING) l.springBounce = 1.0;
    }

    stepCrumble(index, dt) {
      const l = this.getLedge(index);
      if (!l || l.kind !== LEDGE_CRUMBLE || l.broken) return false;
      l.crumbleTimer += dt;
      if (l.crumbleTimer >= 0.85) {
        l.broken = true;
        l.respawnTimer = 4.2;
        l.crumbleTimer = 0;
        return true;
      }
      return false;
    }

    update(dt, elapsed) {
      for (let i = 0; i < this.ledges.length; i++) {
        const l = this.ledges[i];
        if (l.kind === LEDGE_MOVING) {
          l.x = l.baseX + Math.sin(elapsed * l.speed + l.phase) * l.amp;
        }
        if (Math.abs(l.recoilY) > 0.05 || Math.abs(l.recoilVel) > 0.05) {
          const acc = -900 * l.recoilY - 24 * l.recoilVel;
          l.recoilVel += acc * dt;
          l.recoilY += l.recoilVel * dt;
        } else {
          l.recoilY = 0;
          l.recoilVel = 0;
        }
        if (l.springBounce > 0) l.springBounce = Math.max(0, l.springBounce - dt * 3.5);
        if (l.broken) {
          l.respawnTimer -= dt;
          if (l.respawnTimer <= 0) l.broken = false;
        }
      }
    }

    renderScars(ctx, scars, meterToY, visualMeters, avatars) {
      if (!scars || scars.length === 0) return;
      for (let i = 0; i < scars.length; i++) {
        const sc = scars[i];
        if (Math.abs(sc.meters - visualMeters) > 16) continue;
        const y = meterToY(sc.meters) - 32;
        const x = sc.side < 0 ? this.towerLeft + 16 : this.towerRight - 208;

        ctx.save();
        if (this.sprites && this.sprites.splatStamp) {
          ctx.drawImage(this.sprites.splatStamp, x - 14, y - 14, 220, 90);
        }
        ctx.translate(x + 96, y + 31);
        ctx.rotate(sc.side < 0 ? -0.05 : 0.05);
        ctx.fillStyle = "rgba(10, 14, 28, 0.90)";
        ctx.beginPath();
        ctx.roundRect(-96, -31, 192, 62, 12);
        ctx.fill();
        ctx.strokeStyle = "#ff3b7f";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        const bmp = avatars ? avatars.get(sc.avatar_url, sc.nickname) : null;
        if (bmp) ctx.drawImage(bmp, -86, -21, 42, 42);

        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = "#ffffff";
        ctx.font = "900 16px Segoe UI, sans-serif";
        ctx.fillText(`💀 @${graphemeTruncate(sc.nickname, 10)}`, -36, -4);
        ctx.fillStyle = "#ff85b3";
        ctx.font = "800 14px Segoe UI, sans-serif";
        ctx.fillText(`-${Number(sc.lost_meters || 0).toFixed(1)}m (${Math.floor(sc.meters)}m)`, -36, 17);
        ctx.restore();
      }
    }

    render(ctx, meterToY, visualMeters, checkpointMeters, accent, ledgeColor, elapsed) {
      const minM = visualMeters - 22;
      const maxM = visualMeters + 24;

      for (let i = 0; i < this.ledges.length; i++) {
        const l = this.ledges[i];
        if (l.meters < minM || l.meters > maxM) continue;

        const y = meterToY(l.meters) + l.recoilY;
        const left = l.x - l.width / 2;

        if (l.kind === LEDGE_SUMMIT) {
          // Grand Golden Podium + Vector Championship Trophy
          ctx.fillStyle = "#78350f";
          ctx.beginPath();
          ctx.roundRect(left, y + 10, l.width, 22, 8);
          ctx.fill();
          ctx.fillStyle = "#fbbf24";
          ctx.beginPath();
          ctx.roundRect(left, y - 4, l.width, 18, 8);
          ctx.fill();
          ctx.strokeStyle = "#050814";
          ctx.lineWidth = 3;
          ctx.stroke();

          this._drawVectorTrophy(ctx, l.x, y - 62 + Math.sin(elapsed * 3.8) * 7, elapsed);
          continue;
        }

        if (l.kind === LEDGE_CHECKPOINT) {
          const unlocked = checkpointMeters >= l.meters;
          ctx.strokeStyle = unlocked ? "#10b981" : "rgba(16, 185, 129, 0.5)";
          ctx.lineWidth = 4;
          ctx.setLineDash([16, 10]);
          ctx.beginPath();
          ctx.moveTo(this.towerLeft + 8, y + 8);
          ctx.lineTo(this.towerRight - 8, y + 8);
          ctx.stroke();
          ctx.setLineDash([]);

          // 3D Steel Bridge + Glowing Pylons
          ctx.fillStyle = unlocked ? "#065f46" : "#1e293b";
          ctx.beginPath();
          ctx.roundRect(left, y, l.width, 22, 8);
          ctx.fill();
          ctx.fillStyle = unlocked ? "#34d399" : "#64748b";
          ctx.fillRect(left + 8, y, l.width - 16, 6);

          ctx.fillStyle = unlocked ? "#10b981" : "#475569";
          ctx.fillRect(this.towerLeft + 6, y - 16, 18, 38);
          ctx.fillRect(this.towerRight - 24, y - 16, 18, 38);

          ctx.fillStyle = unlocked ? "#6ee7b7" : "#cbd5e1";
          ctx.font = "900 18px Segoe UI, sans-serif";
          ctx.textAlign = "left";
          ctx.textBaseline = "alphabetic";
          ctx.fillText(`🔒 CHECKPOINT ${l.meters}m`, this.towerLeft + 32, y - 10);
          continue;
        }

        if (l.broken) {
          ctx.strokeStyle = "rgba(248, 113, 113, 0.42)";
          ctx.lineWidth = 2.5;
          ctx.setLineDash([8, 6]);
          ctx.strokeRect(left, y, l.width, 22);
          ctx.setLineDash([]);
          continue;
        }

        // Track rail for MOVING ledges
        if (l.kind === LEDGE_MOVING) {
          ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
          ctx.lineWidth = 3;
          ctx.setLineDash([8, 8]);
          ctx.beginPath();
          ctx.moveTo(l.baseX - l.amp, y + 14);
          ctx.lineTo(l.baseX + l.amp, y + 14);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        let bodyColor = ledgeColor;
        let topColor = accent;
        if (l.kind === LEDGE_SPRING) {
          bodyColor = "#451a03";
          topColor = "#fbbf24";
        } else if (l.kind === LEDGE_MOVING) {
          bodyColor = "#0c4a6e";
          topColor = "#38bdf8";
        } else if (l.kind === LEDGE_CRUMBLE) {
          bodyColor = "#4c0519";
          topColor = l.crumbleTimer > 0 ? "#ef4444" : "#fb923c";
        }

        const jx = l.kind === LEDGE_CRUMBLE && l.crumbleTimer > 0 ? Math.sin(elapsed * 50) * (2 + l.crumbleTimer * 6) : 0;
        const px = left + jx;

        // 1. Drop shadow
        ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
        ctx.beginPath();
        ctx.roundRect(px + 2, y + 6, l.width, 28, 9);
        ctx.fill();

        // 2. Chunky 28px 3D Extruded Body
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.roundRect(px, y, l.width, 28, 9);
        ctx.fill();

        // Vertical ribs/rivets on 3D front face
        ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
        for (let rx = px + 24; rx < px + l.width - 16; rx += 32) {
          ctx.fillRect(rx, y + 12, 4, 14);
        }

        // 3. Top walkable surface + bright specular bevel
        ctx.fillStyle = topColor;
        ctx.beginPath();
        ctx.roundRect(px + 2, y + 1, l.width - 4, 11, 6);
        ctx.fill();
        ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
        ctx.fillRect(px + 12, y + 2, l.width - 24, 3);

        // Dark ink outline around entire 3D platform
        ctx.strokeStyle = "#050814";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(px, y, l.width, 28, 9);
        ctx.stroke();

        // Crumble glow cracks
        if (l.kind === LEDGE_CRUMBLE) {
          ctx.strokeStyle = l.crumbleTimer > 0 ? "#fef08a" : "#050814";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(l.x - 24 + jx, y + 2);
          ctx.lineTo(l.x - 12 + jx, y + 16);
          ctx.lineTo(l.x - 20 + jx, y + 25);
          ctx.moveTo(l.x + 18 + jx, y + 2);
          ctx.lineTo(l.x + 8 + jx, y + 18);
          ctx.stroke();
        }

        // 4-segment zigzag Steel Spring Coil
        if (l.kind === LEDGE_SPRING) {
          const coilH = 12 + l.springBounce * 18;
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(l.x - 16, y);
          ctx.lineTo(l.x + 16, y - coilH * 0.33);
          ctx.lineTo(l.x - 16, y - coilH * 0.66);
          ctx.lineTo(l.x + 16, y - coilH);
          ctx.stroke();

          ctx.fillStyle = "#fbbf24";
          ctx.beginPath();
          ctx.roundRect(l.x - 28, y - coilH - 8, 56, 11, 5);
          ctx.fill();
          ctx.strokeStyle = "#050814";
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
      }
    }

    _drawVectorTrophy(ctx, x, y, elapsed) {
      ctx.save();
      ctx.translate(x, y);
      if (this.sprites && this.sprites.glow && this.sprites.glow.gold) {
        ctx.globalCompositeOperation = "lighter";
        ctx.drawImage(this.sprites.glow.gold, -64, -64, 128, 128);
        ctx.globalCompositeOperation = "source-over";
      }

      // Cup body
      ctx.fillStyle = "#fbbf24";
      ctx.strokeStyle = "#050814";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-24, -28);
      ctx.lineTo(24, -28);
      ctx.quadraticCurveTo(22, 6, 6, 12);
      ctx.lineTo(6, 24);
      ctx.lineTo(-6, 24);
      ctx.lineTo(-6, 12);
      ctx.quadraticCurveTo(-22, 6, -24, -28);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Handles
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-24, -14, 10, Math.PI * 0.5, Math.PI * 1.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(24, -14, 10, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.stroke();

      // Base
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(-18, 24, 36, 9);
      ctx.strokeStyle = "#050814";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(-18, 24, 36, 9);

      // Rotating star glint
      const glint = 0.6 + Math.abs(Math.sin(elapsed * 5)) * 0.6;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(-10, -18, 4 * glint, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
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
