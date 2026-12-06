const DEFAULTS = {
  line1: "88x31",
  line2: ".siena.codes",
  size1: 9,
  size2: 9,
  bold1: false,
  bold2: true,
  font: "Verdana",
  textColor: "#2b3a12",
  effect: "glow",
  effectColor: "#ffffff",
  dx: 0,
  dy: 0,
  sharp: false,
  bg: "checker",
  c1: "#f8d98c",
  c2: "#a8d4e6",
  c3: "#ffffff",
  scale: 8,
  border: "bevel",
  borderColor: "#000000",
  icon: "none",
  iconColor: "#fff0aa",
  anim: "none",
};

const PRESETS = [
  { name: "Quilt", line1: "quarterinch", line2: ".siena.codes" },
  { name: "Record grooves", line1: "groover", line2: ".siena.codes", bg: "grooves", c1: "#111111", c2: "#2a2a2a", c3: "#3d3d3d", scale: 6, textColor: "#b6f23a", effect: "none" },
  { name: "Glitter", line1: "blinkie", line2: ".siena.codes", bg: "glitter", c1: "#fff0aa", c2: "#d2f5fb", c3: "#22bfd8", textColor: "#05506e", effect: "none", anim: "twinkle" },
  { name: "Ice", line1: "austral", line2: ".siena.codes", bg: "gradient", c1: "#ffffff", c2: "#8fd6ff", c3: "#2b7bd1", textColor: "#062a54", effect: "none", icon: "sparkle", iconColor: "#2b7bd1" },
  { name: "Lilac", line1: "dollz", line2: ".siena.codes", bg: "gradient", c1: "#e4cfff", c2: "#c49dff", c3: "#a56bff", textColor: "#2a0a5c", effect: "none", anim: "shine" },
  { name: "Pinwheel", line1: "made with", line2: "love", bg: "pinwheel", c1: "#ff9ec0", c2: "#ffffff", scale: 5, textColor: "#7a0f3a", effect: "outline", effectColor: "#ffffff", icon: "heart", iconColor: "#ff4f8b" },
  { name: "Night sky", line1: "best viewed", line2: "at night", bg: "stars", c1: "#0b1440", c2: "#fff0aa", c3: "#d2f5fb", textColor: "#ffffff", effect: "shadow", effectColor: "#000000", icon: "star", iconColor: "#fff0aa", anim: "twinkle" },
  { name: "Construction", line1: "under", line2: "construction", bg: "stripes", c1: "#111111", c2: "#ffd400", scale: 4, textColor: "#000000", effect: "outline", effectColor: "#ffffff", anim: "blink", size2: 8 },
];

const BACKGROUNDS = {
  solid: { colors: ["Color"] },
  gradient: { colors: ["Top", "Middle", "Bottom"] },
  checker: { colors: ["Square 1", "Square 2"], scale: true },
  pinwheel: { colors: ["Blades", "Ground"], scale: true },
  stripes: { colors: ["Stripe 1", "Stripe 2"], scale: true },
  grooves: { colors: ["Record", "Groove", "Shine"], scale: true },
  glitter: { colors: ["Start", "Middle", "End"] },
  stars: { colors: ["Sky", "Big stars", "Small stars"] },
};

const ANIMS = {
  none: { frames: 1, delay: 0, still: 0 },
  blink: { frames: 2, delay: 60, still: 0 },
  twinkle: { frames: 8, delay: 12, still: 2 },
  shine: { frames: 22, delay: 5, still: 21 },
};
