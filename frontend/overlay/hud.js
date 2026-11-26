/**
 * SkyClimb V6 HUDRenderer:
 * - TikTok 9:16 Safe Zone (x: 36..888, y: 215..1320)
 * - Top Bar: Race #N + Join/Coin CTA + Crowd Counter Pill (100+ Racers)
 * - #1 Leader Spotlight Card (Avatar, Bold Name, Win Count, Lead Gap, Coins)
 * - Winners Hall of Fame Strip (All-Time Race Winners & Trophy Counts)
 * - Live Top-10 Leaderboard Panel (Right column, real-time #1..#10 rank + coins + meters)
 * - AI Turkish Sports Commentator Broadcast Ticker (Bottom safe strip with animated waveform)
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
        text: graphemeTruncate(ev.comment_text || '', 28),
        avatarUrl: ev.avatar_url,
        seed: ev.username || 'chat',
        life: 3.6,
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
      const safeW = this.SAFE.right - this.SAFE.left;

      // 1. Top CTA Legend Strip + Live Crowd Counter (y: 215..253)
      ctx.fillStyle = 'rgba(8, 12, 26, 0.90)';
      ctx.beginPath();
      ctx.roundRect(this.SAFE.left, 215, safeW, 38, 12);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(this.SAFE.left + 5, 220, 108, 28, 9);
      ctx.fill();
      ctx.fillStyle = '#060914';
      ctx.font = '900 16px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${tr.tower} #${towerLevel}`, this.SAFE.left + 59, 234);

      const ctaStr = (config.cta_text || tr.defaultCta).trim();
      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 16px Segoe UI, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(graphemeTruncate(ctaStr, 42), this.SAFE.left + 122, 234, safeW - 252);

      // Crowd badge on right of Top Strip
      ctx.fillStyle = 'rgba(34, 211, 238, 0.18)';
      ctx.beginPath();
      ctx.roundRect(this.SAFE.right - 122, 220, 117, 28, 9);
      ctx.fill();
      ctx.fillStyle = '#22d3ee';
      ctx.font = '900 14px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`👥 ${crowdCount} KOŞUCU`, this.SAFE.right - 64, 234);

      // 2. #1 LEADER SPOTLIGHT CARD (y: 259..325)
      this._renderLeaderSpotlight(ctx, leader, meters, runnerUpMeters, maxM, winners, tr, avatars, elapsed);

      // 3. WINNERS HALL OF FAME STRIP (y: 331..362)
      this._renderWinnersBar(ctx, winners);

      // 4. LEFT COURSE PROGRESS RULER (x: 36..68, y: 372..830)
      this._renderCourseRuler(ctx, meters, checkpointMeters, maxM, config.checkpoint_interval || 90, raceStandings);

      // 5. LIVE TOP-10 LEADERBOARD PANEL (x: 644..888, y: 372..694)
      if (Array.isArray(raceStandings) && raceStandings.length > 0) {
        this._renderTop10Board(ctx, raceStandings);
      }

      // 6. CENTER-LEFT PRIORITY EVENT BANNER (x: 78..634, y: 372..438 — NEVER overlaps Top-10!)
      if (this.activeBanner) {
        const b = this.activeBanner;
        ctx.save();
        ctx.globalAlpha = clamp(b.timer * 2.5, 0, 0.94);
        ctx.fillStyle = 'rgba(9, 14, 30, 0.94)';
        ctx.beginPath();
        ctx.roundRect(78, 372, 554, 64, 16);
        ctx.fill();
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 3;
        ctx.stroke();

        const bmp = avatars ? avatars.get(b.avatarUrl, b.seed) : null;
        if (bmp) ctx.drawImage(bmp, 90, 381, 46, 46);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 19px Segoe UI, sans-serif';
        ctx.fillText(graphemeTruncate(b.title, 28), 146, 396, 474);
        ctx.fillStyle = b.color;
        ctx.font = '800 15px Segoe UI, sans-serif';
        ctx.fillText(graphemeTruncate(b.sub, 38), 146, 420, 474);
        ctx.restore();
      }

      // 7. COMPACT VIEWER CHAT BUBBLE (x: 78..580, y: 1172..1224 — cleanly above Commentator!)
      for (let i = 0; i < this.commentBlocks.length; i++) {
        const cb = this.commentBlocks[i];
        const cy = 1176;
        ctx.save();
        ctx.globalAlpha = clamp(cb.life, 0, 1);
        ctx.fillStyle = 'rgba(10, 16, 34, 0.88)';
        ctx.beginPath();
        ctx.roundRect(78, cy, 430, 46, 13);
        ctx.fill();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
        ctx.lineWidth = 2;
        ctx.stroke();

        const bmp = avatars ? avatars.get(cb.avatarUrl, cb.seed) : null;
        if (bmp) ctx.drawImage(bmp, 86, cy + 5, 36, 36);

        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = '#38bdf8';
        ctx.font = '800 13px Segoe UI, sans-serif';
        ctx.fillText(cb.nickname, 130, cy + 18);
        ctx.fillStyle = '#f1f5f9';
        ctx.font = '700 15px Segoe UI, sans-serif';
        ctx.fillText(cb.text, 130, cy + 37, 366);
        ctx.restore();
      }

      // 8. AI SPORTS COMMENTATOR BROADCAST TICKER (x: 36..888, y: 1236..1314)
      if (commentator && commentator.enabled) {
        this._renderCommentatorTicker(ctx, commentator, elapsed);
      }

      // 9. Honest Simulation Watermark
      if (isSimulation) {
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
        ctx.beginPath();
        ctx.roundRect(this.SAFE.left, 178, 152, 28, 14);
        ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.font = '800 13px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tr.simWatermark, this.SAFE.left + 76, 192);
        ctx.restore();
      }

      // 10. WINNER PODIUM CELEBRATION OVERLAY
      if (climberState === 'CELEBRATE') {
        this._renderCelebrateOverlay(ctx, towerLevel, winner, winners, raceStandings, celebrateTimer, maxM, tr, avatars);
      }

      if (paused) {
        ctx.fillStyle = 'rgba(6, 9, 19, 0.82)';
        ctx.beginPath();
        ctx.roundRect(this.safeCenter - 190, 680, 380, 74, 20);
        ctx.fill();
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = '#fbbf24';
        ctx.font = '900 30px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tr.paused, this.safeCenter, 717);
      }

      if (config.show_safe_zone) this._renderSafeZoneGuide(ctx);
    }

    _renderLeaderSpotlight(ctx, leader, meters, runnerUpMeters, maxM, winners, tr, avatars, elapsed) {
      const x = this.SAFE.left;
      const y = 259;
      const w = this.SAFE.right - this.SAFE.left;
      const h = 66;

      ctx.save();
      const grad = ctx.createLinearGradient(x, y, x + w, y);
      grad.addColorStop(0, 'rgba(30, 27, 75, 0.94)');
      grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.94)');
      grad.addColorStop(1, 'rgba(69, 26, 3, 0.94)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 16);
      ctx.fill();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      const bmp = leader && avatars ? avatars.get(leader.avatarUrl, leader.nickname || leader.username) : null;
      if (bmp) {
        ctx.drawImage(bmp, x + 10, y + 8, 50, 50);
      } else {
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(x + 35, y + 33, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#050814';
        ctx.font = '24px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('👑', x + 35, y + 34);
      }

      const leaderName = leader ? graphemeTruncate(leader.nickname, 15) : 'Bekleniyor...';
      const lKey = leader ? (leader.userId || leader.username || leader.nickname || '').toLowerCase() : '';
      const wRec = lKey && Array.isArray(winners)
        ? winners.find((wi) => (wi.user_id || wi.username || wi.nickname || '').toLowerCase() === lKey)
        : null;
      const winCount = wRec ? wRec.wins || 0 : 0;

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 13px Segoe UI, sans-serif';
      ctx.fillText(winCount > 0 ? `👑 ANLIK LİDER • ${winCount}x ŞAMPİYON` : '👑 ANLIK 1. SIRA LİDERİ', x + 70, y + 23);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 26px Segoe UI, sans-serif';
      ctx.fillText(leaderName, x + 70, y + 53, 390);

      // Right side progress & lead gap
      const gap = Math.max(0, meters - runnerUpMeters);
      const pct = Math.min(100, Math.round((meters / maxM) * 100));
      const pulse = 1 + Math.sin(elapsed * 6) * 0.02;
      ctx.save();
      ctx.translate(x + w - 16, y + 27);
      ctx.scale(pulse, pulse);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 28px Segoe UI, sans-serif';
      ctx.fillText(`${Math.floor(meters)}m / ${maxM}m`, 0, 0);
      ctx.restore();

      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';
      ctx.font = '800 14px Segoe UI, sans-serif';
      ctx.fillStyle = '#38bdf8';
      const coinPart = leader && leader.coinsSpent > 0 ? ` • ${leader.coinsSpent}🪙` : '';
      ctx.fillText(`+${gap.toFixed(1)}m ÖNDE • %${pct}${coinPart}`, x + w - 16, y + 54);
      ctx.restore();
    }

    _renderWinnersBar(ctx, winners) {
      const x = this.SAFE.left;
      const y = 331;
      const w = this.SAFE.right - this.SAFE.left;
      const h = 30;
      ctx.save();
      ctx.fillStyle = 'rgba(8, 12, 26, 0.84)';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 13px Segoe UI, sans-serif';
      ctx.fillText('🏆 KAZANANLAR:', x + 12, y + 15);

      ctx.font = '800 13px Segoe UI, sans-serif';
      ctx.fillStyle = '#f8fafc';
      if (!winners || winners.length === 0) {
        ctx.fillStyle = '#94a3b8';
        ctx.fillText('Henüz şampiyon yok — İlk 1. olan buraya yazılır!', x + 136, y + 15, w - 148);
      } else {
        const text = winners
          .slice(0, 4)
          .map((item) => `${graphemeTruncate(item.nickname || item.username, 11)} (${item.wins}x)`)
          .join('  •  ');
        ctx.fillText(text, x + 136, y + 15, w - 148);
      }
      ctx.restore();
    }

    _renderTop10Board(ctx, standings) {
      const w = 242;
      const x = this.SAFE.right - w;
      const y = 372;
      const rowH = 29;
      const h = 34 + standings.length * rowH;

      ctx.save();
      ctx.fillStyle = 'rgba(8, 12, 26, 0.80)';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 14);
      ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 13px Segoe UI, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('🏁 CANLI İLK 10', x + 12, y + 16);

      for (let i = 0; i < standings.length && i < 10; i++) {
        const s = standings[i];
        const ry = y + 40 + i * rowH;
        const isFirst = i === 0;

        if (s.isReal || isFirst) {
          ctx.fillStyle = isFirst ? 'rgba(251, 191, 36, 0.16)' : 'rgba(34, 211, 238, 0.12)';
          ctx.beginPath();
          ctx.roundRect(x + 6, ry - 12, w - 12, 24, 6);
          ctx.fill();
        }

        // Color swatch dot
        ctx.fillStyle = s.color || '#38bdf8';
        ctx.beginPath();
        ctx.arc(x + 15, ry, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Rank #
        ctx.textAlign = 'left';
        ctx.fillStyle = isFirst ? '#fbbf24' : '#94a3b8';
        ctx.font = '900 12px Segoe UI, sans-serif';
        ctx.fillText(`#${s.rank}`, x + 23, ry);

        // Name + climb arrow (reserve room when coin badge is shown)
        const arrow = s.rankDelta > 0 ? '▲' : '';
        ctx.fillStyle = isFirst ? '#fde047' : s.isReal ? '#22d3ee' : '#f1f5f9';
        ctx.font = s.isReal || isFirst ? '800 12px Segoe UI, sans-serif' : '700 12px Segoe UI, sans-serif';
        ctx.fillText(`${arrow}${graphemeTruncate(s.nickname, 10)}`, x + 50, ry, s.coinsSpent > 0 ? 80 : 126);

        // Coin badge if spent (compact formatting for 1000+)
        if (s.coinsSpent > 0) {
          const cTxt = s.coinsSpent >= 1000 ? `${(s.coinsSpent / 1000).toFixed(1)}k🪙` : `${s.coinsSpent}🪙`;
          ctx.fillStyle = '#fbbf24';
          ctx.font = '800 11px Segoe UI, sans-serif';
          ctx.textAlign = 'right';
          ctx.fillText(cTxt, x + w - 48, ry, 52);
        }

        // Live meters
        ctx.textAlign = 'right';
        ctx.fillStyle = isFirst ? '#fbbf24' : '#38bdf8';
        ctx.font = '900 12px Segoe UI, sans-serif';
        ctx.fillText(`${Math.floor(s.meters)}m`, x + w - 10, ry);
      }
      ctx.restore();
    }

    _renderCourseRuler(ctx, meters, cp, maxM, cpInterval, standings) {
      const rx = 48;
      const topY = 382;
      const h = 440;
      const botY = topY + h;

      ctx.save();
      ctx.fillStyle = 'rgba(8, 12, 26, 0.65)';
      ctx.beginPath();
      ctx.roundRect(36, topY - 10, 34, h + 20, 12);
      ctx.fill();

      const segH = h / 4;
      const colors = ['#eab308', '#22d3ee', '#f97316', '#fbbf24'];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = colors[i];
        ctx.globalAlpha = 0.78;
        ctx.fillRect(rx, topY + i * segH, 8, segH - 2);
      }
      ctx.globalAlpha = 1;

      const toY = (m) => botY - (clamp(m, 0, maxM) / maxM) * h;
      for (let cm = cpInterval; cm < maxM; cm += cpInterval) {
        const cy = toY(cm);
        ctx.fillStyle = cp >= cm ? '#10b981' : '#e2e8f0';
        ctx.fillRect(rx - 3, cy - 1, 14, 3);
      }

      // Draw pack dots from Top-10
      for (let i = Math.min(9, standings.length - 1); i >= 1; i--) {
        const s = standings[i];
        ctx.fillStyle = s.isReal ? '#22d3ee' : 'rgba(255,255,255,0.65)';
        ctx.beginPath();
        ctx.arc(rx + 4, toY(s.meters), 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Leader golden arrow
      const curY = toY(meters);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(rx - 9, curY);
      ctx.lineTo(rx + 4, curY - 7);
      ctx.lineTo(rx + 4, curY + 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    _renderCommentatorTicker(ctx, commentator, elapsed) {
      const x = this.SAFE.left;
      const y = 1236;
      const w = this.SAFE.right - this.SAFE.left;
      const h = 76;

      ctx.save();
      ctx.fillStyle = 'rgba(7, 11, 24, 0.92)';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 16);
      ctx.fill();
      ctx.strokeStyle = commentator.isSpeaking ? '#22d3ee' : 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Left Mic & Soundwave badge
      ctx.fillStyle = 'rgba(34, 211, 238, 0.16)';
      ctx.beginPath();
      ctx.roundRect(x + 8, y + 8, 128, 60, 12);
      ctx.fill();

      ctx.fillStyle = '#22d3ee';
      ctx.font = '900 13px Segoe UI, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('🎙️ YAPAY ZEKA', x + 16, y + 24);
      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 11px Segoe UI, sans-serif';
      ctx.fillText(graphemeTruncate(commentator.tag || 'SPİKER', 14), x + 16, y + 41);

      // Animated equalizer bars
      for (let b = 0; b < 5; b++) {
        const amp = commentator.isSpeaking ? 4 + Math.abs(Math.sin(elapsed * 16 + b * 1.4)) * 12 : 4;
        ctx.fillStyle = b % 2 === 0 ? '#22d3ee' : '#fbbf24';
        ctx.fillRect(x + 18 + b * 10, y + 60 - amp, 6, amp);
      }

      // Main Commentary Text (auto-wrapped into 2 readable lines)
      const txt = commentator.activeText || '';
      const words = txt.split(' ');
      let line1 = '';
      let line2 = '';
      for (let i = 0; i < words.length; i++) {
        if ((line1 + ' ' + words[i]).trim().length <= 54 && line2 === '') {
          line1 = (line1 + ' ' + words[i]).trim();
        } else {
          line2 = (line2 + ' ' + words[i]).trim();
        }
      }

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 19px Segoe UI, sans-serif';
      ctx.textAlign = 'left';
      if (line2) {
        ctx.fillText(line1, x + 148, y + 27, w - 164);
        ctx.fillText(graphemeTruncate(line2, 58), x + 148, y + 53, w - 164);
      } else {
        ctx.fillText(line1, x + 148, y + 38, w - 164);
      }
      ctx.restore();
    }

    _renderCelebrateOverlay(ctx, towerLevel, winner, winners, standings, timer, maxM, tr, avatars) {
      ctx.save();
      const boxX = 78;
      const boxW = 554;
      ctx.fillStyle = 'rgba(8, 12, 26, 0.94)';
      ctx.beginPath();
      ctx.roundRect(boxX, 452, boxW, 204, 22);
      ctx.fill();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 4;
      ctx.stroke();

      const wName = winner ? winner.nickname : standings[0] ? standings[0].nickname : 'ŞAMPİYON';
      const wKey = winner ? (winner.userId || winner.username || winner.nickname || '').toLowerCase() : '';
      const wRec = winners && wKey ? winners.find((wi) => (wi.user_id || wi.username || wi.nickname || '').toLowerCase() === wKey) : null;
      const totalWins = wRec ? wRec.wins || 1 : 1;

      const cx = boxX + boxW / 2;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 24px Segoe UI, sans-serif';
      ctx.fillText(`🏆 YARIŞ #${towerLevel} KAZANANI (${maxM}m) 🏆`, cx, 488);

      const bmp = winner && avatars ? avatars.get(winner.avatarUrl, wName) : null;
      if (bmp) ctx.drawImage(bmp, boxX + 24, 514, 58, 58);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 34px Segoe UI, sans-serif';
      ctx.fillText(graphemeTruncate(wName, 16), cx + 12, 540, boxW - 120);

      ctx.fillStyle = '#22d3ee';
      ctx.font = '900 18px Segoe UI, sans-serif';
      ctx.fillText(`Toplam Galibiyet: ${totalWins}x 🏆  •  ${tr.nextTower.replace('{n}', towerLevel + 1).replace('{s}', Math.max(1, Math.ceil(timer)))}`, cx, 586);

      // Mini Podium 2nd & 3rd
      const p2 = standings[1] ? `🥈 ${graphemeTruncate(standings[1].nickname, 12)} (${Math.floor(standings[1].meters)}m)` : '';
      const p3 = standings[2] ? `🥉 ${graphemeTruncate(standings[2].nickname, 12)} (${Math.floor(standings[2].meters)}m)` : '';
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '800 15px Segoe UI, sans-serif';
      ctx.fillText([p2, p3].filter(Boolean).join('   |   '), cx, 626, boxW - 36);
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
