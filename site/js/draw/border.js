function inset(S) {
  return { none: 1, bevel: 2, double: 3 }[S.border];
}

function drawBorder(ctx, S) {
  if (S.border === "none") return;
  const frame = (i) => {
    ctx.fillRect(i, i, W - i * 2, 1);
    ctx.fillRect(i, H - 1 - i, W - i * 2, 1);
    ctx.fillRect(i, i + 1, 1, H - 2 - i * 2);
    ctx.fillRect(W - 1 - i, i + 1, 1, H - 2 - i * 2);
  };
  ctx.fillStyle = S.borderColor;
  frame(0);
  if (S.border === "double") {
    frame(2);
    return;
  }
  ctx.fillStyle = "rgba(255,255,255,.6)";
  ctx.fillRect(1, 1, W - 3, 1);
  ctx.fillRect(1, 2, 1, H - 4);
  ctx.fillStyle = "rgba(0,0,0,.35)";
  ctx.fillRect(1, H - 2, W - 2, 1);
  ctx.fillRect(W - 2, 1, 1, H - 3);
}
