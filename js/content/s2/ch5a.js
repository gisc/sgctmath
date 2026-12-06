// S2 Chapter 5 · Square roots and surds — topics 14 (properties of square roots) and 15 (working with surds). Original content, Singapore context.
import { frac } from '../../format.js';
import { INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const box = (w, h, inner, label, maxw = 460) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${maxw}px;width:100%;height:auto;display:block">${inner}</svg>`;
const r2 = v => Math.round(v * 100) / 100;
const R = n => `√${n}`;

// Hook (s2t14): the graphs of y = x and y = √(x²) for −6 ≤ x ≤ 6, with the point at x = v.
function vee(v) {
  const sx = 26, ox = 200, oy = 180, P = (x, y) => `${ox + x * sx},${oy - y * sx}`;
  let g = `<path d="M${ox - 6.6 * sx} ${oy} H${ox + 6.6 * sx} M${ox} ${oy - 6.6 * sx} V${oy + 6.6 * sx}" stroke="#9aa3b5" stroke-width="1.5"/>`;
  g += `<path d="M${P(-6, -6)} L${P(6, 6)}" stroke="#f08a5d" stroke-width="3" stroke-dasharray="7 6"/>` + T(ox + 1.2 * sx, oy + 3 * sx, 'y = x (dashed)', { size: 13, fill: '#d6453a', anchor: 'start' });
  g += `<path d="M${P(-6, 6)} L${P(0, 0)} L${P(6, 6)}" fill="none" stroke="#3a7bd5" stroke-width="3"/>` + T(ox - 2.4 * sx, oy - 5 * sx, 'y = √(x²)', { size: 13, fill: '#3a7bd5', anchor: 'start' });
  g += `<circle cx="${ox + v * sx}" cy="${oy - Math.abs(v) * sx}" r="7" fill="#3dbb6b" stroke="#fff" stroke-width="2"/>`;
  return box(400, 360, g, `Graph of y equals the square root of x squared, a V shape, with the point x = ${v}, y = ${Math.abs(v)}`, 360);
}

// s2t14 2d: a number line with c far left, b just left of 0, a right of 0.
const numberLine = box(420, 60, `<path d="M20 30 H400" stroke="${INK}" stroke-width="2" marker-end="url(#ar)"/><defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="${INK}"/></marker></defs>` +
  [[60, 'c'], [180, 'b'], [230, '0'], [320, 'a']].map(([x, l]) => `<path d="M${x} 24 v12" stroke="${INK}" stroke-width="2"/>` + T(x, 54, l, { size: 14, italic: l !== '0' })).join(''), 'Number line: c far left, b just left of 0, then 0, then a to the right', 380);

// Hook (s2t15): √(10 + k) + √(10 − k), two routes whose pieces always add to 20 under the roots.
function routes(k) {
  const L = Math.sqrt(10 + k) + Math.sqrt(10 - k), W = 520, sx = 60;
  const g = `<rect x="20" y="30" width="${L * sx * 0.62}" height="22" rx="6" fill="#9fd8f5"/>` + T(30 + L * sx * 0.62, 46, `√${10 + k} + √${10 - k} ≈ ${r2(L)} km`, { size: 13, anchor: 'start' });
  return box(W, 70, g, `A route of length root ${10 + k} plus root ${10 - k}, about ${r2(L)} kilometres`, 500);
}

const s2t14 = {
  id: 's2t14',
  title: 'Properties of Square Roots',
  beyond: 'Beyond Sec 2',
  intro: 'For a square root √<i>a</i> to be a real number, <i>a</i> ≥ 0, and the answer √<i>a</i> is never negative either. This "double non-negativity" solves many puzzles. Also, √(<i>a</i><sup>2</sup>) is not always <i>a</i>: it is |<i>a</i>|, the size of <i>a</i> without its sign.',
  skills: ['Never negative', '√(a²) = |a|', 'When does it make sense?'],
  hook: {
    kicker: 'Start here',
    title: 'Is √(x²) always x?',
    story: 'In a Maths Club quiz, Arjun writes "√(<i>x</i><sup>2</sup>) = <i>x</i>, because the square root undoes the square." Chloe tests it on her calculator with <i>x</i> = −5.',
    talk: [
      { who: 'arjun', mood: 'happy', text: 'Squaring then square-rooting brings you back to where you started. Easy marks.' },
      { who: 'chloe', mood: 'think', text: 'My calculator disagrees. (−5)² is 25…' },
      { who: 'weiming', mood: 'think', text: 'And the √ key never gives a negative answer, does it?' },
    ],
    try: {
      ask: 'Work out √((−5)<sup>2</sup>).',
      template: '{0}', blanks: [{ answer: 5, signed: true }],
      nudge: v => +v[0] === -5 ? 'Do it in order: (−5)<sup>2</sup> = 25 first. What is √25?' : 'Square first, then take the (positive) square root.',
    },
    explorer: {
      title: 'Slide x',
      intro: 'The blue graph is <i>y</i> = √(<i>x</i><sup>2</sup>); the dashed one is <i>y</i> = <i>x</i>. Slide <i>x</i> and compare.',
      slider: { min: -6, max: 6, step: 1, value: 3, label: 'x' },
      view: v => ({ svg: vee(v), readout: `√((${v})²) = √${v * v} = <b>${Math.abs(v)}</b>` + (v < 0 ? ', not ' + v : ''), note: v < 0 ? 'For negative <i>x</i>, √(<i>x</i><sup>2</sup>) = −<i>x</i>. The graph is a V: it is |<i>x</i>|.' : '' }),
    },
    after: '√(<i>x</i><sup>2</sup>) = |<i>x</i>|: it equals <i>x</i> when <i>x</i> ≥ 0, and −<i>x</i> when <i>x</i> &lt; 0. Arjun\'s rule only works for non-negative <i>x</i>.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Which is always true?', options: ['√(<i>x</i><sup>2</sup>) = |<i>x</i>|', '√(<i>x</i><sup>2</sup>) = <i>x</i>', '√(<i>x</i><sup>2</sup>) = −<i>x</i>', '√(<i>x</i><sup>2</sup>) = <i>x</i><sup>2</sup>'], answer: 0,
      hint: 'Try <i>x</i> = 3 and <i>x</i> = −3.', solution: ['√9 = 3 in both cases, which is the size of <i>x</i>: <b>|<i>x</i>|</b>.'] },
    wrap: [
      { who: 'arjun', mood: 'think', text: 'OK, I lost that mark fairly. Good catch, Chloe.' },
      { who: 'chloe', mood: 'happy', text: 'One quick test with a negative number saved us.' },
      { who: 'leo', mood: 'teach', text: 'Remember the two rules: under the root must be ≥ 0, and the root itself is ≥ 0. And √(<i>a</i><sup>2</sup>) = |<i>a</i>|.' },
    ],
  },
  types: [
    {
      title: 'Never negative', icon: '🛡️', idea: 'A sum of non-negatives is 0 only if each is 0',
      master: {
        prompt: 'Real numbers <i>a</i>, <i>b</i>, <i>c</i> satisfy √(2<i>a</i> + <i>b</i> − 4) + |<i>a</i> + 1| = √(<i>b</i> − <i>c</i>) + √(<i>c</i> − <i>b</i>). Find the square roots of −4<i>a</i> + <i>b</i> + <i>c</i>.',
        try: { template: '{0}', blanks: [{ kind: 'set', answer: [4, -4] }], hint: '√(<i>b</i> − <i>c</i>) and √(<i>c</i> − <i>b</i>) both need their insides ≥ 0. What does that force?' },
        steps: [
          { why: '<i>b</i> − <i>c</i> ≥ 0 and <i>c</i> − <i>b</i> ≥ 0.', text: 'So <i>b</i> = <i>c</i>, and the right side is 0.' },
          { why: 'Two non-negative terms add to 0, so each is 0.', text: '<i>a</i> = −1, and 2(−1) + <i>b</i> − 4 = 0 gives <i>b</i> = 6 = <i>c</i>.' },
          { why: 'Evaluate.', text: '−4<i>a</i> + <i>b</i> + <i>c</i> = 4 + 6 + 6 = 16, whose square roots are <b>±4</b>.' },
        ],
        tip: 'Square roots, absolute values and squares are all ≥ 0. If several of them add to 0, every one is 0.',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: '√(1 − <i>m</i>) − √(<i>m</i> − 1) = (<i>m</i> − <i>n</i>)<sup>2</sup>. What is (√(<i>m</i> − <i>n</i>))<sup>2</sup>?', options: ['2', '−2', '0', '1'], answer: 2,
          hint: 'Both 1 − <i>m</i> and <i>m</i> − 1 must be ≥ 0.', solution: ['<i>m</i> = 1, so the left side is 0 and <i>n</i> = <i>m</i> = 1.', '(√0)<sup>2</sup> = <b>0</b>.'] },
        { id: '1b', level: 1, type: 'mcq', prompt: '√(<i>a</i><sup>2</sup> − 4<i>a</i> + 4) + √(<i>b</i><sup>2</sup> + 8<i>b</i> + 16) = 0. What is ' + F('<i>b</i>', '<i>a</i>') + '?', options: ['−2', F(1, 2), '−' + F(1, 2), '2'], answer: 0,
          hint: 'The insides are perfect squares.', solution: ['|<i>a</i> − 2| + |<i>b</i> + 4| = 0, so <i>a</i> = 2, <i>b</i> = −4.', F('<i>b</i>', '<i>a</i>') + ' = <b>−2</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: '<i>x</i> and <i>y</i> are real, and √(2 + <i>x</i>) − (<i>y</i> − 2)√(2 − <i>y</i>) = 0. Find <i>x</i><sup>2026</sup> − <i>y</i><sup>2026</sup>.', template: '{0}', blanks: [{ answer: 0 }],
          hint: '2 − <i>y</i> ≥ 0, so −(<i>y</i> − 2) ≥ 0. Rewrite the equation as a sum.', solution: ['√(2 + <i>x</i>) + (2 − <i>y</i>)√(2 − <i>y</i>) = 0: two non-negative terms.', '<i>x</i> = −2, <i>y</i> = 2, so <i>x</i><sup>2026</sup> − <i>y</i><sup>2026</sup> = 2<sup>2026</sup> − 2<sup>2026</sup> = <b>0</b>.'] },
        { id: '1d', level: 3, type: 'blanks', prompt: '<i>b</i> = ' + F('√(<i>a</i><sup>2</sup> − 1) + √(1 − <i>a</i><sup>2</sup>) + <i>a</i>', '<i>a</i> + 1') + ' and √(<i>c</i><sup>2</sup>) = <i>a</i> + 3. Find every possible value of <i>ab</i> + <i>c</i>.', template: '{0}', blanks: [{ kind: 'set', answer: [4.5, -3.5] }],
          hint: '<i>a</i><sup>2</sup> = 1, and <i>a</i> ≠ −1.', solution: ['<i>a</i> = 1, so <i>b</i> = ' + F(1, 2) + ' and |<i>c</i>| = 4.', '<i>ab</i> + <i>c</i> = ' + F(1, 2) + ' ± 4 = <b>4.5 or −3.5</b>.'] },
      ],
    },
    {
      title: '√(a²) = |a|', icon: '📏', idea: 'Decide the sign, then drop the root',
      master: {
        prompt: 'Simplify √((<i>x</i> − 2)<sup>2</sup>) + √((<i>x</i> − 5)<sup>2</sup>) when 2 &lt; <i>x</i> &lt; 5.',
        try: { template: '{0}', blanks: [{ answer: 3 }], hint: 'For 2 &lt; <i>x</i> &lt; 5, is <i>x</i> − 2 positive? Is <i>x</i> − 5?' },
        steps: [
          { why: '√(<i>a</i><sup>2</sup>) = |<i>a</i>|.', text: '|<i>x</i> − 2| + |<i>x</i> − 5|.' },
          { why: '<i>x</i> − 2 &gt; 0 and <i>x</i> − 5 &lt; 0.', text: '(<i>x</i> − 2) + (5 − <i>x</i>) = <b>3</b>.' },
        ],
        tip: 'Find the sign of what is inside each |…| for the given range. A positive inside stays as it is; a negative inside changes sign.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Simplify √((<i>a</i> − 3)<sup>2</sup>) + √((<i>a</i> + 2)<sup>2</sup>) when −2 &lt; <i>a</i> &lt; 3.', template: '{0}', blanks: [{ answer: 5 }],
          hint: '<i>a</i> − 3 &lt; 0 and <i>a</i> + 2 &gt; 0.', solution: ['(3 − <i>a</i>) + (<i>a</i> + 2) = <b>5</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: '<i>x</i> is an integer with 2<i>x</i> − 3 ≤ 5 and <i>x</i> + 2 &gt; 5. Find √((3<i>x</i> − 2)<sup>2</sup>) − √((<i>x</i> − 4)<sup>2</sup>).', template: '{0}', blanks: [{ answer: 10 }],
          hint: 'Solve both inequalities first.', solution: ['<i>x</i> ≤ 4 and <i>x</i> &gt; 3, so <i>x</i> = 4.', '|10| − |0| = <b>10</b>.'] },
        { id: '2c', level: 2, type: 'mcq', prompt: 'Using the number line, simplify (√<i>a</i>)<sup>2</sup> + √((<i>a</i> − <i>b</i> − <i>c</i>)<sup>2</sup>) − |<i>c</i> − <i>a</i>|.', art: numberLine, options: ['<i>a</i> − 2<i>b</i> − <i>c</i>', '<i>c</i> − <i>a</i>', '−<i>a</i> + 2<i>b</i> + <i>c</i>', '<i>a</i> − <i>b</i>'], answer: 3,
          hint: '<i>a</i> &gt; 0, <i>b</i> &lt; 0, <i>c</i> &lt; 0.', solution: ['<i>a</i> − <i>b</i> − <i>c</i> &gt; 0 and <i>c</i> − <i>a</i> &lt; 0.', '<i>a</i> + (<i>a</i> − <i>b</i> − <i>c</i>) − (<i>a</i> − <i>c</i>) = <b><i>a</i> − <i>b</i></b>.'] },
        { id: '2d', level: 3, type: 'blanks', prompt: 'A triangle has sides 6, 10 and <i>c</i>. Simplify √(<i>c</i><sup>2</sup> − 8<i>c</i> + 16) − √(' + F(1, 4) + '<i>c</i><sup>2</sup> − 8<i>c</i> + 64).', template: '{0}', blanks: [{ kind: 'expr', answer: '3c/2-12' }],
          hint: 'The triangle rule gives 4 &lt; <i>c</i> &lt; 16. The insides are (<i>c</i> − 4)<sup>2</sup> and (' + F('<i>c</i>', 2) + ' − 8)<sup>2</sup>.', solution: ['|<i>c</i> − 4| − |' + F('<i>c</i>', 2) + ' − 8| = (<i>c</i> − 4) − (8 − ' + F('<i>c</i>', 2) + ').', '= <b>' + F('3<i>c</i>', 2) + ' − 12</b>.'] },
      ],
    },
    {
      title: 'When does it make sense?', icon: '✅', idea: 'Inside ≥ 0, denominator ≠ 0',
      master: {
        prompt: 'For which <i>x</i> does ' + F('√(3 − |<i>x</i> + 1|)', '√(|<i>x</i> − 1| − 2)') + ' make sense?',
        try: { template: '{0} ≤ <i>x</i> &lt; {1}', blanks: [{ answer: -4, signed: true }, { answer: -1, signed: true }], hint: 'The top root needs 3 − |<i>x</i> + 1| ≥ 0. The bottom root needs |<i>x</i> − 1| − 2 &gt; 0 (it cannot be 0 in a denominator).' },
        steps: [
          { why: 'Top: |<i>x</i> + 1| ≤ 3.', text: '−4 ≤ <i>x</i> ≤ 2.' },
          { why: 'Bottom: |<i>x</i> − 1| &gt; 2.', text: '<i>x</i> &gt; 3 or <i>x</i> &lt; −1.' },
          { why: 'Both together.', text: '<b>−4 ≤ <i>x</i> &lt; −1</b>.' },
        ],
        tip: 'List every condition: each square root needs its inside ≥ 0, and a denominator must not be 0. Then find the values that satisfy all of them.',
      },
      practice: [
        { id: '3a', level: 2, type: 'mcq', prompt: 'Simplify −<i>a</i>√(−' + F('<i>a</i> + 2', '<i>a</i><sup>2</sup>') + ').', options: ['−√(−<i>a</i> − 2)', '√(−<i>a</i> − 2)', '√(<i>a</i> − 2)', '−√(<i>a</i> − 2)'], answer: 1,
          hint: 'For the root to make sense, <i>a</i> + 2 ≤ 0, so <i>a</i> is negative and √(<i>a</i><sup>2</sup>) = −<i>a</i>.', solution: ['√(−' + F('<i>a</i> + 2', '<i>a</i><sup>2</sup>') + ') = ' + F('√(−<i>a</i> − 2)', '−<i>a</i>') + '.', 'Times −<i>a</i>: <b>√(−<i>a</i> − 2)</b>.'] },
        { id: '3b', level: 3, type: 'blanks', prompt: '<i>m</i> and <i>n</i> are real, <i>n</i> ≠ 0, and |2<i>m</i> − 4| + |<i>n</i> + 2| + √((<i>m</i> − 3)<i>n</i><sup>2</sup>) + 4 = 2<i>m</i>. Find <i>m</i> − <i>n</i>.', template: '{0}', blanks: [{ answer: 5 }],
          hint: 'For the root to make sense, <i>m</i> ≥ 3. Then what is |2<i>m</i> − 4|?', solution: ['<i>m</i> ≥ 3, so |2<i>m</i> − 4| = 2<i>m</i> − 4 and the equation becomes |<i>n</i> + 2| + √((<i>m</i> − 3)<i>n</i><sup>2</sup>) = 0.', '<i>n</i> = −2 and <i>m</i> = 3, so <i>m</i> − <i>n</i> = <b>5</b>.'] },
        { id: '3c', level: 2, type: 'blanks', prompt: 'One form of Heron\'s formula gives a triangle\'s area from its sides: <i>S</i> = √(' + F(1, 4) + '[<i>a</i><sup>2</sup><i>b</i><sup>2</sup> − (' + F('<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> − <i>c</i><sup>2</sup>', 2) + ')<sup>2</sup>]). Find <i>S</i> when <i>a</i> = 2√2, <i>b</i> = 3, <i>c</i> = 1.', template: '<i>S</i> = {0}', blanks: [{ kind: 'exact', answer: 'sqrt2' }],
          hint: '<i>a</i><sup>2</sup> = 8.', solution: ['<i>a</i><sup>2</sup><i>b</i><sup>2</sup> = 72 and ' + F('8 + 9 − 1', 2) + ' = 8.', '<i>S</i> = √(' + F(1, 4) + ' × (72 − 64)) = <b>√2</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Work out √((−7)<sup>2</sup>) + (√7)<sup>2</sup>.', template: '{0}', blanks: [{ answer: 14 }],
      hint: '√((−7)<sup>2</sup>) = |−7|.', solution: ['7 + 7 = <b>14</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: '√(<i>a</i><sup>2</sup> − 3<i>a</i> + 2) + |<i>b</i> + 1| + (2<i>c</i> + 6)<sup>2</sup> = 0. Solve <i>a</i><sup>2</sup> + <i>bx</i> + <i>c</i> = 0 for <i>x</i>.', template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: [-2, 1] }],
      hint: 'Each term is 0: <i>a</i><sup>2</sup> − 3<i>a</i> + 2 = 0, <i>b</i> = −1, <i>c</i> = −3.', solution: ['<i>a</i> = 1 or 2, so <i>a</i><sup>2</sup> = 1 or 4.', '<i>a</i><sup>2</sup> − <i>x</i> − 3 = 0 gives <b><i>x</i> = −2 or 1</b>.'] },
    { id: 'c', level: 3, type: 'blanks', prompt: '<i>a</i> and <i>b</i> are non-zero, and √(<i>a</i><sup>2</sup> − 8<i>a</i> + 16) + |<i>b</i> − 3| + √((<i>a</i> − 5)(<i>b</i><sup>2</sup> + 1)) + 4 = <i>a</i>. Find <i>b</i><sup><i>a</i> − 1</sup>.', template: '{0}', blanks: [{ answer: 81 }],
      hint: '<i>b</i><sup>2</sup> + 1 &gt; 0, so <i>a</i> ≥ 5.', solution: ['Then √((<i>a</i> − 4)<sup>2</sup>) = <i>a</i> − 4, so |<i>b</i> − 3| + √((<i>a</i> − 5)(<i>b</i><sup>2</sup> + 1)) = 0.', '<i>b</i> = 3, <i>a</i> = 5: 3<sup>4</sup> = <b>81</b>.'] },
    { id: 'w1', level: 1, think: 'error', type: 'blanks', prompt: 'Aisyah writes √((−4)<sup>2</sup>) = −4. What is the correct value?', template: '{0}', blanks: [{ answer: 4 }],
      hint: 'Square first.', solution: ['(−4)<sup>2</sup> = 16 and √16 = <b>4</b>. The √ sign always means the non-negative root, so the answer can never be −4.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'The eco-club fences a square herb garden with area 50 m<sup>2</sup>. How much fencing goes round it? Give the answer to 1 decimal place.', template: '{0} m', blanks: [{ answer: 28.3 }],
      hint: 'Side = √50 = 5√2 m.', solution: ['Perimeter = 4 × 5√2 = 20√2 ≈ <b>28.3 m</b>. Buy a little more for the corners and the gate.'] },
    { id: 'd', level: 2, exam: true, type: 'mcq', prompt: 'Simplify √(−' + F('<i>x</i><sup>3</sup>', '(<i>x</i> − 2)<sup>2</sup>') + ').', options: [F('<i>x</i>√<i>x</i>', '<i>x</i> − 2'), F('<i>x</i>√(−<i>x</i>)', '2 − <i>x</i>'), F('−<i>x</i>√(−<i>x</i>)', '2 − <i>x</i>'), F('−<i>x</i>√<i>x</i>', '<i>x</i> − 2')], answer: 2,
      hint: 'For the root to make sense, −<i>x</i><sup>3</sup> ≥ 0, so <i>x</i> ≤ 0.', solution: ['√(−<i>x</i><sup>3</sup>) = |<i>x</i>|√(−<i>x</i>) = −<i>x</i>√(−<i>x</i>), and √((<i>x</i> − 2)<sup>2</sup>) = 2 − <i>x</i>.', 'So <b>' + F('−<i>x</i>√(−<i>x</i>)', '2 − <i>x</i>') + '</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Square roots of numbers are in the Sec 1–2 syllabus, but algebra with radicals and absolute values goes beyond it (surds appear in Additional Mathematics), so this page is tagged Beyond Sec 2.<br><b>Common mistakes.</b> Writing √(<i>a</i><sup>2</sup>) = <i>a</i> for negative <i>a</i>; forgetting that a denominator root must be strictly positive.<br><b>How this page works.</b> The opening puzzle (is √(<i>x</i><sup>2</sup>) always <i>x</i>?) is tried first, then explored on a graph. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (testing a rule with a negative number) and applying roots to a real fencing job.',
};

const s2t15 = {
  id: 's2t15',
  title: 'Working with Surds',
  beyond: 'Beyond Sec 2',
  intro: 'A <b>surd</b> is a square root that cannot be simplified to a whole number or fraction, like √2 or √7. Exact surd answers are often better than calculator decimals. This page shows how to compare surds without a calculator, spot patterns, and undo a root that hides inside another root.',
  skills: ['Compare without a calculator', 'Patterns with surds', 'Roots inside roots'],
  hook: {
    kicker: 'Start here',
    title: 'The orienteering routes',
    story: 'At an orienteering CCA session, the map gives two routes to the next checkpoint. Route A has two legs of √13 km and √7 km. Route B has legs of √17 km and √3 km. Calculators are not allowed on the course.',
    talk: [
      { who: 'weiming', mood: 'think', text: '13 + 7 = 20 and 17 + 3 = 20. So they are the same length?' },
      { who: 'aisyah', mood: 'think', text: 'But √13 + √7 is not √20. Roots don\'t add like that.' },
      { who: 'chloe', mood: 'happy', text: 'Can we square both lengths and compare the squares instead?' },
    ],
    try: {
      ask: 'Which route is shorter? Type A or B.',
      template: 'Route {0}', blanks: [{ kind: 'text', answer: ['B', 'b', 'route b'] }],
      nudge: () => 'Square each: (√13 + √7)<sup>2</sup> = 20 + 2√91 and (√17 + √3)<sup>2</sup> = 20 + 2√51. Which is smaller?',
    },
    explorer: {
      title: 'Spread the numbers apart',
      intro: 'Every route here is √(10 + <i>k</i>) + √(10 − <i>k</i>): the numbers under the roots always add to 20. Slide <i>k</i>.',
      slider: { min: 0, max: 9, step: 1, value: 0, label: 'k' },
      view: k => ({ svg: routes(k), readout: `(√${10 + k} + √${10 - k})² = 20 + 2√${100 - k * k}`, note: k === 9 ? 'The further apart the two numbers, the shorter the total. √10 + √10 is the longest.' : '' }),
    },
    after: '(√13 + √7)<sup>2</sup> = 20 + 2√91 and (√17 + √3)<sup>2</sup> = 20 + 2√51. Both lengths are positive and √51 &lt; √91, so <b>Route B is shorter</b>.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Why is it fair to compare the squares instead of the lengths?', options: ['Both lengths are positive, so the larger square belongs to the larger length', 'Squaring always makes numbers bigger', 'Surds cannot be compared', 'Because 13 + 7 = 17 + 3'], answer: 0,
      hint: 'Would it still work for −3 and 2?', solution: ['For positive numbers, <i>p</i> &gt; <i>q</i> exactly when <i>p</i><sup>2</sup> &gt; <i>q</i><sup>2</sup>. (For −3 and 2 it fails: 9 &gt; 4 but −3 &lt; 2.)'] },
    wrap: [
      { who: 'weiming', mood: 'happy', text: 'Route B it is. And no calculator needed.' },
      { who: 'aisyah', mood: 'happy', text: 'Good thing we checked. Same sum under the roots does not mean the same length.' },
      { who: 'leo', mood: 'teach', text: 'To compare surds: square them, subtract them, or flip them. Choose the one that makes the roots simplest.' },
    ],
  },
  types: [
    {
      title: 'Compare without a calculator', icon: '⚖️', idea: 'Square, subtract or flip',
      master: {
        prompt: 'Compare √5 + √3 and √6 + √2. Type &gt;, &lt; or =.',
        try: { template: '√5 + √3 {0} √6 + √2', blanks: [{ kind: 'text', answer: ['>'] }], hint: 'Square both.' },
        steps: [
          { why: 'Square each (both are positive).', text: '8 + 2√15 and 8 + 2√12.' },
          { why: '√15 &gt; √12.', text: 'So <b>√5 + √3 &gt; √6 + √2</b>.' },
        ],
        tip: 'Three methods: (1) <b>square</b> positive numbers and compare; (2) <b>subtract</b> and check the sign; (3) <b>flip</b>: ' + F(1, '√<i>a</i> − √<i>b</i>') + ' = √<i>a</i> + √<i>b</i> when <i>a</i> − <i>b</i> = 1, so the larger sum means the smaller difference.',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'Order 3√5, 5√3 and 6√2.', options: ['3√5 &gt; 5√3 &gt; 6√2', '5√3 &gt; 6√2 &gt; 3√5', '6√2 &gt; 3√5 &gt; 5√3', '5√3 &gt; 3√5 &gt; 6√2'], answer: 1,
          hint: 'Move the whole numbers inside: 3√5 = √45.', solution: ['√45, √75, √72.', '<b>5√3 &gt; 6√2 &gt; 3√5</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Compare √3 − 2 and 2 − √5. Type &gt;, &lt; or =.', template: '√3 − 2 {0} 2 − √5', blanks: [{ kind: 'text', answer: ['<'] }],
          hint: 'Subtract: (√3 − 2) − (2 − √5) = √3 + √5 − 4.', solution: ['(√3 + √5)<sup>2</sup> = 8 + 2√15 &lt; 16, since √15 &lt; 4. So √3 + √5 &lt; 4.', 'The difference is negative: <b>√3 − 2 &lt; 2 − √5</b>.'] },
        { id: '1c', level: 2, type: 'mcq', prompt: 'Which is largest: √26 − √25, √25 − √24 or √24 − √23?', options: ['√26 − √25', '√25 − √24', '√24 − √23', 'They are equal'], answer: 2,
          hint: 'Flip each: ' + F(1, '√26 − √25') + ' = √26 + √25.', solution: ['The flipped values are √26 + √25 &gt; √25 + √24 &gt; √24 + √23.', 'The smallest flip belongs to the largest difference: <b>√24 − √23</b>.'] },
        { id: '1d', level: 3, type: 'blanks', prompt: 'Compare ' + F('√7 + 1', '√7 + 2') + ' and ' + F('√7 + 2', '√7 + 3') + '. Type &gt;, &lt; or =.', template: 'first {0} second', blanks: [{ kind: 'text', answer: ['<'] }],
          hint: 'Each is 1 − ' + F(1, '…') + '.', solution: ['First = 1 − ' + F(1, '√7 + 2') + ', second = 1 − ' + F(1, '√7 + 3') + '.', F(1, '√7 + 2') + ' is bigger, so the first is smaller: <b>&lt;</b>.'] },
      ],
    },
    {
      title: 'Patterns with surds', icon: '🔍', idea: 'Find the rule, then prove it',
      master: {
        prompt: '√(1 + ' + F(1, 3) + ') = 2√' + F(1, 3) + ', √(2 + ' + F(1, 4) + ') = 3√' + F(1, 4) + ', √(3 + ' + F(1, 5) + ') = 4√' + F(1, 5) + ', … Complete the 4th line, then write and prove the rule.',
        try: { template: '√(4 + ' + F(1, 6) + ') = {0}√' + F(1, 6), blanks: [{ answer: 5 }], hint: 'The number in front is one more than the whole number under the root.' },
        steps: [
          { why: 'The pattern.', text: '√(<i>n</i> + ' + F(1, '<i>n</i> + 2') + ') = (<i>n</i> + 1)√' + F(1, '<i>n</i> + 2') + '.' },
          { why: 'Proof: combine the inside.', text: '<i>n</i> + ' + F(1, '<i>n</i> + 2') + ' = ' + F('<i>n</i><sup>2</sup> + 2<i>n</i> + 1', '<i>n</i> + 2') + ' = ' + F('(<i>n</i> + 1)<sup>2</sup>', '<i>n</i> + 2') + '.' },
          { why: 'Take out the square.', text: '√(' + F('(<i>n</i> + 1)<sup>2</sup>', '<i>n</i> + 2') + ') = (<i>n</i> + 1)√' + F(1, '<i>n</i> + 2') + ' ✓, since <i>n</i> + 1 &gt; 0.' },
        ],
        tip: 'Line up what changes with the line number <i>n</i>. Write the rule with <i>n</i>, then prove it with algebra: a few examples are not a proof.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: F(1, '√2 + 1') + ' = √2 − 1, ' + F(1, '√3 + √2') + ' = √3 − √2, … Work out ' + F(1, '√2 + 1') + ' + ' + F(1, '√3 + √2') + ' + … + ' + F(1, '√2027 + √2026') + '.', template: '{0}', blanks: [{ kind: 'exact', answer: 'sqrt2027-1' }],
          hint: 'Write every term as a difference. Most of them cancel.', solution: ['(√2 − 1) + (√3 − √2) + … + (√2027 − √2026).', 'Only the first and last survive: <b>√2027 − 1</b>.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: '√(1 + ' + F(1, '1<sup>2</sup>') + ' + ' + F(1, '2<sup>2</sup>') + ') = 1 + ' + F(1, 1) + ' − ' + F(1, 2) + ', √(1 + ' + F(1, '2<sup>2</sup>') + ' + ' + F(1, '3<sup>2</sup>') + ') = 1 + ' + F(1, 2) + ' − ' + F(1, 3) + ', … Find the sum of the first 9 such roots, up to √(1 + ' + F(1, '9<sup>2</sup>') + ' + ' + F(1, '10<sup>2</sup>') + ').', template: '{0}', blanks: [{ answer: 9.9 }],
          hint: 'The <i>n</i>th root is 1 + ' + F(1, '<i>n</i>') + ' − ' + F(1, '<i>n</i> + 1') + '.', solution: ['Nine 1s, plus ' + F(1, 1) + ' − ' + F(1, 10) + ' from the cancelling fractions.', '9 + 1 − 0.1 = <b>9.9</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: '√(1 + 1 × 2 × 3 × 4) = 1<sup>2</sup> + 3 × 1 + 1, √(1 + 2 × 3 × 4 × 5) = 2<sup>2</sup> + 3 × 2 + 1, … Use the pattern to find √(1 + 50 × 51 × 52 × 53).', template: '{0}', blanks: [{ answer: 2651 }],
          hint: '<i>n</i><sup>2</sup> + 3<i>n</i> + 1 with <i>n</i> = 50.', solution: ['2500 + 150 + 1 = <b>2651</b>.', 'Why: <i>n</i>(<i>n</i> + 3) × (<i>n</i> + 1)(<i>n</i> + 2) + 1 = <i>t</i>(<i>t</i> + 2) + 1 = (<i>t</i> + 1)<sup>2</sup>, with <i>t</i> = <i>n</i><sup>2</sup> + 3<i>n</i>.'] },
      ],
    },
    {
      title: 'Roots inside roots', icon: '🪆', idea: 'a ± 2√b = (√m ± √n)²',
      master: {
        prompt: 'Simplify √(5 + 2√6).',
        try: { template: '{0}', blanks: [{ kind: 'exact', answer: 'sqrt3+sqrt2' }], hint: 'Find two numbers that add to 5 and multiply to 6.' },
        steps: [
          { why: '3 + 2 = 5 and 3 × 2 = 6.', text: '5 + 2√6 = (√3)<sup>2</sup> + 2√3√2 + (√2)<sup>2</sup> = (√3 + √2)<sup>2</sup>.' },
          { why: 'Take the root.', text: '<b>√3 + √2</b>.' },
        ],
        tip: 'To simplify √(<i>a</i> ± 2√<i>b</i>), find <i>m</i> &gt; <i>n</i> &gt; 0 with <i>m</i> + <i>n</i> = <i>a</i> and <i>mn</i> = <i>b</i>. Then it is √<i>m</i> ± √<i>n</i>. Make sure the "2" is showing first.',
      },
      practice: [
        { id: '3a', level: 2, type: 'mcq', prompt: 'Work out 2√(3 − 2√2) + √(17 − 12√2).', options: ['5 − 4√2', '4√2 − 1', '5', '1'], answer: 3,
          hint: '17 − 12√2 = 17 − 2√72: 9 + 8 = 17 and 9 × 8 = 72.', solution: ['2(√2 − 1) + (3 − 2√2) = <b>1</b>.'] },
        { id: '3b', level: 1, type: 'blanks', prompt: 'Simplify √(14 − 2√33).', template: '{0}', blanks: [{ kind: 'exact', answer: 'sqrt11-sqrt3' }],
          hint: '11 + 3 = 14 and 11 × 3 = 33.', solution: ['<b>√11 − √3</b> (the larger root first, so the answer is positive).'] },
        { id: '3c', level: 2, type: 'blanks', prompt: 'Simplify √(11 + 2√30) + √(7 − 2√10).', template: '{0}', blanks: [{ kind: 'exact', answer: 'sqrt6+2sqrt5-sqrt2' }],
          hint: '6 + 5 = 11, 6 × 5 = 30; 5 + 2 = 7, 5 × 2 = 10.', solution: ['(√6 + √5) + (√5 − √2) = <b>√6 + 2√5 − √2</b>.'] },
        { id: '3d', level: 3, type: 'blanks', prompt: '<i>a</i>, <i>m</i>, <i>n</i> are positive integers with <i>m</i> &gt; <i>n</i>, and <i>a</i> + 2√15 = (√<i>m</i> + √<i>n</i>)<sup>2</sup>. Find every possible <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ kind: 'set', answer: [16, 8] }],
          hint: '(√<i>m</i> + √<i>n</i>)<sup>2</sup> = <i>m</i> + <i>n</i> + 2√(<i>mn</i>), so <i>mn</i> = 15.', solution: ['<i>m</i> = 15, <i>n</i> = 1 gives <i>a</i> = 16; <i>m</i> = 5, <i>n</i> = 3 gives <i>a</i> = 8.', '<b><i>a</i> = 16 or 8</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: '<i>a</i> ⊗ <i>b</i> means √(<i>ab</i>) + <i>a</i> − <i>b</i>. What is √8 ⊗ √2?', options: ['2 + √2', '4 + √2', '2 + 2√2', '4 + 2√2'], answer: 0,
      hint: 'Here <i>ab</i> = √8 × √2 = √16 = 4.', solution: ['√(<i>ab</i>) = √4 = 2, and √8 = 2√2.', '2 + 2√2 − √2 = <b>2 + √2</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: '<i>a</i> = √5 + 2 and <i>b</i> = √5 − 2. Find <i>a</i><sup>2</sup><i>b</i> + <i>ab</i><sup>2</sup> and ' + F('<i>a</i>', '<i>b</i>') + ' + ' + F('<i>b</i>', '<i>a</i>') + '.', template: '{0} and {1}', blanks: [{ kind: 'exact', answer: '2sqrt5' }, { answer: 18 }],
      hint: '<i>ab</i> = 5 − 4 = 1 and <i>a</i> + <i>b</i> = 2√5.', solution: ['<i>ab</i>(<i>a</i> + <i>b</i>) = <b>2√5</b>.', F('<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>', '<i>ab</i>') + ' = (<i>a</i> + <i>b</i>)<sup>2</sup> − 2<i>ab</i> = 20 − 2 = <b>18</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: '<i>x</i> = ' + F('√6 + √2', 2) + '. Find <i>x</i><sup>4</sup> − 4<i>x</i><sup>2</sup> + 1.', template: '{0}', blanks: [{ answer: 0 }],
      hint: 'First find <i>x</i><sup>2</sup>.', solution: ['<i>x</i><sup>2</sup> = ' + F('8 + 2√12', 4) + ' = 2 + √3.', '(2 + √3)<sup>2</sup> − 4(2 + √3) + 1 = 7 + 4√3 − 8 − 4√3 + 1 = <b>0</b>.'] },
    { id: 'w1', level: 1, think: 'error', type: 'blanks', prompt: 'Wei Ming writes √9 + √16 = √25 = 5. What is √9 + √16 really?', template: '{0}', blanks: [{ answer: 7 }],
      hint: 'Work out each root first.', solution: ['3 + 4 = <b>7</b>, not 5. In general √<i>a</i> + √<i>b</i> ≠ √(<i>a</i> + <i>b</i>): roots do not add like that.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'An A3 sheet is exactly two A4 sheets side by side, and both have the same shape. A4 is 297 mm long. Find the exact factor by which each side grows from A4 to A3, then the length of A3 to the nearest mm.', template: 'factor {0}, length {1} mm', blanks: [{ kind: 'exact', answer: 'sqrt2' }, { answer: 420 }],
      hint: 'Same shape, double the area: each length grows by √(area factor).', solution: ['Area doubles, so each side grows by <b>√2</b>.', '297 × √2 ≈ <b>420 mm</b>, the real length of A3.'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: 'Work out (√6 + √2)(√6 − √2) + √18 − √8.', template: '{0}', blanks: [{ kind: 'exact', answer: '4+sqrt2' }],
      hint: 'Difference of two squares, then simplify √18 and √8.', solution: ['6 − 2 + 3√2 − 2√2 = <b>4 + √2</b>.'] },
    { id: 'e', level: 3, exam: true, type: 'blanks', prompt: '<i>b</i> = ' + F(1, '√5 + 2') + '. Find 2<i>b</i><sup>2</sup> + 8<i>b</i> + 1.', template: '{0}', blanks: [{ answer: 3 }],
      hint: 'Rationalise: <i>b</i> = √5 − 2, so <i>b</i> + 2 = √5.', solution: ['(<i>b</i> + 2)<sup>2</sup> = 5, so <i>b</i><sup>2</sup> + 4<i>b</i> = 1.', '2(<i>b</i><sup>2</sup> + 4<i>b</i>) + 1 = <b>3</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Surds (simplifying, rationalising, comparing) are in Additional Mathematics, not the Sec 2 syllabus, so this page is tagged Beyond Sec 2.<br><b>Common mistakes.</b> Writing √<i>a</i> + √<i>b</i> = √(<i>a</i> + <i>b</i>); comparing squares of numbers that may be negative; writing √<i>n</i> − √<i>m</i> (negative) when simplifying √(<i>a</i> − 2√<i>b</i>).<br><b>How this page works.</b> The opening puzzle (two orienteering routes) is tried first, then explored by spreading the two numbers under the roots. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (spotting the false rule √<i>a</i> + √<i>b</i> = √(<i>a</i> + <i>b</i>)) and connecting surds to real paper sizes.',
};

export default { s2t14, s2t15 };
