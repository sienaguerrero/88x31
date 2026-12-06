const ICONS = {
  star: [
    "....o....",
    "...oxo...",
    "oooxwxooo",
    "oxxxxxxxo",
    ".oxxxxxo.",
    "..oxxxo..",
    ".oxxoxxo.",
    ".oxo.oxo.",
    ".oo...oo.",
  ],
  heart: [
    ".ooo.ooo.",
    "oxwxoxxxo",
    "oxwxxxxxo",
    "oxxxxxxxo",
    ".oxxxxxo.",
    "..oxxxo..",
    "...oxo...",
    "....o....",
  ],
  sparkle: [
    "....x....",
    "....x....",
    "...xwx...",
    "..xwwwx..",
    "xxwwwwwxx",
    "..xwwwx..",
    "...xwx...",
    "....x....",
    "....x....",
  ],
};
const ICON_W = 9;

function drawIcon(ctx, S, left) {
  const rows = ICONS[S.icon];
  if (!rows) return;
  const top = Math.floor((H - rows.length) / 2);
  const colors = { o: S.borderColor, x: S.iconColor, w: "#ffffff" };
  rows.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (!colors[ch]) return;
      ctx.fillStyle = colors[ch];
      ctx.fillRect(left + x, top + y, 1, 1);
    })
  );
}
