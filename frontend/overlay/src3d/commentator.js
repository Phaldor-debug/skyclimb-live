/**
 * SkyClimb V6 AI Turkish Sports Commentator (Yapay Zeka Spiker)
 * - Priority event queue so lead changes, coin surges & finishers always take center stage
 * - Animated broadcast ticker state for HUD + optional Web Speech API tr-TR synthesis
 */

export class AICommentator {
  constructor(options = {}) {
    this.enabled = true;
    this.ttsEnabled = true;
    this.volume = 0.95;
    this.muted = false;
    this.forceMuted = Boolean(options.forceMuted);
    this._speakTimer = null;

    this.activeText = '🎙️ BÜYÜK PARKUR BAŞLADI! Yüzlerce yarışçı zirveye koşuyor!';
    this.activeTag = 'CANLI SPİKER';
    this.activeMood = 'hype';
    this.activeTimer = 4.5;
    this.maxTimer = 4.5;
    this.currentPriority = 0;

    this.queue = [];
    this.lastSpokenAt = -10;
    this.lastEventTimes = new Map();
    this._trVoice = null;
    this._voiceSearched = false;
  }

  setConfig(cfg = {}) {
    if (typeof cfg.commentator_enabled === 'boolean') this.enabled = cfg.commentator_enabled;
    if (typeof cfg.commentator_tts_enabled === 'boolean') this.ttsEnabled = cfg.commentator_tts_enabled;
    if (typeof cfg.commentator_volume === 'number') {
      this.volume = Math.max(0, Math.min(1, cfg.commentator_volume));
    }
    this.muted = Boolean(cfg.muted);
    if ((!this.enabled || !this.ttsEnabled || this.muted) && typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (_e) {}
    }
  }

  _pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  _canEnqueue(key, cooldownSec, elapsed) {
    const prev = this.lastEventTimes.get(key) ?? -999;
    if (elapsed - prev < cooldownSec) return false;
    this.lastEventTimes.set(key, elapsed);
    return true;
  }

  say(text, { priority = 1, mood = 'hype', tag = 'SPİKER', duration = 4.2, elapsed = 0 } = {}) {
    if (!this.enabled || !text) return false;
    const item = { text, priority, mood, tag, duration, createdAt: elapsed };

    if (priority >= 4 || this.activeTimer <= 0 || priority > this.currentPriority) {
      this._activate(item, elapsed);
      return true;
    }

    if (this.queue.length < 3) {
      this.queue.push(item);
      this.queue.sort((a, b) => b.priority - a.priority);
    }
    return true;
  }

  _activate(item, elapsed) {
    this.activeText = item.text;
    this.activeMood = item.mood || 'hype';
    this.activeTag = item.tag || 'SPİKER';
    this.activeTimer = item.duration || 4.2;
    this.maxTimer = this.activeTimer;
    this.currentPriority = item.priority;
    this.lastSpokenAt = elapsed;
    this._speak(item.text, item.priority);
  }

