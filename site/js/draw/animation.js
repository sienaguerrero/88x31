const TWINKLES = scatter(88, 7, 16).map((p, i) => ({ x: p[0], y: p[1], phase: (i * 3) % 8 }));

function overlay(d, S, frame, edge) {
  if (S.anim === "twinkle") {
    const ink = lctx.getImageData(0, 0, W, H).data;
    const under = d.slice();
    for (const t of TWINKLES) {
      const k = (frame + t.phase) % 8;
      if (k === 0 || k === 4) blend(d, t.x, t.y, WHITE, 1);
      else if (k === 1 || k === 3) plus(d, t.x, t.y, WHITE, 1);
      else if (k === 2) plus(d, t.x, t.y, WHITE, 2);
    }
    for (let p = 0; p < d.length; p += 4) {
      if (ink[p + 3] > 40) { d[p] = under[p]; d[p + 1] = under[p + 1]; d[p + 2] = under[p + 2]; }
    }
  }
  if (S.anim === "shine" && frame < 14) {
    const pos = -18 + frame * 9;
    for (let y = edge; y < H - edge; y++) {
      for (let x = edge; x < W - edge; x++) {
        const dist = Math.abs(x - y * 0.6 - pos);
        if (dist < 2) blend(d, x, y, WHITE, 0.6);
        else if (dist < 3.5) blend(d, x, y, WHITE, 0.25);
      }
    }
  }
}
