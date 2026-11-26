/**
 * HUDRenderer:
 * - Compact Safe-Zone Top HUD (y: 215..568)
 * - Giant Odometer + Danger Zone + Sabotage Combo Pill
 * - Full-Width Like Turbo Fever Bar (0..100%)
 * - Top Saboteur / 45s Tug-of-War / Top Savior Bar
 * - Left Altitude Ruler (4 Biome Bands, Checkpoints, Last-Fall 💀, Record 🏁)
 * - Queued Priority Callout Banners + Lane-Aware Comment Bubbles + Side Celebrate Cards
 */
(function () {
  const { clamp, graphemeTruncate } = window.SkyClimbUtils;

  class HUDRenderer {
    constructor(W, H, safeBox, towerLeft, towerRight) {
      this.W = W;
      this.H = H;
      this.SAFE = safeBox;
      this.towerLeft = towerLeft;
      this.towerRight = towerRight;
      this.safeCenter = (safeBox.left + safeBox.right) / 2;

      this.bannerQueue = [];
      this.activeBanner = null;
      this.commentBlocks = [];
      this.commentCooldowns = new Map();
    }

    reset() {
      this.bannerQueue.length = 0;
      this.activeBanner = null;
      this.commentBlocks.length = 0;
      this.commentCooldowns.clear();
    }

    pushBanner(title, sub, avatarUrl, seed, color, duration = 2.4, priority = 1) {
      const item = { title, sub, avatarUrl, seed: seed || "user", color, timer: duration, maxTimer: duration, priority };
      if (!this.activeBanner || priority > this.activeBanner.priority) {
        this.activeBanner = item;
        return;
      }
      if (this.bannerQueue.length < 4) {
        this.bannerQueue.push(item);
      }
    }

    addComment(ev, climberX, config, elapsed) {
      const cooldown = config.comment_cooldown_sec || 8;
      const prev = this.commentCooldowns.get(ev.user_id) || -999;
      if (elapsed - prev < cooldown) return;
      this.commentCooldowns.set(ev.user_id, elapsed);
      if (this.commentCooldowns.size > 300) {
        this.commentCooldowns.delete(this.commentCooldowns.keys().next().value);
      }

      const maxBlocks = config.max_comment_blocks || 6;
      if (this.commentBlocks.length >= maxBlocks) this.commentBlocks.shift();

      // Spawn away from climber X column so comments never cover the climber!
      const placeLeft = climberX > this.safeCenter;
      const x = placeLeft ? this.SAFE.left + 92 : this.SAFE.right - 332;
      const y = 630 + ((this.commentBlocks.length * 74) % 360);

      this.commentBlocks.push({
        x,
        y,
        nickname: graphemeTruncate(ev.nickname || ev.username || "İzleyici", 14),
        text: graphemeTruncate(ev.comment_text || "", 26),
        avatarUrl: ev.avatar_url,
        seed: ev.username || "chat",
        life: 5.5,
        maxLife: 5.5,
      });
    }

    update(rawDt) {
      if (this.activeBanner) {
        this.activeBanner.timer -= rawDt;
        if (this.activeBanner.timer <= 0) {
          this.activeBanner = this.bannerQueue.shift() || null;
        }
      } else if (this.bannerQueue.length > 0) {
        this.activeBanner = this.bannerQueue.shift();
      }

      for (let i = this.commentBlocks.length - 1; i >= 0; i--) {
        this.commentBlocks[i].life -= rawDt;
        if (this.commentBlocks[i].life <= 0) {
          this.commentBlocks.splice(i, 1);
        }
      }
    }

    render(ctx, state, avatars) {
      const {
        meters,
        highestMeters,
        checkpointMeters,
        towerLevel,
        config,
        biomeState,
        feverCharge,
        feverMode,
        comboCount,
        tugRatio,
        saboteurs,
        saviors,
        lastFall,
        pinnedRival,
        climberState,
        celebrateTimer,
        paused,
        elapsed,
      } = state;

      const maxM = config.tower_height_meters || 100;
      const isDanger = meters >= maxM * 0.8 && climberState !== "CELEBRATE";
      const accent = biomeState.accent;

      // 1. Top CTA Legend Strip (y: 218..274)
      ctx.fillStyle = "rgba(8, 12, 26, 0.90)";
      ctx.beginPath();
      ctx.roundRect(this.SAFE.left, 218, this.SAFE.right - this.SAFE.left, 56, 16);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(this.SAFE.left + 8, 226, 132, 40, 12);
      ctx.fill();
      ctx.fillStyle = "#060914";
      ctx.font = "900 20px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`KULE #${towerLevel}`, this.SAFE.left + 74, 246);

      ctx.fillStyle = "#f8fafc";
      ctx.font = "800 20px Segoe UI, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(graphemeTruncate(config.cta_text || "🌹 DÜŞÜR • 🍩 ROKET • 🌌 DEPREM", 46), this.SAFE.left + 154, 247);

      // 2. Giant Pulsing Odometer + Status Pill (y: 284..364)
      const pulse = isDanger ? 1 + Math.sin(elapsed * 10) * 0.05 : 1;
      ctx.save();
      ctx.translate(this.safeCenter, 322);
      ctx.scale(pulse, pulse);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "900 72px Segoe UI, sans-serif";
      const mText = `${meters.toFixed(1)}m`;
      ctx.fillStyle = "rgba(0,0,0,0.75)";
      ctx.fillText(mText, 3, 4);
      ctx.fillStyle = isDanger ? "#ff3b7f" : "#ffffff";
      ctx.fillText(mText, 0, 0);
      ctx.restore();

      // Subtitle / Combo / Danger Callout
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (comboCount >= 2) {
        ctx.fillStyle = "#fbbf24";
        ctx.font = "900 21px Segoe UI, sans-serif";
        ctx.fillText(`🔥 ${comboCount}x SABOTAJ KOMBOSU!`, this.safeCenter, 366);
      } else if (isDanger) {
        const rem = Math.max(0.5, maxM - meters).toFixed(1);
        ctx.fillStyle = "#fbbf24";
        ctx.font = "900 21px Segoe UI, sans-serif";
        ctx.fillText(`⚠️ TEHLİKE BÖLGESİ — ZİRVEYE ${rem}m KALDI!`, this.safeCenter, 366);
      } else {
        ctx.fillStyle = "#94a3b8";
        ctx.font = "700 18px Segoe UI, sans-serif";
        ctx.fillText(`${biomeState.biome.name}  •  HEDEF ${maxM}m  •  REKOR ${Math.floor(highestMeters)}m`, this.safeCenter, 366);
      }

      // 3. Full-Width Like Turbo Fever Bar (y: 382..406)
      const barX = this.SAFE.left + 10;
      const barW = this.SAFE.right - this.SAFE.left - 20;
      const barY = 384;
      ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW, 22, 11);
      ctx.fill();

      const fillW = Math.max(8, (clamp(feverCharge, 0, 100) / 100) * barW);
      ctx.fillStyle = feverMode === "HYPER" ? "#fbbf24" : feverMode === "TURBO" ? "#ec4899" : "#38bdf8";
      ctx.beginPath();
      ctx.roundRect(barX, barY, fillW, 22, 11);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 14px Segoe UI, sans-serif";
      const feverTxt =
        feverMode === "HYPER"
          ? "🔥 HYPER FEVER AKTİF (2.5x HIZ)!"
          : feverMode === "TURBO"
          ? `⚡ TURBO HIZ (1.5x) • %${Math.floor(feverCharge)}`
          : `❤️ BEĞENİ TURBO BAR • %${Math.floor(feverCharge)}`;
      ctx.fillText(feverTxt, this.safeCenter, barY + 12);

      // 4. Mini-Leaders + 45s Tug-of-War Split (y: 416..482)
      this._renderLeaderChip(ctx, this.SAFE.left, 416, 336, "😈 SABOTAJCI", saboteurs[0], "#ff3b7f", avatars);
      this._renderLeaderChip(ctx, this.SAFE.right - 336, 416, 336, "🚀 KURTARICI", saviors[0], "#10b981", avatars);

      // Center Tug-of-War vertical/pill meter
      const tugX = this.SAFE.left + 344;
      const tugW = this.SAFE.right - this.SAFE.left - 688;
      ctx.fillStyle = "rgba(10, 15, 32, 0.90)";
      ctx.beginPath();
      ctx.roundRect(tugX, 416, tugW, 64, 14);
      ctx.fill();
      ctx.fillStyle = "#94a3b8";
      ctx.font = "800 13px Segoe UI, sans-serif";
      ctx.fillText("SAVAŞ", tugX + tugW / 2, 434);
      const barInnerW = tugW - 18;
      ctx.fillStyle = "#10b981";
      ctx.fillRect(tugX + 9, 450, barInnerW, 12);
      ctx.fillStyle = "#ff3b7f";
      ctx.fillRect(tugX + 9, 450, barInnerW * clamp(tugRatio, 0.08, 0.92), 12);

      // 5. Pinned Rival Strip (if set) OR Priority Callout Banner (y: 490..566)
      if (this.activeBanner) {
        const b = this.activeBanner;
        ctx.save();
        ctx.globalAlpha = clamp(b.timer * 2.5, 0, 1);
        ctx.fillStyle = "rgba(9, 14, 30, 0.94)";
        ctx.beginPath();
        ctx.roundRect(this.SAFE.left + 20, 490, this.SAFE.right - this.SAFE.left - 40, 76, 20);
        ctx.fill();
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 3.5;
        ctx.stroke();

        const bmp = avatars ? avatars.get(b.avatarUrl, b.seed) : null;
        if (bmp) {
          ctx.drawImage(bmp, this.SAFE.left + 36, 500, 56, 56);
        }
        ctx.textAlign = "left";
        ctx.fillStyle = "#ffffff";
        ctx.font = "900 23px Segoe UI, sans-serif";
        ctx.fillText(graphemeTruncate(b.title, 32), this.SAFE.left + 106, 518);
        ctx.fillStyle = b.color;
        ctx.font = "800 18px Segoe UI, sans-serif";
        ctx.fillText(graphemeTruncate(b.sub, 40), this.SAFE.left + 106, 546);
        ctx.restore();
      } else if (pinnedRival) {
        ctx.fillStyle = "rgba(251, 191, 36, 0.16)";
        ctx.beginPath();
        ctx.roundRect(this.SAFE.left + 140, 494, this.SAFE.right - this.SAFE.left - 280, 34, 17);
        ctx.fill();
        ctx.fillStyle = "#fbbf24";
        ctx.font = "800 17px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`👑 BAŞ DÜŞMAN: @${graphemeTruncate(pinnedRival, 18)}`, this.safeCenter, 512);
      }

      // 6. Left Altitude Ruler (x: 42..106, y: 585..1235)
      this._renderAltitudeRuler(ctx, meters, highestMeters, checkpointMeters, maxM, config.checkpoint_interval, lastFall);

      // 7. Comment Bubbles (away from climber lane!)
      for (let i = 0; i < this.commentBlocks.length; i++) {
        const cb = this.commentBlocks[i];
        ctx.save();
        ctx.globalAlpha = clamp(cb.life, 0, 1);
        ctx.fillStyle = "rgba(12, 19, 38, 0.88)";
        ctx.beginPath();
        ctx.roundRect(cb.x, cb.y, 290, 56, 14);
        ctx.fill();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.7)";
        ctx.lineWidth = 2;
        ctx.stroke();

        const bmp = avatars ? avatars.get(cb.avatarUrl, cb.seed) : null;
        if (bmp) ctx.drawImage(bmp, cb.x + 8, cb.y + 8, 40, 40);

        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = "#38bdf8";
        ctx.font = "800 15px Segoe UI, sans-serif";
        ctx.fillText(cb.nickname, cb.x + 56, cb.y + 23);
        ctx.fillStyle = "#f1f5f9";
        ctx.font = "600 16px Segoe UI, sans-serif";
        ctx.fillText(cb.text, cb.x + 56, cb.y + 45);
        ctx.restore();
      }

      // 8. Summit Celebration Side MVP Cards (leaves climber & trophy unobstructed in center!)
      if (climberState === "CELEBRATE") {
        this._renderCelebrateOverlay(ctx, towerLevel, saboteurs, saviors, celebrateTimer, maxM);
      }

      // 9. Paused Badge
      if (paused) {
        ctx.fillStyle = "rgba(6, 9, 19, 0.78)";
        ctx.beginPath();
        ctx.roundRect(this.safeCenter - 180, 680, 360, 76, 20);
        ctx.fill();
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = "#fbbf24";
        ctx.font = "900 32px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("⏸️ OYUN DURAKLATILDI", this.safeCenter, 718);
      }

      // 10. Optional TikTok Safe-Zone Guide
      if (config.show_safe_zone) {
        this._renderSafeZoneGuide(ctx);
      }
    }

    _renderLeaderChip(ctx, x, y, w, title, entry, accent, avatars) {
      ctx.fillStyle = "rgba(10, 15, 32, 0.88)";
      ctx.beginPath();
      ctx.roundRect(x, y, w, 64, 14);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.stroke();

      const bmp = entry && avatars ? avatars.get(entry.avatar_url, entry.username) : null;
      if (bmp) {
        ctx.drawImage(bmp, x + 10, y + 10, 44, 44);
      } else {
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.arc(x + 32, y + 32, 22, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = accent;
      ctx.font = "800 13px Segoe UI, sans-serif";
      ctx.fillText(title, x + 64, y + 24);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 18px Segoe UI, sans-serif";
      const label = entry ? `${graphemeTruncate(entry.nickname || entry.username, 11)} • ${entry.total_coins}🪙` : "İlk sen ol!";
      ctx.fillText(label, x + 64, y + 48);
    }

    _renderAltitudeRuler(ctx, meters, highest, cp, maxM, cpInterval, lastFall) {
      const rx = 54;
      const topY = 600;
      const h = 620;
      const botY = topY + h;

      // 4 Biome Segments
      const segH = h / 4;
      const colors = ["#fbbf24", "#38bdf8", "#00f0ff", "#ff6b35"];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = colors[i];
        ctx.globalAlpha = 0.28;
        ctx.fillRect(rx, topY + i * segH, 10, segH - 2);
      }
      ctx.globalAlpha = 1;

      const toY = (m) => botY - (clamp(m, 0, maxM) / maxM) * h;

      // Checkpoints
      ctx.font = "700 13px Segoe UI, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      for (let cm = cpInterval; cm < maxM; cm += cpInterval) {
        const cy = toY(cm);
        ctx.fillStyle = cp >= cm ? "#10b981" : "#64748b";
        ctx.fillRect(rx - 4, cy - 1, 18, 3);
        ctx.fillText(`${cm}m`, rx + 18, cy);
      }

      // Record marker 🏁
      if (highest > 5) {
        const hy = toY(highest);
        ctx.fillStyle = "#fbbf24";
        ctx.fillText(`🏁${Math.floor(highest)}`, rx + 18, hy);
      }

      // Last Fall Ghost Marker 💀
      if (lastFall && lastFall.meters > 3) {
        const fy = toY(lastFall.meters);
        ctx.fillStyle = "#ff3b7f";
        ctx.fillText(`💀${Math.floor(lastFall.meters)}`, rx + 18, fy);
      }

      // Current Climber Marker
      const curY = toY(meters);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(rx - 10, curY);
      ctx.lineTo(rx + 2, curY - 7);
      ctx.lineTo(rx + 2, curY + 7);
      ctx.closePath();
      ctx.fill();
    }

    _renderCelebrateOverlay(ctx, towerLevel, saboteurs, saviors, timer, maxM) {
      ctx.save();
      // Top Victory Banner (above climber!)
      ctx.fillStyle = "rgba(8, 12, 26, 0.92)";
      ctx.beginPath();
      ctx.roundRect(this.SAFE.left + 30, 580, this.SAFE.right - this.SAFE.left - 60, 120, 24);
      ctx.fill();
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fbbf24";
      ctx.font = "900 40px Segoe UI, sans-serif";
      ctx.fillText(`🏆 ${maxM}m ZİRVE TAMAMLANDI! 🏆`, this.safeCenter, 622);
      ctx.fillStyle = "#00f0ff";
      ctx.font = "800 22px Segoe UI, sans-serif";
      ctx.fillText(`Kule #${towerLevel + 1} başlıyor (${Math.max(1, Math.ceil(timer))}sn)...`, this.safeCenter, 668);

      // Left & Right side MVP Cards leaving center completely open
      const mvpSab = saboteurs[0] ? `${graphemeTruncate(saboteurs[0].nickname, 12)} (${saboteurs[0].total_coins}🪙)` : "Yok";
      const mvpSav = saviors[0] ? `${graphemeTruncate(saviors[0].nickname, 12)} (${saviors[0].total_coins}🪙)` : "Yok";

      ctx.fillStyle = "rgba(10, 15, 32, 0.90)";
      ctx.beginPath();
      ctx.roundRect(this.SAFE.left + 16, 720, 260, 84, 16);
      ctx.fill();
      ctx.strokeStyle = "#ff3b7f";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = "#ff3b7f";
      ctx.font = "800 16px Segoe UI, sans-serif";
      ctx.fillText("😈 MVP SABOTAJCI", this.SAFE.left + 146, 748);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 18px Segoe UI, sans-serif";
      ctx.fillText(mvpSab, this.SAFE.left + 146, 780);

      ctx.fillStyle = "rgba(10, 15, 32, 0.90)";
      ctx.beginPath();
      ctx.roundRect(this.SAFE.right - 276, 720, 260, 84, 16);
      ctx.fill();
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = "#10b981";
      ctx.font = "800 16px Segoe UI, sans-serif";
      ctx.fillText("🚀 MVP KURTARICI", this.SAFE.right - 146, 748);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 18px Segoe UI, sans-serif";
      ctx.fillText(mvpSav, this.SAFE.right - 146, 780);
      ctx.restore();
    }

    _renderSafeZoneGuide(ctx) {
      ctx.save();
      ctx.fillStyle = "rgba(239, 68, 68, 0.28)";
      ctx.fillRect(0, 0, this.W, this.SAFE.top);
      ctx.fillRect(0, this.SAFE.bottom, this.W, this.H - this.SAFE.bottom);
      ctx.fillRect(this.SAFE.right, this.SAFE.top, this.W - this.SAFE.right, this.SAFE.bottom - this.SAFE.top);

      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 4;
      ctx.setLineDash([12, 8]);
      ctx.strokeRect(this.SAFE.left, this.SAFE.top, this.SAFE.right - this.SAFE.left, this.SAFE.bottom - this.SAFE.top);
      ctx.setLineDash([]);

      ctx.fillStyle = "#fecaca";
      ctx.font = "900 26px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("TIKTOK ÜST BAR ALANI (BURAYA YAZI KOYMA)", this.W / 2, 115);
      ctx.fillText("TIKTOK CANLI SOHBET ALANI (ALT %30)", this.W / 2, 1600);
      ctx.restore();
    }
  }

  window.SkyClimbHUD = HUDRenderer;
})();
