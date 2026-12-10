// Tema de color: acento, segundo acento y tinta con contraste WCAG. Lógica pura (el DOM solo se toca en applyTheme).
export const THEMES = [
  { id: 'cyan', name: 'Cyan', accent: '#19c3e6', accent2: '#3d7bff' },
  { id: 'azul-claro', name: 'Azul claro', accent: '#5aa9ff', accent2: '#3d7bff' },
  { id: 'azul-oscuro', name: 'Azul oscuro', accent: '#5078f0', accent2: '#4f7bff' },
  { id: 'azul-neon', name: 'Azul neón', accent: '#2979ff', accent2: '#00e5ff' },
  { id: 'celeste', name: 'Celeste', accent: '#9ee0ff', accent2: '#5fb8ff' },
  { id: 'verde-vivo', name: 'Verde vivo', accent: '#2fd36b', accent2: '#00b894' },
  { id: 'verde-oscuro', name: 'Verde oscuro', accent: '#1f8f4e', accent2: '#2fd36b' },
  { id: 'verde-neon', name: 'Verde neón', accent: '#39ff88', accent2: '#00ffd0' },
  { id: 'rojo', name: 'Rojo', accent: '#ff4d5e', accent2: '#ff8a3d' },
  { id: 'morado', name: 'Morado', accent: '#a77bff', accent2: '#ff6bd6' },
  { id: 'amarillo', name: 'Amarillo', accent: '#ffd83d', accent2: '#ffa63d' },
  { id: 'blanco', name: 'Blanco', accent: '#ffffff', accent2: '#cfd8dc' },
  { id: 'negro', name: 'Todo negro', accent: '#c9d1d6', accent2: '#8a979f' },
];
export const DEFAULT_THEME = 'cyan';
export const themeById = (id) => THEMES.find((t) => t.id === id) || THEMES[0];

const DARK_INK = '#03141c';
export function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim()); if (!m) return null;
  const n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
// Luminancia relativa WCAG 2.x (0 negro, 1 blanco).
export function luminance(hex) {
  const rgb = hexToRgb(hex) || [0, 0, 0];
  const [r, g, b] = rgb.map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const la = luminance(a), lb = luminance(b), hi = Math.max(la, lb), lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}
// Tinta para texto sobre el acento: la de mayor contraste entre negro azulado y blanco; si ninguna llega a 4.5, negro puro vs blanco.
export function inkFor(accent) {
  const best = (list) => list.map((c) => ({ c, r: contrast(accent, c) })).sort((x, y) => y.r - x.r)[0];
  const a = best([DARK_INK, '#ffffff']);
  if (a.r >= 4.5) return a.c;
  return best(['#000000', '#ffffff']).c;
}
// Tono (0-360) y saturación (0-1) de un color.
export function hueSat(hex) {
  const [r, g, b] = (hexToRgb(hex) || [0, 0, 0]).map((v) => v / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2;
  if (!d) return [0, 0];
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [Math.round((h * 60 + 360) % 360), s];
}
// Superficies oscuras teñidas con el tono del acento (fondo, tarjetas, líneas, textos secundarios).
export function surfaces(t) {
  const neutral = t.id === 'blanco' || t.id === 'negro';
  const [h, s0] = hueSat(t.accent);
  const s = neutral ? 0 : Math.min(60, Math.max(28, s0 * 60));
  const L = t.id === 'negro' ? [2, 4, 8, 11] : [6, 8.5, 12, 16];
  const hsl = (l, sat = s) => `hsl(${h} ${sat}% ${l}%)`;
  return {
    '--bg': hsl(L[0]), '--bg-2': hsl(L[1]), '--card': hsl(L[2]), '--card-2': hsl(L[3]),
    '--line': neutral ? 'rgba(255,255,255,0.10)' : `hsl(${h} 90% 75% / 0.12)`,
    '--text': hsl(96, neutral ? 0 : 40), '--text-2': hsl(74, neutral ? 0 : 25), '--text-3': hsl(58, neutral ? 0 : 18),
  };
}
// Variables CSS de un tema.
export function vars(id) {
  const t = themeById(id), ink = inkFor(t.accent);
  return { '--accent': t.accent, '--accent-2': t.accent2, '--accent-ink': ink, '--ink-contrast': contrast(t.accent, ink).toFixed(2), ...surfaces(t), theme: t.accent };
}
// Aplica el tema al documento y al <meta name="theme-color">.
export function applyTheme(id, doc = (typeof document !== 'undefined' ? document : null)) {
  if (!doc) return null;
  const v = vars(id), st = doc.documentElement.style;
  for (const [k, val] of Object.entries(v)) if (k.startsWith('--') && k !== '--ink-contrast') st.setProperty(k, val);
  try { localStorage.setItem('rutina:theme', JSON.stringify({ bg: v['--bg'], vars: Object.fromEntries(Object.entries(v).filter(([k]) => k.startsWith('--'))), meta: v.theme })); } catch (e) {}
  const m = doc.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', v.theme);
  return v;
}
