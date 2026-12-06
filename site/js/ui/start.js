function update() {
  readControls();
  syncUi();
  updateCode();
  draw();
}

form.addEventListener("input", update);
form.addEventListener("change", update);
form.addEventListener("submit", (e) => e.preventDefault());
$("#href").addEventListener("input", updateCode);
$("#alt").addEventListener("input", () => { updateCode(); big.setAttribute("aria-label", `Button preview: ${altText()}`); });
$("#png").addEventListener("click", savePng);
$("#gif").addEventListener("click", saveGif);
$("#copy").addEventListener("click", copyCode);
$("#play").addEventListener("click", () => {
  playing = !playing;
  syncUi();
  draw();
});

buildPresets();
writeControls();
syncUi();
updateCode();
draw();
