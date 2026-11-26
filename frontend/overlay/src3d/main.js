import { SkyClimb3DEngine } from './engine3d.js';

window.SkyClimbEngine = function (canvasIgnored, avatarCache, audioEngine, options = {}) {
  const webglCanvas = document.getElementById('webgl-canvas') || canvasIgnored;
  const hudCanvas = document.getElementById('hud-canvas') || canvasIgnored;
  return new SkyClimb3DEngine(webglCanvas, hudCanvas, avatarCache, audioEngine, options);
};
