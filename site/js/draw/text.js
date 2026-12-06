const layer = document.createElement("canvas");
layer.width = W;
layer.height = H;
const lctx = layer.getContext("2d", { willReadFrequently: true });

const OUTLINE = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];

function drawText(S, frame, box) {
  lctx.clearRect(0, 0, W, H);
  const lines = [
    { text: S.line1, size: S.size1, bold: S.bold1 },
    { text: S.line2, size: S.size2, bold: S.bold2 },
  ].filter((l) => l.text.trim());
  if (!lines.length) return;
  const total = lines.reduce((sum, l) => sum + l.size + 2, -2);
  const cx = Math.round((box.left + box.right) / 2 + S.dx);
  const maxW = Math.max(4, box.right - box.left);
  let y = (H - total) / 2 + S.dy;
  lctx.textAlign = "center";
  lctx.textBaseline = "middle";
  lines.forEach((l, i) => {
    const mid = Math.round(y + l.size / 2);
    y += l.size + 2;
    if (S.anim === "blink" && frame === 1 && i === lines.length - 1 && lines.length > 1) return;
    lctx.font = `${l.bold ? "bold " : ""}${l.size}px "${S.font}", sans-serif`;
    if (S.effect === "outline") {
      lctx.fillStyle = S.effectColor;
      for (const [ox, oy] of OUTLINE) lctx.fillText(l.text, cx + ox, mid + oy, maxW);
    } else if (S.effect === "shadow") {
      lctx.fillStyle = S.effectColor;
      lctx.fillText(l.text, cx + 1, mid + 1, maxW);
    } else if (S.effect === "glow") {
      lctx.shadowColor = S.effectColor;
      lctx.shadowBlur = 3;
      lctx.fillStyle = S.textColor;
      lctx.fillText(l.text, cx, mid, maxW);
      lctx.fillText(l.text, cx, mid, maxW);
      lctx.shadowBlur = 0;
      lctx.shadowColor = "transparent";
    }
    lctx.fillStyle = S.textColor;
    lctx.fillText(l.text, cx, mid, maxW);
  });
  if (S.sharp) {
    const img = lctx.getImageData(0, 0, W, H);
    for (let p = 3; p < img.data.length; p += 4) img.data[p] = img.data[p] >= 110 ? 255 : 0;
    lctx.putImageData(img, 0, 0);
  }
}
