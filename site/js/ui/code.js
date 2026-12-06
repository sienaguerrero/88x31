function altText() {
  return $("#alt").value.trim() || [S.line1, S.line2].map((t) => t.trim()).filter(Boolean).join(" ") || "88x31 button";
}

function fileName(ext) {
  const slug = `${S.line1} ${S.line2}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
  return `${slug || "button"}.${ext}`;
}

const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function updateCode() {
  const href = $("#href").value.trim() || "https://example.com";
  const src = fileName(S.anim === "none" ? "png" : "gif");
  $("#code").value = `<a href="${attr(href)}"><img src="${attr(src)}" width="88" height="31" alt="${attr(altText())}"></a>`;
  $("#alt").placeholder = altText();
  $("#copied").textContent = "";
}

async function copyCode() {
  const box = $("#code");
  try {
    await navigator.clipboard.writeText(box.value);
    $("#copied").textContent = "Copied.";
  } catch {
    box.focus();
    box.select();
    $("#copied").textContent = "Press Ctrl+C or Cmd+C to copy.";
  }
}
