(function () {
  const $ = (id) => document.getElementById(id);

  let selectedMode = "mock";
  let activeAdapterMode = "mock";
  let initialTabSynced = false;
  let currentConfig = null;
  let currentTowerLevel = 1;
  let formDirty = false;
  let giftsDirty = false;
  let demoEnabled = false;
  let isPaused = false;
  let ws = null;
  let pingSentAt = 0;
  let stateRefreshTimer = null;

  // Host Mic AFK Monitor state
  let micStream = null;
  let micCtx = null;
  let micAnalyser = null;
  let micData = null;
  let micInterval = null;
  let lastVoiceAt = 0;

  // Local unmuted sound pad (independent from muted preview iframe!)
  const localAudio = new window.SkyClimbAudio({ forceMuted: false });

  function showToast(text) {
    const el = $("toast");
    el.textContent = text;
    el.classList.remove("hidden");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  async function api(path, method = "GET", body = null) {
    const opts = { method, headers: { "Content-Type": "application/json" } };
    if (body !== null) opts.body = JSON.stringify(body);
    const resp = await fetch(path, opts);
    if (!resp.ok) {
      let msg = `HTTP ${resp.status}`;
      try {
        const errJson = await resp.json();
        if (errJson.detail) {
          msg = Array.isArray(errJson.detail)
            ? errJson.detail.map((d) => d.msg || JSON.stringify(d)).join("; ")
            : String(errJson.detail);
        }
      } catch (_e) {
        msg = await resp.text();
      }
      throw new Error(msg);
    }
    return resp.json();
  }

  function setModeTab(mode) {
    selectedMode = mode;
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.mode === mode);
    });
    $("mode-mock").classList.toggle("hidden", mode !== "mock");
    $("mode-tikfinity").classList.toggle("hidden", mode !== "tikfinity");
    $("mode-tiktok").classList.toggle("hidden", mode !== "tiktok");
  }

  function setRightTab(name) {
    document.querySelectorAll(".rtab").forEach((t) => {
      t.classList.toggle("active", t.dataset.rtab === name);
    });
    ["stats", "gifts", "config", "highlights", "preflight"].forEach((id) => {
      $(`rtab-${id}`).classList.toggle("hidden", id !== name);
    });
    if (name === "preflight") loadPreflight();
    if (name === "highlights") loadHighlights();
  }

  function renderTelemetry(tel, snap) {
    if (snap) {
      const leaseEl = $("tel-lease");
      leaseEl.textContent = snap.primary_overlay_connected
        ? `OBS: Bağlı (${snap.overlay_count})`
        : "OBS: Bağlı Değil";
      leaseEl.classList.toggle("ok", Boolean(snap.primary_overlay_connected));
      leaseEl.classList.toggle("warn", !snap.primary_overlay_connected);
    }
    if (!tel) return;
    const fpsEl = $("tel-fps");
    fpsEl.textContent = `FPS: ${Math.round(tel.fps || 0)}`;
    fpsEl.classList.toggle("ok", (tel.fps || 0) >= 50);
    fpsEl.classList.toggle("warn", (tel.fps || 0) < 50);

    $("tel-ms").textContent = `p95: ${Number(tel.p95_ms || 0).toFixed(1)}ms`;
    $("tel-objects").textContent = `Engel/Parç: ${tel.active_boulders || 0}/${tel.active_particles || 0}`;
    const audioEl = $("tel-audio");
    audioEl.textContent = `Ses: ${tel.audio_state || "?"}`;
    audioEl.classList.toggle("ok", tel.audio_state === "running");
    audioEl.classList.toggle("warn", tel.audio_state !== "running");

    $("stat-meters").textContent = `${Number(tel.meters || 0).toFixed(1)} m • #${currentTowerLevel}`;
  }

  function renderAdapterStatus(st) {
    if (!st) return;
    activeAdapterMode = st.mode || "mock";
    const badge = $("adapter-badge");
    const detail = $("conn-detail");
    const dot = $("conn-dot");

    detail.textContent = st.detail || "";
    demoEnabled = Boolean(st.demo_enabled);
    const demoBtn = $("btn-demo-toggle");
    demoBtn.textContent = demoEnabled ? "⏸️ Demo: AÇIK" : "▶️ Demo: KAPALI";
    demoBtn.classList.toggle("active", demoEnabled);

    badge.classList.remove("warn", "err");
    if (st.state === "error" || st.state === "offline") {
      badge.classList.add("err");
      badge.textContent = `${st.mode.toUpperCase()} • Hata`;
      dot.textContent = "Bağlantı Sorunu";
    } else if (st.state === "connecting" || st.state === "reconnecting") {
      badge.classList.add("warn");
      badge.textContent = `${st.mode.toUpperCase()} • Bağlanıyor`;
      dot.textContent = "Bekleniyor...";
    } else {
      badge.textContent = st.demo_enabled ? "MOCK • Demo Açık" : `${st.mode.toUpperCase()} • Hazır`;
      dot.textContent = st.connected ? "Aktif" : "Hazır";
    }
  }

  async function sendModeration(action, user_id, username) {
    try {
      const res = await api("/api/moderation/action", "POST", { action, user_id, username });
      if (res.snapshot) renderSnapshot(res.snapshot);
      const labels = {
        ban: "🚫 Engellendi",
        shadow_mute: "🔇 Gölge Susturuldu",
        veto: "❌ İsim/Yara Temizlendi (Veto)",
        unban: "Engel kaldırıldı",
        unmute: "Susturma kaldırıldı",
      };
      showToast(`${labels[action] || action}: @${username || user_id}`);
    } catch (err) {
      showToast(err.message);
    }
  }

  function makeModButtons(user_id, username) {
    const wrap = document.createElement("span");
    wrap.style.display = "inline-flex";
    wrap.style.gap = "3px";

    const muteBtn = document.createElement("button");
    muteBtn.className = "mod-btn";
    muteBtn.textContent = "🔇";
    muteBtn.title = "Gölge Sustur (Jeton sayılır, isim/avatar gizlenir)";
    muteBtn.onclick = () => sendModeration("shadow_mute", user_id, username);

    const banBtn = document.createElement("button");
    banBtn.className = "mod-btn danger";
    banBtn.textContent = "🚫";
    banBtn.title = "Kullanıcıyı Engelle";
    banBtn.onclick = () => sendModeration("ban", user_id, username);

    const vetoBtn = document.createElement("button");
    vetoBtn.className = "mod-btn danger";
    vetoBtn.textContent = "❌";
    vetoBtn.title = "Veto: Duvar yarası, taht ve akıştan temizle";
    vetoBtn.onclick = () => sendModeration("veto", user_id, username);

    wrap.append(muteBtn, banBtn, vetoBtn);
    return wrap;
  }

  function renderSnapshot(snap) {
    if (!snap) return;
    currentTowerLevel = snap.tower_level || 1;
    $("stat-meters").textContent = `${Number(snap.current_meters || 0).toFixed(1)} m • #${currentTowerLevel}`;
    $("stat-coins").textContent = String(snap.total_coins || 0);
    $("stat-counts").textContent = `${snap.total_gifts || 0} / ${snap.total_likes || 0}`;
    $("stat-wins").textContent = `${snap.wins_count || 0} 🏆 / ${Number(snap.highest_meters || 0).toFixed(0)}m`;

    isPaused = Boolean(snap.paused);
    $("btn-pause-toggle").textContent = isPaused ? "▶️ Devam Et" : "⏸️ Duraklat";
    $("btn-pause-toggle").classList.toggle("active", isPaused);

    const rival = snap.pinned_rival || "";
    $("pinned-rival-label").textContent = rival ? `👑 Baş Düşman: @${rival}` : "👑 Baş Düşman: Yok";
    $("btn-clear-rival").classList.toggle("hidden", !rival);

    const banCount = (snap.banned_users || []).length;
    const muteCount = (snap.muted_users || []).length;
    $("mod-counts").textContent =
      banCount || muteCount ? `🚫 ${banCount} • 🔇 ${muteCount}` : "";

    renderBoard("list-saboteurs", snap.saboteurs || [], true);
    renderBoard("list-saviors", snap.saviors || [], false);
    renderWinnersBoard("list-winners", snap.winners || []);

    const feed = $("event-feed");
    feed.innerHTML = "";
    (snap.recent_events || []).slice(0, 30).forEach((ev) => prependFeedItem(ev, false));

    if (Array.isArray(snap.highlights)) {
      renderHighlightsList(snap.highlights);
    }

    renderTelemetry(snap.telemetry, snap);

    if (snap.lan_party_url && $("party-url-text")) {
      $("party-url-text").textContent = snap.lan_party_url;
    }

    if (snap.adapter_status) {
      renderAdapterStatus(snap.adapter_status);
      if (!initialTabSynced) {
        setModeTab(snap.adapter_status.mode || "mock");
        initialTabSynced = true;
      }
    }
  }

  function renderBoard(id, items, allowPin) {
    const ul = $(id);
    ul.innerHTML = "";
    if (!items.length) {
      const li = document.createElement("li");
      li.textContent = "Henüz veri yok";
      li.style.color = "#64748b";
      ul.appendChild(li);
      return;
    }
    items.slice(0, 5).forEach((entry, idx) => {
      const li = document.createElement("li");
      const nameSpan = document.createElement("span");
      nameSpan.textContent = `${idx + 1}. ${entry.nickname || entry.username}`;

      const rightWrap = document.createElement("span");
      rightWrap.style.display = "flex";
      rightWrap.style.alignItems = "center";
      rightWrap.style.gap = "4px";

      const coinStrong = document.createElement("strong");
      coinStrong.textContent = `${entry.total_coins}🪙`;
      rightWrap.appendChild(coinStrong);

      if (allowPin) {
        const pin = document.createElement("button");
        pin.className = "mod-btn pin-btn";
        pin.textContent = "👑";
        pin.title = "Baş Düşman Olarak Pinle";
        pin.onclick = async () => {
          try {
            await api("/api/game/action", "POST", { action: "set_rival", text: entry.username });
            $("pinned-rival-label").textContent = `👑 Baş Düşman: @${entry.username}`;
            $("btn-clear-rival").classList.remove("hidden");
            showToast(`👑 @${entry.username} Baş Düşman seçildi!`);
          } catch (err) {
            showToast(err.message);
          }
        };
        rightWrap.appendChild(pin);
      }

      rightWrap.appendChild(makeModButtons(entry.user_id, entry.username));
      li.appendChild(nameSpan);
      li.appendChild(rightWrap);
      ul.appendChild(li);
    });
  }

  function renderWinnersBoard(id, items) {
    const ul = $(id);
    if (!ul) return;
    ul.innerHTML = "";
    if (!items || !items.length) {
      const li = document.createElement("li");
      li.textContent = "Henüz şampiyon yok — İlk yarışı kazanan burada listelenir";
      li.style.color = "#64748b";
      ul.appendChild(li);
      return;
    }
    items.slice(0, 8).forEach((w, idx) => {
      const li = document.createElement("li");
      const left = document.createElement("span");
      left.textContent = `${idx + 1}. 🏆 ${w.nickname || w.username}`;
      const right = document.createElement("strong");
      right.textContent = `${w.wins || 1}x Zafer` + (w.total_coins > 0 ? ` (${w.total_coins}🪙)` : "");
      li.append(left, right);
      ul.appendChild(li);
    });
  }

  function formatEventText(ev) {
    if (ev.type === "gift") return `🎁 ${ev.nickname}: ${ev.gift_name} x${ev.count} (${ev.coins * ev.count}🪙)`;
    if (ev.type === "like") return `❤️ ${ev.nickname}: +${ev.count} beğeni`;
    if (ev.type === "comment") return `💬 ${ev.nickname}: ${ev.comment_text}`;
    if (ev.type === "follow") return `⭐ ${ev.nickname} takip etti!`;
    if (ev.type === "share") return `🔁 ${ev.nickname} yayını paylaştı!`;
    return `${ev.type}: ${ev.nickname}`;
  }

  function prependFeedItem(ev, cap = true) {
    const feed = $("event-feed");
    const li = document.createElement("li");
    li.className = ev.type || "";
    const left = document.createElement("span");
    left.textContent = formatEventText(ev);

    const right = document.createElement("span");
    right.className = "feed-right";

    const timeSpan = document.createElement("span");
    timeSpan.className = "feed-time";
    timeSpan.textContent = new Date((ev.timestamp || Date.now() / 1000) * 1000).toLocaleTimeString("tr-TR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    right.appendChild(timeSpan);
    if (ev.user_id && ev.user_id !== "anon") {
      right.appendChild(makeModButtons(ev.user_id, ev.username));
    }

    li.appendChild(left);
    li.appendChild(right);
    if (cap) {
      feed.prepend(li);
      while (feed.children.length > 30) feed.removeChild(feed.lastChild);
    } else {
      feed.appendChild(li);
    }
  }

  function renderHighlightsList(items) {
    const ul = $("highlights-list");
    if (!ul) return;
    ul.innerHTML = "";
    if (!items || !items.length) {
      const li = document.createElement("li");
      li.innerHTML = `<div><div class="hl-title">Henüz viral an yakalanmadı</div><div class="hl-sub">85m+ düşüş, son saniye roket kurtarışı veya 100m zafer olduğunda buraya hazır Reels/Shorts başlığı düşer.</div></div>`;
      ul.appendChild(li);
      return;
    }
    items.forEach((hl) => {
      const li = document.createElement("li");
      const info = document.createElement("div");
      const title = document.createElement("div");
      title.className = "hl-title";
      title.textContent = hl.title || "Viral An";
      const sub = document.createElement("div");
      sub.className = "hl-sub";
      const clock = new Date((hl.timestamp || Date.now() / 1000) * 1000).toLocaleTimeString("tr-TR");
      sub.textContent = `${hl.subtitle || ""} • ${Number(hl.meters || 0).toFixed(1)}m • ${clock}`;
      info.append(title, sub);

      const copyBtn = document.createElement("button");
      copyBtn.className = "btn btn-outline btn-sm";
      copyBtn.textContent = "📋 Kopyala";
      copyBtn.onclick = async () => {
        const caption = `${hl.title} — ${hl.subtitle} #skyclimb #tiktoklive #oyun`;
        try {
          await navigator.clipboard.writeText(caption);
          showToast("📋 Viral klip başlığı kopyalandı!");
        } catch (_e) {
          showToast(caption);
        }
      };

      li.append(info, copyBtn);
      ul.appendChild(li);
    });
  }

  async function loadHighlights() {
    try {
      const data = await api("/api/highlights");
      renderHighlightsList(data.highlights || []);
    } catch (err) {
      showToast(err.message);
    }
  }

  function renderGiftRulesTable(rules) {
    const tbody = $("gift-rules-body");
    tbody.innerHTML = "";
    (rules || []).forEach((rule, idx) => {
      const tr = document.createElement("tr");
      tr.dataset.giftId = rule.gift_id != null ? String(rule.gift_id) : "";
      tr.dataset.displayLabel = rule.display_label || "";
      tr.dataset.icon = rule.icon || "🎁";

      const tdEn = document.createElement("td");
      const chk = document.createElement("input");
      chk.type = "checkbox";
      chk.checked = rule.enabled !== false;
      chk.dataset.field = "enabled";
      tdEn.appendChild(chk);

      const tdName = document.createElement("td");
      const inpName = document.createElement("input");
      inpName.type = "text";
      inpName.value = rule.gift_name || "";
      inpName.dataset.field = "gift_name";
      tdName.appendChild(inpName);

      const tdCoins = document.createElement("td");
      const inpCoins = document.createElement("input");
      inpCoins.type = "number";
      inpCoins.min = "1";
      inpCoins.value = rule.coins || 1;
      inpCoins.style.width = "64px";
      inpCoins.dataset.field = "coins";
      tdCoins.appendChild(inpCoins);

      const tdEff = document.createElement("td");
      const sel = document.createElement("select");
      [
        ["sabotage_small", "🌹 Küçük Sabotaj"],
        ["sabotage_big", "🧊 Büyük Sabotaj"],
        ["rescue_jetpack", "🚀 Roket+Kalkan"],
        ["rescue_elevator", "💎 Asansör"],
        ["earthquake_boss", "🌌 Deprem Boss"],
      ].forEach(([val, lbl]) => {
        const opt = document.createElement("option");
        opt.value = val;
        opt.textContent = lbl;
        if (rule.effect === val) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.dataset.field = "effect";
      tdEff.appendChild(sel);

      const tdPow = document.createElement("td");
      const inpPow = document.createElement("input");
      inpPow.type = "number";
      inpPow.min = "0.2";
      inpPow.max = "10";
      inpPow.step = "0.1";
      inpPow.value = rule.power || 1.0;
      inpPow.style.width = "58px";
      inpPow.dataset.field = "power";
      tdPow.appendChild(inpPow);

      const tdDel = document.createElement("td");
      const delBtn = document.createElement("button");
      delBtn.className = "btn btn-danger btn-sm";
      delBtn.textContent = "✕";
      delBtn.onclick = () => {
        currentConfig.gift_rules = collectGiftRulesFromTable();
        currentConfig.gift_rules.splice(idx, 1);
        giftsDirty = true;
        renderGiftRulesTable(currentConfig.gift_rules);
      };
      tdDel.appendChild(delBtn);

      tr.append(tdEn, tdName, tdCoins, tdEff, tdPow, tdDel);
      tr.querySelectorAll("input, select").forEach((inp) => {
        inp.addEventListener("input", () => {
          giftsDirty = true;
        });
      });
      tbody.appendChild(tr);
    });
  }

  function collectGiftRulesFromTable() {
    const rows = Array.from($("gift-rules-body").querySelectorAll("tr"));
    return rows.map((tr) => {
      const gName = tr.querySelector('[data-field="gift_name"]').value.trim() || "Gift";
      const gidRaw = tr.dataset.giftId;
      const gid = gidRaw && !Number.isNaN(Number(gidRaw)) ? Number(gidRaw) : null;
      return {
        gift_name: gName,
        display_label: tr.dataset.displayLabel || gName,
        icon: tr.dataset.icon || "🎁",
        coins: Math.max(1, Number(tr.querySelector('[data-field="coins"]').value) || 1),
        effect: tr.querySelector('[data-field="effect"]').value,
        power: Math.max(0.2, Math.min(10, Number(tr.querySelector('[data-field="power"]').value) || 1.0)),
        enabled: tr.querySelector('[data-field="enabled"]').checked,
        gift_id: gid,
      };
    });
  }

  function applyConfigToForm(cfg, force = false, scope = "all") {
    if (!cfg) return;
    currentConfig = cfg;
    $("btn-safezone-toggle").classList.toggle("active", Boolean(cfg.show_safe_zone));
    const pfpBtn = $("btn-pfp-safe-toggle");
    if (pfpBtn) {
      pfpBtn.classList.toggle("active", Boolean(cfg.pfp_safe_mode));
      pfpBtn.textContent = cfg.pfp_safe_mode ? "🛡️ PFP Kalkan: AÇIK" : "🛡️ PFP Kalkan";
    }

    if ((scope === "all" || scope === "gifts") && (!giftsDirty || force)) {
      renderGiftRulesTable(cfg.gift_rules || []);
    }

    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.preset === cfg.chaos_preset);
    });
    document.querySelectorAll(".econ-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.economy === cfg.economy_profile);
    });
    const activeTeamPreset = (cfg.team_mode && cfg.team_mode.preset) || "sabotage_vs_rescue";
    document.querySelectorAll(".team-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.team === activeTeamPreset);
    });

    if ((scope !== "all" && scope !== "form") || (formDirty && !force)) return;

    $("cfg-language").value = cfg.language || "tr";
    $("cfg-streamer").value = cfg.streamer_name || "Yayıncı";
    $("cfg-cta").value = cfg.cta_text || "";
    $("cfg-theme").value = cfg.theme_override || "auto";
    $("cfg-fx").value = cfg.fx_quality || "high";
    $("cfg-crowd-size").value = cfg.crowd_size || 100;
    $("cfg-entry-mode").value = cfg.entry_mode || "comment_or_coin";
    $("cfg-min-entry-coins").value = cfg.min_entry_coins || 1;
    const commVol = typeof cfg.commentator_volume === "number" ? cfg.commentator_volume : 0.95;
    $("cfg-commentator-vol").value = commVol;
    $("cfg-comm-lbl").textContent = `${Math.round(commVol * 100)}%`;
    $("cfg-commentator-enabled").checked = cfg.commentator_enabled !== false;
    $("cfg-commentator-tts").checked = cfg.commentator_tts_enabled !== false;
    $("cfg-climb-sec").value = cfg.uninterrupted_climb_seconds;
    $("cfg-drop-min").value = cfg.base_rose_drop_min;
    $("cfg-drop-max").value = cfg.base_rose_drop_max;
    const sfxV = typeof cfg.sfx_volume === "number" ? cfg.sfx_volume : cfg.sound_volume;
    $("cfg-sfx-vol").value = sfxV;
    $("cfg-sfx-lbl").textContent = `${Math.round(sfxV * 100)}%`;
    $("cfg-mus-vol").value = cfg.music_volume ?? 0.35;
    $("cfg-mus-lbl").textContent = `${Math.round((cfg.music_volume ?? 0.35) * 100)}%`;
    $("cfg-ambient").checked = Boolean(cfg.ambient_music);
    $("cfg-muted").checked = Boolean(cfg.muted);
    $("cfg-ego-blips").checked = cfg.ego_voice_blips !== false;
    $("cfg-idle-hazards").checked = cfg.idle_hazards_enabled !== false;
    $("cfg-free-chat").checked = cfg.free_chat_commands !== false;
    $("cfg-boss-pierce").checked = cfg.boss_pierces_shield !== false;
    $("cfg-photo-safe").checked = cfg.photosensitive_safe !== false;
    $("cfg-default-profanity").checked = cfg.default_profanity_filter !== false;
    $("cfg-hide-low-pfp").checked = Boolean(cfg.hide_low_coin_pfp);
    $("cfg-auto-fps").checked = cfg.auto_fps_guard !== false;
    $("cfg-blocked").value = (cfg.blocked_words || []).join(", ");

    localAudio.setConfig(cfg);
  }

  async function loadPreflight() {
    try {
      const report = await api("/api/preflight");
      const ul = $("preflight-list");
      ul.innerHTML = "";
      (report.checks || []).forEach((chk) => {
        const li = document.createElement("li");
        const left = document.createElement("span");
        left.textContent = `${chk.ok ? "✅" : "⚠️"} ${chk.label}`;
        const right = document.createElement("span");
        right.className = "hint";
        right.textContent = chk.detail;
        li.append(left, right);
        ul.appendChild(li);
      });
    } catch (err) {
      showToast(err.message);
    }
  }

  async function triggerSim(kind) {
    if (activeAdapterMode !== "mock") {
      showToast("⚠️ Canlı yayın aktif! Simülatör için önce Mock moduna geçin.");
      return;
    }
    const username = $("sim-username").value.trim() || "ayse_kralice";
    const commentText = $("sim-comment").value.trim() || "Hadi tırman!";
    const combo = Math.max(1, Number($("sim-combo").value) || 1);
    const map = {
      rose: { type: "gift", username, nickname: username, gift_name: "Rose", count: combo },
      donut: { type: "gift", username, nickname: username, gift_name: "Doughnut", count: 1 },
      elevator: { type: "gift", username, nickname: username, gift_name: "Perfume", count: 1 },
      galaxy: { type: "gift", username, nickname: username, gift_name: "Galaxy", count: 1 },
      like: { type: "like", username, nickname: username, count: 15 },
      comment: { type: "comment", username, nickname: username, comment_text: commentText },
      follow: { type: "follow", username, nickname: username },
      share: { type: "share", username, nickname: username },
    };
    const payload = map[kind];
    if (!payload) return;
    await api("/api/mock/event", "POST", payload);
  }

  async function toggleMicMonitor() {
    const btn = $("btn-mic-afk");
    const warn = $("tel-mic-warn");
    if (micInterval) {
      clearInterval(micInterval);
      micInterval = null;
      if (micStream) micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
      if (micCtx) micCtx.close().catch(() => {});
      micCtx = null;
      btn.textContent = "🎤 Mik: KAPALI";
      btn.classList.remove("active");
      warn.classList.add("hidden");
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast("⚠️ Bu tarayıcı mikrofon erişimini desteklemiyor.");
      return;
    }
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const Ctx = window.AudioContext || window.webkitAudioContext;
      micCtx = new Ctx();
      const src = micCtx.createMediaStreamSource(micStream);
      micAnalyser = micCtx.createAnalyser();
      micAnalyser.fftSize = 256;
      src.connect(micAnalyser);
      micData = new Uint8Array(micAnalyser.frequencyBinCount);
      lastVoiceAt = Date.now();
      btn.textContent = "🎤 Mik: AKTİF";
      btn.classList.add("active");

      micInterval = setInterval(() => {
        if (!micAnalyser || !micData) return;
        micAnalyser.getByteTimeDomainData(micData);
        let peak = 0;
        for (let i = 0; i < micData.length; i++) {
          const v = Math.abs(micData[i] - 128);
          if (v > peak) peak = v;
        }
        if (peak > 8) {
          lastVoiceAt = Date.now();
          warn.classList.add("hidden");
        } else if (activeAdapterMode !== "mock" && Date.now() - lastVoiceAt > 90000) {
          warn.classList.remove("hidden");
          warn.classList.add("err");
        }
      }, 1000);
      showToast("🎤 AFK Sessizlik Koruması aktif!");
    } catch (_err) {
      showToast("⚠️ Mikrofon izni verilmedi.");
    }
  }

  // Tab bindings
  document.querySelectorAll(".tab").forEach((t) => {
    t.addEventListener("click", () => setModeTab(t.dataset.mode));
  });
  document.querySelectorAll(".rtab").forEach((t) => {
    t.addEventListener("click", () => setRightTab(t.dataset.rtab));
  });

  // Mark config form dirty when user edits fields
  [
    "cfg-language",
    "cfg-streamer",
    "cfg-cta",
    "cfg-theme",
    "cfg-fx",
    "cfg-crowd-size",
    "cfg-entry-mode",
    "cfg-min-entry-coins",
    "cfg-commentator-vol",
    "cfg-commentator-enabled",
    "cfg-commentator-tts",
    "cfg-climb-sec",
    "cfg-drop-min",
    "cfg-drop-max",
    "cfg-sfx-vol",
    "cfg-mus-vol",
    "cfg-ambient",
    "cfg-muted",
    "cfg-ego-blips",
    "cfg-idle-hazards",
    "cfg-free-chat",
    "cfg-boss-pierce",
    "cfg-photo-safe",
    "cfg-default-profanity",
    "cfg-hide-low-pfp",
    "cfg-auto-fps",
    "cfg-blocked",
  ].forEach((id) => {
    $(id).addEventListener("input", () => {
      formDirty = true;
      $("dirty-indicator").textContent = "Kaydedilmemiş değişiklikler var *";
    });
  });

  $("cfg-sfx-vol").addEventListener("input", () => {
    $("cfg-sfx-lbl").textContent = `${Math.round(Number($("cfg-sfx-vol").value) * 100)}%`;
  });
  $("cfg-mus-vol").addEventListener("input", () => {
    $("cfg-mus-lbl").textContent = `${Math.round(Number($("cfg-mus-vol").value) * 100)}%`;
  });
  $("cfg-commentator-vol").addEventListener("input", () => {
    $("cfg-comm-lbl").textContent = `${Math.round(Number($("cfg-commentator-vol").value) * 100)}%`;
  });

  document.querySelectorAll("[data-sim]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await triggerSim(btn.dataset.sim);
      } catch (err) {
        showToast(`Simülasyon hatası: ${err.message}`);
      }
    });
  });

  document.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        const val = btn.dataset.value ? Number(btn.dataset.value) : null;
        await api("/api/game/action", "POST", { action: btn.dataset.action, value: val });
        showToast(`⚡ Uygulandı: ${btn.textContent.trim()}`);
      } catch (err) {
        showToast(err.message);
      }
    });
  });

  $("btn-phone-scale-toggle").addEventListener("click", () => {
    const frame = $("phone-frame");
    const active = frame.classList.toggle("thumb-test");
    $("btn-phone-scale-toggle").classList.toggle("active", active);
  });

  $("btn-mic-afk").addEventListener("click", toggleMicMonitor);

  $("btn-stress").addEventListener("click", async () => {
    if (activeAdapterMode !== "mock") {
      showToast("⚠️ Canlı yayın aktif! Stres testi için önce Mock moduna geçin.");
      return;
    }
    try {
      await api("/api/mock/stress", "POST", { count: 100 });
      showToast("🔥 100 Gül fırtınası başlatıldı!");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-demo-toggle").addEventListener("click", async () => {
    if (activeAdapterMode !== "mock") {
      showToast("⚠️ Canlı yayın aktif! Demo modu için önce Mock moduna geçin.");
      return;
    }
    try {
      const st = await api("/api/mock/demo", "POST", { enabled: !demoEnabled });
      renderAdapterStatus(st);
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-pause-toggle").addEventListener("click", async () => {
    try {
      await api("/api/game/action", "POST", { action: isPaused ? "resume" : "pause" });
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-panic-freeze").addEventListener("click", async () => {
    try {
      await api("/api/game/action", "POST", { action: "panic_freeze" });
      showToast("🛑 Fırtına kuyruğu temizlendi ve oyun duraklatıldı!");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-safezone-toggle").addEventListener("click", async () => {
    try {
      const res = await api("/api/game/action", "POST", { action: "toggle_safe_zone" });
      applyConfigToForm(res.config, false);
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-pfp-safe-toggle").addEventListener("click", async () => {
    try {
      const res = await api("/api/game/action", "POST", { action: "toggle_pfp_safe" });
      applyConfigToForm(res.config, false);
      showToast(res.config.pfp_safe_mode ? "🛡️ PFP Kalkanı AÇILDI (Tüm avatarlar güvenli baş harf)" : "🛡️ PFP Kalkanı kapatıldı");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-reset-round").addEventListener("click", async () => {
    try {
      await api("/api/game/action", "POST", { action: "reset_round" });
      showToast("🔄 Tur sıfırlandı");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-reset-session").addEventListener("click", async () => {
    if (!window.confirm("Tüm oturum jetonları, duvar yaraları, rekorlar ve liderlik tablosu sıfırlanacak. Emin misiniz?")) return;
    try {
      await api("/api/game/action", "POST", { action: "reset_session" });
      const snap = await api("/api/state");
      renderSnapshot(snap);
      showToast("🗑️ Oturum sıfırlandı");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-clear-rival").addEventListener("click", async () => {
    try {
      await api("/api/game/action", "POST", { action: "clear_rival" });
      $("pinned-rival-label").textContent = "👑 Baş Düşman: Yok";
      $("btn-clear-rival").classList.add("hidden");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-apply-adapter").addEventListener("click", async () => {
    const payload = {
      mode: selectedMode,
      tiktok_username: $("inp-tiktok-user").value.trim(),
      euler_api_key: $("inp-euler-key").value.trim(),
      tikfinity_url: $("inp-tikfinity-url").value.trim() || "ws://localhost:21213",
    };
    try {
      const st = await api("/api/adapter", "POST", payload);
      renderAdapterStatus(st);
      showToast("Bağlantı modu güncellendi");
    } catch (err) {
      showToast(`Hata: ${err.message}`);
    }
  });

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        const cfg = await api(`/api/presets/${btn.dataset.preset}`, "POST");
        formDirty = false;
        applyConfigToForm(cfg, true, "form");
        $("dirty-indicator").textContent = "Preset uygulandı";
        showToast(`⚡ Preset uygulandı: ${btn.textContent.trim()}`);
      } catch (err) {
        showToast(err.message);
      }
    });
  });

  document.querySelectorAll(".econ-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        const cfg = await api(`/api/economy/${btn.dataset.economy}`, "POST");
        giftsDirty = false;
        applyConfigToForm(cfg, true, "gifts");
        showToast(`💰 Ekonomi güncellendi: ${btn.textContent.trim()}`);
      } catch (err) {
        showToast(err.message);
      }
    });
  });

  document.querySelectorAll(".team-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        const cfg = await api(`/api/teams/preset/${btn.dataset.team}`, "POST");
        applyConfigToForm(cfg, false, "all");
        showToast(`⚔️ Takım modu: ${btn.textContent.trim()}`);
      } catch (err) {
        showToast(err.message);
      }
    });
  });

  $("btn-save-config").addEventListener("click", async () => {
    if (!currentConfig) {
      showToast("Ayarlar henüz yüklenmedi");
      return;
    }
    const blocked = $("cfg-blocked")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const serverCfg = await api("/api/config").catch(() => currentConfig);
    const nextCfg = {
      ...serverCfg,
      language: $("cfg-language").value,
      streamer_name: $("cfg-streamer").value.trim() || "Yayıncı",
      cta_text: $("cfg-cta").value.trim() || serverCfg.cta_text,
      theme_override: $("cfg-theme").value,
      fx_quality: $("cfg-fx").value,
      crowd_size: Math.max(20, Math.min(200, Number($("cfg-crowd-size").value) || 100)),
      entry_mode: $("cfg-entry-mode").value,
      min_entry_coins: Math.max(1, Number($("cfg-min-entry-coins").value) || 1),
      commentator_volume: Number($("cfg-commentator-vol").value),
      commentator_enabled: $("cfg-commentator-enabled").checked,
      commentator_tts_enabled: $("cfg-commentator-tts").checked,
      uninterrupted_climb_seconds: Number($("cfg-climb-sec").value) || 90,
      base_rose_drop_min: Number($("cfg-drop-min").value) || 2,
      base_rose_drop_max: Number($("cfg-drop-max").value) || 15,
      sound_volume: Number($("cfg-sfx-vol").value),
      sfx_volume: Number($("cfg-sfx-vol").value),
      music_volume: Number($("cfg-mus-vol").value),
      ambient_music: $("cfg-ambient").checked,
      muted: $("cfg-muted").checked,
      ego_voice_blips: $("cfg-ego-blips").checked,
      idle_hazards_enabled: $("cfg-idle-hazards").checked,
      free_chat_commands: $("cfg-free-chat").checked,
      boss_pierces_shield: $("cfg-boss-pierce").checked,
      photosensitive_safe: $("cfg-photo-safe").checked,
      default_profanity_filter: $("cfg-default-profanity").checked,
      hide_low_coin_pfp: $("cfg-hide-low-pfp").checked,
      auto_fps_guard: $("cfg-auto-fps").checked,
      blocked_words: blocked,
    };
    try {
      const saved = await api("/api/config", "PUT", nextCfg);
      formDirty = false;
      $("dirty-indicator").textContent = "Tüm ayarlar güncel";
      applyConfigToForm(saved, true, "form");
      showToast("💾 Ayarlar kaydedildi ve yayına aktarıldı");
    } catch (err) {
      showToast(`Ayar hatası: ${err.message}`);
    }
  });

  $("btn-add-gift").addEventListener("click", () => {
    if (!currentConfig) return;
    const rules = collectGiftRulesFromTable();
    rules.push({
      gift_name: "Yeni Hediye",
      display_label: "Yeni Hediye",
      icon: "🎁",
      coins: 10,
      effect: "sabotage_big",
      power: 1.5,
      enabled: true,
      gift_id: null,
    });
    giftsDirty = true;
    renderGiftRulesTable(rules);
  });

  $("btn-save-gifts").addEventListener("click", async () => {
    if (!currentConfig) return;
    try {
      const serverCfg = await api("/api/config").catch(() => currentConfig);
      const updated = { ...serverCfg, gift_rules: collectGiftRulesFromTable() };
      const saved = await api("/api/config", "PUT", updated);
      giftsDirty = false;
      applyConfigToForm(saved, true, "gifts");
      showToast("🎁 Hediye kuralları kaydedildi!");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-refresh-preflight").addEventListener("click", loadPreflight);
  $("btn-refresh-highlights").addEventListener("click", loadHighlights);

  $("btn-copy-obs").addEventListener("click", async () => {
    const url = `${window.location.origin}/`;
    try {
      await navigator.clipboard.writeText(url);
      showToast(`📋 OBS URL kopyalandı: ${url}`);
    } catch (_err) {
      showToast(`OBS URL: ${url}`);
    }
  });

  const fallbackPartyUrl = `${window.location.origin}/play`;
  if ($("party-url-text")) $("party-url-text").textContent = fallbackPartyUrl;
  $("btn-copy-party").addEventListener("click", async () => {
    const partyUrl = ($("party-url-text")?.textContent || fallbackPartyUrl).trim();
    try {
      await navigator.clipboard.writeText(partyUrl);
      showToast(`📋 Parti Modu URL kopyalandı: ${partyUrl}`);
    } catch (_err) {
      showToast(`Parti URL: ${partyUrl}`);
    }
  });

  // Independent Sound Test Pad
  document.querySelectorAll("[data-sfx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      localAudio.unlock();
      const sfx = btn.dataset.sfx;
      if (sfx === "step") localAudio.playStep("metal");
      else if (sfx === "hit") localAudio.playHit("sabotage_small");
      else if (sfx === "deflect") localAudio.playShieldDeflect();
      else if (sfx === "jetpack") localAudio.playJetpack();
      else if (sfx === "blip") localAudio.playVoiceBlip("smug");
      else if (sfx === "victory") localAudio.playVictory();
    });
  });

  $("btn-obs-sound").addEventListener("click", async () => {
    try {
      await api("/api/game/action", "POST", { action: "sound_test" });
      showToast("📺 OBS sahnesine test sesi gönderildi!");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-test-commentator").addEventListener("click", async () => {
    try {
      await api("/api/game/action", "POST", { action: "test_commentator" });
      showToast("🎙️ Yapay zeka spiker test edildi!");
    } catch (err) {
      showToast(err.message);
    }
  });

  // Keyboard shortcuts 1-7
  window.addEventListener("keydown", async (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    const keyMap = { "1": "rose", "2": "donut", "3": "elevator", "4": "galaxy", "5": "like", "6": "comment" };
    if (!keyMap[e.key] && e.key !== "7") return;
    if (activeAdapterMode !== "mock") {
      showToast("⚠️ Canlı yayın aktif! Kısayollar için önce Mock moduna geçin.");
      return;
    }
    try {
      if (keyMap[e.key]) await triggerSim(keyMap[e.key]);
      else if (e.key === "7") await api("/api/mock/stress", "POST", { count: 100 });
    } catch (err) {
      showToast(err.message);
    }
  });

  function connectControlWS() {
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    ws = new WebSocket(`${proto}//${window.location.host}/ws/control`);
    ws.onopen = () => {
      pingSentAt = performance.now();
      ws.send(JSON.stringify({ msg_type: "ping", ts: pingSentAt }));
    };
    ws.onmessage = (ev) => {
      let msg;
      try {
        msg = JSON.parse(ev.data);
      } catch (_err) {
        return;
      }
      if (msg.msg_type === "pong") {
        const rtt = Math.max(1, Math.round(performance.now() - Number(msg.ts || pingSentAt)));
        $("tel-rtt").textContent = `RTT: ${rtt}ms`;
      } else if (msg.msg_type === "state_snapshot") {
        renderSnapshot(msg.data);
      } else if (msg.msg_type === "config_update") {
        applyConfigToForm(msg.data, false);
      } else if (msg.msg_type === "adapter_status") {
        renderAdapterStatus(msg.data);
      } else if (msg.msg_type === "telemetry") {
        renderTelemetry(msg.data, null);
      } else if (msg.msg_type === "highlight_added") {
        loadHighlights();
      } else if (msg.msg_type === "event") {
        prependFeedItem(msg.data, true);
        if (!stateRefreshTimer) {
          stateRefreshTimer = setTimeout(() => {
            stateRefreshTimer = null;
            api("/api/state")
              .then((snap) => {
                currentTowerLevel = snap.tower_level || 1;
                $("stat-coins").textContent = String(snap.total_coins || 0);
                $("stat-counts").textContent = `${snap.total_gifts || 0} / ${snap.total_likes || 0}`;
                $("stat-wins").textContent = `${snap.wins_count || 0} 🏆 / ${Number(snap.highest_meters || 0).toFixed(0)}m`;
                renderBoard("list-saboteurs", snap.saboteurs || [], true);
                renderBoard("list-saviors", snap.saviors || [], false);
                renderWinnersBoard("list-winners", snap.winners || []);
              })
              .catch(() => {});
          }, 450);
        }
      }
    };
    ws.onclose = () => {
      $("conn-dot").textContent = "WS Koptu — Bağlanıyor...";
      setTimeout(connectControlWS, 1500);
    };
  }

  setInterval(() => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      pingSentAt = performance.now();
      ws.send(JSON.stringify({ msg_type: "ping", ts: pingSentAt }));
    }
  }, 5000);

  Promise.all([api("/api/state"), api("/api/config")])
    .then(([snap, cfg]) => {
      renderSnapshot(snap);
      applyConfigToForm(cfg, true);
    })
    .catch(() => {});

  connectControlWS();
})();
