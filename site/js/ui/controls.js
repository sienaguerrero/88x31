const form = $("#controls");

let S = { ...DEFAULTS };

function readControls() {
  for (const el of form.elements) {
    if (!el.name) continue;
    if (el.type === "radio") { if (el.checked) S[el.name] = el.value; }
    else if (el.type === "checkbox") S[el.name] = el.checked;
    else if (el.type === "number" || el.type === "range") {
      const v = Number(el.value);
      if (el.value !== "" && Number.isFinite(v)) S[el.name] = Math.min(Number(el.max), Math.max(Number(el.min), Math.round(v)));
    } else S[el.name] = el.value;
  }
}

function writeControls() {
  for (const el of form.elements) {
    if (!el.name || !(el.name in S)) continue;
    if (el.type === "radio") el.checked = el.value === S[el.name];
    else if (el.type === "checkbox") el.checked = Boolean(S[el.name]);
    else el.value = S[el.name];
  }
}

function syncUi() {
  const bg = BACKGROUNDS[S.bg];
  document.querySelectorAll("[data-color]").forEach((row) => {
    const i = Number(row.dataset.color);
    row.hidden = i >= bg.colors.length;
    row.querySelector("span").textContent = bg.colors[i] || "";
  });
  $("#scale-row").hidden = !bg.scale;
  $("#effect-color").hidden = S.effect === "none";
  $("#border-color").hidden = S.border === "none" && S.icon !== "star" && S.icon !== "heart";
  $("#icon-color").hidden = S.icon === "none";
  const animated = S.anim !== "none";
  $("#gif").disabled = !animated;
  $("#play").hidden = !animated;
  $("#play").textContent = playing ? "Pause" : "Play";
  $("#play").setAttribute("aria-pressed", String(!playing));
  $("#save-note").textContent = animated
    ? "Save GIF keeps the animation. Save PNG saves one still frame."
    : "Pick an animation to save a GIF.";
}
