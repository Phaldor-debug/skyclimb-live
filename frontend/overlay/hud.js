/**
 * SkyClimb V7 Broadcast HUDRenderer:
 * - Pre-baked glassmorphism chrome cache (zero per-frame shadowBlur overhead)
 * - Ultra-clean <=20% permanent footprint leaving >75% unobstructed 3D stadium view inside TikTok SAFE (36..888 x 215..1320)
 * - Circular golden-ring Leader PFP + Top-10 PFP Leaderboard + 6s CTA/Winners Rotator + AI Turkish Commentator Ticker
 */
(function () {
  const { clamp, graphemeTruncate } = window.SkyClimbUtils;
  const { getStrings } = window.SkyClimbI18n;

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
      this._chromeCache = new Map();
      this._lastHasCommentator = true;
    }

    reset() {
      this.bannerQueue.length = 0;
      this.activeBanner = null;
      this.commentBlocks.length = 0;
      this.commentCooldowns.clear();
    }

    pushBanner(title, sub, avatarUrl, seed, color, duration = 2.4, priority = 1) {
      const item = { title, sub, avatarUrl, seed: seed || 'user', color, timer: duration, maxTimer: duration, priority };
      if (!this.activeBanner || priority > this.activeBanner.priority) {
        this.activeBanner = item;
        return;
      }
      if (this.bannerQueue.length < 4) this.bannerQueue.push(item);
    }

    addComment(ev, config, elapsed) {
      const cooldown = config.comment_cooldown_sec || 6;
      const prev = this.commentCooldowns.get(ev.user_id) || -999;
      if (elapsed - prev < cooldown) return;
      this.commentCooldowns.set(ev.user_id, elapsed);
      if (this.commentCooldowns.size > 300) {
        this.commentCooldowns.delete(this.commentCooldowns.keys().next().value);
      }
      if (this.commentBlocks.length >= 1) this.commentBlocks.shift();
      this.commentBlocks.push({
        nickname: graphemeTruncate(ev.nickname || ev.username || 'İzleyici', 12),
        text: graphemeTruncate(ev.comment_text || '', 26),
        avatarUrl: ev.avatar_url,
        seed: ev.username || 'chat',
        life: 3.4,
      });
    }

    update(rawDt) {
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

    _getChromePanel(w, h, radius, accent = '#fbbf24') {
      const key = `${w}_${h}_${radius}_${accent}`;
      const hit = this._chromeCache.get(key);
      if (hit) {
        this._chromeCache.delete(key);
        this._chromeCache.set(key, hit);
        return hit;
      }

      const pad = 16;
      const c = document.createElement('canvas');
      c.width = w + pad * 2;
      c.height = h + pad * 2;
      const g = c.getContext('2d');

      // Base translucent broadcast slate gradient + baked soft shadow
      g.save();
      g.shadowColor = 'rgba(2, 6, 23, 0.55)';
      g.shadowBlur = 14;
      g.shadowOffsetY = 4;
      const bg = g.createLinearGradient(0, pad, 0, pad + h);
      bg.addColorStop(0, 'rgba(22, 30, 58, 0.78)');
      bg.addColorStop(1, 'rgba(8, 12, 26, 0.86)');
      g.fillStyle = bg;
      g.beginPath();
      g.roundRect(pad, pad, w, h, radius);
      g.fill();
      g.restore();

      // Top 40% glass sheen
      g.save();
      g.beginPath();
      g.roundRect(pad, pad, w, h, radius);
      g.clip();
      const sheen = g.createLinearGradient(0, pad, 0, pad + h * 0.42);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
      sheen.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
      g.fillStyle = sheen;
      g.fillRect(pad, pad, w, h * 0.42);
      g.restore();

      // Accent gradient border
      const bGrad = g.createLinearGradient(pad, pad, pad + w, pad + h);
      bGrad.addColorStop(0, accent);
      bGrad.addColorStop(1, 'rgba(255, 255, 255, 0.18)');
      g.strokeStyle = bGrad;
      g.lineWidth = 1.6;
      g.beginPath();
      g.roundRect(pad, pad, w, h, radius);
      g.stroke();

      // Crisp 1px top specular highlight
      g.strokeStyle = 'rgba(255, 255, 255, 0.42)';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(pad + radius, pad + 1);
      g.lineTo(pad + w - radius, pad + 1);
      g.stroke();

      if (this._chromeCache.size > 24) {
        this._chromeCache.delete(this._chromeCache.keys().next().value);
      }
      this._chromeCache.set(key, c);
      return c;
    }

    _blitChrome(ctx, x, y, w, h, radius, accent) {
      const img = this._getChromePanel(w, h, radius, accent);
      ctx.drawImage(img, x - 16, y - 16);
    }

    getOccupiedRects() {
      const rects = [
        { x: 36, y: 215, w: 852, h: 72 }, // Unified Top Bar
        { x: 36, y: 293, w: 508, h: 30 }, // CTA / Winners Rotator
        { x: 684, y: 335, w: 204, h: this.activeBanner ? 150 : 268 }, // Top-10 (Top-5 when banner active)
        { x: 36, y: 335, w: 22, h: 420 }, // Ruler
      ];
      if (this.activeBanner) rects.push({ x: 66, y: 335, w: 560, h: 56 });
      if (this.commentBlocks.length > 0) rects.push({ x: 66, y: 1196, w: 380, h: 40 });
      if (this._lastHasCommentator) rects.push({ x: 36, y: 1260, w: 852, h: 54 });
      return rects;
    }

    getHudCoverageRatio() {
      const safeArea = (this.SAFE.right - this.SAFE.left) * (this.SAFE.bottom - this.SAFE.top);
      const rects = this.getOccupiedRects();
      let sum = 0;
      for (let i = 0; i < rects.length; i++) sum += rects[i].w * rects[i].h;
      return safeArea > 0 ? sum / safeArea : 0;
    }

    render(ctx, state, avatars) {
      const {
        meters,
        checkpointMeters,
        towerLevel,
        config,
        biomeState,
        crowdCount = 100,
        winners = [],
        raceStandings = [],
        runnerUpMeters = 0,
        leader = null,
        winner = null,
        commentator = null,
        climberState,
        celebrateTimer,
        paused,
        isSimulation,
        elapsed,
      } = state;

      const tr = getStrings(config.language || 'tr');
      const maxM = config.tower_height_meters || 450;
      const accent = biomeState.accent || '#fbbf24';
      this._lastHasCommentator = Boolean(commentator && commentator.enabled);

      // 1. UNIFIED BROADCAST TOP BAR (36..888 x 215..287 = 72px tall)
      this._renderUnifiedTopBar(ctx, towerLevel, leader, meters, runnerUpMeters, maxM, checkpointMeters, config.checkpoint_interval || 90, crowdCount, winners, accent, tr, avatars);

      // 2. SMOOTH 6s ROTATOR PILL: CTA vs WINNERS HALL OF FAME (36..520 x 293..323)
      this._renderCtaWinnersRotator(ctx, config, winners, tr, elapsed, accent);

      // 3. COMPACT LEFT COURSE PROGRESS RULER (36..58 x 335..755)
      this._renderCourseRuler(ctx, meters, checkpointMeters, maxM, config.checkpoint_interval || 90, raceStandings);

      // 4. COMPACT TOP-10 (OR TOP-5 DURING EVENT BANNER) WITH CIRCULAR PFPs (684..888 x 335..601)
      if (Array.isArray(raceStandings) && raceStandings.length > 0) {
        const limit = this.activeBanner ? 5 : 10;
        this._renderTop10Board(ctx, raceStandings, limit, avatars);
      }

      // 5. PRIORITY EVENT BANNER (66..626 x 335..391 — NEVER touches Top-5!)
      if (this.activeBanner) {
        const b = this.activeBanner;
        ctx.save();
        ctx.globalAlpha = clamp(b.timer * 2.5, 0, 0.96);
        this._blitChrome(ctx, 66, 335, 560, 56, 14, b.color);

        const bmp = avatars ? avatars.get(b.avatarUrl, b.seed) : null;
        if (bmp) {
          ctx.drawImage(bmp, 76, 342, 42, 42);
        }
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(97, 363, 21, 0, Math.PI * 2);
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 18px Segoe UI, sans-serif';
        ctx.fillText(graphemeTruncate(b.title, 28), 128, 357, 482);
        ctx.fillStyle = b.color;
        ctx.font = '800 14px Segoe UI, sans-serif';
        ctx.fillText(graphemeTruncate(b.sub, 40), 128, 378, 482);
        ctx.restore();
      }

      // 6. COMPACT VIEWER CHAT TOAST (66..446 x 1196..1236)
      for (let i = 0; i < this.commentBlocks.length; i++) {
        const cb = this.commentBlocks[i];
        ctx.save();
        ctx.globalAlpha = clamp(cb.life, 0, 1);
        this._blitChrome(ctx, 66, 1196, 380, 40, 12, '#38bdf8');
        const bmp = avatars ? avatars.get(cb.avatarUrl, cb.seed) : null;
        if (bmp) ctx.drawImage(bmp, 73, 1201, 30, 30);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = '#38bdf8';
        ctx.font = '800 12px Segoe UI, sans-serif';
        ctx.fillText(cb.nickname, 111, 1213);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 14px Segoe UI, sans-serif';
        ctx.fillText(cb.text, 111, 1229, 326);
        ctx.restore();
      }

      // 7. AI TURKISH COMMENTATOR BROADCAST TICKER (36..888 x 1260..1314)
      if (this._lastHasCommentator) {
        this._renderCommentatorTicker(ctx, commentator, elapsed);
      }

      // 8. Honest Simulation Watermark (safely inside broadcast SAFE zone next to CTA pill)
      if (isSimulation) {
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
        ctx.beginPath();
        ctx.roundRect(550, 295, 126, 26, 13);
        ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.font = '800 12px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tr.simWatermark, 613, 308, 118);
        ctx.restore();
      }

      // 9. WINNER PODIUM CELEBRATION OVERLAY
      if (climberState === 'CELEBRATE') {
        this._renderCelebrateOverlay(ctx, towerLevel, winner, winners, raceStandings, celebrateTimer, maxM, tr, avatars);
      }

      if (paused) {
        this._blitChrome(ctx, this.safeCenter - 180, 680, 360, 68, 18, '#fbbf24');
        ctx.fillStyle = '#fbbf24';
        ctx.font = '900 28px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tr.paused, this.safeCenter, 714);
      }

      if (config.show_safe_zone) this._renderSafeZoneGuide(ctx);
    }

    _renderUnifiedTopBar(ctx, towerLevel, leader, meters, runnerUpMeters, maxM, cpM, cpInterval, crowdCount, winners, accent, tr, avatars) {
      const x = 36;
      const y = 215;
      const w = 852;
      const h = 72;
      this._blitChrome(ctx, x, y, w, h, 16, accent);

      // Left Race Pill (44..138)
      const pillGrad = ctx.createLinearGradient(44, 224, 138, 278);
      pillGrad.addColorStop(0, '#fbbf24');
      pillGrad.addColorStop(1, '#f59e0b');
      ctx.fillStyle = pillGrad;
      ctx.beginPath();
      ctx.roundRect(44, 224, 94, 54, 12);
      ctx.fill();
      ctx.fillStyle = '#050814';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 13px Segoe UI, sans-serif';
      ctx.fillText(`${tr.tower} #${towerLevel}`, 91, 240, 86);
      ctx.font = '800 12px Segoe UI, sans-serif';
      ctx.fillText(`👥 ${crowdCount} KOŞUCU`, 91, 261, 86);

      // Leader Circular PFP (center 178, 251, r=27) with metallic gold ring
      const cx = 176;
      const cy = 251;
      const bmp = leader && avatars ? avatars.get(leader.avatarUrl, leader.nickname || leader.username) : null;
      if (bmp) {
        ctx.drawImage(bmp, cx - 25, cy - 25, 50, 50);
      } else {
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(cx, cy, 25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.font = '22px Segoe UI, sans-serif';
        ctx.fillText('👑', cx, cy + 1);
      }
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.stroke();

      // Leader Name & Lead Gap
      const leaderName = leader ? graphemeTruncate(leader.nickname, 15) : 'Bekleniyor...';
      const lKey = leader ? (leader.userId || leader.username || leader.nickname || '').toLowerCase() : '';
      const wRec = lKey && Array.isArray(winners)
        ? winners.find((wi) => (wi.user_id || wi.username || wi.nickname || '').toLowerCase() === lKey)
        : null;
      const winCount = wRec ? wRec.wins || 0 : 0;
      const gap = Math.max(0, meters - runnerUpMeters);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 24px Segoe UI, sans-serif';
      ctx.fillText(leaderName, 214, 248, 360);

      ctx.font = '800 13px Segoe UI, sans-serif';
      ctx.fillStyle = '#fbbf24';
      const subParts = [winCount > 0 ? `👑 LİDER • ${winCount}x ŞAMPİYON` : '👑 ANLIK 1. SIRA'];
      subParts.push(`+${gap.toFixed(1)}m ÖNDE`);
      if (leader && leader.coinsSpent > 0) subParts.push(`${leader.coinsSpent}🪙`);
      ctx.fillText(subParts.join('  •  '), 214, 270, 440);

      // Right-aligned Odometer + Thin Progress Bar with Checkpoint ticks
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 27px Segoe UI, sans-serif';
      ctx.fillText(`${Math.floor(meters)}m`, 872, 249);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 13px Segoe UI, sans-serif';
      ctx.fillText(`/ ${maxM}m`, 872, 265);

      const barX = 684;
      const barY = 272;
      const barW = 188;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW, 6, 3);
      ctx.fill();
      const fillW = Math.max(4, clamp(meters / maxM, 0, 1) * barW);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.roundRect(barX, barY, fillW, 6, 3);
      ctx.fill();
      for (let cm = cpInterval; cm < maxM; cm += cpInterval) {
        const tx = barX + (cm / maxM) * barW;
        ctx.fillStyle = cpM >= cm ? '#10b981' : '#ffffff';
        ctx.fillRect(tx - 1, barY - 2, 2, 10);
      }
    }

    _renderCtaWinnersRotator(ctx, config, winners, tr, elapsed, accent) {
      const x = 36;
      const y = 293;
      const w = 508;
      const h = 30;
      this._blitChrome(ctx, x, y, w, h, 10, accent);

      const phase = Math.floor(elapsed / 5.0) % (Array.isArray(winners) && winners.length > 0 ? 3 : 2);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      if (phase === 2 && Array.isArray(winners) && winners.length > 0) {
        ctx.fillStyle = '#fbbf24';
        ctx.font = '900 12px Segoe UI, sans-serif';
        ctx.fillText('🏆 ŞAMPİYONLAR:', x + 12, y + 15);
        const listStr = winners
          .slice(0, 3)
          .map((item) => `${graphemeTruncate(item.nickname || item.username, 10)} (${item.wins}x)`)
          .join(' • ');
        ctx.fillStyle = '#f8fafc';
        ctx.font = '800 12px Segoe UI, sans-serif';
        ctx.fillText(listStr, x + 130, y + 15, w - 142);
      } else {
        const defaultTxt = phase === 1 && tr.chatCta ? tr.chatCta : tr.defaultCta;
        const ctaStr = ((config.cta_text && phase === 1 ? config.cta_text : defaultTxt) || tr.defaultCta).trim();
        ctx.fillStyle = phase === 0 ? '#fde68a' : '#e2e8f0';
        ctx.font = '800 13px Segoe UI, sans-serif';
        ctx.fillText(graphemeTruncate(ctaStr, 72), x + 12, y + 15, w - 24);
      }
    }

    _renderTop10Board(ctx, standings, limit, avatars) {
      const w = 204;
      const x = 684;
      const y = 335;
      const rowH = 24;
      const count = Math.min(limit, standings.length);
      const h = 28 + count * rowH;

      this._blitChrome(ctx, x, y, w, h, 13, '#fbbf24');

      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 12px Segoe UI, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`🏁 İLK ${count}`, x + 10, y + 14);

      for (let i = 0; i < count; i++) {
        const s = standings[i];
        const ry = y + 36 + i * rowH;
        const isFirst = i === 0;
        ctx.save();
        if (i >= 5) ctx.globalAlpha = 0.78;

        if (s.isReal || isFirst) {
          ctx.fillStyle = isFirst ? 'rgba(251, 191, 36, 0.16)' : 'rgba(34, 211, 238, 0.12)';
          ctx.beginPath();
          ctx.roundRect(x + 5, ry - 10, w - 10, 20, 5);
          ctx.fill();
        }

        // Circular PFP for Top-3 & real viewers, color dot for bots
        const showPfp = (i < 3 || s.isReal) && avatars;
        const bmp = showPfp ? avatars.get(s.avatarUrl, s.nickname || s.username) : null;
        if (bmp) {
          ctx.drawImage(bmp, x + 8, ry - 9, 18, 18);
        } else {
          ctx.fillStyle = s.color || '#38bdf8';
          ctx.beginPath();
          ctx.arc(x + 16, ry, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.textAlign = 'left';
        ctx.fillStyle = isFirst ? '#fbbf24' : '#94a3b8';
        ctx.font = '900 11px Segoe UI, sans-serif';
        ctx.fillText(`${s.rank}`, x + 28, ry, 18);

        const arrow = s.rankDelta > 0 ? '▲' : '';
        ctx.fillStyle = isFirst ? '#fde047' : s.isReal ? '#22d3ee' : '#f1f5f9';
        ctx.font = s.isReal || isFirst ? '800 11px Segoe UI, sans-serif' : '700 11px Segoe UI, sans-serif';
        ctx.fillText(`${arrow}${graphemeTruncate(s.nickname, 9)}`, x + 48, ry, s.coinsSpent > 0 ? 64 : 104);

        if (s.coinsSpent > 0) {
          const cTxt = s.coinsSpent >= 1000 ? `${(s.coinsSpent / 1000).toFixed(1)}k🪙` : `${s.coinsSpent}🪙`;
          ctx.fillStyle = '#fbbf24';
          ctx.font = '800 10px Segoe UI, sans-serif';
          ctx.textAlign = 'right';
          ctx.fillText(cTxt, x + w - 48, ry, 40);
        }

        ctx.textAlign = 'right';
        ctx.fillStyle = isFirst ? '#fbbf24' : '#38bdf8';
        ctx.font = '900 11px Segoe UI, sans-serif';
        ctx.fillText(`${Math.floor(s.meters)}m`, x + w - 8, ry, 38);
        ctx.restore();
      }
    }

    _renderCourseRuler(ctx, meters, cp, maxM, cpInterval, standings) {
      const x = 36;
      const topY = 335;
      const h = 420;
      const botY = topY + h;

      ctx.save();
      ctx.fillStyle = 'rgba(8, 12, 26, 0.62)';
      ctx.beginPath();
      ctx.roundRect(x, topY, 22, h, 10);
      ctx.fill();

      const segH = (h - 16) / 4;
      const colors = ['#eab308', '#f97316', '#22d3ee', '#fbbf24'];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = colors[i];
        ctx.globalAlpha = 0.78;
        ctx.fillRect(x + 8, topY + 8 + i * segH, 6, segH - 2);
      }
      ctx.globalAlpha = 1;

      const toY = (m) => botY - 8 - (clamp(m, 0, maxM) / maxM) * (h - 16);
      for (let cm = cpInterval; cm < maxM; cm += cpInterval) {
        const cy = toY(cm);
        ctx.fillStyle = cp >= cm ? '#10b981' : '#e2e8f0';
        ctx.fillRect(x + 5, cy - 1, 12, 2);
      }

      for (let i = Math.min(9, standings.length - 1); i >= 1; i--) {
        ctx.fillStyle = standings[i].isReal ? '#22d3ee' : 'rgba(255,255,255,0.65)';
        ctx.beginPath();
        ctx.arc(x + 11, toY(standings[i].meters), 3, 0, Math.PI * 2);
        ctx.fill();
      }

      const curY = toY(meters);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(x + 1, curY);
      ctx.lineTo(x + 11, curY - 6);
      ctx.lineTo(x + 11, curY + 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    _renderCommentatorTicker(ctx, commentator, elapsed) {
      const x = 36;
      const y = 1260;
      const w = 852;
      const h = 54;

      this._blitChrome(ctx, x, y, w, h, 14, commentator.isSpeaking ? '#22d3ee' : '#38bdf8');

      ctx.save();
      ctx.fillStyle = 'rgba(34, 211, 238, 0.16)';
      ctx.beginPath();
      ctx.roundRect(x + 6, y + 6, 122, 42, 10);
      ctx.fill();

      ctx.fillStyle = '#22d3ee';
      ctx.font = '900 12px Segoe UI, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('🎙️ SPİKER', x + 14, y + 18);

      for (let b = 0; b < 5; b++) {
        const amp = commentator.isSpeaking ? 3 + Math.abs(Math.sin(elapsed * 16 + b * 1.4)) * 10 : 3;
        ctx.fillStyle = b % 2 === 0 ? '#22d3ee' : '#fbbf24';
        ctx.fillRect(x + 80 + b * 7, y + 24 - amp * 0.5, 4, amp);
      }

      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 10px Segoe UI, sans-serif';
      ctx.fillText(graphemeTruncate(commentator.tag || 'CANLI', 16), x + 14, y + 36);

      const txt = commentator.activeText || '';
      const words = txt.split(' ');
      let line1 = '';
      let line2 = '';
      for (let i = 0; i < words.length; i++) {
        if ((line1 + ' ' + words[i]).trim().length <= 60 && line2 === '') {
          line1 = (line1 + ' ' + words[i]).trim();
        } else {
          line2 = (line2 + ' ' + words[i]).trim();
        }
      }

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 17px Segoe UI, sans-serif';
      if (line2) {
        ctx.fillText(line1, x + 140, y + 19, w - 154);
        ctx.fillText(graphemeTruncate(line2, 64), x + 140, y + 39, w - 154);
      } else {
        ctx.fillText(line1, x + 140, y + 27, w - 154);
      }
      ctx.restore();
    }

    _renderCelebrateOverlay(ctx, towerLevel, winner, winners, standings, timer, maxM, tr, avatars) {
      const boxX = 76;
      const boxY = 440;
      const boxW = 580;
      const boxH = 196;
      this._blitChrome(ctx, boxX, boxY, boxW, boxH, 22, '#fbbf24');

      ctx.save();
      const wName = winner ? winner.nickname : standings[0] ? standings[0].nickname : 'ŞAMPİYON';
      const wKey = winner ? (winner.userId || winner.username || winner.nickname || '').toLowerCase() : '';
      const wRec = winners && wKey ? winners.find((wi) => (wi.user_id || wi.username || wi.nickname || '').toLowerCase() === wKey) : null;
      const totalWins = wRec ? wRec.wins || 1 : 1;

      const cx = boxX + boxW / 2;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 22px Segoe UI, sans-serif';
      ctx.fillText(`🏆 YARIŞ #${towerLevel} KAZANANI (${maxM}m) 🏆`, cx, boxY + 34);

      const bmp = winner && avatars ? avatars.get(winner.avatarUrl, wName) : null;
      if (bmp) ctx.drawImage(bmp, boxX + 26, boxY + 62, 58, 58);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 32px Segoe UI, sans-serif';
      ctx.fillText(graphemeTruncate(wName, 16), cx + 12, boxY + 86, boxW - 124);

      ctx.fillStyle = '#22d3ee';
      ctx.font = '900 17px Segoe UI, sans-serif';
      ctx.fillText(
        `Toplam Galibiyet: ${totalWins}x 🏆  •  ${tr.nextTower.replace('{n}', towerLevel + 1).replace('{s}', Math.max(1, Math.ceil(timer)))}`,
        cx,
        boxY + 132
      );

      const p2 = standings[1] ? `🥈 ${graphemeTruncate(standings[1].nickname, 12)} (${Math.floor(standings[1].meters)}m)` : '';
      const p3 = standings[2] ? `🥉 ${graphemeTruncate(standings[2].nickname, 12)} (${Math.floor(standings[2].meters)}m)` : '';
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '800 14px Segoe UI, sans-serif';
      ctx.fillText([p2, p3].filter(Boolean).join('   |   '), cx, boxY + 168, boxW - 36);
      ctx.restore();
    }

    _renderSafeZoneGuide(ctx) {
      ctx.save();
      ctx.fillStyle = 'rgba(239, 68, 68, 0.28)';
      ctx.fillRect(0, 0, this.W, this.SAFE.top);
      ctx.fillRect(0, this.SAFE.bottom, this.W, this.H - this.SAFE.bottom);
      ctx.fillRect(this.SAFE.right, this.SAFE.top, this.W - this.SAFE.right, this.SAFE.bottom - this.SAFE.top);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 4;
      ctx.setLineDash([12, 8]);
      ctx.strokeRect(this.SAFE.left, this.SAFE.top, this.SAFE.right - this.SAFE.left, this.SAFE.bottom - this.SAFE.top);
      ctx.setLineDash([]);
      ctx.fillStyle = '#fecaca';
      ctx.font = '900 26px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TIKTOK ÜST BAR ALANI', this.W / 2, 115);
      ctx.fillText('TIKTOK CANLI SOHBET ALANI (ALT %30)', this.W / 2, 1600);
      ctx.restore();
    }
  }

  window.SkyClimbHUD = HUDRenderer;
})();
