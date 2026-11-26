import * as THREE from 'three';

export function makeCheckeredTrackTexture() {
  return makeStadiumAsphaltTexture();
}

export function makeStadiumAsphaltTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Semi-realistic slate asphalt base
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, '#1e293b');
  grad.addColorStop(0.5, '#334155');
  grad.addColorStop(1, '#1e293b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Asphalt micro-grain aggregate
  let seed = 4219;
  for (let i = 0; i < 3600; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const x = seed & 511;
    const y = (seed >>> 9) & 511;
    const bright = (seed >>> 18) & 1;
    ctx.fillStyle = bright ? 'rgba(255,255,255,0.065)' : 'rgba(2,6,23,0.14)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Subtle horizontal concrete expansion joints
  ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
  for (let y = 0; y < 512; y += 128) {
    ctx.fillRect(0, y, 512, 4);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(0, y + 4, 512, 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
  }

  // 5-lane track divider dashes (at 1/5, 2/5, 3/5, 4/5 of width)
  ctx.fillStyle = 'rgba(248, 250, 252, 0.52)';
  const laneXs = [102, 205, 307, 410];
  for (let i = 0; i < laneXs.length; i++) {
    const lx = laneXs[i];
    for (let y = 18; y < 512; y += 128) {
      ctx.fillRect(lx - 3, y, 6, 72);
    }
  }

  // Bold outer shoulder warning lines
  ctx.fillStyle = 'rgba(251, 191, 36, 0.82)';
  ctx.fillRect(10, 0, 10, 512);
  ctx.fillRect(492, 0, 10, 512);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function makeBrushedMetalTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 256, 256);
  g.addColorStop(0, '#94a3b8');
  g.addColorStop(0.5, '#cbd5e1');
  g.addColorStop(1, '#64748b');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.08)';
    ctx.fillRect(0, y, 256, 2);
  }
  // Panel rivets
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 244, 244);
  ctx.fillStyle = '#334155';
  [20, 236].forEach((rx) => {
    [20, 128, 236].forEach((ry) => {
      ctx.beginPath();
      ctx.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeStoneTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#78716c';
  ctx.fillRect(0, 0, 256, 256);
  let s = 9187;
  for (let i = 0; i < 1600; i++) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const x = s & 255;
    const y = (s >>> 8) & 255;
    const sz = 2 + ((s >>> 16) & 5);
    ctx.fillStyle = ((s >>> 20) & 1) ? 'rgba(214, 211, 209, 0.18)' : 'rgba(41, 37, 36, 0.25)';
    ctx.fillRect(x, y, sz, sz);
  }
  ctx.strokeStyle = 'rgba(28, 25, 23, 0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(20, 40);
  ctx.lineTo(110, 95);
  ctx.lineTo(190, 60);
  ctx.moveTo(40, 180);
  ctx.lineTo(140, 145);
  ctx.lineTo(230, 210);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeHazardChevronTexture() {
  return makeStripeTexture('#fbbf24', '#18181b');
}

export function makeBoostPadTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#082f49';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 30; y < 256; y += 76) {
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(28, y + 48);
    ctx.lineTo(128, y);
    ctx.lineTo(228, y + 48);
    ctx.lineTo(200, y + 66);
    ctx.lineTo(128, y + 30);
    ctx.lineTo(56, y + 66);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeFinishCheckerTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  const sq = 32;
  for (let y = 0; y < 2; y++) {
    for (let x = 0; x < 8; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? '#0f172a' : '#ffffff';
      ctx.fillRect(x * sq, y * sq, sq, sq);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeStripeTexture(colorA = '#ffffff', colorB = '#ff3b7f') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = colorA;
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = colorB;
  for (let i = -256; i < 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 32, 0);
    ctx.lineTo(i + 288, 256);
    ctx.lineTo(i + 256, 256);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class PfpTextureCache {
  constructor(maxSlots = 64) {
    this.maxSlots = maxSlots;
    this.safeMode = false;
    this.epoch = 0;
    this.version = 0;
    this.redactedKeys = new Set();
    this.textures = new Map();
    this.initialCache = new Map();
    this.inFlight = new Set();
    this.uploadQueue = [];
    this.failedAt = new Map();
    this.defaultTexture = this._makePlaceholderTexture('?', '#334155');
  }

  setSafeMode(enabled) {
    const next = Boolean(enabled);
    if (this.safeMode !== next) {
      this.safeMode = next;
      if (next) this.clearAllNonDefault();
    }
  }

  clearAllNonDefault() {
    this.epoch += 1;
    this.version += 1;
    for (const tex of this.textures.values()) {
      tex.dispose();
    }
    this.textures.clear();
    this.uploadQueue.length = 0;
  }

  _matchesKeys(url, keys) {
    const lu = url.toLowerCase();
    return keys.some((raw) => {
      const k = String(raw || '').trim().toLowerCase();
      if (!k) return false;
      return lu.includes(encodeURIComponent(k).toLowerCase()) || lu.includes(k);
    });
  }

  redactKeys(keys) {
    if (!keys || !keys.length) return;
    this.version += 1;
    for (const raw of keys) {
      const k = String(raw || '').trim().toLowerCase();
      if (k) this.redactedKeys.add(k);
    }
    for (const [url, tex] of this.textures.entries()) {
      if (this._matchesKeys(url, keys)) {
        tex.dispose();
        this.textures.delete(url);
      }
    }
    this.uploadQueue = this.uploadQueue.filter((item) => !this._matchesKeys(item.targetUrl, keys));
  }

  _getInitialTexture(seed = 'u') {
    const clean = String(seed || 'u').trim();
    let letter = 'İ';
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (/[a-zA-Z0-9\u00C0-\u024F\u0400-\u04FF]/.test(ch)) {
        letter = ch.toUpperCase();
        break;
      }
    }
    const palette = ['#ff3b7f', '#0ea5e9', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899'];
    let h = 0;
    for (let i = 0; i < clean.length; i++) h = (h * 31 + clean.charCodeAt(i)) >>> 0;
    const bg = palette[h % palette.length];
    const cacheKey = `${letter}_${bg}`;
    const existing = this.initialCache.get(cacheKey);
    if (existing) return existing;

    const tex = this._makePlaceholderTexture(letter, bg);
    this.initialCache.set(cacheKey, tex);
    while (this.initialCache.size > 64) {
      const oldestKey = this.initialCache.keys().next().value;
      const oldTex = this.initialCache.get(oldestKey);
      if (oldTex) oldTex.dispose();
      this.initialCache.delete(oldestKey);
    }
    return tex;
  }

  _makePlaceholderTexture(letter = '?', bgColor = '#1e293b') {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.arc(64, 64, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 54px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, 64, 67);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  getTexture(url, fallbackSeed = 'user') {
    const safeSeed = String(fallbackSeed || 'user').trim().replace(/\//g, '_') || 'user';
    const targetUrl =
      this.safeMode || !url
        ? `/api/avatar/fallback/${encodeURIComponent(safeSeed)}.svg`
        : url;

    if (this.redactedKeys.size > 0) {
      const redactedList = Array.from(this.redactedKeys);
      if (this._matchesKeys(targetUrl, redactedList) || this._matchesKeys(safeSeed, redactedList)) {
        return this.defaultTexture;
      }
    }

    const hit = this.textures.get(targetUrl);
    if (hit) {
      this.textures.delete(targetUrl);
      this.textures.set(targetUrl, hit);
      return hit;
    }

    const failTs = this.failedAt.get(targetUrl);
    if (failTs && performance.now() - failTs < 10000) {
      return this._getInitialTexture(safeSeed);
    }

    if (!this.inFlight.has(targetUrl)) {
      this._fetchAndQueue(targetUrl, safeSeed);
    }
    return this._getInitialTexture(safeSeed);
  }

  async _fetchAndQueue(targetUrl, fallbackSeed) {
    this.inFlight.add(targetUrl);
    const reqEpoch = this.epoch;
    try {
      let resp = await fetch(targetUrl, { mode: 'cors' });
      if (!resp.ok) {
        const fbUrl = `/api/avatar/fallback/${encodeURIComponent(fallbackSeed)}.svg`;
        if (targetUrl !== fbUrl) {
          resp = await fetch(fbUrl);
        }
      }
      if (!resp.ok) {
        this._markFailed(targetUrl);
        return;
      }
      const blob = await resp.blob();
      const objUrl = URL.createObjectURL(blob);
      try {
        const img = new Image();
        img.decoding = 'async';
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = objUrl;
        });
        if (reqEpoch !== this.epoch) return;
        if (this.redactedKeys.size > 0 && this._matchesKeys(targetUrl, Array.from(this.redactedKeys))) return;
        this.uploadQueue.push({ targetUrl, img, reqEpoch });
      } finally {
        URL.revokeObjectURL(objUrl);
      }
    } catch (_err) {
      this._markFailed(targetUrl);
    } finally {
      this.inFlight.delete(targetUrl);
    }
  }

  _markFailed(key) {
    this.failedAt.set(key, performance.now());
    while (this.failedAt.size > this.maxSlots) {
      this.failedAt.delete(this.failedAt.keys().next().value);
    }
  }

  processUploads(maxPerFrame = 1) {
    let processed = 0;
    while (this.uploadQueue.length > 0 && processed < maxPerFrame) {
      const item = this.uploadQueue.shift();
      if (item.reqEpoch !== this.epoch) continue;
      if (this.redactedKeys.size > 0 && this._matchesKeys(item.targetUrl, Array.from(this.redactedKeys))) continue;
      processed += 1;
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 128, 128);
      ctx.save();
      ctx.beginPath();
      ctx.arc(64, 64, 56, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(item.img, 8, 8, 112, 112);
      ctx.restore();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(64, 64, 57, 0, Math.PI * 2);
      ctx.stroke();

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      this._put(item.targetUrl, tex);
    }
  }

  _put(key, tex) {
    if (this.textures.has(key)) {
      this.textures.get(key).dispose();
      this.textures.delete(key);
    }
    this.textures.set(key, tex);
    while (this.textures.size > this.maxSlots) {
      const oldestKey = this.textures.keys().next().value;
      const oldTex = this.textures.get(oldestKey);
      if (oldTex) oldTex.dispose();
      this.textures.delete(oldestKey);
    }
  }

  dispose() {
    this.clearAllNonDefault();
    for (const tex of this.initialCache.values()) {
      tex.dispose();
    }
    this.initialCache.clear();
    this.defaultTexture.dispose();
  }
}
