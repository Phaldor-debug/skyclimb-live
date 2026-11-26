/**
 * Deterministic PRNG, math helpers, and grapheme-safe truncation (never breaks emojis).
 */
(function () {
  function mulberry32(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function easeOutQuad(t) {
    return 1 - (1 - t) * (1 - t);
  }

  const segmenter =
    typeof Intl !== "undefined" && Intl.Segmenter
      ? new Intl.Segmenter("tr", { granularity: "grapheme" })
      : null;

  function graphemeTruncate(str, maxLen) {
    if (!str) return "";
    if (segmenter) {
      let out = "";
      let count = 0;
      for (const seg of segmenter.segment(str)) {
        if (count >= maxLen) return out + "…";
        out += seg.segment;
        count++;
      }
      return out;
    }
    const chars = Array.from(str);
    return chars.length > maxLen ? chars.slice(0, maxLen).join("") + "…" : str;
  }

  window.SkyClimbUtils = {
    mulberry32,
    clamp,
    lerp,
    smoothstep,
    easeOutQuad,
    graphemeTruncate,
  };
})();
