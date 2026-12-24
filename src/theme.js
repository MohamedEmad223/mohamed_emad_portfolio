/* ─── PALETTE ───
 * Central color tokens. App.jsx exposes each one to index.css as a CSS variable
 * (`P.accent` -> `var(--accent)`), so change colors here and nowhere else. */
export const P = {
  bg: "#d3d7da",          // brushed silver page ground
  surface: "#eceeef",     // lighter silver panels
  ink: "#0b0c0e",         // text on light, ground of dark sections
  inkSoft: "#191b1f",     // raised surface on dark
  muted: "#454a50",       // secondary text on light
  silver: "#aeb4ba",      // secondary text on dark
  accent: "#ff4a12",      // molten orange, used as a fill or on dark only
  line: "rgba(11,12,14,.18)",
  lineDark: "rgba(255,255,255,.16)",
};
