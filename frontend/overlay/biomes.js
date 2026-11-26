/**
 * 4-Stage Altitude Biome System (Foundry -> Skyline -> Storm -> Orbital)
 * - Uses pre-baked 1x512 sky strips (zero per-frame createLinearGradient)
 * - Pre-rendered offscreen parallax silhouettes
 * - Single-path batched Storm rain + deterministic lightning + Orbital aurora
 */
(function () {
  const { clamp, lerp, smoothstep, mulberry32 } = window.SkyClimbUtils;

  const BIOMES = [
    {
      id: "foundry",
      name: "DEMİR DÖKÜM",
      surface: "metal",
      topColor: "#0a0d1a",
      midColor: "#1d1024",
      botColor: "#2d1419",
      accent: "#ff6b35",
      ledge: "#361d26",
      windBase: 18,
    },
    {
      id: "skyline",
      name: "NEON ŞEHİR",
      surface: "concrete",
      topColor: "#071026",
      midColor: "#0f2044",
      botColor: "#1b1440",
      accent: "#00f0ff",
      ledge: "#192d55",
      windBase: -32,
    },
    {
      id: "storm",
      name: "FIRTINA BULUTU",
      surface: "wet",
      topColor: "#060b18",
      midColor: "#13223b",
      botColor: "#1e1635",
      accent: "#38bdf8",
      ledge: "#1e3452",
      windBase: -135,
    },
    {
      id: "orbital",
      name: "YÖRÜNGE ZİRVESİ",
      surface: "crystal",
      topColor: "#03040c",
      midColor: "#08122d",
      botColor: "#170b33",
      accent: "#fbbf24",
      ledge: "#282252",
      windBase: 28,
    },
  ];

  class BiomeRenderer {
    constructor(W, H, towerLeft, towerRight) {
      this.W = W;
      this.H = H;
      this.towerLeft = towerLeft;
      this.towerRight = towerRight;
      this.towerCenter = (towerLeft + towerRight) / 2;

      this.skyStrips = BIOMES.map((b) => this._bakeSkyStrip(b));
      this.starSheet = this._bakeStarSheet();
      this.cityLayers = [
        this._bakeSilhouettes(101, "#0b1328", 12, 160),
        this._bakeSilhouettes(202, "#101b38", 9, 210),
      ];

      // Deterministic lightning & rain
      this.lightningAlpha = 0;
      this.nextLightningIn = 6.5;
      this.rng = mulberry32(88421);

      this.rainDrops = Array.from({ length: 110 }, () => ({
        x: this.rng() * (W + 300),
        y: this.rng() * H,
        len: 26 + this.rng() * 34,
        spd: 1050 + this.rng() * 450,
      }));
    }

    _bakeSkyStrip(b) {
      const c = document.createElement("canvas");
      c.width = 1;
      c.height = 512;
      const gctx = c.getContext("2d");
      const g = gctx.createLinearGradient(0, 0, 0, 512);
      g.addColorStop(0, b.topColor);
      g.addColorStop(0.55, b.midColor);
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
        const rad = 0.8 + r() * 2.2;
        const alpha = 0.25 + r() * 0.65;
        sctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
        sctx.beginPath();
        sctx.arc(x, y, rad, 0, Math.PI * 2);
        sctx.fill();
      }
      return c;
    }

    _bakeSilhouettes(seed, color, count, maxH) {
      const c = document.createElement("canvas");
      c.width = this.W;
      c.height = 360;
      const bctx = c.getContext("2d");
      const r = mulberry32(seed);
      bctx.fillStyle = color;
      const stepW = this.W / count;
      for (let i = 0; i < count; i++) {
        const w = stepW * (0.7 + r() * 0.5);
        const h = 90 + r() * maxH;
        const x = i * stepW;
        bctx.fillRect(x, 360 - h, w, h);
        // Tiny neon windows
        bctx.fillStyle = "rgba(0, 229, 255, 0.14)";
        for (let wy = 360 - h + 16; wy < 340; wy += 24) {
          for (let wx = x + 10; wx < x + w - 14; wx += 18) {
            if (r() > 0.45) bctx.fillRect(wx, wy, 7, 10);
          }
        }
        bctx.fillStyle = color;
      }
      return c;
    }

    getBiomeState(meters, themeOverride = "auto", towerHeight = 100) {
      if (themeOverride && themeOverride !== "auto") {
        const idx = Math.max(0, BIOMES.findIndex((b) => b.id === themeOverride));
        const b = BIOMES[idx];
        return {
          idx,
          nextIdx: idx,
          blend: 0,
          biome: b,
          surface: b.surface,
          accent: b.accent,
          ledge: b.ledge,
          windX: b.windBase,
        };
      }

      const norm = clamp((meters / Math.max(50, towerHeight)) * 100, 0, 100);
      let idx = 0;
      let nextIdx = 0;
      let blend = 0;

      if (norm < 25) {
        idx = 0;
        nextIdx = 1;
        blend = smoothstep(21, 25, norm);
      } else if (norm < 50) {
        idx = 1;
        nextIdx = 2;
        blend = smoothstep(46, 50, norm);
      } else if (norm < 75) {
        idx = 2;
        nextIdx = 3;
        blend = smoothstep(71, 75, norm);
      } else {
        idx = 3;
        nextIdx = 3;
        blend = 0;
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
        this.lightningAlpha = Math.max(0, this.lightningAlpha - dt * 2.8);
      }
      if (state.idx === 2 || (state.nextIdx === 2 && state.blend > 0.35)) {
        this.nextLightningIn -= dt;
        if (this.nextLightningIn <= 0) {
          this.nextLightningIn = 5.5 + this.rng() * 7.5;
          this.lightningAlpha = 0.32;
          if (audio) audio.playThunder();
        }
        // Advance rain
        for (let i = 0; i < this.rainDrops.length; i++) {
          const d = this.rainDrops[i];
          d.x -= 220 * dt;
          d.y += d.spd * dt;
          if (d.y > this.H + 40) {
            d.y = -40;
            d.x = this.rng() * (this.W + 300);
          }
        }
      }
    }

    render(ctx, visualMeters, state, elapsed, fxQuality = "high", towerHeight = 100) {
      // 1. Pre-baked sky strips with smooth crossfade
      ctx.drawImage(this.skyStrips[state.idx], 0, 0, this.W, this.H);
      if (state.blend > 0.01 && state.nextIdx !== state.idx) {
        ctx.save();
        ctx.globalAlpha = state.blend;
        ctx.drawImage(this.skyStrips[state.nextIdx], 0, 0, this.W, this.H);
        ctx.restore();
      }

      // 2. Parallax Starfield (visible above 30m or orbital)
      const starVis = clamp((visualMeters - 20) / 40, 0.15, 0.95);
      ctx.save();
      ctx.globalAlpha = starVis;
      const starOffY = (visualMeters * 14) % this.H;
      ctx.drawImage(this.starSheet, 0, starOffY);
      ctx.drawImage(this.starSheet, 0, starOffY - this.H);
      ctx.restore();

      // 3. Lower Altitude Parallax City / Foundry Silhouettes (0m..55m)
      if (visualMeters < 62) {
        const cityFade = 1 - smoothstep(42, 62, visualMeters);
        ctx.save();
        ctx.globalAlpha = cityFade * 0.9;
        const y1 = 1060 + visualMeters * 9;
        const y2 = 1220 + visualMeters * 16;
        ctx.drawImage(this.cityLayers[0], 0, y1);
        ctx.drawImage(this.cityLayers[1], 0, y2);
        ctx.restore();
      }

      // 4. Orbital Biome: Earth Horizon Arc + 3-Band Aurora + Summit Spotlights
      if (state.idx === 3 || (state.nextIdx === 3 && state.blend > 0.05)) {
        const orbAlpha = state.idx === 3 ? 1 : state.blend;
        ctx.save();
        ctx.globalAlpha = orbAlpha * 0.85;

        // Curved Earth glow at bottom
        ctx.strokeStyle = "rgba(56, 189, 248, 0.42)";
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(this.W / 2, this.H + 980, 1280, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();

        // 3-band shimmering Aurora
        if (fxQuality === "high") {
          ctx.globalCompositeOperation = "lighter";
          const colors = ["rgba(16, 255, 136, 0.10)", "rgba(0, 229, 255, 0.10)", "rgba(168, 85, 247, 0.10)"];
          for (let band = 0; band < 3; band++) {
            ctx.fillStyle = colors[band];
            ctx.beginPath();
            const baseY = 580 + band * 95;
            ctx.moveTo(0, baseY + 120);
            for (let x = 0; x <= this.W; x += 90) {
              const wave = Math.sin(x * 0.008 + elapsed * (0.9 + band * 0.3) + band) * 38;
              ctx.lineTo(x, baseY + wave);
            }
            ctx.lineTo(this.W, baseY + 160);
            ctx.closePath();
            ctx.fill();
          }
          ctx.globalCompositeOperation = "source-over";
        }

        // Summit Spotlights above 85%
        if (visualMeters >= towerHeight * 0.85) {
          ctx.fillStyle = "rgba(251, 191, 36, 0.07)";
          const sway = Math.sin(elapsed * 1.8) * 140;
          ctx.beginPath();
          ctx.moveTo(this.towerLeft + 30, 0);
          ctx.lineTo(this.towerCenter + sway - 90, this.H);
          ctx.lineTo(this.towerCenter + sway + 90, this.H);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // 5. Storm Biome: Single-Path Batched Rain + Lightning
      if (state.idx === 2 || (state.nextIdx === 2 && state.blend > 0.2)) {
        const rainAlpha = (state.idx === 2 ? 1 : state.blend) * 0.32;
        ctx.strokeStyle = `rgba(147, 197, 253, ${rainAlpha.toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < this.rainDrops.length; i++) {
          const d = this.rainDrops[i];
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.len * 0.25, d.y + d.len);
        }
        ctx.stroke();

        if (this.lightningAlpha > 0.01) {
          ctx.fillStyle = `rgba(224, 242, 254, ${this.lightningAlpha.toFixed(2)})`;
          ctx.fillRect(0, 0, this.W, this.H);
        }
      }

      // 6. Tower Shaft & Side Neon Rails
      ctx.fillStyle = "rgba(6, 10, 24, 0.72)";
      ctx.fillRect(this.towerLeft, 0, this.towerRight - this.towerLeft, this.H);

      ctx.strokeStyle = state.accent;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(this.towerLeft, 0);
      ctx.lineTo(this.towerLeft, this.H);
      ctx.moveTo(this.towerRight, 0);
      ctx.lineTo(this.towerRight, this.H);
      ctx.stroke();
    }
  }

  window.SkyClimbBiomes = BiomeRenderer;
})();
