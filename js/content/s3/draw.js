// Secondary 3 drawing helpers. Re-exports the Sec 1 helpers (svg, T, INK, table, segLine, rangeLine, fan …).
// geo() is the Sec 2 geometry helper (js/content/s2/draw.js) with circles added; plane() draws function graphs.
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
//   under: (P) => svg                           the same, drawn first (behind everything)
export function geo({ P, segs = '', dash = '', fills = [], circles = [], right = [], ticks = [], arcs = [], lens = [], lab = {}, hide = '', dots = true, extra = null, under = null, scale = 34, pad = 30, maxw = 360, label = 'Geometry figure' }) {
  const names = Object.keys(P), pts = Object.values(P);
  const rad = c => c.r ?? Math.hypot(P[c.through][0] - P[c.c][0], P[c.through][1] - P[c.c][1]);
  const ext = circles.flatMap(c => { const [x, y] = P[c.c], r = rad(c); return [[x - r, y - r], [x + r, y + r]]; });
  const xs = [...pts, ...ext].map(p => p[0]), ys = [...pts, ...ext].map(p => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const W = (maxX - minX) * scale + 2 * pad, H = (maxY - minY) * scale + 2 * pad;
  const px = ([x, y]) => [pad + (x - minX) * scale, pad + (maxY - y) * scale];
  const Q = n => px(P[n]);
  const f = v => (+v).toFixed(1);
  const pairs = s => (s.match(/[A-Z][₀-₉′']*/g) ? s.split(/\s+/).filter(Boolean) : []);
  const split2 = s => s.match(/[A-Z][₀-₉′'a-z]*/g);
  let g = under ? under(px) : '';
  circles.forEach(c => { const [x, y] = px(P[c.c]); g += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad(c) * scale)}" fill="${c.fill ? SH[c.fill] || c.fill : 'none'}" stroke="${c.color || INK}" stroke-width="${c.dash ? 2.2 : 2.6}"${c.dash ? ' stroke-dasharray="7 5"' : ''}/>`; });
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
  const cx = pts.reduce((s, v) => s + v[0], 0) / pts.length, cy = pts.reduce((s, v) => s + v[1], 0) / pts.length;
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

// A coordinate plane with function graphs, points, segments and shaded polygons (maths coordinates, y up).
//   x0..x1, y0..y1   visible window;  s = pixels per unit (or sx, sy separately)
//   curves: [{ f, color, from, to, label, at: x where the label goes, dash }]  (breaks where f is off-screen or undefined)
//   pts:    [{ x, y, label, color, d: 'n'|'ne'|… or [dx, dy], hollow }]
//   segs:   [[x1, y1, x2, y2, { color, dash, w }]];  polys: [{ pts: [[x, y], …], fill, stroke }]
//   lines:  [{ x } | { y }] dashed guide lines;  ticks: label every `tick` units (or xt / yt)
//   drag:   { min, max } makes the picture draggable for an explorer whose slider runs min..max along x
export function plane({ x0 = -5, x1 = 5, y0 = -5, y1 = 5, s = 28, sx = s, sy = s, curves = [], pts = [], segs = [], polys = [], lines = [], tick = 1, xt = tick, yt = tick, labels = true, grid = true, xName = 'x', yName = 'y', drag = null, maxw = 380, label = 'Coordinate plane' } = {}) {
  const pad = 22, W = (x1 - x0) * sx + 2 * pad, H = (y1 - y0) * sy + 2 * pad;
  const X = x => pad + (x - x0) * sx, Y = y => pad + (y1 - y) * sy, f1 = v => (+v).toFixed(1);
  const id = 'c' + Math.random().toString(36).slice(2, 8);
  let g = `<defs><clipPath id="${id}"><rect x="${pad}" y="${pad}" width="${f1(W - 2 * pad)}" height="${f1(H - 2 * pad)}"/></clipPath></defs>`;
  if (grid) {
    for (let v = Math.ceil(x0); v <= x1; v++) g += `<path d="M${f1(X(v))} ${pad} V${f1(H - pad)}" stroke="#e3e9f2" stroke-width="1.2"/>`;
    for (let v = Math.ceil(y0); v <= y1; v++) g += `<path d="M${pad} ${f1(Y(v))} H${f1(W - pad)}" stroke="#e3e9f2" stroke-width="1.2"/>`;
  }
  polys.forEach(p => { g += `<polygon points="${p.pts.map(([x, y]) => f1(X(x)) + ',' + f1(Y(y))).join(' ')}" fill="${SH[p.fill] || p.fill || SH.a}" stroke="${p.stroke || 'none'}" stroke-width="2" clip-path="url(#${id})"/>`; });
  // axes
  if (y0 <= 0 && y1 >= 0) g += `<path d="M${pad - 6} ${f1(Y(0))} H${f1(W - pad + 10)}" stroke="${INK}" stroke-width="2"/><path d="M${f1(W - pad + 10)} ${f1(Y(0))} l-8 -4 v8z" fill="${INK}"/>` + T(W - pad + 8, Y(0) - 9, `<tspan font-style="italic">${xName}</tspan>`, { size: 15 });
  if (x0 <= 0 && x1 >= 0) g += `<path d="M${f1(X(0))} ${f1(H - pad + 6)} V${pad - 10}" stroke="${INK}" stroke-width="2"/><path d="M${f1(X(0))} ${pad - 10} l-4 8 h8z" fill="${INK}"/>` + T(X(0) + 14, pad - 2, `<tspan font-style="italic">${yName}</tspan>`, { size: 15 });
  if (labels) {
    const ax = y0 <= 0 && y1 >= 0 ? Y(0) : H - pad, ay = x0 <= 0 && x1 >= 0 ? X(0) : pad;
    for (let v = Math.ceil(x0 / xt) * xt; v <= x1 + 1e-9; v += xt) if (Math.abs(v) > 1e-9) g += `<path d="M${f1(X(v))} ${f1(ax - 3)} v6" stroke="${INK}" stroke-width="1.6"/>` + T(X(v), ax + 17, String(+v.toFixed(2)).replace('-', '−'), { size: 12, fill: '#56627a' });
    for (let v = Math.ceil(y0 / yt) * yt; v <= y1 + 1e-9; v += yt) if (Math.abs(v) > 1e-9) g += `<path d="M${f1(ay - 3)} ${f1(Y(v))} h6" stroke="${INK}" stroke-width="1.6"/>` + T(ay - 7, Y(v) + 4, String(+v.toFixed(2)).replace('-', '−'), { size: 12, fill: '#56627a', anchor: 'end' });
    if (x0 <= 0 && x1 >= 0 && y0 <= 0 && y1 >= 0) g += T(X(0) - 9, Y(0) + 16, 'O', { size: 13, fill: '#56627a' });
  }
  lines.forEach(l => {
    const c = l.color || '#7b61ff';
    if (l.x !== undefined) g += `<path d="M${f1(X(l.x))} ${pad} V${f1(H - pad)}" stroke="${c}" stroke-width="2" stroke-dasharray="6 5"/>`;
    if (l.y !== undefined) g += `<path d="M${pad} ${f1(Y(l.y))} H${f1(W - pad)}" stroke="${c}" stroke-width="2" stroke-dasharray="6 5"/>`;
    if (l.text) g += T(l.x !== undefined ? X(l.x) + 6 : W - pad - 4, l.x !== undefined ? pad + 14 : Y(l.y) - 6, l.text, { size: 13, fill: c, anchor: l.x !== undefined ? 'start' : 'end' });
  });
  curves.forEach(cv => {
    const a = cv.from ?? x0, b = cv.to ?? x1, n = 240, lim = (y1 - y0) * 3;
    let d = '', pen = false;
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n, y = cv.f(x);
      if (!isFinite(y) || y > y1 + lim || y < y0 - lim) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + f1(X(x)) + ' ' + f1(Y(y)); pen = true;
    }
    g += `<path d="${d}" fill="none" stroke="${cv.color || '#4b4fc9'}" stroke-width="${cv.w || 3}" stroke-linejoin="round" stroke-linecap="round" clip-path="url(#${id})"${cv.dash ? ' stroke-dasharray="7 5"' : ''}/>`;
    if (cv.label) { const lx = cv.at ?? (a + (b - a) * 0.85), ly = cv.f(lx); g += T(X(lx) + (cv.dx ?? 6), Y(ly) + (cv.dy ?? -8), cv.label, { size: 14, fill: cv.color || '#4b4fc9', anchor: cv.anchor || 'start' }); }
  });
  segs.forEach(([xa, ya, xb, yb, o = {}]) => { g += `<line x1="${f1(X(xa))}" y1="${f1(Y(ya))}" x2="${f1(X(xb))}" y2="${f1(Y(yb))}" stroke="${o.color || INK}" stroke-width="${o.w || 2.4}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="6 5"' : ''}/>`; });
  const DIR = { n: [0, -16], s: [0, 20], e: [14, 5], w: [-14, 5], ne: [11, -9], nw: [-11, -9], se: [11, 18], sw: [-11, 18] };
  pts.forEach(p => {
    const c = p.color || INK, x = X(p.x), y = Y(p.y);
    g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${p.r || 4.5}" fill="${p.hollow ? '#fff' : c}" stroke="${c}" stroke-width="2"/>`;
    if (p.label) { const d = Array.isArray(p.d) ? p.d : DIR[p.d || 'ne']; g += T(x + d[0], y + d[1], p.label, { size: 14, fill: c, anchor: d[0] > 2 ? 'start' : d[0] < -2 ? 'end' : 'middle' }); }
  });
  const dragAttr = drag ? ` data-px0="${f1(X(drag.min))}" data-px1="${f1(X(drag.max))}" style="max-width:${maxw}px;touch-action:pan-y;cursor:ew-resize"` : ` style="max-width:${maxw}px"`;
  return svg(`0 0 ${f1(W)} ${f1(H)}`, g, label, dragAttr);
}

// Helpers for building figures in maths coordinates.
export const dist = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
export const onCircle = (O, r, deg) => [O[0] + r * Math.cos(deg * Math.PI / 180), O[1] + r * Math.sin(deg * Math.PI / 180)];
export const rot = (Pt, O, deg) => { const a = deg * Math.PI / 180, x = Pt[0] - O[0], y = Pt[1] - O[1]; return [O[0] + x * Math.cos(a) - y * Math.sin(a), O[1] + x * Math.sin(a) + y * Math.cos(a)]; };
// An arc (or a sector when `sector` is true) for geo's extra: px maps maths points to pixels; angles in degrees, anticlockwise from a0 to a1.
export function arcPath(px, O, r, a0, a1, { sector = false, fill = 'none', stroke = '#1f2a44', w = 2, dash = false, n = 48 } = {}) {
  const pts = []; for (let i = 0; i <= n; i++) pts.push(px(onCircle(O, r, a0 + (a1 - a0) * i / n)));
  if (sector) { pts.unshift(px(O)); pts.push(px(O)); }
  return `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${dash ? ' stroke-dasharray="6 5"' : ''} stroke-linejoin="round"/>`;
}

// A figure on squared paper: grid of unit squares from (0, 0) to (w, h), then a normal geo() figure on top.
export function gridGeo(w, h, o) {
  const P = { ...o.P, Y0: [0, 0], Y1: [w, h] };
  const under = px => { let g = ''; const f = v => (+v).toFixed(1);
    for (let x = 0; x <= w; x++) { const [a, b] = px([x, 0]), [, d] = px([x, h]); g += `<line x1="${f(a)}" y1="${f(b)}" x2="${f(a)}" y2="${f(d)}" stroke="#d5deea" stroke-width="1.3"/>`; }
    for (let y = 0; y <= h; y++) { const [a, b] = px([0, y]), [c] = px([w, y]); g += `<line x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(b)}" stroke="#d5deea" stroke-width="1.3"/>`; }
    return g; };
  return geo({ scale: 40, ...o, P, hide: (o.hide || '') + ' Y0 Y1', under });
}
