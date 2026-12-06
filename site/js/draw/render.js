function render(ctx, S, frame) {
  const img = ctx.createImageData(W, H);
  paintBackground(img.data, S);
  ctx.putImageData(img, 0, 0);
  const edge = inset(S);
  let left = edge + 1;
  if (ICONS[S.icon]) {
    drawIcon(ctx, S, edge + 2);
    left = edge + 2 + ICON_W + 1;
  }
  drawText(S, frame, { left, right: W - edge - 1 });
  ctx.drawImage(layer, 0, 0);
  if (S.anim === "twinkle" || S.anim === "shine") {
    const top = ctx.getImageData(0, 0, W, H);
    overlay(top.data, S, frame, edge);
    ctx.putImageData(top, 0, 0);
  }
  drawBorder(ctx, S);
}
