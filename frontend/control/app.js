(function () {
  const $ = (id) => document.getElementById(id);

  let selectedMode = "mock";
  let activeAdapterMode = "mock";
  let initialTabSynced = false;
  let currentConfig = null;
  let demoEnabled = false;
  let safeZoneEnabled = false;
  let ws = null;

  function showToast(text) {
    const el = $("toast");
    el.textContent = text;
    el.classList.remove("hidden");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add("hidden"), 2500);
  }

  async function api(path, method = "GET", body = null) {
    const opts = { method, headers: { "Content-Type": "application/json" } };
    if (body !== null) opts.body = JSON.stringify(body);
    const resp = await fetch(path, opts);
    if (!resp.ok) {
      const msg = await resp.text();
      throw new Error(msg || `HTTP ${resp.status}`);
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

  function renderAdapterStatus(st) {
    if (!st) return;
    activeAdapterMode = st.mode || "mock";
    const badge = $("adapter-badge");
    const detail = $("conn-detail");
    const dot = $("conn-dot");

    detail.textContent = st.detail || "";
    demoEnabled = Boolean(st.demo_enabled);
    const demoBtn = $("btn-demo-toggle");
    demoBtn.textContent = demoEnabled ? "⏸️ Demo Modu: AÇIK" : "▶️ Demo Modu: KAPALI";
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
    $("stat-level").textContent = `Kule #${snap.tower_level || 1}`;
    $("stat-meters").textContent = `${Number(snap.current_meters || 0).toFixed(1)} m`;
    $("stat-coins").textContent = String(snap.total_coins || 0);
    $("stat-counts").textContent = `${snap.total_gifts || 0} / ${snap.total_likes || 0}`;
    $("stat-wins").textContent = `${snap.wins_count || 0} 🏆 / ${Number(snap.highest_meters || 0).toFixed(0)}m`;

    renderBoard("list-saboteurs", snap.saboteurs || []);
    renderBoard("list-saviors", snap.saviors || []);

    const feed = $("event-feed");
    feed.innerHTML = "";
    (snap.recent_events || []).slice(0, 30).forEach((ev) => prependFeedItem(ev, false));

    if (snap.adapter_status) {
      renderAdapterStatus(snap.adapter_status);
      if (!initialTabSynced) {
        setModeTab(snap.adapter_status.mode || "mock");
        initialTabSynced = true;
      }
    }
  }

  function renderBoard(id, items) {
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
      const coinSpan = document.createElement("strong");
      coinSpan.textContent = `${entry.total_coins} 🪙`;
      li.appendChild(nameSpan);
      li.appendChild(coinSpan);
      ul.appendChild(li);
    });
  }

  function formatEventText(ev) {
    if (ev.type === "gift") {
      return `🎁 ${ev.nickname}: ${ev.gift_name} x${ev.count} (${ev.coins * ev.count}🪙)`;
    }
    if (ev.type === "like") {
      return `❤️ ${ev.nickname}: +${ev.count} beğeni`;
    }
    if (ev.type === "comment") {
      return `💬 ${ev.nickname}: ${ev.comment_text}`;
    }
    if (ev.type === "follow") {
      return `⭐ ${ev.nickname} takip etti!`;
    }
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

  function applyConfigToForm(cfg) {
    if (!cfg) return;
    currentConfig = cfg;
    $("cfg-climb-sec").value = cfg.uninterrupted_climb_seconds;
    $("cfg-drop-min").value = cfg.base_rose_drop_min;
    $("cfg-drop-max").value = cfg.base_rose_drop_max;
    $("cfg-volume").value = cfg.sound_volume;
    $("cfg-vol-label").textContent = `${Math.round(cfg.sound_volume * 100)}%`;
    $("cfg-muted").checked = Boolean(cfg.muted);
    safeZoneEnabled = Boolean(cfg.show_safe_zone);
    $("btn-safezone-toggle").classList.toggle("active", safeZoneEnabled);
  }

  async function triggerSim(kind) {
    const username = $("sim-username").value.trim() || "ayse_kralice";
    const commentText = $("sim-comment").value.trim() || "Hadi tırman!";
    const map = {
      rose: { type: "gift", username, nickname: username, gift_name: "Rose", coins: 1, count: 1 },
      donut: { type: "gift", username, nickname: username, gift_name: "Doughnut", coins: 30, count: 1 },
      elevator: { type: "gift", username, nickname: username, gift_name: "Perfume", coins: 20, count: 1 },
      galaxy: { type: "gift", username, nickname: username, gift_name: "Galaxy", coins: 1000, count: 1 },
      like: { type: "like", username, nickname: username, count: 15 },
      comment: { type: "comment", username, nickname: username, comment_text: commentText },
    };
    const payload = map[kind];
    if (!payload) return;
    await api("/api/mock/event", "POST", payload);
  }

  // Bind UI controls
  document.querySelectorAll(".tab").forEach((t) => {
    t.addEventListener("click", () => setModeTab(t.dataset.mode));
  });

  document.querySelectorAll(".sim-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await triggerSim(btn.dataset.sim);
      } catch (err) {
        showToast(`Simülasyon hatası: ${err.message}`);
      }
    });
  });

  $("btn-stress").addEventListener("click", async () => {
    try {
      await api("/api/mock/stress", "POST", { count: 100 });
      showToast("🔥 100 Gül fırtınası başlatıldı!");
    } catch (err) {
      showToast(`Hata: ${err.message}`);
    }
  });

  $("btn-demo-toggle").addEventListener("click", async () => {
    try {
      const st = await api("/api/mock/demo", "POST", { enabled: !demoEnabled });
      renderAdapterStatus(st);
    } catch (err) {
      showToast(`Hata: ${err.message}`);
    }
  });

  $("btn-safezone-toggle").addEventListener("click", async () => {
    try {
      const res = await api("/api/game/action", "POST", { action: "toggle_safe_zone" });
      applyConfigToForm(res.config);
    } catch (err) {
      showToast(`Hata: ${err.message}`);
    }
  });

  $("btn-reset-round").addEventListener("click", async () => {
    try {
      await api("/api/game/action", "POST", { action: "reset_round" });
      showToast("🔄 Tur sıfırlandı");
    } catch (err) {
      showToast(`Hata: ${err.message}`);
    }
  });

  $("btn-reset-session").addEventListener("click", async () => {
    try {
      await api("/api/game/action", "POST", { action: "reset_session" });
      const snap = await api("/api/state");
      renderSnapshot(snap);
      showToast("🗑️ Oturum sıfırlandı");
    } catch (err) {
      showToast(`Hata: ${err.message}`);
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

  $("cfg-volume").addEventListener("input", () => {
    $("cfg-vol-label").textContent = `${Math.round(Number($("cfg-volume").value) * 100)}%`;
  });

  $("btn-save-config").addEventListener("click", async () => {
    if (!currentConfig) return;
    const nextCfg = {
      ...currentConfig,
      uninterrupted_climb_seconds: Number($("cfg-climb-sec").value) || 220,
      base_rose_drop_min: Number($("cfg-drop-min").value) || 2,
      base_rose_drop_max: Number($("cfg-drop-max").value) || 15,
      sound_volume: Number($("cfg-volume").value),
      muted: $("cfg-muted").checked,
    };
    try {
      const saved = await api("/api/config", "PUT", nextCfg);
      applyConfigToForm(saved);
      showToast("💾 Ayarlar kaydedildi ve yayına aktarıldı");
    } catch (err) {
      showToast(`Ayar hatası: ${err.message}`);
    }
  });

  $("btn-copy-obs").addEventListener("click", async () => {
    const url = `${window.location.origin}/`;
    try {
      await navigator.clipboard.writeText(url);
      showToast(`📋 Kopyalandı: ${url}`);
    } catch (_err) {
      showToast(`OBS Adresi: ${url}`);
    }
  });

  // Keyboard shortcuts 1-7 (ignored while typing or holding modifier keys, and safe during live broadcasts)
  window.addEventListener("keydown", async (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    const keyMap = { "1": "rose", "2": "donut", "3": "elevator", "4": "galaxy", "5": "like", "6": "comment" };
    if (!keyMap[e.key] && e.key !== "7") return;
    if (activeAdapterMode !== "mock") {
      showToast("⚠️ Canlı yayın aktif! Kısayollar için önce Mock Simülatör'e geçin.");
      return;
    }
    try {
      if (keyMap[e.key]) {
        await triggerSim(keyMap[e.key]);
      } else if (e.key === "7") {
        await api("/api/mock/stress", "POST", { count: 100 });
        showToast("🔥 100 Gül fırtınası başlatıldı!");
      }
    } catch (err) {
      showToast(`Hata: ${err.message}`);
    }
  });

  function connectControlWS() {
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    ws = new WebSocket(`${proto}//${window.location.host}/ws/control`);
    ws.onmessage = (ev) => {
      let msg;
      try {
        msg = JSON.parse(ev.data);
      } catch (_err) {
        return;
      }
      if (msg.msg_type === "state_snapshot") {
        renderSnapshot(msg.data);
      } else if (msg.msg_type === "config_update") {
        applyConfigToForm(msg.data);
      } else if (msg.msg_type === "adapter_status") {
        renderAdapterStatus(msg.data);
      } else if (msg.msg_type === "event") {
        prependFeedItem(msg.data, true);
      }
    };
    ws.onclose = () => {
      setTimeout(connectControlWS, 1500);
    };
  }

  // Initial state poll + WS
  Promise.all([api("/api/state"), api("/api/config")])
    .then(([snap, cfg]) => {
      renderSnapshot(snap);
      applyConfigToForm(cfg);
    })
    .catch(() => {});

  // Keep stats fresh every 1.2s
  setInterval(() => {
    api("/api/state")
      .then((snap) => {
        $("stat-level").textContent = `Kule #${snap.tower_level || 1}`;
        $("stat-meters").textContent = `${Number(snap.current_meters || 0).toFixed(1)} m`;
        $("stat-coins").textContent = String(snap.total_coins || 0);
        $("stat-counts").textContent = `${snap.total_gifts || 0} / ${snap.total_likes || 0}`;
        $("stat-wins").textContent = `${snap.wins_count || 0} 🏆 / ${Number(snap.highest_meters || 0).toFixed(0)}m`;
        renderBoard("list-saboteurs", snap.saboteurs || []);
        renderBoard("list-saviors", snap.saviors || []);
      })
      .catch(() => {});
  }, 1200);

  connectControlWS();
})();
