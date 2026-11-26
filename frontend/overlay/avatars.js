/**
 * Bounded LRU ImageBitmap cache for TikTok viewer avatars.
 * Pre-clips avatars into a 128x128 circle offscreen bitmap at load time so
 * rendering never executes save/arc/clip/restore every frame.
 */
class AvatarCache {
  constructor(maxEntries = 200) {
    this.maxEntries = maxEntries;
    this.cache = new Map();
    this.inFlight = new Map();
    this.failedAt = new Map();
    this.safeMode = false;
  }

  setSafeMode(enabled) {
    this.safeMode = Boolean(enabled);
  }

  get(url, fallbackSeed = "user") {
    const safeSeed = String(fallbackSeed || "user").trim().replace(/\//g, "_") || "user";
    const targetUrl =
      this.safeMode || !url
        ? `/api/avatar/fallback/${encodeURIComponent(safeSeed)}.svg`
        : url;
    const hit = this.cache.get(targetUrl);
    if (hit) {
      this.cache.delete(targetUrl);
      this.cache.set(targetUrl, hit);
      return hit;
    }
    const failTs = this.failedAt.get(targetUrl);
    if (failTs && performance.now() - failTs < 10000) {
      return null;
    }
    if (!this.inFlight.has(targetUrl)) {
      this._load(targetUrl, safeSeed);
    }
    return null;
  }

  async _rasterizeCircleBitmap(blob) {
    const objUrl = URL.createObjectURL(blob);
    try {
      const img = new Image();
      img.decoding = "async";
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = objUrl;
      });
      const size = 128;
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const octx = off.getContext("2d");
      octx.beginPath();
      octx.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2);
      octx.clip();
      octx.drawImage(img, 0, 0, size, size);
      return await createImageBitmap(off);
    } finally {
      URL.revokeObjectURL(objUrl);
    }
  }

  async _load(targetUrl, fallbackSeed) {
    const promise = (async () => {
      try {
        let resp = await fetch(targetUrl, { mode: "cors" });
        if (!resp.ok) {
          const fbUrl = `/api/avatar/fallback/${encodeURIComponent(fallbackSeed)}.svg`;
          if (targetUrl !== fbUrl) {
            resp = await fetch(fbUrl);
          }
        }
        if (!resp.ok) {
          this._markFailed(targetUrl);
          return null;
        }
        const blob = await resp.blob();
        const bitmap = await this._rasterizeCircleBitmap(blob);
        if (bitmap) {
          this.failedAt.delete(targetUrl);
          this._put(targetUrl, bitmap);
        } else {
          this._markFailed(targetUrl);
        }
        return bitmap;
      } catch (_err) {
        this._markFailed(targetUrl);
        return null;
      } finally {
        this.inFlight.delete(targetUrl);
      }
    })();
    this.inFlight.set(targetUrl, promise);
  }

  _markFailed(key) {
    this.failedAt.set(key, performance.now());
    while (this.failedAt.size > this.maxEntries) {
      this.failedAt.delete(this.failedAt.keys().next().value);
    }
  }

  _put(key, bitmap) {
    if (this.cache.has(key)) {
      const old = this.cache.get(key);
      if (old && typeof old.close === "function") old.close();
      this.cache.delete(key);
    }
    this.cache.set(key, bitmap);
    while (this.cache.size > this.maxEntries) {
      const oldestKey = this.cache.keys().next().value;
      const oldestBmp = this.cache.get(oldestKey);
      this.cache.delete(oldestKey);
      if (oldestBmp && typeof oldestBmp.close === "function") {
        oldestBmp.close();
      }
    }
  }
}

window.SkyClimbAvatars = AvatarCache;
