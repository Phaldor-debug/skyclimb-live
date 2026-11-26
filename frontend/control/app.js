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
    ["stats", "gifts", "config", "preflight"].forEach((id) => {
      $(`rtab-${id}`).classList.toggle("hidden", id !== name);
    });
    if (name === "preflight") loadPreflight();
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
    $("tel-objects").textContent = `Kaya/Parç: ${tel.active_boulders || 0}/${tel.active_particles || 0}`;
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

    renderBoard("list-saboteurs", snap.saboteurs || [], true);
    renderBoard("list-saviors", snap.saviors || [], false);

    const feed = $("event-feed");
    feed.innerHTML = "";
    (snap.recent_events || []).slice(0, 30).forEach((ev) => prependFeedItem(ev, false));

    renderTelemetry(snap.telemetry, snap);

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
      rightWrap.style.gap = "6px";

      const coinStrong = document.createElement("strong");
      coinStrong.textContent = `${entry.total_coins}🪙`;
      rightWrap.appendChild(coinStrong);

      if (allowPin) {
        const pin = document.createElement("button");
        pin.className = "pin-btn";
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

      li.appendChild(nameSpan);
      li.appendChild(rightWrap);
      ul.appendChild(li);
    });
  }

  function formatEventText(ev) {
    if (ev.type === "gift") return `🎁 ${ev.nickname}: ${ev.gift_name} x${ev.count} (${ev.coins * ev.count}🪙)`;
    if (ev.type === "like") return `❤️ ${ev.nickname}: +${ev.count} beğeni`;
    if (ev.type === "comment") return `💬 ${ev.nickname}: ${ev.comment_text}`;
    if (ev.type === "follow") return `⭐ ${ev.nickname} takip etti!`;
    return `${ev.type}: ${ev.nickname}`;
  }

  function prependFeedItem(ev, cap = true) {
    const feed = $("event-feed");
    const li = document.createElement("li");
    li.className = ev.type || "";
    const left = document.createElement("span");
    left.textContent = formatEventText(ev);
    const right = document.createElement("span");
    right.style.color = "#64748b";
    right.textContent = new Date((ev.timestamp || Date.now() / 1000) * 1000).toLocaleTimeString("tr-TR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    li.appendChild(left);
    li.appendChild(right);
    if (cap) {
      feed.prepend(li);
      while (feed.children.length > 30) feed.removeChild(feed.lastChild);
    } else {
      feed.appendChild(li);
    }
  }

  function renderGiftRulesTable(rules) {
    const tbody = $("gift-rules-body");
    tbody.innerHTML = "";
    (rules || []).forEach((rule, idx) => {
      const tr = document.createElement("tr");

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
      inpPow.style.width = "60px";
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
    return rows.map((tr, i) => {
      const existing = (currentConfig && currentConfig.gift_rules[i]) || {};
      const gName = tr.querySelector('[data-field="gift_name"]').value.trim() || "Gift";
      return {
        gift_name: gName,
        display_label: existing.display_label || gName,
        icon: existing.icon || "🎁",
        coins: Math.max(1, Number(tr.querySelector('[data-field="coins"]').value) || 1),
        effect: tr.querySelector('[data-field="effect"]').value,
        power: Math.max(0.2, Math.min(10, Number(tr.querySelector('[data-field="power"]').value) || 1.0)),
        enabled: tr.querySelector('[data-field="enabled"]').checked,
        gift_id: existing.gift_id || null,
      };
    });
  }

  function applyConfigToForm(cfg, force = false) {
    if (!cfg) return;
    currentConfig = cfg;
    $("btn-safezone-toggle").classList.toggle("active", Boolean(cfg.show_safe_zone));
    if (!giftsDirty || force) {
      renderGiftRulesTable(cfg.gift_rules || []);
    }

    if (formDirty && !force) return;

    $("cfg-cta").value = cfg.cta_text || "";
    $("cfg-theme").value = cfg.theme_override || "auto";
    $("cfg-fx").value = cfg.fx_quality || "high";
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
    $("cfg-boss-pierce").checked = cfg.boss_pierces_shield !== false;
    $("cfg-photo-safe").checked = cfg.photosensitive_safe !== false;
    $("cfg-blocked").value = (cfg.blocked_words || []).join(", ");

    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.preset === cfg.chaos_preset);
    });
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
    };
    const payload = map[kind];
    if (!payload) return;
    await api("/api/mock/event", "POST", payload);
  }

  // Tab bindings
  document.querySelectorAll(".tab").forEach((t) => {
    t.addEventListener("click", () => setModeTab(t.dataset.mode));
  });
  document.querySelectorAll(".rtab").forEach((t) => {
    t.addEventListener("click", () => setRightTab(t.dataset.rtab));
  });

  // Mark config form dirty when user edits fields
  ["cfg-cta", "cfg-theme", "cfg-fx", "cfg-climb-sec", "cfg-drop-min", "cfg-drop-max", "cfg-sfx-vol", "cfg-mus-vol", "cfg-ambient", "cfg-muted", "cfg-boss-pierce", "cfg-photo-safe", "cfg-blocked"].forEach((id) => {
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

  $("btn-reset-round").addEventListener("click", async () => {
    try {
      await api("/api/game/action", "POST", { action: "reset_round" });
      showToast("🔄 Tur sıfırlandı");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-reset-session").addEventListener("click", async () => {
    if (!window.confirm("Tüm oturum jetonları, rekorlar ve liderlik tablosu sıfırlanacak. Emin misiniz?")) return;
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
        applyConfigToForm(cfg, true);
        $("dirty-indicator").textContent = "Preset uygulandı";
        showToast(`⚡ Preset uygulandı: ${btn.textContent.trim()}`);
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
    const nextCfg = {
      ...currentConfig,
      cta_text: $("cfg-cta").value.trim() || currentConfig.cta_text,
      theme_override: $("cfg-theme").value,
      fx_quality: $("cfg-fx").value,
      uninterrupted_climb_seconds: Number($("cfg-climb-sec").value) || 150,
      base_rose_drop_min: Number($("cfg-drop-min").value) || 2,
      base_rose_drop_max: Number($("cfg-drop-max").value) || 15,
      sound_volume: Number($("cfg-sfx-vol").value),
      sfx_volume: Number($("cfg-sfx-vol").value),
      music_volume: Number($("cfg-mus-vol").value),
      ambient_music: $("cfg-ambient").checked,
      muted: $("cfg-muted").checked,
      boss_pierces_shield: $("cfg-boss-pierce").checked,
      photosensitive_safe: $("cfg-photo-safe").checked,
      blocked_words: blocked,
    };
    try {
      const saved = await api("/api/config", "PUT", nextCfg);
      formDirty = false;
      $("dirty-indicator").textContent = "Tüm ayarlar güncel";
      applyConfigToForm(saved, true);
      showToast("💾 Ayarlar kaydedildi ve yayına aktarıldı");
    } catch (err) {
      showToast(`Ayar hatası: ${err.message}`);
    }
  });

  $("btn-add-gift").addEventListener("click", () => {
    if (!currentConfig) return;
    currentConfig.gift_rules = collectGiftRulesFromTable();
    currentConfig.gift_rules.push({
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
    renderGiftRulesTable(currentConfig.gift_rules);
  });

  $("btn-save-gifts").addEventListener("click", async () => {
    if (!currentConfig) return;
    try {
      const updated = { ...currentConfig, gift_rules: collectGiftRulesFromTable() };
      const saved = await api("/api/config", "PUT", updated);
      giftsDirty = false;
      applyConfigToForm(saved, true);
      showToast("🎁 Hediye kuralları kaydedildi!");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("btn-refresh-preflight").addEventListener("click", loadPreflight);

  $("btn-copy-obs").addEventListener("click", async () => {
    const url = `${window.location.origin}/`;
    try {
      await navigator.clipboard.writeText(url);
      showToast(`📋 OBS URL kopyalandı: ${url}`);
    } catch (_err) {
      showToast(`OBS URL: ${url}`);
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
      else if (sfx === "checkpoint") localAudio.playCheckpoint();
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
      } else if (msg.msg_type === "event") {
        prependFeedItem(msg.data, true);
        // Debounced live counters update (avoids 40 parallel GETs during 100-Rose bursts!)
        if (!stateRefreshTimer) {
          stateRefreshTimer = setTimeout(() => {
            stateRefreshTimer = null;
            api("/api/state").then((snap) => {
              currentTowerLevel = snap.tower_level || 1;
              $("stat-coins").textContent = String(snap.total_coins || 0);
              $("stat-counts").textContent = `${snap.total_gifts || 0} / ${snap.total_likes || 0}`;
              $("stat-wins").textContent = `${snap.wins_count || 0} 🏆 / ${Number(snap.highest_meters || 0).toFixed(0)}m`;
              renderBoard("list-saboteurs", snap.saboteurs || [], true);
              renderBoard("list-saviors", snap.saviors || [], false);
            }).catch(() => {});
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
