/**
 * Startup Offscreen Art Atlas (< 8MB VRAM) for zero per-frame gradient/shadowBlur cost.
 */
(function () {
  function makeRadialGlow(colorHex) {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const gctx = c.getContext("2d");
    const g = gctx.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0, colorHex);
    g.addColorStop(0.35, colorHex + "99");
    g.addColorStop(1, colorHex + "00");
    gctx.fillStyle = g;
    gctx.fillRect(0, 0, 128, 128);
    return c;
  }

  function makeShaftVignette(width) {
    const c = document.createElement("canvas");
    c.width = width;
    c.height = 1;
    const vctx = c.getContext("2d");
    const g = vctx.createLinearGradient(0, 0, width, 0);
    g.addColorStop(0, "rgba(6, 10, 24, 0.36)");
    g.addColorStop(0.14, "rgba(6, 10, 24, 0.08)");
    g.addColorStop(0.5, "rgba(6, 10, 24, 0.0)");
    g.addColorStop(0.86, "rgba(6, 10, 24, 0.08)");
    g.addColorStop(1, "rgba(6, 10, 24, 0.36)");
    vctx.fillStyle = g;
    vctx.fillRect(0, 0, width, 1);
    return c;
  }

  function makeCloudStrip(W) {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = 240;
    const cctx = c.getContext("2d");
    cctx.fillStyle = "rgba(226, 232, 240, 0.14)";
    for (let x = 0; x < W; x += 180) {
      [x, x - W, x + W].forEach((ox) => {
        if (ox < -160 || ox > W + 160) return;
        cctx.beginPath();
        cctx.arc(ox + 35, 145, 76, 0, Math.PI * 2);
        cctx.arc(ox + 95, 128, 92, 0, Math.PI * 2);
        cctx.arc(ox + 150, 152, 68, 0, Math.PI * 2);
        cctx.fill();
      });
    }
    return c;
  }

  function makeBeamStrip() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 512;
    const bctx = c.getContext("2d");
    const g = bctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, "rgba(255, 160, 80, 0.20)");
    g.addColorStop(1, "rgba(255, 160, 80, 0.0)");
    bctx.fillStyle = g;
    bctx.beginPath();
    bctx.moveTo(70, 0);
    bctx.lineTo(150, 0);
    bctx.lineTo(256, 512);
    bctx.lineTo(0, 512);
    bctx.closePath();
    bctx.fill();
    return c;
  }

  function makeElevatorStrip() {
    const c = document.createElement("canvas");
    c.width = 116;
    c.height = 1;
    const ectx = c.getContext("2d");
    const g = ectx.createLinearGradient(0, 0, 116, 0);
    g.addColorStop(0, "rgba(0, 240, 255, 0.0)");
    g.addColorStop(0.25, "rgba(0, 240, 255, 0.25)");
    g.addColorStop(0.5, "rgba(224, 255, 255, 0.65)");
    g.addColorStop(0.75, "rgba(0, 240, 255, 0.25)");
    g.addColorStop(1, "rgba(0, 240, 255, 0.0)");
    ectx.fillStyle = g;
    ectx.fillRect(0, 0, 116, 1);
    return c;
  }

  function makeSplatStamp() {
    const c = document.createElement("canvas");
    c.width = 220;
    c.height = 90;
    const sctx = c.getContext("2d");
    sctx.fillStyle = "rgba(255, 59, 127, 0.32)";
    sctx.beginPath();
    sctx.ellipse(110, 45, 96, 32, -0.05, 0, Math.PI * 2);
    sctx.fill();
    [
      [25, 20, 14],
      [195, 24, 12],
      [42, 74, 10],
      [175, 72, 13],
      [112, 10, 9],
    ].forEach(([x, y, r]) => {
      sctx.beginPath();
      sctx.arc(x, y, r, 0, Math.PI * 2);
      sctx.fill();
    });
    return c;
  }

  class SpriteAtlas {
    constructor(W, towerWidth) {
      this.glow = {
        pink: makeRadialGlow("#ff3b7f"),
        cyan: makeRadialGlow("#00f0ff"),
        gold: makeRadialGlow("#fbbf24"),
        green: makeRadialGlow("#10b981"),
        purple: makeRadialGlow("#a855f7"),
      };
      this.shaftVignette = makeShaftVignette(towerWidth);
      this.cloudStrip = makeCloudStrip(W);
      this.beamStrip = makeBeamStrip();
      this.elevatorStrip = makeElevatorStrip();
      this.splatStamp = makeSplatStamp();
    }
  }

  window.SkyClimbSprites = SpriteAtlas;
})();
