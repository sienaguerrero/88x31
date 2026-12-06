const BIG_STARS = scatter(7, 7, 14);
const SMALL_STARS = scatter(31, 22, 5);

function pinwheel(x, y, s) {
  const n = s * 2;
  let bx = x % n, by = y % n;
  while (bx >= s || by >= s) [bx, by] = [by, n - 1 - bx];
  return by < bx;
}

function paintBackground(d, S) {
  const [a, b, c] = [S.c1, S.c2, S.c3].map(rgb);
  const s = S.scale;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let col;
      switch (S.bg) {
        case "gradient": col = ramp(a, b, c, y / (H - 1)); break;
        case "checker": col = (Math.floor(x / s) + Math.floor(y / s)) % 2 ? a : b; break;
        case "pinwheel": col = pinwheel(x, y, s) ? a : b; break;
        case "stripes": col = Math.floor((x + y) / s) % 2 ? b : a; break;
        case "grooves": col = Math.floor(x / s) % 2 ? (x % s === 0 ? c : b) : a; break;
        case "glitter": col = ramp(a, b, c, (x / (W - 1) + y / (H - 1)) / 2); break;
        default: col = a;
      }
      const p = (y * W + x) * 4;
      d[p] = col[0]; d[p + 1] = col[1]; d[p + 2] = col[2]; d[p + 3] = 255;
    }
  }
  if (S.bg === "glitter") {
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if ((x % 9 === 2 && y % 9 === 3) || (x % 13 === 9 && y % 13 === 8)) {
          blend(d, x, y, WHITE, 1);
          blend(d, x + 1, y, WHITE, 0.45);
          blend(d, x - 1, y, WHITE, 0.45);
          blend(d, x, y + 1, WHITE, 0.45);
          blend(d, x, y - 1, WHITE, 0.45);
        }
      }
    }
  }
  if (S.bg === "stars") {
    for (const [x, y] of SMALL_STARS) blend(d, x, y, c, 1);
    for (const [x, y] of BIG_STARS) plus(d, x, y, b, 2);
  }
}
