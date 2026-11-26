(function () {
  const params = new URLSearchParams(window.location.search);
  const isPreview = params.get("preview") === "1" || params.get("role") === "preview";
  const role = isPreview ? "preview" : "primary";

  const canvas = document.getElementById("game-canvas");
  const wsPill = document.getElementById("ws-pill");

  const avatars = new window.SkyClimbAvatars(200);
  const audio = new window.SkyClimbAudio();
  const engine = new window.SkyClimbEngine(canvas, avatars, audio, { isPreview });
  window.__skyclimbEngine = engine;

  let ws = null;
  let reconnectDelay = 1000;
  let isPrimaryLease = false;
  let syncTimer = null;
  let telemetryTimer = null;

  function setPill(visible, text) {
    wsPill.textContent = text || "";
    wsPill.classList.toggle("visible", Boolean(visible));
  }

  function wsUrl() {
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    return `${proto}//${window.location.host}/ws/overlay?role=${role}`;
  }

  function sendJson(obj) {
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    try {
      ws.send(JSON.stringify(obj));
    } catch (_err) {}
  }

  function sendSync(winTriggered = false, winner = null) {
    if (isPreview || !isPrimaryLease) return;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    const extras = engine.consumeSyncExtras();
    const w = winner || null;
    sendJson({
      msg_type: "progress_sync",
      data: {
        meters: Number(Math.min(1000, Math.max(0, engine.meters)).toFixed(1)),
        checkpoint: Number(Math.min(1000, Math.max(0, engine.checkpointMeters)).toFixed(1)),
        tower_level: engine.towerLevel,
        win_triggered: Boolean(winTriggered),
        reset_epoch: engine.resetEpoch,
        world_seed: engine.worldSeed,
        winner_user_id: w ? String(w.userId || "") : "",
        winner_username: w ? String(w.username || "") : "",
        winner_nickname: w ? String(w.nickname || "") : "",
        winner_avatar_url: w ? String(w.avatarUrl || "") : "",
        winner_coins: w ? Math.max(0, Math.round(w.coinsSpent || 0)) : 0,
        last_fall: engine.lastFall,
        new_scars: extras.new_scars,
        new_highlights: extras.new_highlights,
      },
    });
  }

  function sendTelemetry() {
    if (isPreview || !isPrimaryLease) return;
    sendJson({
      msg_type: "telemetry",
      data: engine.getTelemetry(),
    });
  }

  engine.onWinCallback = (winner) => sendSync(true, winner);

  function handleMessage(raw) {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch (_err) {
      return;
    }

    switch (msg.msg_type) {
      case "state_snapshot":
        engine.applySnapshot(msg.data);
        break;
      case "config_update":
        engine.applyConfig(msg.data);
        break;
      case "lease_update":
        isPrimaryLease = Boolean(msg.data && msg.data.is_primary);
        break;
      case "adapter_status":
        if (msg.data && msg.data.mode) {
          engine.isSimulation = msg.data.mode === "mock";
        }
        break;
      case "event":
        engine.enqueueEvent(msg.data);
        break;
      case "moderation_redact":
        engine.applyModerationRedact(msg.data);
        break;
      case "control_action":
        engine.handleControlAction(msg.data);
        if (msg.data && (msg.data.action === "reset_round" || msg.data.action === "reset_session")) {
          sendSync(false);
        }
        break;
      default:
        break;
    }
  }

  function connect() {
    setPill(true, "Sunucuya bağlanıyor...");
    ws = new WebSocket(wsUrl());

    ws.onopen = () => {
      reconnectDelay = 1000;
      setPill(false, "");
    };

    ws.onmessage = (ev) => handleMessage(ev.data);

    ws.onclose = () => {
      isPrimaryLease = false;
      setPill(true, "Yeniden bağlanılıyor...");
      setTimeout(connect, reconnectDelay);
      reconnectDelay = Math.min(15000, reconnectDelay * 1.5);
    };

    ws.onerror = () => {
      try {
        ws.close();
      } catch (_err) {}
    };
  }

  window.addEventListener(
    "pointerdown",
    () => {
      audio.unlock();
    },
    { passive: true }
  );

  if (!isPreview) {
    syncTimer = setInterval(() => sendSync(false), 1000);
    telemetryTimer = setInterval(sendTelemetry, 500);
  }
  window.addEventListener("beforeunload", () => {
    if (syncTimer) clearInterval(syncTimer);
    if (telemetryTimer) clearInterval(telemetryTimer);
  });

  engine.start();
  connect();
})();
