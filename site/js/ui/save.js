const work = document.createElement("canvas");
work.width = W;
work.height = H;
const wctx = work.getContext("2d", { willReadFrequently: true });

function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

function savePng() {
  const name = fileName("png");
  render(wctx, S, ANIMS[S.anim].still);
  work.toBlob((blob) => save(blob, name), "image/png");
}

function saveGif() {
  const a = ANIMS[S.anim];
  const frames = [];
  for (let f = 0; f < a.frames; f++) {
    render(wctx, S, f);
    frames.push(wctx.getImageData(0, 0, W, H).data);
  }
  save(new Blob([encodeGif(frames, W, H, a.delay)], { type: "image/gif" }), fileName("gif"));
}
