function loadPreset(p) {
  const keep = $("#keep-text").checked ? { line1: S.line1, line2: S.line2 } : {};
  S = { ...DEFAULTS, ...p, ...keep };
  delete S.name;
  writeControls();
  syncUi();
  updateCode();
  draw();
}

function buildPresets() {
  const list = $("#presets");
  for (const p of PRESETS) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "preset";
    btn.setAttribute("aria-label", `Use the ${p.name} example`);
    btn.title = p.name;
    const cv = document.createElement("canvas");
    cv.width = W;
    cv.height = H;
    const state = { ...DEFAULTS, ...p };
    render(cv.getContext("2d", { willReadFrequently: true }), state, ANIMS[state.anim].still);
    btn.append(cv);
    btn.addEventListener("click", () => loadPreset(p));
    li.append(btn);
    list.append(li);
  }
}
