// Secondary 2 drawing helpers. Re-exports the Sec 1 helpers (svg, T, INK, table, segLine, rangeLine, fan …).
import { svg, T, INK } from '../s1/draw.js';
export * from '../s1/draw.js';

const SH = { a: '#cdeffd', b: '#ffe2a8', c: '#e8e3ff', d: '#ffd6d1', e: '#d7f5df' };

// A labelled geometry figure from named points (maths coordinates, y up).
//   P:     { A: [x, y], … }                     points; every point gets a dot and a label
//   segs:  'AB BC CA AD'                        solid segments (space separated pairs)
//   dash:  'DE'                                 dashed segments (helper lines)
//   fills: [['DEF', 'a'], …]                    shaded polygons (key from SH, or a colour)
//   right: ['DCA', …]                           right-angle mark at the middle letter
//   ticks: [['AB', 1], ['AC', 1], ['BD', 2]]    equal-length marks (1, 2 or 3 strokes)
//   arcs:  [{ at: 'B', from: 'A', to: 'C', text: '50°', r, color }]   angle mark (smaller angle)
//   lens:  [['BC', '9', off?]]                  length label beside a segment (off < 0 flips side)
//   lab:   { A: 'n' | 'ne' | 'e' | … | [dx, dy] } label direction (default: away from the middle)
//   hide:  'XY'                                 points to draw without a dot or label
//   extra: (P) => svg                           anything else, P maps a maths point to pixels
export function geo({ P, segs = '', dash = '', fills = [], right = [], ticks = [], arcs = [], lens = [], lab = {}, hide = '', dots = true, extra = null, scale = 34, pad = 30, maxw = 360, label = 'Geometry figure' }) {
  const names = Object.keys(P), pts = Object.values(P);
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const W = (maxX - minX) * scale + 2 * pad, H = (maxY - minY) * scale + 2 * pad;
  const px = ([x, y]) => [pad + (x - minX) * scale, pad + (maxY - y) * scale];
  const Q = n => px(P[n]);
  const f = v => (+v).toFixed(1);
  const pairs = s => (s.match(/[A-Z][₀-₉′']*/g) ? s.split(/\s+/).filter(Boolean) : []);
  const split2 = s => s.match(/[A-Z][₀-₉′'a-z]*/g);
  let g = '';
  fills.forEach(([poly, c]) => { g += `<polygon points="${split2(poly).map(n => Q(n).map(f).join(',')).join(' ')}" fill="${SH[c] || c}" stroke="none"/>`; });
  const seg = (s, d) => { const [a, b] = split2(s); const [x1, y1] = Q(a), [x2, y2] = Q(b); return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${d ? '#d6453a' : INK}" stroke-width="${d ? 2.2 : 2.6}" stroke-linecap="round"${d ? ' stroke-dasharray="7 5"' : ''}/>`; };
  pairs(segs).forEach(s => { g += seg(s, false); });
  pairs(dash).forEach(s => { g += seg(s, true); });
  right.forEach(s => {
    const [a, c, b] = split2(s), C = Q(c), U = Q(a), V = Q(b), k = 10;
    const u = [U[0] - C[0], U[1] - C[1]], v = [V[0] - C[0], V[1] - C[1]], lu = Math.hypot(...u), lv = Math.hypot(...v);
    const p1 = [C[0] + u[0] / lu * k, C[1] + u[1] / lu * k], p3 = [C[0] + v[0] / lv * k, C[1] + v[1] / lv * k], p2 = [p1[0] + v[0] / lv * k, p1[1] + v[1] / lv * k];
    g += `<path d="M${p1.map(f)} L${p2.map(f)} L${p3.map(f)}" fill="none" stroke="${INK}" stroke-width="1.8"/>`;
  });
  ticks.forEach(([s, n, color = '#d6453a']) => {
    const [a, b] = split2(s), A = Q(a), B = Q(b), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    const d = [B[0] - A[0], B[1] - A[1]], L = Math.hypot(...d), u = [d[0] / L, d[1] / L], nrm = [-u[1], u[0]];
    for (let i = 0; i < n; i++) {
      const o = (i - (n - 1) / 2) * 5, c = [m[0] + u[0] * o, m[1] + u[1] * o];
      g += `<line x1="${f(c[0] - nrm[0] * 6)}" y1="${f(c[1] - nrm[1] * 6)}" x2="${f(c[0] + nrm[0] * 6)}" y2="${f(c[1] + nrm[1] * 6)}" stroke="${color}" stroke-width="2.2"/>`;
    }
  });
  arcs.forEach(({ at, from, to, text = '', r = 22, color = '#7b61ff', size = 13, tr = null }) => {
    const C = Q(at), U = Q(from), V = Q(to);
    let a1 = Math.atan2(U[1] - C[1], U[0] - C[0]), a2 = Math.atan2(V[1] - C[1], V[0] - C[0]);
    let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    const e = a1 + d, p1 = [C[0] + r * Math.cos(a1), C[1] + r * Math.sin(a1)], p2 = [C[0] + r * Math.cos(e), C[1] + r * Math.sin(e)];
    g += `<path d="M${p1.map(f)} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${p2.map(f)}" fill="none" stroke="${color}" stroke-width="2.2"/>`;
    if (text) { const m = a1 + d / 2, rr = tr || r + 13; g += T(C[0] + rr * Math.cos(m), C[1] + rr * Math.sin(m) + 4, text, { size, fill: color }); }
  });
  lens.forEach(([s, txt, off = 14, color = '#0b7a73']) => {
    const [a, b] = split2(s), A = Q(a), B = Q(b), d = [B[0] - A[0], B[1] - A[1]], L = Math.hypot(...d) || 1;
    const n = [d[1] / L, -d[0] / L];
    g += T((A[0] + B[0]) / 2 + n[0] * off, (A[1] + B[1]) / 2 + n[1] * off + 5, txt, { size: 14, fill: color });
  });
  if (extra) g += extra(px);
  const cx = xs.reduce((s, v) => s + v, 0) / xs.length, cy = ys.reduce((s, v) => s + v, 0) / ys.length;
  const DIR = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0], ne: [0.75, -0.75], nw: [-0.75, -0.75], se: [0.75, 0.75], sw: [-0.75, 0.75] };
  names.forEach(n => {
    if (hide.includes(n)) return;
    const [x, y] = Q(n);
    if (dots) g += `<circle cx="${f(x)}" cy="${f(y)}" r="3" fill="${INK}"/>`;
    let d = lab[n];
    if (Array.isArray(d)) { g += T(x + d[0], y + d[1] + 5, n, { size: 16, font: 'Baloo 2, sans-serif' }); return; }
    let v = d ? DIR[d] : (() => { const dx = P[n][0] - cx, dy = -(P[n][1] - cy), L = Math.hypot(dx, dy) || 1; return [dx / L, dy / L]; })();
    g += T(x + v[0] * 15, y + v[1] * 15 + 5, n, { size: 16, font: 'Baloo 2, sans-serif' });
  });
  return svg(`0 0 ${W.toFixed(0)} ${H.toFixed(0)}`, g, label, `style="max-width:${Math.min(maxw, W).toFixed(0)}px"`);
}

// Point helpers for building figures: interpolate, midpoint, foot of perpendicular, intersection of lines.
export const lerp = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
export const mid = (A, B) => lerp(A, B, 0.5);
export function foot(P, A, B) { const d = [B[0] - A[0], B[1] - A[1]], t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2); return lerp(A, B, t); }
export function meet(A, B, C, D) {
  const d1 = [B[0] - A[0], B[1] - A[1]], d2 = [D[0] - C[0], D[1] - C[1]], den = d1[0] * d2[1] - d1[1] * d2[0];
  const t = ((C[0] - A[0]) * d2[1] - (C[1] - A[1]) * d2[0]) / den; return lerp(A, B, t);
}
// Triangle with base BC on the x-axis, from three side lengths a = BC, b = CA, c = AB (or null if impossible).
export function triSSS(a, b, c) {
  if (a + b <= c || a + c <= b || b + c <= a) return null;
  const x = (c * c + a * a - b * b) / (2 * a); return { A: [x, Math.sqrt(Math.max(0, c * c - x * x))], B: [0, 0], C: [a, 0] };
}
