/**
 * Bounded LRU ImageBitmap cache for TikTok viewer avatars.
 * Rasterizes SVG fallbacks via HTMLImageElement -> OffscreenCanvas/Canvas -> ImageBitmap
 * so Chromium/OBS CEF renders crisp avatars without SVG createImageBitmap errors,
 * and closes evicted ImageBitmaps to prevent GPU memory leaks on 4+ hour streams.
 */
class AvatarCache {
  constructor(maxEntries = 200) {
    this.maxEntries = maxEntries;
    this.cache = new Map();
    this.inFlight = new Map();
    this.failedAt = new Map();
  }

  get(url, fallbackSeed = "user") {
    const targetUrl = url || `/api/avatar/fallback/${encodeURIComponent(fallbackSeed)}.svg`;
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
      this._load(targetUrl, fallbackSeed);
    }
    return null;
  }

  async _rasterizeToBitmap(blob) {
    if (!blob.type.includes("svg")) {
      try {
        return await createImageBitmap(blob);
      } catch (_err) {
        // Fallback to Image element decode below
      }
    }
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
        if (!resp.ok) return null;
        const blob = await resp.blob();
        const bitmap = await this._rasterizeToBitmap(blob);
        if (bitmap) {
          this.failedAt.delete(targetUrl);
          this._put(targetUrl, bitmap);
        } else {
          this.failedAt.set(targetUrl, performance.now());
        }
        return bitmap;
      } catch (_err) {
        this.failedAt.set(targetUrl, performance.now());
        return null;
      } finally {
        this.inFlight.delete(targetUrl);
      }
    })();
    this.inFlight.set(targetUrl, promise);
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
