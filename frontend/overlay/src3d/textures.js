import * as THREE from 'three';

export function makeCheckeredTrackTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Crisp glossy Fall Guys alternating tile squares with strong contrast
  const cols = 4;
  const rows = 4;
  const cw = 512 / cols;
  const ch = 512 / rows;
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const even = (r + k) % 2 === 0;
      ctx.fillStyle = even ? '#ffffff' : '#64748b';
      ctx.fillRect(k * cw, r * ch, cw, ch);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.lineWidth = 4;
      ctx.strokeRect(k * cw + 2, r * ch + 2, cw - 4, ch - 4);
    }
  }
  // Crisp center racing dashes
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.fillRect(246, 20, 20, 190);
  ctx.fillRect(246, 276, 20, 190);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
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
