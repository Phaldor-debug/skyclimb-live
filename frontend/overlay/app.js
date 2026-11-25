(function () {
  const canvas = document.getElementById("game-canvas");
  const wsPill = document.getElementById("ws-pill");

  const avatars = new window.SkyClimbAvatars(200);
  const audio = new window.SkyClimbAudio();
  const engine = new window.SkyClimbEngine(canvas, avatars, audio);
  const isPreview = new URLSearchParams(window.location.search).get("preview") === "1";

  let ws = null;
  let reconnectDelay = 1000;
  let syncTimer = null;

  function setPill(visible, text) {
    wsPill.textContent = text || "";
    wsPill.classList.toggle("visible", Boolean(visible));
  }

  function wsUrl() {
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    return `${proto}//${window.location.host}/ws/overlay`;
  }

  function sendSync(winTriggered = false) {
    if (isPreview) return;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    try {
      ws.send(
        JSON.stringify({
          msg_type: "progress_sync",
          data: {
            meters: Number(engine.meters.toFixed(1)),
            checkpoint: Number(engine.checkpointMeters.toFixed(1)),
            tower_level: engine.towerLevel,
            win_triggered: Boolean(winTriggered),
          },
        })
      );
    } catch (_err) {
      // ignore transient socket error
    }
  }

  engine.onWinCallback = () => sendSync(true);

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
      case "event":
        engine.enqueueEvent(msg.data);
        break;
      case "control_action":
        if (msg.data && msg.data.action === "reset_round") {
          engine.resetRound();
          sendSync(false);
        } else if (msg.data && msg.data.action === "reset_session") {
          engine.resetSession();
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

  // Unlock Web Audio on first user click (relevant for browser testing; OBS unmutes automatically)
  window.addEventListener(
    "pointerdown",
    () => {
      audio._ensureCtx();
    },
    { passive: true }
  );

  if (!isPreview) {
    syncTimer = setInterval(() => sendSync(false), 1000);
  }
  window.addEventListener("beforeunload", () => {
    if (syncTimer) clearInterval(syncTimer);
  });

  engine.start();
  connect();
})();
