// Secondary 1 drawing helpers. Re-exports the primary helpers (svg, T, INK, numberLine …).
import { svg, T, INK } from '../p6/draw.js';
export * from '../p6/draw.js';

// Points on a straight segment: pts = [{ x: 0..1 position, label, below? }]; optional brace notes.
export function segLine(pts, { width = 420, label = 'A line segment with labelled points', ticks = true, notes = [] } = {}) {
  const L = 24, R = width - 24, y = 40;
  const sx = p => L + p * (R - L);
  let g = `<path d="M${L} ${y} H${R}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  pts.forEach(p => {
    const x = sx(p.x);
    if (ticks) g += `<path d="M${x.toFixed(1)} ${y - 7} v14" stroke="${INK}" stroke-width="2.5"/>`;
    g += T(x, p.below === false ? y - 14 : y + 28, p.label, { size: 17, font: 'Baloo 2, sans-serif', fill: p.color || INK });
  });
  notes.forEach(({ from, to, text, color = '#4b4fc9' }) => {
    const x1 = sx(from), x2 = sx(to);
    g += `<path d="M${x1} ${y - 10} v-8 H${x2} v8" fill="none" stroke="${color}" stroke-width="2"/>` + T((x1 + x2) / 2, y - 24, text, { size: 14, fill: color });
  });
  return svg(`0 ${notes.length ? -10 : 0} ${width} ${notes.length ? 86 : 76}`, g, label, `style="max-width:${width + 20}px"`);
}

// Flowchart: a row of boxes; a box can be { text, kind: 'io' | 'op' | 'test' }. Optional loop-back label.
export function flow(boxes, { label = 'Flowchart', loop = null, maxw = 640 } = {}) {
  const w = 104, gap = 26, H = 64;
  const W = boxes.length * w + (boxes.length - 1) * gap + 12;
  let g = '';
  boxes.forEach((b, i) => {
    const x = 6 + i * (w + gap), cx = x + w / 2;
    const fill = b.kind === 'io' ? '#ffc94a' : b.kind === 'test' ? '#e8e3ff' : '#cdeffd';
    if (b.kind === 'test') g += `<path d="M${cx} 8 L${x + w} ${H / 2 + 8} L${cx} ${H + 8} L${x} ${H / 2 + 8}Z" fill="${fill}" stroke="${INK}" stroke-width="2.5"/>`;
    else g += `<rect x="${x}" y="14" width="${w}" height="${H - 12}" rx="${b.kind === 'io' ? 24 : 8}" fill="${fill}" stroke="${INK}" stroke-width="2.5"/>`;
    g += T(cx, H / 2 + 14, b.text, { size: 14 });
    if (i < boxes.length - 1) g += `<path d="M${x + w + 3} ${H / 2 + 8} h${gap - 8} m-6 -6 l6 6 l-6 6" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (b.yes) g += T(x + w + gap / 2, H / 2 - 2, b.yes, { size: 12, fill: '#0b7a73' });
  });
  let h = H + 24;
  if (loop) {
    const [from, to, txt] = loop;
    const x1 = 6 + from * (w + gap) + w / 2, x2 = 6 + to * (w + gap) + w / 2;
    g += `<path d="M${x1} ${H + 8} V${H + 34} H${x2} V${H + 10}" fill="none" stroke="#d6453a" stroke-width="2.5"/><path d="M${x2 - 6} ${H + 18} L${x2} ${H + 10} L${x2 + 6} ${H + 18}" fill="none" stroke="#d6453a" stroke-width="2.5"/>` + T((x1 + x2) / 2, H + 50, txt, { size: 13, fill: '#d6453a' });
    h = H + 60;
  }
  return svg(`0 0 ${W} ${h}`, g, label, `style="max-width:${Math.min(maxw, W)}px"`);
}

// A strip of paper folded/cut on a number line is drawn with numberLine; this marks a crease.
export function crease(x, y1, y2) { return `<path d="M${x} ${y1} V${y2}" stroke="#d6453a" stroke-width="2.5" stroke-dasharray="6 5"/>`; }

// Small HTML table helper.
export const table = (head, rows, cls = 'tbl') => `<table class="${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
