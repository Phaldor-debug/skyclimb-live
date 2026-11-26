/**
 * SkyClimb V3 HUDRenderer:
 * - Compact 227px Top HUD (y: 215..424) freeing 875px for gameplay
 * - Nemesis Throne (left) + 78px Odometer (center) + Savior Crown (right)
 * - Diagonal-striped Like Turbo Fever Bar + Animated Team Race Clash Bar
 * - Left Altitude Ruler (x: 42..108) with 4 biomes, checkpoints, 💀 Last Fall, 🏁 Record
 * - Lower Safe Comments (y: 1205..1308) — never blocks middle tower!
 * - Honest Simulation Watermark in Mock mode
 */
(function () {
  const { clamp, lerp, graphemeTruncate } = window.SkyClimbUtils;
  const { getStrings } = window.SkyClimbI18n;
  const STRINGS_TR_FALLBACK = "🌹 DÜŞÜR  •  🍩 ROKET  •  💎 ASANSÖR  •  🌌 DEPREM";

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
      this.thronePulse = 0;
    }

    reset() {
      this.bannerQueue.length = 0;
      this.activeBanner = null;
      this.commentBlocks.length = 0;
      this.commentCooldowns.clear();
      this.thronePulse = 0;
    }

    pulseThrone() {
      this.thronePulse = 0.45;
    }

    pushBanner(title, sub, avatarUrl, seed, color, duration = 2.4, priority = 1) {
      const item = { title, sub, avatarUrl, seed: seed || "user", color, timer: duration, maxTimer: duration, priority };
      if (!this.activeBanner || priority > this.activeBanner.priority) {
        this.activeBanner = item;
        return;
      }
      if (this.bannerQueue.length < 4) this.bannerQueue.push(item);
    }

    addComment(ev, config, elapsed) {
      const cooldown = config.comment_cooldown_sec || 8;
      const prev = this.commentCooldowns.get(ev.user_id) || -999;
      if (elapsed - prev < cooldown) return;
      this.commentCooldowns.set(ev.user_id, elapsed);
      if (this.commentCooldowns.size > 300) {
        this.commentCooldowns.delete(this.commentCooldowns.keys().next().value);
      }

      const maxBlocks = Math.min(2, config.max_comment_blocks || 2);
      if (this.commentBlocks.length >= maxBlocks) this.commentBlocks.shift();

      this.commentBlocks.push({
        nickname: graphemeTruncate(ev.nickname || ev.username || "İzleyici", 13),
        text: graphemeTruncate(ev.comment_text || "", 28),
        avatarUrl: ev.avatar_url,
        seed: ev.username || "chat",
        life: 4.5,
      });
    }

    update(rawDt) {
      if (this.thronePulse > 0) this.thronePulse = Math.max(0, this.thronePulse - rawDt);
      if (this.activeBanner) {
        this.activeBanner.timer -= rawDt;
        if (this.activeBanner.timer <= 0) this.activeBanner = this.bannerQueue.shift() || null;
      } else if (this.bannerQueue.length > 0) {
        this.activeBanner = this.bannerQueue.shift();
      }
      for (let i = this.commentBlocks.length - 1; i >= 0; i--) {
        this.commentBlocks[i].life -= rawDt;
        if (this.commentBlocks[i].life <= 0) this.commentBlocks.splice(i, 1);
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
        teamScores,
        saboteurs,
        saviors,
        lastFall,
        pinnedRival,
        climberState,
        celebrateTimer,
        paused,
        isSimulation,
        elapsed,
        shieldHp = 0,
        shieldMaxHp = 18,
        previewDropMeters = 0,
        raceStandings = [],
      } = state;

      const tr = getStrings(config.language || "tr");
      const maxM = config.tower_height_meters || 100;
      const isDanger = meters >= maxM * 0.8 && climberState !== "CELEBRATE";
      const accent = biomeState.accent;

      // 1. Top CTA Legend Strip (y: 215..254)
      ctx.fillStyle = "rgba(8, 12, 26, 0.90)";
      ctx.beginPath();
      ctx.roundRect(this.SAFE.left, 215, this.SAFE.right - this.SAFE.left, 40, 14);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(this.SAFE.left + 6, 220, 114, 30, 10);
      ctx.fill();
      ctx.fillStyle = "#060914";
      ctx.font = "900 18px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${tr.tower} #${towerLevel}`, this.SAFE.left + 63, 235);

      const customCta = (config.cta_text || "").trim();
      const defaultTrCta = STRINGS_TR_FALLBACK;
      const ctaStr =
        customCta && (config.language === "tr" || customCta !== defaultTrCta)
          ? customCta
          : tr.defaultCta;
      ctx.fillStyle = "#f8fafc";
      ctx.font = "800 18px Segoe UI, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(
        graphemeTruncate(ctaStr, 48),
        this.SAFE.left + 132,
        236,
        this.SAFE.right - this.SAFE.left - 144
      );

      // 2. Nemesis Throne (Left) + 62px Odometer (Center) + Savior Crown (Right) (y: 260..339)
      const nemesisEntry = pinnedRival
        ? { username: pinnedRival, nickname: pinnedRival, avatar_url: "", total_coins: saboteurs[0]?.total_coins || 0 }
        : saboteurs[0];
      this._renderThroneCard(ctx, this.SAFE.left, 260, 240, 76, tr.nemesis, tr.emptyNemesis, nemesisEntry, "#ff3b7f", "#3b0a1e", avatars, true);
      this._renderThroneCard(ctx, this.SAFE.right - 240, 260, 240, 76, tr.savior, tr.emptySavior, saviors[0], "#10b981", "#063b2a", avatars, false);

      // Center Odometer (y: 285 so sub-pill at y: 315..339 never collides!)
      const hasPreviewHit = previewDropMeters > 0.1;
      const pulse = isDanger || hasPreviewHit ? 1 + Math.sin(elapsed * 10) * 0.045 : 1;
      ctx.save();
      ctx.translate(this.safeCenter, 285);
      ctx.scale(pulse, pulse);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "900 62px Segoe UI, sans-serif";
      const mText = `${meters.toFixed(1)}m`;
      ctx.strokeStyle = "#050814";
      ctx.lineWidth = 8;
      ctx.strokeText(mText, 0, 0);
      ctx.fillStyle = hasPreviewHit || isDanger ? "#ff3b7f" : "#ffffff";
      ctx.fillText(mText, 0, 0);
      ctx.restore();

      // Compact High-Contrast Sub-Line Pill (y: 315..339)
      let subTxt = "";
      let subColor = "#cbd5e1";
      if (shieldHp > 0.1) {
        subColor = "#38bdf8";
        subTxt = tr.shieldHp.replace("{hp}", Math.ceil(shieldHp)).replace("{max}", Math.ceil(shieldMaxHp));
      } else if (hasPreviewHit) {
        subColor = "#fbbf24";
        subTxt = tr.guaranteedHit.replace("{m}", previewDropMeters.toFixed(1));
      } else if (comboCount >= 2) {
        subColor = "#fbbf24";
        subTxt = tr.combo.replace("{n}", comboCount);
      } else if (isDanger) {
        const rem = Math.max(0.5, maxM - meters).toFixed(1);
        subColor = "#fbbf24";
        subTxt = tr.danger.replace("{rem}", rem);
      } else {
        const bName = tr.biomes[biomeState.idx] || "PARKUR";
        subTxt = `${bName} • ${tr.record} ${Math.floor(highestMeters)}m`;
      }

      ctx.save();
      ctx.fillStyle = "rgba(8, 12, 26, 0.78)";
      ctx.beginPath();
      ctx.roundRect(this.safeCenter - 160, 315, 320, 24, 12);
      ctx.fill();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = subColor;
      ctx.font = "900 15px Segoe UI, sans-serif";
      ctx.fillText(subTxt, this.safeCenter, 327, 304);
      ctx.restore();

      // 3. Full-Width Like Turbo Fever Bar (y: 344..368)
      const barX = this.SAFE.left;
      const barW = this.SAFE.right - this.SAFE.left;
      ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
      ctx.beginPath();
      ctx.roundRect(barX, 344, barW, 24, 12);
      ctx.fill();

      const fillW = Math.max(10, (clamp(feverCharge, 0, 100) / 100) * barW);
      ctx.fillStyle = feverMode === "HYPER" ? "#fbbf24" : feverMode === "TURBO" ? "#ec4899" : "#38bdf8";
      ctx.beginPath();
      ctx.roundRect(barX, 344, fillW, 24, 12);
      ctx.fill();

      // Animated diagonal shimmer stripes inside Fever bar when TURBO/HYPER
      if (feverMode !== "NORMAL") {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(barX, 344, fillW, 24, 12);
        ctx.clip();
        ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
        const off = (elapsed * 90) % 28;
        for (let sx = barX - 28 + off; sx < barX + fillW; sx += 28) {
          ctx.beginPath();
          ctx.moveTo(sx, 368);
          ctx.lineTo(sx + 10, 344);
          ctx.lineTo(sx + 20, 344);
          ctx.lineTo(sx + 10, 368);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.fillStyle = "#ffffff";
      ctx.font = "900 14px Segoe UI, sans-serif";
      const pct = Math.floor(feverCharge);
      const feverTxt =
        feverMode === "HYPER"
          ? tr.feverHyper
          : feverMode === "TURBO"
          ? tr.feverTurbo.replace("{pct}", pct)
          : tr.feverNormal.replace("{pct}", pct);
      ctx.fillText(feverTxt, this.safeCenter, 356);

      // 4. Animated Team Race / Clash Bar (y: 374..416)
      this._renderTeamClashBar(ctx, config, teamScores, tugRatio, saboteurs[0], saviors[0], avatars, elapsed);

      // 5. Temporary Priority Callout Banner (y: 424..492)
      if (this.activeBanner) {
        const b = this.activeBanner;
        ctx.save();
        ctx.globalAlpha = clamp(b.timer * 2.5, 0, 0.94);
        ctx.fillStyle = "rgba(9, 14, 30, 0.94)";
        ctx.beginPath();
        ctx.roundRect(this.SAFE.left + 30, 424, this.SAFE.right - this.SAFE.left - 60, 68, 18);
        ctx.fill();
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 3.5;
        ctx.stroke();

        const bmp = avatars ? avatars.get(b.avatarUrl, b.seed) : null;
        if (bmp) ctx.drawImage(bmp, this.SAFE.left + 44, 433, 50, 50);

        ctx.textAlign = "left";
        ctx.fillStyle = "#ffffff";
        ctx.font = "900 22px Segoe UI, sans-serif";
        ctx.fillText(graphemeTruncate(b.title, 32), this.SAFE.left + 106, 448);
        ctx.fillStyle = b.color;
        ctx.font = "800 17px Segoe UI, sans-serif";
        ctx.fillText(graphemeTruncate(b.sub, 40), this.SAFE.left + 106, 474);
        ctx.restore();
      }

      // 6. Left Altitude Ruler (x: 24..116, y: 500..1220) + Top-3 Race Standings (top-right inside Safe Zone)
      this._renderAltitudeRuler(ctx, meters, highestMeters, checkpointMeters, maxM, config.checkpoint_interval, lastFall);
      if (Array.isArray(raceStandings) && raceStandings.length > 0) {
        this._renderRaceStandings(ctx, raceStandings);
      }

      // 7. Lower Safe Comment Toasts (y: 1205..1308 — never hides tower action!)
      for (let i = 0; i < this.commentBlocks.length; i++) {
        const cb = this.commentBlocks[i];
        const y = 1244 - i * 58;
        ctx.save();
        ctx.globalAlpha = clamp(cb.life, 0, 1);
        ctx.fillStyle = "rgba(10, 16, 34, 0.88)";
        ctx.beginPath();
        ctx.roundRect(this.towerLeft + 16, y, 360, 50, 14);
        ctx.fill();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
        ctx.lineWidth = 2;
        ctx.stroke();

        const bmp = avatars ? avatars.get(cb.avatarUrl, cb.seed) : null;
        if (bmp) ctx.drawImage(bmp, this.towerLeft + 24, y + 7, 36, 36);

        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = "#38bdf8";
        ctx.font = "800 14px Segoe UI, sans-serif";
        ctx.fillText(cb.nickname, this.towerLeft + 68, y + 20);
        ctx.fillStyle = "#f1f5f9";
        ctx.font = "700 16px Segoe UI, sans-serif";
        ctx.fillText(cb.text, this.towerLeft + 68, y + 40);
        ctx.restore();
      }

      // 8. Honest Simulation Pill (only when in Mock/Demo mode!)
      if (isSimulation) {
        ctx.save();
        ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
        ctx.beginPath();
        ctx.roundRect(this.SAFE.left, 178, 152, 28, 14);
        ctx.fill();
        ctx.fillStyle = "#94a3b8";
        ctx.font = "800 13px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tr.simWatermark, this.SAFE.left + 76, 192);
        ctx.restore();
      }

      // 9. Summit Celebration Side MVP Cards
      if (climberState === "CELEBRATE") {
        this._renderCelebrateOverlay(ctx, towerLevel, saboteurs, saviors, celebrateTimer, maxM, tr);
      }

      if (paused) {
        ctx.fillStyle = "rgba(6, 9, 19, 0.82)";
        ctx.beginPath();
        ctx.roundRect(this.safeCenter - 190, 680, 380, 74, 20);
        ctx.fill();
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = "#fbbf24";
        ctx.font = "900 30px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tr.paused, this.safeCenter, 717);
      }

      if (config.show_safe_zone) this._renderSafeZoneGuide(ctx);
    }

    _renderThroneCard(ctx, x, y, w, h, title, emptyLabel, entry, accent, bg, avatars, isNemesis) {
      ctx.save();
      if (isNemesis && this.thronePulse > 0) {
        ctx.translate(x + w / 2, y + h / 2);
        const s = 1 + Math.sin(this.thronePulse * 20) * 0.04;
        ctx.scale(s, s);
        ctx.translate(-(x + w / 2), -(y + h / 2));
      }
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 16);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.stroke();

      const bmp = entry && avatars ? avatars.get(entry.avatar_url, entry.username) : null;
      if (bmp) {
        ctx.drawImage(bmp, x + 10, y + 14, 48, 48);
      } else {
        ctx.fillStyle = "rgba(255,255,255,0.12)";
        ctx.beginPath();
        ctx.arc(x + 34, y + 38, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.font = "22px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(isNemesis ? "🌹" : "🍩", x + 34, y + 39);
      }

      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = accent;
      ctx.font = "900 13px Segoe UI, sans-serif";
      ctx.fillText(title, x + 64, y + 25);

      ctx.fillStyle = "#ffffff";
      ctx.font = entry ? "900 18px Segoe UI, sans-serif" : "900 15px Segoe UI, sans-serif";
      const mainTxt = entry ? graphemeTruncate(entry.nickname || entry.username, 11) : emptyLabel;
      ctx.fillText(mainTxt, x + 64, y + 48, w - 74);

      if (entry && entry.total_coins > 0) {
        ctx.fillStyle = "#fbbf24";
        ctx.font = "800 14px Segoe UI, sans-serif";
        ctx.fillText(`${entry.total_coins} 🪙`, x + 66, y + 67);
      }
      ctx.restore();
    }

    _renderTeamClashBar(ctx, config, teamScores, tugRatio, topSab, topSav, avatars, elapsed) {
      const x = this.SAFE.left;
      const y = 374;
      const w = this.SAFE.right - this.SAFE.left;
      const h = 42;
      const tm = config.team_mode;

      let ratio = tugRatio;
      let leftLabel = "😈";
      let rightLabel = "🚀";
      let leftCol = "#ff3b7f";
      let rightCol = "#10b981";
      if (tm && tm.enabled) {
        const ls = (teamScores && teamScores.left) || 0;
        const rs = (teamScores && teamScores.right) || 0;
        ratio = ls + rs > 0 ? ls / (ls + rs) : 0.5;
        leftLabel = tm.left_label || "TEAM A";
        rightLabel = tm.right_label || "TEAM B";
        leftCol = tm.left_color || "#fbbf24";
        rightCol = tm.right_color || "#38bdf8";
      }

      const clashX = lerp(x + 120, x + w - 120, clamp(ratio, 0.1, 0.9));

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 14);
      ctx.clip();

      ctx.fillStyle = leftCol;
      ctx.fillRect(x, y, clashX - x, h);
      ctx.fillStyle = rightCol;
      ctx.fillRect(clashX, y, x + w - clashX, h);

      // Flowing clash chevrons
      ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
      const shift = (elapsed * 80) % 36;
      for (let lx = x - 36 + shift; lx < clashX - 10; lx += 36) {
        ctx.fillRect(lx, y, 8, h);
      }
      for (let rx = x + w + 36 - shift; rx > clashX + 10; rx -= 36) {
        ctx.fillRect(rx, y, 8, h);
      }
      ctx.restore();

      ctx.strokeStyle = "#050814";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 14);
      ctx.stroke();

      // Center spark + avatars
      if (!tm || !tm.enabled) {
        const bL = topSab && avatars ? avatars.get(topSab.avatar_url, topSab.username) : null;
        const bR = topSav && avatars ? avatars.get(topSav.avatar_url, topSav.username) : null;
        if (bL) ctx.drawImage(bL, clashX - 38, y + 4, 34, 34);
        if (bR) ctx.drawImage(bR, clashX + 4, y + 4, 34, 34);
      }
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(clashX, y + h / 2, 9 + Math.sin(elapsed * 18) * 2, 0, Math.PI * 2);
      ctx.fill();

      const pctL = Math.round(ratio * 100);
      const pctR = 100 - pctL;
      ctx.font = "900 17px Segoe UI, sans-serif";
      ctx.textBaseline = "middle";
      ctx.strokeStyle = "#050814";
      ctx.lineWidth = 4;

      ctx.textAlign = "left";
      const txtL = `${leftLabel} %${pctL}`;
      ctx.strokeText(txtL, x + 14, y + 21);
      ctx.fillStyle = "#ffffff";
      ctx.fillText(txtL, x + 14, y + 21);

      ctx.textAlign = "right";
      const txtR = `%${pctR} ${rightLabel}`;
      ctx.strokeText(txtR, x + w - 14, y + 21);
      ctx.fillText(txtR, x + w - 14, y + 21);
    }

    _renderAltitudeRuler(ctx, meters, highest, cp, maxM, cpInterval, lastFall) {
      const rx = 42;
      const topY = 510;
      const h = 710;
      const botY = topY + h;

      // Dark translucent pill backdrop so labels stay readable against daylight skies
      ctx.save();
      ctx.fillStyle = "rgba(8, 12, 26, 0.62)";
      ctx.beginPath();
      ctx.roundRect(24, topY - 14, 92, h + 28, 16);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const segH = h / 4;
      const colors = ["#fbbf24", "#38bdf8", "#00f0ff", "#ff6b35"];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = colors[i];
        ctx.globalAlpha = 0.72;
        ctx.fillRect(rx, topY + i * segH, 10, segH - 2);
      }
      ctx.globalAlpha = 1;

      const toY = (m) => botY - (clamp(m, 0, maxM) / maxM) * h;

      ctx.font = "800 13px Segoe UI, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      for (let cm = cpInterval; cm < maxM; cm += cpInterval) {
        const cy = toY(cm);
        ctx.fillStyle = cp >= cm ? "#10b981" : "#e2e8f0";
        ctx.fillRect(rx - 4, cy - 1, 16, 3);
        ctx.fillText(`${cm}m`, rx + 15, cy);
      }

      ctx.font = "800 12px Segoe UI, sans-serif";
      const hiY = highest > 5 ? toY(highest) : -999;
      if (highest > 5) {
        ctx.fillStyle = "#fbbf24";
        ctx.fillText(`🏁${Math.floor(highest)}`, rx + 15, hiY);
      }
      if (lastFall && lastFall.meters > 3) {
        let fallY = toY(lastFall.meters);
        if (Math.abs(fallY - hiY) < 16) fallY += 16;
        ctx.fillStyle = "#ff3b7f";
        ctx.fillText(`💀${Math.floor(lastFall.meters)}`, rx + 15, fallY);
      }

      const curY = toY(meters);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(rx - 12, curY);
      ctx.lineTo(rx + 4, curY - 8);
      ctx.lineTo(rx + 4, curY + 8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    _renderRaceStandings(ctx, standings) {
      const x = this.SAFE.right - 208;
      const y = 502;
      const w = 200;
      const h = 28 + standings.length * 26;
      ctx.save();
      ctx.fillStyle = "rgba(8, 12, 26, 0.72)";
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 14);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#fbbf24";
      ctx.font = "900 12px Segoe UI, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("🏁 YARIŞ SIRALAMASI", x + 12, y + 14);

      const medals = ["🥇", "🥈", "🥉"];
      for (let i = 0; i < standings.length && i < 3; i++) {
        const s = standings[i];
        const ry = y + 36 + i * 25;
        ctx.fillStyle = s.isEgo ? "#ff477e" : "#f8fafc";
        ctx.font = s.isEgo ? "900 13px Segoe UI, sans-serif" : "700 13px Segoe UI, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(`${medals[i]} ${graphemeTruncate(s.name, 10)}`, x + 10, ry, 130);
        ctx.textAlign = "right";
        ctx.fillStyle = s.isEgo ? "#fbbf24" : "#38bdf8";
        ctx.fillText(`${Math.floor(s.meters)}m`, x + w - 10, ry);
      }
      ctx.restore();
    }

    _renderCelebrateOverlay(ctx, towerLevel, saboteurs, saviors, timer, maxM, tr) {
      ctx.save();
      ctx.fillStyle = "rgba(8, 12, 26, 0.92)";
      ctx.beginPath();
      ctx.roundRect(this.SAFE.left + 30, 520, this.SAFE.right - this.SAFE.left - 60, 114, 24);
      ctx.fill();
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fbbf24";
      ctx.font = "900 38px Segoe UI, sans-serif";
      ctx.fillText(tr.victory.replace("{max}", maxM), this.safeCenter, 558);
      ctx.fillStyle = "#00f0ff";
      ctx.font = "800 22px Segoe UI, sans-serif";
      ctx.fillText(tr.nextTower.replace("{n}", towerLevel + 1).replace("{s}", Math.max(1, Math.ceil(timer))), this.safeCenter, 602);

      const mvpSab = saboteurs[0] ? `${graphemeTruncate(saboteurs[0].nickname, 11)} (${saboteurs[0].total_coins}🪙)` : "—";
      const mvpSav = saviors[0] ? `${graphemeTruncate(saviors[0].nickname, 11)} (${saviors[0].total_coins}🪙)` : "—";

      ctx.fillStyle = "rgba(10, 15, 32, 0.90)";
      ctx.beginPath();
      ctx.roundRect(this.SAFE.left + 16, 654, 250, 80, 16);
      ctx.fill();
      ctx.strokeStyle = "#ff3b7f";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = "#ff3b7f";
      ctx.font = "800 15px Segoe UI, sans-serif";
      ctx.fillText(tr.mvpSab, this.SAFE.left + 141, 680);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 17px Segoe UI, sans-serif";
      ctx.fillText(mvpSab, this.SAFE.left + 141, 712);

      ctx.fillStyle = "rgba(10, 15, 32, 0.90)";
      ctx.beginPath();
      ctx.roundRect(this.SAFE.right - 266, 654, 250, 80, 16);
      ctx.fill();
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = "#10b981";
      ctx.font = "800 15px Segoe UI, sans-serif";
      ctx.fillText(tr.mvpSav, this.SAFE.right - 141, 680);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 17px Segoe UI, sans-serif";
      ctx.fillText(mvpSav, this.SAFE.right - 141, 712);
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
