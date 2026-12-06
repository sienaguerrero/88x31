const big = $("#big");
const bctx = big.getContext("2d", { willReadFrequently: true });
const sctx = $("#small").getContext("2d");

let playing = !reduceMotion;
let frame = 0;
let timer = 0;

function show(f) {
  render(bctx, S, f);
  sctx.clearRect(0, 0, W, H);
  sctx.drawImage(big, 0, 0);
}

function tick() {
  const a = ANIMS[S.anim];
  frame = (frame + 1) % a.frames;
  show(frame);
  timer = setTimeout(tick, a.delay * 10);
}

function draw() {
  clearTimeout(timer);
  const a = ANIMS[S.anim];
  big.setAttribute("aria-label", `Button preview: ${altText()}`);
  if (a.frames > 1 && playing) {
    frame = 0;
    show(frame);
    timer = setTimeout(tick, a.delay * 10);
  } else {
    show(a.still);
  }
}
