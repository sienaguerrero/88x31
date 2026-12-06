const W = 88, H = 31;
const $ = (sel) => document.querySelector(sel);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function rand(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function scatter(seed, n, minGap) {
  const r = rand(seed), out = [];
  for (let tries = 0; out.length < n && tries < 500; tries++) {
    const p = [2 + Math.floor(r() * (W - 4)), 2 + Math.floor(r() * (H - 4))];
    if (out.every((q) => Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]) >= minGap)) out.push(p);
  }
  return out;
}

const rgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const ramp = (a, b, c, t) => (t < 0.5 ? mix(a, b, t * 2) : mix(b, c, (t - 0.5) * 2));
const WHITE = [255, 255, 255];

function blend(d, x, y, col, t) {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const p = (y * W + x) * 4;
  for (let i = 0; i < 3; i++) d[p + i] = Math.round(d[p + i] + (col[i] - d[p + i]) * t);
}

function plus(d, x, y, col, arm) {
  blend(d, x, y, col, 1);
  for (let k = 1; k <= arm; k++) {
    const t = k === arm && arm > 1 ? 0.5 : 0.85;
    blend(d, x + k, y, col, t);
    blend(d, x - k, y, col, t);
    blend(d, x, y + k, col, t);
    blend(d, x, y - k, col, t);
  }
}
