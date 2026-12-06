// Coordinate-plane drawing for Sec 2 linear functions (Chapter 8).
//   xr, yr:  [min, max] whole-number ranges shown
//   lines:   [{ f, color, dash, label, at, from, to }]  graphs y = f(x), drawn for from ≤ x ≤ to (default: the whole range); label placed near x = at
//   polys:   [{ pts: [[x, y], …], color, fill, close }]  polylines / shaded polygons
//   pts:     [[x, y, label, color, dx, dy]]             dots with labels (dx, dy in pixels)
//   step:    label every step units on the axes
import { INK, T } from './draw.js';

export function plane({ xr = [-5, 5], yr = [-5, 5], k = 26, step = 1, lines = [], polys = [], pts = [], label = 'Coordinate grid', maxw = 380, extra = '' }) {
  const pad = 24, W = (xr[1] - xr[0]) * k + 2 * pad, H = (yr[1] - yr[0]) * k + 2 * pad;
  const X = x => pad + (x - xr[0]) * k, Y = y => pad + (yr[1] - y) * k;
  let g = '';
  for (let x = xr[0]; x <= xr[1]; x++) g += `<path d="M${X(x)} ${Y(yr[0])} V${Y(yr[1])}" stroke="#e8edf5" stroke-width="1"/>`;
  for (let y = yr[0]; y <= yr[1]; y++) g += `<path d="M${X(xr[0])} ${Y(y)} H${X(xr[1])}" stroke="#e8edf5" stroke-width="1"/>`;
  if (yr[0] <= 0 && yr[1] >= 0) g += `<path d="M${X(xr[0]) - 6} ${Y(0)} H${X(xr[1]) + 6}" stroke="#56627a" stroke-width="1.8"/>` + T(X(xr[1]) + 10, Y(0) + 5, 'x', { size: 14, italic: true, anchor: 'start' });
  if (xr[0] <= 0 && xr[1] >= 0) g += `<path d="M${X(0)} ${Y(yr[0]) + 6} V${Y(yr[1]) - 6}" stroke="#56627a" stroke-width="1.8"/>` + T(X(0) + 8, Y(yr[1]) - 8, 'y', { size: 14, italic: true, anchor: 'start' });
  const ax = Math.min(Math.max(0, yr[0]), yr[1]), ay = Math.min(Math.max(0, xr[0]), xr[1]);
  for (let x = Math.ceil(xr[0] / step) * step; x <= xr[1]; x += step) if (x !== 0) g += T(X(x), Y(ax) + 16, String(x).replace('-', '−'), { size: 11, fill: '#8a93a6' });
  for (let y = Math.ceil(yr[0] / step) * step; y <= yr[1]; y += step) if (y !== 0) g += T(X(ay) - 6, Y(y) + 4, String(y).replace('-', '−'), { size: 11, fill: '#8a93a6', anchor: 'end' });
  if (xr[0] <= 0 && xr[1] >= 0 && yr[0] <= 0 && yr[1] >= 0) g += T(X(0) - 6, Y(0) + 15, 'O', { size: 12, anchor: 'end', italic: true });
  g += `<defs><clipPath id="pl${W}${H}"><rect x="${X(xr[0])}" y="${Y(yr[1])}" width="${(xr[1] - xr[0]) * k}" height="${(yr[1] - yr[0]) * k}"/></clipPath></defs>`;
  let inner = '';
  for (const p of polys) inner += `<path d="M${p.pts.map(([x, y]) => `${X(x)} ${Y(y)}`).join(' L')}${p.close ? ' Z' : ''}" fill="${p.fill || 'none'}" fill-opacity="${p.fill ? 0.45 : 0}" stroke="${p.color || INK}" stroke-width="${p.width || 3}"${p.dash ? ' stroke-dasharray="6 5"' : ''} stroke-linejoin="round"/>`;
  for (const l of lines) {
    const a = l.from ?? xr[0], b = l.to ?? xr[1], n = 60;
    const d = Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return `${X(x).toFixed(1)} ${Y(l.f(x)).toFixed(1)}`; }).join(' L');
    inner += `<path d="M${d}" fill="none" stroke="${l.color || '#3a7bd5'}" stroke-width="${l.width || 3}"${l.dash ? ' stroke-dasharray="7 6"' : ''}/>`;
  }
  g += `<g clip-path="url(#pl${W}${H})">${inner}</g>`;
  for (const l of lines) if (l.label) { const x = l.at ?? (xr[1] - 1); g += T(X(x) + (l.dx ?? 6), Y(l.f(x)) + (l.dy ?? -8), l.label, { size: 13, fill: l.color || '#3a7bd5', anchor: 'start' }); }
  for (const [x, y, lab, c, dx = 8, dy = -8] of pts) g += `<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="${c || INK}" stroke="#fff" stroke-width="1.5"/>` + (lab ? T(X(x) + dx, Y(y) + dy, lab, { size: 13, anchor: dx < 0 ? 'end' : 'start' }) : '');
  g += typeof extra === 'function' ? extra(X, Y) : extra;
  return `<svg viewBox="0 0 ${W + 16} ${H}" role="img" aria-label="${label}" style="max-width:${maxw}px;width:100%;height:auto;display:block">${g}</svg>`;
}