  _resolveVoice() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return null;
    if (this._voiceSearched && this._trVoice) return this._trVoice;
    try {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        this._voiceSearched = true;
        this._trVoice =
          voices.find((v) => /^tr/i.test(v.lang)) ||
          voices.find((v) => /turkish|türkçe/i.test(v.name)) ||
          voices[0];
      }
    } catch (_e) {}
    return this._trVoice;
  }

  _speak(rawText, priority = 1) {
    if (this.forceMuted || !this.enabled || !this.ttsEnabled || this.muted) return;
    if (typeof window === 'undefined' || !window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== 'function') {
      return;
    }
    // Strip emojis before TTS so screen reader doesn't read emoji names
    const clean = String(rawText)
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return;
    try {
      const synth = window.speechSynthesis;
      if (this._speakTimer) {
        clearTimeout(this._speakTimer);
        this._speakTimer = null;
      }
      if (priority >= 4 && (synth.speaking || synth.pending)) {
        synth.cancel();
        this._speakTimer = setTimeout(() => {
          this._speakTimer = null;
          this._dispatchUtterance(synth, clean, priority);
        }, 40);
        return;
      } else if (synth.speaking || synth.pending) {
        return;
      }
      this._dispatchUtterance(synth, clean, priority);
    } catch (_e) {}
  }

  _dispatchUtterance(synth, clean, priority) {
    try {
      const utt = new window.SpeechSynthesisUtterance(clean);
      const voice = this._resolveVoice();
      if (voice) utt.voice = voice;
      utt.lang = 'tr-TR';
      utt.rate = priority >= 4 ? 1.18 : 1.1;
      utt.pitch = priority >= 4 ? 1.12 : 1.05;
      utt.volume = this.volume;
      synth.speak(utt);
    } catch (_e) {}
  }

  onRaceStart(level, crowdCount, elapsed = 0) {
    const lines = [
      `Yarış #${level} start aldı! ${crowdCount} yarışçı birden engellere hücum ediyor!`,
      `Ve start verildi! ${crowdCount} isim parkurda birbirini eziyor, heyecan tavan yaptı!`,
      `Yarış #${level} başladı! Yorum at ya da jeton gönder, anında yarışa dal!`,
    ];
    this.say(this._pick(lines), { priority: 2, mood: 'start', tag: `YARIŞ #${level}`, duration: 4.5, elapsed });
  }

  onLeadChange(leaderName, meters, elapsed = 0) {
    if (!this._canEnqueue('lead', 4.5, elapsed)) return;
    const lines = [
      `Liderlik el değiştirdi! ${leaderName}, ${Math.floor(meters)} metrede tahtı devraldı!`,
      `İnanılmaz atak! ${leaderName} ön grubu yardı geçti ve 1. sıraya oturdu!`,
      `Şimdi ekran başında herkes nefesini tuttu, ${leaderName} liderliğe yükseldi!`,
    ];
    this.say(this._pick(lines), { priority: 3, mood: 'lead', tag: 'LİDER DEĞİŞTİ', duration: 4.0, elapsed });
  }

  onCoinSurge(nickname, coins, rank, tier, elapsed = 0, launchM = 5, blastHits = 0) {
    if (!this._canEnqueue(`coin_${nickname}`, 2.0, elapsed)) return;
    const lm = Math.round(launchM || Math.min(18, coins * 5));
    const lines =
      blastHits > 0
        ? [
            `BOMBA ETKİSİ! ${nickname} +${lm}m fırladı ve tam ${blastHits} rakibi birden geriye savurdu!`,
            `DESTEK YAĞDI! ${nickname} ${coins} jetonla +${lm}m sıçradı, ${blastHits} kişiyi dağıtarak #${rank}. sıraya uçtu!`,
          ]
        : [
            `GÜL FIRLATMASI! ${nickname} ${coins} jetonla roketi yaktı, +${lm}m fırlayıp #${rank}. sıraya çıktı!`,
            `${nickname} +${lm} metre ileri fırladı! İnanılmaz jeton atağıyla #${rank}. sırada!`,
          ];
    this.say(this._pick(lines), {
      priority: tier >= 3 ? 4 : 3,
      mood: 'coin',
      tag: blastHits > 0 ? `💥 +${lm}m & ${blastHits} RAKİP ŞOK` : `🌹 +${lm}m FIRLATMA`,
      duration: 4.2,
      elapsed,
    });
  }

  onMassWipeout(count, kind, elapsed = 0) {
    if (count < 2 || !this._canEnqueue('wipeout', 5.5, elapsed)) return;
    const names = {
      sweeper: 'dönen süpürücü',
      hammer: 'dev balyoz',
      boulder: 'dev kaya',
      piston: 'piston duvar',
      wall: 'çelik barikat',
      hurdle: 'engel',
    };
    const obs = names[kind] || 'engel';
    const lines = [
      `ORTALIK KARIŞTI! ${count} yarışçı birden ${obs} darbesiyle havaya uçtu!`,
      `Büyük çarpışma! ${obs} tam ${count} kişiyi parkurda savurdu!`,
      `İşte kaos budur! ${obs} önünde adeta yaprak dökümü yaşanıyor!`,
    ];
    this.say(this._pick(lines), { priority: 2, mood: 'chaos', tag: 'BÜYÜK ÇARPIŞMA', duration: 3.8, elapsed });
  }

  onFinalSprint(leaderName, remainingM, elapsed = 0) {
    if (!this._canEnqueue('final', 12.0, elapsed)) return;
    const lines = [
      `SON ${Math.ceil(remainingM)} METRE! ${leaderName} önde ama her an devrilebilir, roketler konuşuyor!`,
      `FİNİŞE SON ADIMLAR! ${leaderName} lider, arkadan dev takip var!`,
    ];
    this.say(this._pick(lines), { priority: 4, mood: 'sprint', tag: 'FİNAL SPRİNTİ', duration: 4.4, elapsed });
  }

  onWinner(nickname, totalWins, elapsed = 0) {
    const winTxt = totalWins > 1 ? `${totalWins}. şampiyonluğu` : 'ilk şampiyonluğu';
    const lines = [
      `VE ŞAMPİYON ${nickname}! İnanılmaz finişle ${winTxt} ilan etti!`,
      `KUPAYI KALDIRDI! ${nickname} rakiplerini geride bırakıp zafere ulaştı!`,
    ];
    this.say(this._pick(lines), { priority: 5, mood: 'win', tag: '🏆 ŞAMPİYON', duration: 5.5, elapsed });
  }

  onNewChallenger(nickname, elapsed = 0) {
    if (!this._canEnqueue('challenger', 6.5, elapsed)) return;
    const lines = [
      `Hoş geldin ${nickname}! Yorumunla yarışa katıldın, bakalım İlk 10'a girebilecek misin!`,
      `${nickname} parkura iniş yaptı! Beğeni ve jetonlarla sıra atlama zamanı!`,
    ];
    this.say(this._pick(lines), { priority: 1, mood: 'join', tag: 'YENİ YARIŞÇI', duration: 3.5, elapsed });
  }

  testSpeak(elapsed = 0) {
    const txt = 'Yayın spikeri hazır! 100 yarışçı parkura fırlıyor, jeton ve yorumlarla ilk 10 savaşı başlıyor!';
    this._activate(
      { text: txt, priority: 5, mood: 'hype', tag: 'SPİKER TEST', duration: 4.5, createdAt: elapsed },
      elapsed
    );
    return txt;
  }

  update(dt, elapsed = 0) {
    if (!this.enabled) return;
    if (this.activeTimer > 0) {
      this.activeTimer -= dt;
      if (this.activeTimer <= 0) {
        this.currentPriority = 0;
      }
    }
    if (this.activeTimer <= 0 && this.queue.length > 0) {
      // Discard stale queued lines older than 5 seconds
      while (this.queue.length > 0 && elapsed - this.queue[0].createdAt > 5.0) {
        this.queue.shift();
      }
      if (this.queue.length > 0 && elapsed - this.lastSpokenAt >= 1.2) {
        const next = this.queue.shift();
        this._activate(next, elapsed);
      }
    }
  }

  getDisplayState() {
    return {
      enabled: this.enabled,
      activeText: this.activeText,
      tag: this.activeTag,
      mood: this.activeMood,
      isSpeaking: this.enabled && this.activeTimer > 0,
      speakProgress: this.maxTimer > 0 ? Math.max(0, Math.min(1, this.activeTimer / this.maxTimer)) : 0,
    };
  }
}
