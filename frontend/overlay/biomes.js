/**
 * SkyClimb V3 Biomes:
 * - Vibrant high-contrast skies (no dark-box syndrome!)
 * - Visible horizon neon skyline (y=900..1260)
 * - Scrolling riveted steel trusses + edge-only shaft vignette
 * - Back-wall Neon Hologram Billboards every 15m showing live Top Supporter / Record
 * - Storm cloud banks, polygon branching lightning, and spinning side wind turbines
 */
(function () {
  const { clamp, lerp, smoothstep, mulberry32, graphemeTruncate } = window.SkyClimbUtils;

  const BIOMES = [
    {
      id: "foundry",
      surface: "metal",
      topColor: "#141830",
      midColor: "#4a1d28",
      botColor: "#9a3412",
      accent: "#ff6b35",
      ledge: "#4a251d",
      windBase: 22,
    },
    {
      id: "skyline",
      surface: "concrete",
      topColor: "#11103a",
      midColor: "#3b1566",
      botColor: "#0e7490",
      accent: "#00f0ff",
      ledge: "#1e3a5f",
      windBase: -36,
    },
    {
      id: "storm",
      surface: "wet",
      topColor: "#0b192e",
      midColor: "#164e63",
      botColor: "#311b52",
      accent: "#38bdf8",
      ledge: "#1e3c5a",
      windBase: -145,
    },
    {
      id: "orbital",
      surface: "crystal",
      topColor: "#06091e",
      midColor: "#172554",
      botColor: "#1e3a8a",
      accent: "#fbbf24",
      ledge: "#312863",
      windBase: 30,
    },
  ];

  class BiomeRenderer {
    constructor(W, H, towerLeft, towerRight, sprites) {
      this.W = W;
      this.H = H;
      this.towerLeft = towerLeft;
      this.towerRight = towerRight;
      this.towerWidth = towerRight - towerLeft;
      this.towerCenter = (towerLeft + towerRight) / 2;
      this.sprites = sprites;

      this.skyStrips = BIOMES.map((b) => this._bakeSkyStrip(b));
      this.starSheet = this._bakeStarSheet();
      this.cityLayers = [
        this._bakeSilhouettes(101, "#0f1733", 10, 175, true),
        this._bakeSilhouettes(202, "#18244a", 8, 220, false),
      ];

      this.lightningAlpha = 0;
      this.lightningBolt = null;
      this.nextLightningIn = 6.0;
      this.rng = mulberry32(88421);

      this.rainDrops = Array.from({ length: 100 }, () => ({
        x: this.rng() * (W + 300),
        y: this.rng() * H,
        len: 28 + this.rng() * 34,
        spd: 1120 + this.rng() * 440,
      }));
    }

    _bakeSkyStrip(b) {
      const c = document.createElement("canvas");
      c.width = 1;
      c.height = 512;
      const gctx = c.getContext("2d");
      const g = gctx.createLinearGradient(0, 0, 0, 512);
      g.addColorStop(0, b.topColor);
      g.addColorStop(0.58, b.midColor);
      g.addColorStop(1, b.botColor);
      gctx.fillStyle = g;
      gctx.fillRect(0, 0, 1, 512);
      return c;
    }

    _bakeStarSheet() {
      const c = document.createElement("canvas");
      c.width = this.W;
      c.height = this.H;
      const sctx = c.getContext("2d");
      const r = mulberry32(4242);
      for (let i = 0; i < 120; i++) {
        const x = r() * this.W;
        const y = r() * this.H;
        const rad = 0.9 + r() * 2.2;
        const alpha = 0.3 + r() * 0.65;
        sctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
        sctx.beginPath();
        sctx.arc(x, y, rad, 0, Math.PI * 2);
        sctx.fill();
      }
      return c;
    }

    _bakeSilhouettes(seed, color, count, maxH, withBeacons) {
      const c = document.createElement("canvas");
      c.width = this.W;
      c.height = 760;
      const bctx = c.getContext("2d");
      const r = mulberry32(seed);
      const stepW = this.W / count;
      for (let i = 0; i < count; i++) {
        const w = stepW * (0.72 + r() * 0.45);
        const h = 110 + r() * maxH;
        const x = i * stepW;
        const topY = 360 - h;
        bctx.fillStyle = color;
        bctx.fillRect(x, topY, w, 760 - topY);

        // Bright readable neon windows for 6" mobile screens
        bctx.fillStyle = "rgba(56, 189, 248, 0.28)";
        for (let wy = topY + 20; wy < 560; wy += 26) {
          for (let wx = x + 12; wx < x + w - 16; wx += 22) {
            if (r() > 0.38) bctx.fillRect(wx, wy, 10, 13);
          }
        }
        if (withBeacons && r() > 0.35) {
          bctx.fillStyle = "#ff3b7f";
          bctx.fillRect(x + w / 2 - 2, topY - 14, 4, 14);
          bctx.beginPath();
          bctx.arc(x + w / 2, topY - 16, 4.5, 0, Math.PI * 2);
          bctx.fill();
        }
      }
      return c;
    }

    getBiomeState(meters, themeOverride = "auto", towerHeight = 100) {
      if (themeOverride && themeOverride !== "auto") {
        const idx = Math.max(0, BIOMES.findIndex((b) => b.id === themeOverride));
        const b = BIOMES[idx];
        return { idx, nextIdx: idx, blend: 0, biome: b, surface: b.surface, accent: b.accent, ledge: b.ledge, windX: b.windBase };
      }

      const norm = clamp((meters / Math.max(50, towerHeight)) * 100, 0, 100);
      let idx = 0, nextIdx = 0, blend = 0;
      if (norm < 25) {
        idx = 0; nextIdx = 1; blend = smoothstep(21, 25, norm);
      } else if (norm < 50) {
        idx = 1; nextIdx = 2; blend = smoothstep(46, 50, norm);
      } else if (norm < 75) {
        idx = 2; nextIdx = 3; blend = smoothstep(71, 75, norm);
      } else {
        idx = 3; nextIdx = 3; blend = 0;
      }

      const b = BIOMES[idx];
      const bNext = BIOMES[nextIdx];
      return {
        idx,
        nextIdx,
        blend,
        biome: b,
        surface: blend > 0.5 ? bNext.surface : b.surface,
        accent: blend > 0.5 ? bNext.accent : b.accent,
        ledge: blend > 0.5 ? bNext.ledge : b.ledge,
        windX: lerp(b.windBase, bNext.windBase, blend),
      };
    }

    update(dt, state, audio) {
      if (this.lightningAlpha > 0) {
        this.lightningAlpha = Math.max(0, this.lightningAlpha - dt * 2.5);
      }
      if (state.idx === 2 || (state.nextIdx === 2 && state.blend > 0.35)) {
        this.nextLightningIn -= dt;
        if (this.nextLightningIn <= 0) {
          this.nextLightningIn = 5.0 + this.rng() * 6.5;
          this.lightningAlpha = 0.85;
          // Generate branching polygon bolt
          const bx = this.towerLeft + 80 + this.rng() * (this.towerWidth - 160);
          const pts = [{ x: bx, y: 440 }];
          let cx = bx;
          for (let y = 520; y <= 1160; y += 95) {
            cx += (this.rng() - 0.5) * 90;
            pts.push({ x: cx, y });
          }
          this.lightningBolt = pts;
          if (audio) audio.playThunder();
        }
        for (let i = 0; i < this.rainDrops.length; i++) {
          const d = this.rainDrops[i];
          d.x -= 240 * dt;
          d.y += d.spd * dt;
          if (d.y > this.H + 40) {
            d.y = -40;
            d.x = this.rng() * (this.W + 300);
          }
        }
      }
    }

    render(ctx, visualMeters, state, elapsed, fxQuality = "high", towerHeight = 100, pxPerMeter = 54, billboardData = null, avatars = null) {
      // 1. Vibrant Pre-Baked Sky Strips
      ctx.drawImage(this.skyStrips[state.idx], 0, 0, this.W, this.H);
      if (state.blend > 0.01 && state.nextIdx !== state.idx) {
        ctx.save();
        ctx.globalAlpha = state.blend;
        ctx.drawImage(this.skyStrips[state.nextIdx], 0, 0, this.W, this.H);
        ctx.restore();
      }

      // 2. Parallax Starfield
      const starVis = clamp((visualMeters - 18) / 38, 0.18, 0.95);
      ctx.save();
      ctx.globalAlpha = starVis;
      const starOffY = (visualMeters * 14) % this.H;
      ctx.drawImage(this.starSheet, 0, starOffY);
      ctx.drawImage(this.starSheet, 0, starOffY - this.H);
      ctx.restore();

      // 3. Foundry Volumetric Sunbeams + Embers (0..28m)
      if (visualMeters < 32 && fxQuality === "high") {
        const beamFade = 1 - smoothstep(22, 32, visualMeters);
        ctx.save();
        ctx.globalAlpha = beamFade * 0.75;
        ctx.drawImage(this.sprites.beamStrip, 80, 400, 320, 920);
        ctx.drawImage(this.sprites.beamStrip, 460, 420, 300, 900);
        ctx.restore();
      }

      // 4. Visible Horizon City Skyline (0..58m, framed cleanly at y=900..1280!)
      if (visualMeters < 60) {
        const cityFade = 1 - smoothstep(46, 60, visualMeters);
        ctx.save();
        ctx.globalAlpha = cityFade * 0.92;
        const y1 = 890 + visualMeters * 4.5;
        const y2 = 960 + visualMeters * 7.2;
        ctx.drawImage(this.cityLayers[0], 0, y1);
        ctx.drawImage(this.cityLayers[1], 0, y2);
        ctx.restore();
      }

      // 5. Storm Clouds + Batched Rain + Branching Bolt
      if (state.idx === 2 || (state.nextIdx === 2 && state.blend > 0.15)) {
        const sAlpha = state.idx === 2 ? 1 : state.blend;
        ctx.save();
        ctx.globalAlpha = sAlpha;
        const cloudShift = (elapsed * 32) % this.W;
        const cloudShift2 = (elapsed * 19) % this.W;
        ctx.drawImage(this.sprites.cloudStrip, -cloudShift, 540);
        ctx.drawImage(this.sprites.cloudStrip, this.W - cloudShift, 540);
        ctx.drawImage(this.sprites.cloudStrip, -cloudShift2, 1020);
        ctx.drawImage(this.sprites.cloudStrip, this.W - cloudShift2, 1020);
        ctx.restore();

        ctx.strokeStyle = `rgba(147, 197, 253, ${(sAlpha * 0.34).toFixed(2)})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i < this.rainDrops.length; i++) {
          const d = this.rainDrops[i];
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.len * 0.25, d.y + d.len);
        }
        ctx.stroke();

        if (this.lightningAlpha > 0.05 && this.lightningBolt) {
          ctx.save();
          ctx.globalAlpha = this.lightningAlpha;
          ctx.strokeStyle = "#e0f2fe";
          ctx.lineWidth = 6;
          ctx.beginPath();
          this.lightningBolt.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.stroke();
          ctx.restore();
        }
      }

      // 6. Orbital Earth Horizon + Vibrant 3-Band Aurora + Summit Spotlights
      if (state.idx === 3 || (state.nextIdx === 3 && state.blend > 0.05)) {
        const orbAlpha = state.idx === 3 ? 1 : state.blend;
        ctx.save();
        ctx.globalAlpha = orbAlpha * 0.92;

        ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
        ctx.lineWidth = 20;
        ctx.beginPath();
        ctx.arc(this.W / 2, this.H + 940, 1300, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();

        if (fxQuality === "high") {
          ctx.globalCompositeOperation = "lighter";
          const colors = ["rgba(16, 255, 136, 0.22)", "rgba(0, 229, 255, 0.20)", "rgba(168, 85, 247, 0.22)"];
          for (let band = 0; band < 3; band++) {
            ctx.fillStyle = colors[band];
            ctx.beginPath();
            const baseY = 560 + band * 95;
            ctx.moveTo(0, baseY + 130);
            for (let x = 0; x <= this.W; x += 90) {
              const wave = Math.sin(x * 0.008 + elapsed * (0.9 + band * 0.3) + band) * 42;
              ctx.lineTo(x, baseY + wave);
            }
            ctx.lineTo(this.W, baseY + 170);
            ctx.closePath();
            ctx.fill();
          }
          ctx.globalCompositeOperation = "source-over";
        }

        if (visualMeters >= towerHeight * 0.85) {
          ctx.fillStyle = "rgba(251, 191, 36, 0.11)";
          const sway = Math.sin(elapsed * 1.8) * 160;
          ctx.beginPath();
          ctx.moveTo(this.towerLeft + 40, 440);
          ctx.lineTo(this.towerCenter + sway - 110, this.H);
          ctx.lineTo(this.towerCenter + sway + 110, this.H);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // 7. Edge-Only Shaft Vignette (transparent center lets vibrant sky & skyline shine!)
      ctx.drawImage(this.sprites.shaftVignette, this.towerLeft, 0, this.towerWidth, this.H);

      // 8. Scrolling Steel Trusses & Riveted Columns (unmistakable vertical speed!)
      const trussStep = 120;
      const offset = (visualMeters * pxPerMeter) % trussStep;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let ty = 420 + offset - trussStep; ty < this.H; ty += trussStep) {
        // Left & right column inner cross-bracing
        ctx.moveTo(this.towerLeft, ty);
        ctx.lineTo(this.towerLeft + 24, ty + trussStep * 0.5);
        ctx.lineTo(this.towerLeft, ty + trussStep);

        ctx.moveTo(this.towerRight, ty);
        ctx.lineTo(this.towerRight - 24, ty + trussStep * 0.5);
        ctx.lineTo(this.towerRight, ty + trussStep);
      }
      ctx.stroke();

      // Solid steel pillar borders + neon strip
      ctx.fillStyle = "#0b1122";
      ctx.fillRect(this.towerLeft - 14, 0, 14, this.H);
      ctx.fillRect(this.towerRight, 0, 14, this.H);
      ctx.fillStyle = state.accent;
      ctx.fillRect(this.towerLeft - 3, 0, 5, this.H);
      ctx.fillRect(this.towerRight - 2, 0, 5, this.H);

      // Spinning Storm Wind Turbines on rails
      if (state.idx === 2) {
        for (let wy = 620 + offset; wy < 1260; wy += 360) {
          this._drawTurbine(ctx, this.towerLeft - 18, wy, elapsed * 5);
          this._drawTurbine(ctx, this.towerRight + 18, wy + 180, -elapsed * 5);
        }
      }

      // 9. Back-Wall Neon Hologram Billboards every 15m (behind platforms!)
      if (billboardData) {
        this._renderBillboards(ctx, visualMeters, pxPerMeter, towerHeight, state.accent, billboardData, avatars);
      }
    }

    _drawTurbine(ctx, x, y, angle) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 4;
      for (let i = 0; i < 3; i++) {
        ctx.rotate((Math.PI * 2) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 22);
        ctx.stroke();
      }
      ctx.restore();
    }

    _renderBillboards(ctx, visualMeters, pxPerMeter, towerHeight, accent, data, avatars) {
      const climberScreenY = 1040;
      for (let bm = 16.25; bm < towerHeight; bm += 15) {
        const dyM = bm - visualMeters;
        if (Math.abs(dyM) > 15) continue;
        const y = climberScreenY - dyM * pxPerMeter - 54;
        if (y < 430 || y > 1320) continue;

        const w = 620;
        const h = 98;
        const x = this.towerCenter - w / 2;

        ctx.save();
        ctx.globalAlpha = 0.62;
        ctx.fillStyle = "rgba(8, 16, 36, 0.72)";
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 16);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Corner bolts
        ctx.fillStyle = accent;
        [[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + h - 12], [x + w - 12, y + h - 12]].forEach(([bx, by]) => {
          ctx.beginPath();
          ctx.arc(bx, by, 4, 0, Math.PI * 2);
          ctx.fill();
        });

        const bmLabel = Math.floor(bm);
        ctx.textBaseline = "middle";
        if (Math.round((bm - 16.25) / 15) % 2 === 0 && data.topSupporter) {
          const entry = data.topSupporter;
          const bmp = avatars ? avatars.get(entry.avatar_url, entry.username) : null;
          if (bmp) ctx.drawImage(bmp, x + 22, y + 19, 60, 60);
          ctx.textAlign = "left";
          ctx.fillStyle = accent;
          ctx.font = "800 17px Segoe UI, sans-serif";
          ctx.fillText(`👑 ${bmLabel}m HOLOGRAM LİDERİ`, x + 98, y + 26);
          ctx.fillStyle = "#ffffff";
          ctx.font = "900 24px Segoe UI, sans-serif";
          ctx.fillText(`@${graphemeTruncate(entry.nickname || entry.username, 14)} • ${entry.total_coins} 🪙`, x + 98, y + 54);
        } else {
          ctx.textAlign = "center";
          ctx.fillStyle = accent;
          ctx.font = "800 18px Segoe UI, sans-serif";
          ctx.fillText(`⚡ ${data.streamTitle || "SABOTAJ KULESİ"} • ${bmLabel}m`, this.towerCenter, y + 26);
          ctx.fillStyle = "#ffffff";
          ctx.font = "900 23px Segoe UI, sans-serif";
          ctx.fillText(
            data.pinnedRival
              ? `👑 BAŞ DÜŞMAN: @${graphemeTruncate(data.pinnedRival, 14)}`
              : `🏁 REKOR: ${Math.floor(data.highestMeters || 0)}m • FEVER %${Math.floor(data.feverCharge || 0)}`,
            this.towerCenter,
            y + 54
          );
        }
        ctx.restore();
      }
    }
  }

  window.SkyClimbBiomes = BiomeRenderer;
})();
