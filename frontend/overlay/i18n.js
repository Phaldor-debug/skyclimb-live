/**
 * Multi-Language Strings (TR / EN / ICON-ONLY) + EGO Personality Speech Engine
 */
(function () {
  const { graphemeTruncate } = window.SkyClimbUtils;

  const STRINGS = {
    tr: {
      tower: "YARIŞ",
      target: "HEDEF",
      record: "REKOR",
      danger: "⚠️ FİNİŞE {rem}m KALDI!",
      combo: "🔥 {n}x SABOTAJ KOMBOSU!",
      feverNormal: "❤️ BEĞENİ TURBO BAR • %{pct}",
      feverTurbo: "⚡ TURBO HIZ (1.5x) • %{pct}",
      feverHyper: "🔥 HYPER FEVER (2.5x HIZ)!",
      nemesis: "👑 BAŞ DÜŞMAN",
      savior: "🛡️ KURTARICI",
      emptyNemesis: "🌹 1 Gül = Taht!",
      emptySavior: "🍩 Donut = Kalkan!",
      victory: "🏆 {max}m YARIŞ TAMAMLANDI! 🏆",
      nextTower: "Yarış #{n} başlıyor ({s}sn)...",
      mvpSab: "😈 MVP SABOTAJCI",
      mvpSav: "🚀 MVP KURTARICI",
      paused: "⏸️ OYUN DURAKLATILDI",
      simWatermark: "🧪 SİMÜLASYON",
      defaultCta: "🌹 1 GÜL=+5m FIRLAT • ⚡ 5🪙=+10m & İT • 🍩 30🪙=RAKİPLERİ -7m AT!",
      chatCta: "💬 YAZ=KATIL • ❤️ BEĞEN=TURBO • 🏆 İLK 10 CANLI",
      biomes: ["ALTIN STADYUM", "ANTİK TAPINAK", "NEON METRO", "ZİRVE ARENASI"],
      freePush: "💬 !it ile İT!",
      freeHop: "💬 !tut ile +DESTEK!",
      shieldHp: "🛡️ KALKAN HP: {hp}m / {max}m",
      guaranteedHit: "💥 GARANTİ VURUŞ: -{m}m!",
    },
    en: {
      tower: "COURSE",
      target: "GOAL",
      record: "BEST",
      danger: "⚠️ ONLY {rem}m TO FINISH!",
      combo: "🔥 {n}x SABOTAGE COMBO!",
      feverNormal: "❤️ LIKE TURBO BAR • {pct}%",
      feverTurbo: "⚡ TURBO SPEED (1.5x) • {pct}%",
      feverHyper: "🔥 HYPER FEVER (2.5x SPEED)!",
      nemesis: "👑 TOP NEMESIS",
      savior: "🛡️ TOP SAVIOR",
      emptyNemesis: "🌹 1 Rose = Throne!",
      emptySavior: "🍩 Donut = Shield!",
      victory: "🏆 {max}m COURSE CLEARED! 🏆",
      nextTower: "Course #{n} starting ({s}s)...",
      mvpSab: "😈 MVP SABOTEUR",
      mvpSav: "🚀 MVP SAVIOR",
      paused: "⏸️ GAME PAUSED",
      simWatermark: "🧪 SIMULATION",
      defaultCta: "💬 CHAT=JOIN RACE • 🪙 COINS=ROCKET & GLORY • 🏆 LIVE TOP 10",
      biomes: ["GOLDEN STADIUM", "ANCIENT TEMPLE", "NEON METRO", "SUMMIT ARENA"],
      freePush: "💬 Type !push!",
      freeHop: "💬 Type !jump!",
      shieldHp: "🛡️ SHIELD HP: {hp}m / {max}m",
      guaranteedHit: "💥 LOCKED HIT: -{m}m!",
    },
    icon: {
      tower: "🏃",
      target: "🎯",
      record: "🏁",
      danger: "⚠️ {rem}m 🏁",
      combo: "🔥 x{n}",
      feverNormal: "❤️ {pct}%",
      feverTurbo: "⚡ 1.5x • {pct}%",
      feverHyper: "🔥 2.5x!!",
      nemesis: "👑 😈",
      savior: "🛡️ 🚀",
      emptyNemesis: "🌹 ➜ 👑",
      emptySavior: "🍩 ➜ 🛡️",
      victory: "🏆 {max}m 👑",
      nextTower: "🏃 #{n} ({s}s)",
      mvpSab: "😈 MVP",
      mvpSav: "🚀 MVP",
      paused: "⏸️",
      simWatermark: "🧪 SIM",
      defaultCta: "💬➜🏃 • 🌹=💥 • 🍩=🚀 • 🌌=🌋",
      biomes: ["☀️", "🍬", "☁️", "👑"],
      freePush: "💬 !push",
      freeHop: "💬 !jump",
      shieldHp: "🛡️ {hp}/{max}m",
      guaranteedHit: "💥 -{m}m!",
    },
  };

  function getStrings(lang) {
    return STRINGS[lang] || STRINGS.tr;
  }

  class EgoPersona {
    constructor() {
      this.activeBubble = null; // { text, timer, maxTimer, priority }
      this.cooldown = 0;
      this.idleTimer = 0.5;
      this.idleIdx = 0;
    }

    reset() {
      this.activeBubble = null;
      this.cooldown = 0;
      this.idleTimer = 0.5;
    }

    say(text, { duration = 3.2, priority = 1, mood = "normal", audio = null, chattiness = 1.0, blips = true } = {}) {
      if (chattiness <= 0.05) return;
      if (this.activeBubble && priority <= this.activeBubble.priority && this.cooldown > 0) return;
      if (!this.activeBubble && this.cooldown > 0 && priority < 3) return;

      this.activeBubble = { text, timer: duration, maxTimer: duration, priority };
      this.cooldown = Math.max(1.8, 5.2 / Math.max(0.4, chattiness));
      this.idleTimer = 7.5;
      if (blips && audio) {
        audio.playVoiceBlip(mood);
      }
    }

    update(dt, state, config, audio) {
      if (this.cooldown > 0) this.cooldown = Math.max(0, this.cooldown - dt);
      if (this.activeBubble) {
        this.activeBubble.timer -= dt;
        if (this.activeBubble.timer <= 0) this.activeBubble = null;
      }

      if ((config.ego_chattiness || 1.0) <= 0.05) return;
      this.idleTimer -= dt;
      if (this.idleTimer <= 0 && !this.activeBubble) {
        this.idleTimer = 6.5 / Math.max(0.4, config.ego_chattiness || 1.0);
        const lang = config.language || "tr";
        const streamer = graphemeTruncate(config.streamer_name || "Yayıncı", 12);
        const m = Math.floor(state.meters);
        const pool =
          lang === "en"
            ? m >= 80
              ? ["DON'T DROP ME NOW 😰", "ALMOST THERE!!", "My hands are shaking!"]
              : ["Nobody can stop me 😎", `${streamer}, still awake?`, "Way too easy!"]
            : lang === "icon"
            ? m >= 80
              ? ["😰😰⬆️", "🙏🌹❌"]
              : ["😎🏔️", "🥱💤", "🚀🔥"]
            : m >= 80
            ? [`${m}m! SAKIN GÜL ATMA 😰`, "Bitişe az kaldı!!", "Bacaklarım titriyor 😭"]
            : ["Beni düşürebilen çıkmadı 😎", `${streamer} uyudun mu? 🥱`, "Çok kolay bu parkur!"];
        const line = pool[this.idleIdx % pool.length];
        this.idleIdx++;
        this.say(line, {
          duration: 2.1,
          priority: 1,
          mood: m >= 80 ? "panic" : "smug",
          audio,
          chattiness: config.ego_chattiness,
          blips: config.ego_voice_blips,
        });
      }
    }

    reactToEvent(kind, nick, config, audio) {
      const lang = config.language || "tr";
      const cleanNick = graphemeTruncate(nick || "!", 11);
      const lineMap = {
        hit:
          lang === "en"
            ? `@${cleanNick}! NOOO 😭`
            : lang === "icon"
            ? `😭 @${cleanNick}`
            : `@${cleanNick}! YAPMA ABİ 😭`,
        sniper:
          lang === "en"
            ? `@${cleanNick} AGAIN?! 😤`
            : lang === "icon"
            ? `😤 @${cleanNick}!!`
            : `Yine sen mi @${cleanNick}?! 😤`,
        save:
          lang === "en"
            ? `@${cleanNick} MY HERO 🚀`
            : lang === "icon"
            ? `🥹🚀 @${cleanNick}`
            : `@${cleanNick} KRAL ADAMSIN 🚀`,
        freeze:
          lang === "en"
            ? "SO COLD!! 🥶"
            : lang === "icon"
            ? "🥶❄️"
            : "DONUYORUM 🥶",
        join:
          lang === "en"
            ? `Welcome @${cleanNick}! 👋`
            : lang === "icon"
            ? `👋 @${cleanNick}`
            : `Hoş geldin @${cleanNick}! 👋`,
        victory:
          lang === "en"
            ? "KING OF THE COURSE 👑"
            : lang === "icon"
            ? "👑🏆🔥"
            : "PARKUR BENİM!! 👑🔥",
      };
      const text = lineMap[kind];
      if (!text) return;
      this.say(text, {
        duration: 2.0,
        priority: kind === "victory" || kind === "hit" ? 3 : 2,
        mood: kind === "hit" || kind === "sniper" ? "panic" : kind === "save" || kind === "victory" ? "hype" : "normal",
        audio,
        chattiness: config.ego_chattiness,
        blips: config.ego_voice_blips,
      });
    }
  }

  window.SkyClimbI18n = { getStrings, EgoPersona };
})();
