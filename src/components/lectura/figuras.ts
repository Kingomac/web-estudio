// Geometry helpers for the static SVG figures (Figura.astro). Pure string builders, no DOM.
export const n = (v: number) => Number(v.toFixed(1));
export const pt = (x: number, y: number) => `${n(x)} ${n(y)}`;

// Straight segment from (x1, y1) to (x2, y2), trimmed `a` units at the start and `b` at the end (to stop at a node's edge).
export const seg = (x1: number, y1: number, x2: number, y2: number, a = 0, b = 0) => {
  const d = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / d;
  const uy = (y2 - y1) / d;
  return `M ${pt(x1 + ux * a, y1 + uy * a)} L ${pt(x2 - ux * b, y2 - uy * b)}`;
};

// Regular polygon with a vertex pointing up (pentagon by default): routers in the Thread diagrams.
export const poly = (cx: number, cy: number, r: number, sides = 5) =>
  `M ${Array.from({ length: sides }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / sides; return pt(cx + r * Math.cos(a), cy + r * Math.sin(a)); }).join(' L ')} Z`;

// Upward triangle centred on (cx, cy): sensors.
export const tri = (cx: number, cy: number, r: number) => `M ${pt(cx, cy - r)} L ${pt(cx + r * 0.9, cy + r * 0.7)} L ${pt(cx - r * 0.9, cy + r * 0.7)} Z`;

// Cloud outline inside the box (x, y, w, h).
export const cloud = (x: number, y: number, w: number, h: number) => {
  const b = y + h;
  return `M ${pt(x + w * 0.12, b)} H ${n(x + w * 0.88)} A ${n(h * 0.32)} ${n(h * 0.32)} 0 0 0 ${pt(x + w * 0.9, y + h * 0.4)} A ${n(w * 0.2)} ${n(h * 0.42)} 0 0 0 ${pt(x + w * 0.55, y + h * 0.12)} A ${n(w * 0.17)} ${n(h * 0.36)} 0 0 0 ${pt(x + w * 0.24, y + h * 0.36)} A ${n(h * 0.33)} ${n(h * 0.33)} 0 0 0 ${pt(x + w * 0.12, b)} Z`;
};
