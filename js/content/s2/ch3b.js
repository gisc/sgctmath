// S2 Chapter 3 · Expanding and factorising — topics 8 (simplify, then evaluate) and 9 (factorising). Original content, Singapore context.
import { frac } from '../../format.js';
import { INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const box = (w, h, inner, label, maxw = 460) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${maxw}px;width:100%;height:auto;display:block">${inner}</svg>`;
const sq = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="2"/>`;

// Hook (s2t08): the "think of a number" trick as a row of boxes.
function trickBoxes(x) {
  const vals = [['Your number', x], ['(n + 3)²', (x + 3) ** 2], ['− (n − 3)²', (x + 3) ** 2 - (x - 3) ** 2], ['÷ n', 12]];
  let g = '';
  vals.forEach(([lab, v], i) => {
    const X = 10 + i * 135;
    g += `<rect x="${X}" y="34" width="112" height="52" rx="10" fill="${i === 3 ? '#ffd27a' : '#eef3ff'}" stroke="${INK}" stroke-width="2"/>` + T(X + 56, 24, lab, { size: 13 }) + T(X + 56, 67, v, { size: 20 });
    if (i < 3) g += `<path d="M${X + 114} 60 h18" stroke="${INK}" stroke-width="2.5" marker-end="url(#ar)"/>`;
  });
  return box(560, 100, `<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="${INK}"/></marker></defs>` + g, `The trick for the number ${x}: the answer is 12`, 560);
}

// Type 1 explorer (s2t08): A·B + C with a = 5, b = −5 does not depend on x.
const AB_C = x => (2 * x * x + 5 * x + 5) * (1 - x) + 2 * x ** 3 + 3 * x * x + 5;

// Hook (s2t09): tiles for x² + 5x + q. A rectangle exists when q = mn with m + n = 5.
function tiles(q) {
  const pair = [[0, 5], [1, 4], [2, 3]].find(([m, n]) => m * n === q);
  const u = 20, X = 4 * u, x0 = 30, y0 = 20;
  if (!pair) {
    let g = sq(x0, y0, X, X, '#ffd27a') + T(x0 + X / 2, y0 + X / 2 + 5, 'x²', { size: 15 });
    for (let i = 0; i < 5; i++) g += sq(x0 + X + 14 + i * (u + 6), y0, u, X, '#c9c3ff');
    for (let i = 0; i < q; i++) g += sq(x0 + X + 14 + (i % 6) * (u + 6), y0 + X + 14, u, u, '#9fd8f5');
    return box(320, X + 70, g + T(160, X + 66, 'These tiles do not make a rectangle', { size: 13 }), `One x² tile, five x strips and ${q} unit squares that do not form a rectangle`, 300);
  }
  const [m, n] = pair;
  let g = sq(x0, y0, X, X, '#ffd27a') + T(x0 + X / 2, y0 + X / 2 + 5, 'x²', { size: 15 });
  for (let i = 0; i < n; i++) g += sq(x0 + X + i * u, y0, u, X, '#c9c3ff');
  for (let j = 0; j < m; j++) g += sq(x0, y0 + X + j * u, X, u, '#c9c3ff');
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) g += sq(x0 + X + i * u, y0 + X + j * u, u, u, '#9fd8f5');
  g += T(x0 + (X + n * u) / 2, y0 - 6, `x + ${n}`, { size: 14 }) + T(x0 + X + n * u + 8, y0 + (X + m * u) / 2 + 5, m ? `x + ${m}` : 'x', { size: 14, anchor: 'start' });
  return box(320, X + m * u + 50, g, `Tiles arranged into a rectangle with sides x + ${n} and ${m ? 'x + ' + m : 'x'}`, 300);
}

// Type 2 explorer (s2t09): the cross diagram for x² + x − 12 with the pair m, −12/m.
const PAIRS = [-12, -6, -4, -3, -2, -1, 1, 2, 3, 4, 6, 12];
function cross(m) {
  const n = -12 / m, s = v => (v < 0 ? '− ' + -v : '+ ' + v);
  let g = T(60, 40, 'x', { size: 22 }) + T(60, 110, 'x', { size: 22 }) + T(200, 40, s(m), { size: 22 }) + T(200, 110, s(n), { size: 22 });
  g += `<path d="M80 40 L175 100 M80 104 L175 46" stroke="#7b61ff" stroke-width="2.5"/>`;
  g += T(320, 40, `x × (${n}) = ${n}x`, { size: 15, anchor: 'start' }) + T(320, 70, `x × (${m}) = ${m}x`, { size: 15, anchor: 'start' }) + T(320, 106, `middle term: ${m + n}x`, { size: 16, anchor: 'start', fill: m + n === 1 ? '#0f9d94' : '#d6453a' });
  return box(560, 130, g, `Cross diagram with ${m} and ${n}`, 520);
}

const s2t08 = {
  id: 's2t08',
  title: 'Simplify, Then Evaluate',
  intro: 'Before you substitute numbers, <b>simplify</b>. Expanding and collecting like terms often makes most of the expression disappear. And when a question says a term is "missing", or a value "does not depend on <i>x</i>", that is an equation for the unknown constants.',
  skills: ['Missing terms and constants', 'Simplify, then substitute'],
  hook: {
    kicker: 'Start here',
    title: 'The number trick',
    story: 'At the Maths Club stall, Arjun runs a trick. "Think of a number <i>n</i> (not 0). Add 3 and square it. Subtract the square of 3 less than your number. Divide by your number." Whatever number people choose, he always knows their answer.',
    talk: [
      { who: 'aisyah', mood: 'think', text: 'I chose 5. 8² is 64, take away 2² is 60, divide by 5 is… 12.' },
      { who: 'weiming', mood: 'happy', text: 'I chose 10, and I got 12 too! Is it magic?' },
      { who: 'chloe', mood: 'think', text: 'If it\'s always the same, the <i>n</i> must cancel somewhere.' },
    ],
    try: {
      ask: 'Chloe chooses 7. What answer does she get?',
      template: '{0}', blanks: [{ answer: 12 }],
      nudge: () => 'Work it through: (7 + 3)² = 100, (7 − 3)² = 16, then 100 − 16 = 84 and 84 ÷ 7 = ?',
    },
    explorer: {
      title: 'Try any number',
      intro: 'Slide to choose a number and follow it through the trick.',
      slider: { min: 1, max: 20, step: 1, value: 5, label: 'Your number n' },
      view: n => ({ svg: trickBoxes(n), readout: `(${n} + 3)² − (${n} − 3)² = ${(n + 3) ** 2} − ${(n - 3) ** 2} = ${12 * n} = 12 × ${n}`, note: n === 20 ? 'Even at 20 the answer is 12. The subtraction always leaves exactly 12 lots of your number.' : '' }),
    },
    after: 'Simplify first: (<i>n</i> + 3)<sup>2</sup> − (<i>n</i> − 3)<sup>2</sup> = (<i>n</i><sup>2</sup> + 6<i>n</i> + 9) − (<i>n</i><sup>2</sup> − 6<i>n</i> + 9) = 12<i>n</i>. Dividing by <i>n</i> leaves 12, whatever <i>n</i> is.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Why is the answer always 12?', options: ['(<i>n</i> + 3)² − (<i>n</i> − 3)² simplifies to 12<i>n</i>', 'Because 3 + 3 + 3 + 3 = 12', 'It only works for small numbers', 'Because (<i>n</i> + 3)² = <i>n</i>² + 9'], answer: 0,
      hint: 'Expand both squares and subtract.', solution: ['The <i>n</i><sup>2</sup> and the 9 cancel, leaving 6<i>n</i> − (−6<i>n</i>) = <b>12<i>n</i></b>. Divided by <i>n</i>, that is 12.'] },
    wrap: [
      { who: 'arjun', mood: 'happy', text: 'You got me. I\'ll put the algebra on the stall poster, so people can learn the trick, not just be fooled by it.' },
      { who: 'aisyah', mood: 'happy', text: 'Then they can make up their own. "Add 5" should give 20.' },
      { who: 'leo', mood: 'teach', text: 'Simplify before you substitute. If the letters cancel, the value never depended on them.' },
    ],
  },
  types: [
    {
      title: 'Missing terms and constants', icon: '🔍', idea: 'Set the coefficient to 0',
      master: {
        prompt: 'When (<i>x</i><sup>2</sup> + 2<i>mx</i> + <i>n</i>)(<i>x</i> − 2) is expanded, there is no <i>x</i><sup>2</sup> term and no <i>x</i> term. Find <i>m</i> and <i>n</i>.',
        try: { template: '<i>m</i> = {0}, <i>n</i> = {1}', blanks: [{ answer: 1 }, { answer: 4 }], hint: 'Only collect the <i>x</i><sup>2</sup> terms and the <i>x</i> terms. Each total must be 0.' },
        steps: [
          { why: 'Expand.', text: '<i>x</i><sup>3</sup> − 2<i>x</i><sup>2</sup> + 2<i>mx</i><sup>2</sup> − 4<i>mx</i> + <i>nx</i> − 2<i>n</i>.' },
          { why: 'No <i>x</i><sup>2</sup> term.', text: '2<i>m</i> − 2 = 0, so <b><i>m</i> = 1</b>.' },
          { why: 'No <i>x</i> term.', text: '<i>n</i> − 4<i>m</i> = 0, so <b><i>n</i> = 4</b>.' },
        ],
        tip: '"No <i>x</i> term" means its coefficient is 0. Collect just the terms you need; you rarely have to write out the whole expansion.',
      },
      explorer: {
        title: 'The value that will not change',
        intro: '<i>A</i> = 2<i>x</i><sup>2</sup> + 5<i>x</i> + 5, <i>B</i> = −<i>x</i> + 1 and <i>C</i> = 2<i>x</i><sup>3</sup> + 3<i>x</i><sup>2</sup> + 5 (question 1.2 below, already solved). Slide <i>x</i> and watch <i>A</i>·<i>B</i> + <i>C</i>.',
        slider: { min: -4, max: 4, step: 0.5, value: 0, label: 'x' },
        view: x => { const A = 2 * x * x + 5 * x + 5, B = 1 - x; return { svg: '', readout: `<i>A</i> = ${A}, <i>B</i> = ${B}, <i>A</i>·<i>B</i> + <i>C</i> = <b>${AB_C(x)}</b>`, note: x === 4 ? '<i>A</i> and <i>B</i> change a lot, but <i>A</i>·<i>B</i> + <i>C</i> stays at 10: every power of <i>x</i> has cancelled.' : '' }; },
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'The expansion of (<i>x</i><sup>2</sup> + <i>kx</i> − 3)(2<i>x</i> − 4) has no <i>x</i><sup>2</sup> term. Find the value of 2(<i>k</i> + 1)(<i>k</i> − 3) − (3<i>k</i> + 2)(<i>k</i> − 4).', template: '{0}', blanks: [{ answer: 10 }],
          hint: 'The <i>x</i><sup>2</sup> terms are −4<i>x</i><sup>2</sup> and 2<i>kx</i><sup>2</sup>.', solution: ['2<i>k</i> − 4 = 0, so <i>k</i> = 2.', '2 × 3 × (−1) − 8 × (−2) = −6 + 16 = <b>10</b>.'] },
        { id: '1b', level: 3, type: 'blanks', prompt: '<i>A</i> = 2<i>x</i><sup>2</sup> + <i>ax</i> − <i>b</i>, <i>B</i> = −<i>x</i> + 1 and <i>C</i> = 2<i>x</i><sup>3</sup> + 3<i>x</i><sup>2</sup> + 5. The value of <i>A</i>·<i>B</i> + <i>C</i> does not depend on <i>x</i>. Find the value of <i>A</i> when <i>x</i> = −2.', template: '<i>A</i> = {0}', blanks: [{ answer: 3 }],
          hint: 'Expand <i>A</i>·<i>B</i> + <i>C</i>. The coefficients of <i>x</i><sup>2</sup> and <i>x</i> must both be 0.', solution: ['<i>A</i>·<i>B</i> + <i>C</i> = (5 − <i>a</i>)<i>x</i><sup>2</sup> + (<i>a</i> + <i>b</i>)<i>x</i> + 5 − <i>b</i> (the <i>x</i><sup>3</sup> terms cancel).', 'So <i>a</i> = 5 and <i>b</i> = −5, and <i>A</i> = 2<i>x</i><sup>2</sup> + 5<i>x</i> + 5.', 'At <i>x</i> = −2: 8 − 10 + 5 = <b>3</b>.'] },
      ],
    },
    {
      title: 'Simplify, then substitute', icon: '✨', idea: 'Expand, collect, then put numbers in',
      master: {
        prompt: 'Simplify [(<i>x</i> + 2<i>y</i>)<sup>2</sup> − (<i>x</i> + <i>y</i>)(3<i>x</i> − <i>y</i>) − 5<i>y</i><sup>2</sup>] ÷ 2<i>x</i>, then evaluate it when <i>x</i> = −2 and <i>y</i> = ' + F(1, 2) + '.',
        try: { template: '{0}', blanks: [{ answer: 2.5 }], hint: 'Expand the square and the product first. Most terms cancel.' },
        steps: [
          { why: 'Expand.', text: '(<i>x</i><sup>2</sup> + 4<i>xy</i> + 4<i>y</i><sup>2</sup>) − (3<i>x</i><sup>2</sup> + 2<i>xy</i> − <i>y</i><sup>2</sup>) − 5<i>y</i><sup>2</sup>.' },
          { why: 'Collect like terms.', text: '= −2<i>x</i><sup>2</sup> + 2<i>xy</i>.' },
          { why: 'Divide by 2<i>x</i>.', text: '= −<i>x</i> + <i>y</i>.' },
          { why: 'Now substitute.', text: '2 + ' + F(1, 2) + ' = <b>2.5</b>.' },
        ],
        tip: 'Substituting first means squaring fractions and negatives many times. Simplifying first leaves a tiny expression. You can also substitute a known <b>group</b>, such as 2<i>x</i> − <i>y</i> = 5, all at once.',
      },
      practice: [
        { id: '2a', level: 2, type: 'mcq', prompt: '2<i>x</i> − <i>y</i> = 5. What is [<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + 2<i>y</i>(<i>x</i> − <i>y</i>) − (<i>x</i> − <i>y</i>)<sup>2</sup>] ÷ 2<i>y</i>?', options: ['5', '−5', '10', '−10'], answer: 0,
          hint: 'Simplify the bracket: it becomes 4<i>xy</i> − 2<i>y</i><sup>2</sup>.', solution: ['<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + 2<i>xy</i> − 2<i>y</i><sup>2</sup> − <i>x</i><sup>2</sup> + 2<i>xy</i> − <i>y</i><sup>2</sup> = 4<i>xy</i> − 2<i>y</i><sup>2</sup>.', 'Divide by 2<i>y</i>: 2<i>x</i> − <i>y</i> = <b>5</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: '<i>a</i><sup>2</sup> + 2<i>b</i><sup>2</sup> − 2026 = 0. Find −2(<i>a</i> − <i>b</i>)<sup>2</sup> − <i>b</i>(4<i>a</i> + 2<i>b</i>).', template: '{0}', blanks: [{ answer: -4052, signed: true }],
          hint: 'Expand, and look for <i>a</i><sup>2</sup> + 2<i>b</i><sup>2</sup>.', solution: ['−2<i>a</i><sup>2</sup> + 4<i>ab</i> − 2<i>b</i><sup>2</sup> − 4<i>ab</i> − 2<i>b</i><sup>2</sup> = −2<i>a</i><sup>2</sup> − 4<i>b</i><sup>2</sup> = −2(<i>a</i><sup>2</sup> + 2<i>b</i><sup>2</sup>).', '= −2 × 2026 = <b>−4052</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'Simplify (2<i>x</i> + <i>y</i>)<sup>2</sup> + (<i>x</i> − 2<i>y</i>)(<i>x</i> + 2<i>y</i>) − (4<i>x</i><sup>2</sup><i>y</i><sup>2</sup> + <i>xy</i><sup>3</sup>) ÷ <i>xy</i>, then evaluate it, given (<i>x</i> + 2)<sup>2</sup> + |<i>y</i> − 1| = 0.', template: '{0}', blanks: [{ answer: 16 }],
          hint: 'A square and an absolute value are never negative. If they add to 0, both are 0.', solution: ['The expression simplifies to 4<i>x</i><sup>2</sup> + 4<i>xy</i> + <i>y</i><sup>2</sup> + <i>x</i><sup>2</sup> − 4<i>y</i><sup>2</sup> − 4<i>xy</i> − <i>y</i><sup>2</sup> = 5<i>x</i><sup>2</sup> − 4<i>y</i><sup>2</sup>.', '<i>x</i> = −2 and <i>y</i> = 1, so 20 − 4 = <b>16</b>.'] },
        { id: '2d', level: 3, type: 'blanks', prompt: '<i>x</i><sup>2</sup> − 3<i>x</i> − 1 = 0. Find <i>x</i><sup>3</sup> − 2<i>x</i><sup>2</sup> − 4<i>x</i> + 5.', template: '{0}', blanks: [{ answer: 6 }],
          hint: 'Replace <i>x</i><sup>2</sup> by 3<i>x</i> + 1, and <i>x</i><sup>3</sup> by <i>x</i>(3<i>x</i> + 1).', solution: ['<i>x</i><sup>2</sup> = 3<i>x</i> + 1, so <i>x</i><sup>3</sup> = 3<i>x</i><sup>2</sup> + <i>x</i> = 3(3<i>x</i> + 1) + <i>x</i> = 10<i>x</i> + 3.', '(10<i>x</i> + 3) − 2(3<i>x</i> + 1) − 4<i>x</i> + 5 = <b>6</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The expansion of (<i>x</i> + <i>a</i>)(<i>x</i><sup>2</sup> − 2<i>x</i> + 4) has no <i>x</i><sup>2</sup> term. Find <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ answer: 2 }],
      hint: 'The <i>x</i><sup>2</sup> terms are −2<i>x</i><sup>2</sup> and <i>ax</i><sup>2</sup>.', solution: ['<i>a</i> − 2 = 0, so <b><i>a</i> = 2</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'Find (3<i>x</i> − 2<i>y</i>)(2<i>x</i> + 3<i>y</i>) − [2(<i>x</i> + <i>y</i>)]<sup>2</sup> − <i>x</i>(2<i>x</i> + <i>y</i>), given that 5 − 2<i>xy</i> − 5<i>y</i><sup>2</sup> = 0.', template: '{0}', blanks: [{ answer: -10, signed: true }],
      hint: 'Simplify, then look for 2<i>xy</i> + 5<i>y</i><sup>2</sup>.', solution: ['6<i>x</i><sup>2</sup> + 5<i>xy</i> − 6<i>y</i><sup>2</sup> − 4<i>x</i><sup>2</sup> − 8<i>xy</i> − 4<i>y</i><sup>2</sup> − 2<i>x</i><sup>2</sup> − <i>xy</i> = −4<i>xy</i> − 10<i>y</i><sup>2</sup>.', '= −2(2<i>xy</i> + 5<i>y</i><sup>2</sup>) = −2 × 5 = <b>−10</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'A large rectangle is split into six smaller rectangles in two rows of three. Only the top-left one (①) and the bottom-right one (⑥) are squares. The top-middle rectangle ② has area 10. C is the top-left corner of the large rectangle, B the bottom-right corner, and A the corner shared by ①, ② and the two rectangles below them. Find the area of △ABC.', template: '{0}', blanks: [{ answer: 5 }],
      hint: 'Call the column widths <i>p</i>, <i>q</i>, <i>r</i> and the row heights <i>s</i>, <i>t</i>, with <i>p</i> = <i>s</i> and <i>r</i> = <i>t</i>. Put the bottom-left corner at (0, 0).', solution: ['C = (0, <i>s</i> + <i>t</i>), A = (<i>p</i>, <i>t</i>), B = (<i>p</i> + <i>q</i> + <i>r</i>, 0).', 'Area = ' + F(1, 2) + '|<i>s</i>(<i>p</i> + <i>q</i> + <i>r</i>) − <i>p</i>(<i>s</i> + <i>t</i>)| = ' + F(1, 2) + '|<i>sq</i> + <i>sr</i> − <i>pt</i>|, and <i>sr</i> = <i>st</i> = <i>pt</i>.', 'So the area is ' + F(1, 2) + '<i>sq</i> = ' + F(1, 2) + ' × 10 = <b>5</b>.'] },
    { id: 'w1', level: 1, think: 'error', type: 'blanks', prompt: 'Mei Ling simplifies (<i>x</i> + 3)<sup>2</sup> − (<i>x</i> − 1)(<i>x</i> + 1) and writes <i>x</i><sup>2</sup> + 9 − <i>x</i><sup>2</sup> − 1 = 8. Find both of her mistakes. What is the correct value when <i>x</i> = 2?', template: '{0}', blanks: [{ answer: 22 }],
      hint: '(<i>x</i> + 3)<sup>2</sup> has a middle term, and the minus sign applies to the whole of (<i>x</i><sup>2</sup> − 1).', solution: ['(<i>x</i> + 3)<sup>2</sup> = <i>x</i><sup>2</sup> + 6<i>x</i> + 9 (she lost 6<i>x</i>).', '− (<i>x</i><sup>2</sup> − 1) = −<i>x</i><sup>2</sup> + 1 (she wrote −1).', 'Correct: 6<i>x</i> + 10, which is <b>22</b> when <i>x</i> = 2. Check: 25 − 3 = 22.'] },
    { id: 'w2', level: 2, think: 'check', type: 'blanks', prompt: 'Chloe simplifies [(<i>x</i> + <i>y</i>)<sup>2</sup> − (<i>x</i> − <i>y</i>)<sup>2</sup>] ÷ 2<i>y</i> and gets 2<i>x</i> − <i>y</i>. Check by putting <i>x</i> = 3 and <i>y</i> = 1 into the <b>original</b> expression. What value do you get?', template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Work out (3 + 1)<sup>2</sup> − (3 − 1)<sup>2</sup>, then divide by 2.', solution: ['(16 − 4) ÷ 2 = <b>6</b>.', 'Chloe\'s 2<i>x</i> − <i>y</i> gives 5, so her answer is wrong. The correct simplification is 4<i>xy</i> ÷ 2<i>y</i> = 2<i>x</i>, which gives 6 ✓.'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: 'The expansion of (<i>x</i><sup>2</sup> + <i>px</i> + 8)(<i>x</i><sup>2</sup> − 3<i>x</i> + <i>q</i>) has no <i>x</i><sup>3</sup> term and no <i>x</i><sup>2</sup> term. Find <i>p</i> and <i>q</i>.', template: '<i>p</i> = {0}, <i>q</i> = {1}', blanks: [{ answer: 3 }, { answer: 1 }],
      hint: '<i>x</i><sup>3</sup>: −3 + <i>p</i>. <i>x</i><sup>2</sup>: <i>q</i> − 3<i>p</i> + 8.', solution: ['−3 + <i>p</i> = 0 gives <b><i>p</i> = 3</b>.', '<i>q</i> − 9 + 8 = 0 gives <b><i>q</i> = 1</b>.'] },
    { id: 'e', level: 3, exam: true, type: 'blanks', prompt: '<i>x</i><sup>2</sup> + <i>x</i> − 1 = 0. Find <i>x</i><sup>3</sup> + 2<i>x</i><sup>2</sup> + 2026.', template: '{0}', blanks: [{ answer: 2027 }],
      hint: '<i>x</i><sup>2</sup> = 1 − <i>x</i>. Lower the power of <i>x</i><sup>3</sup> the same way.', solution: ['<i>x</i><sup>3</sup> = <i>x</i> × <i>x</i><sup>2</sup> = <i>x</i> − <i>x</i><sup>2</sup> = <i>x</i> − (1 − <i>x</i>) = 2<i>x</i> − 1.', '(2<i>x</i> − 1) + 2(1 − <i>x</i>) + 2026 = <b>2027</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Expanding, collecting like terms and substituting are core Sec 2 (N3). The "no <i>x</i><sup>2</sup> term" and degree-lowering questions stretch pupils within the syllabus.<br><b>Common mistakes.</b> Dropping the middle term of a square; applying a minus sign to only the first term of a bracket; substituting before simplifying.<br><b>How this page works.</b> The opening puzzle (a "think of a number" trick) is tried first, then explored with any starting number. A second explorer shows a value that stays fixed as <i>x</i> changes. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (finding two errors in a simplification) and checking work by substituting numbers into the original expression.',
};

const s2t09 = {
  id: 's2t09',
  title: 'Factorising',
  beyond: 'Sec 2 enrichment',
  intro: 'Factorising undoes expanding: it writes an expression as a product. For quadratics such as <i>x</i><sup>2</sup> + 5<i>x</i> + 6, use the <b>cross method</b>: find two numbers that multiply to the constant and add to the middle coefficient. For four or more terms, <b>group</b> them so each group shares a factor.',
  skills: ['Factorising by grouping', 'The cross method'],
  hook: {
    kicker: 'Start here',
    title: 'Tiles into a rectangle',
    story: 'In D&T, Chloe has algebra tiles: one big <i>x</i> × <i>x</i> square, five <i>x</i> × 1 strips and six 1 × 1 squares. The challenge: fit <b>all</b> of them together into one rectangle, with no gaps.',
    talk: [
      { who: 'chloe', mood: 'think', text: 'The big square goes in the corner. Then strips along two sides?' },
      { who: 'weiming', mood: 'happy', text: 'Let me try four strips on the right and one below.' },
      { who: 'aisyah', mood: 'think', text: 'Then the corner gap is 4 × 1. That needs four small squares, and we have six.' },
    ],
    try: {
      ask: 'What are the side lengths of the rectangle? Type the area as a product, like (x + 1)(x + 2).',
      template: 'Area = {0}', blanks: [{ kind: 'expr', answer: '(x+2)(x+3)', factored: true }],
      nudge: () => 'The strips split into two groups, <i>m</i> on one side and <i>n</i> on the other, with <i>m</i> + <i>n</i> = 5. The corner then needs <i>m</i> × <i>n</i> small squares. Which split needs exactly 6?',
    },
    explorer: {
      title: 'How many small squares?',
      intro: 'Keep one big square and five strips. Change the number of small squares. Which numbers make a rectangle?',
      slider: { min: 0, max: 6, step: 1, value: 4, label: 'Small squares' },
      view: q => { const ok = [0, 4, 6].includes(q); return { svg: tiles(q), readout: ok ? `<i>x</i>² + 5<i>x</i> + ${q} = ${q === 0 ? '<i>x</i>(<i>x</i> + 5)' : q === 4 ? '(<i>x</i> + 1)(<i>x</i> + 4)' : '(<i>x</i> + 2)(<i>x</i> + 3)'}` : `<i>x</i>² + 5<i>x</i> + ${q}: no two whole numbers add to 5 and multiply to ${q}.`, note: q === 6 ? 'Six squares: 2 + 3 = 5 and 2 × 3 = 6. That is Chloe\'s rectangle.' : '' }; },
    },
    after: 'A split of the strips into <i>m</i> + <i>n</i> = 5 needs a corner of <i>m</i> × <i>n</i> = 6 squares, so <i>m</i> = 2 and <i>n</i> = 3: <i>x</i><sup>2</sup> + 5<i>x</i> + 6 = (<i>x</i> + 2)(<i>x</i> + 3). This "add to the middle, multiply to the end" search is the <b>cross method</b>.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'To factorise <i>x</i><sup>2</sup> + 7<i>x</i> + 12, which pair of numbers do you need?', options: ['3 and 4: they add to 7 and multiply to 12', '2 and 6: they multiply to 12', '1 and 12: they multiply to 12', '5 and 2: they add to 7'], answer: 0,
      hint: 'Both conditions must hold at once.', solution: ['3 + 4 = 7 and 3 × 4 = 12, so <i>x</i><sup>2</sup> + 7<i>x</i> + 12 = <b>(<i>x</i> + 3)(<i>x</i> + 4)</b>.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: 'Two strips below, three on the right, and the six squares fill the corner exactly.' },
      { who: 'weiming', mood: 'think', text: 'My four-and-one idea would have worked with four squares. Good to know why it didn\'t here.' },
      { who: 'leo', mood: 'teach', text: 'Factorising is building the rectangle; expanding is measuring it. Each one checks the other.' },
    ],
  },
  types: [
    {
      title: 'Factorising by grouping', icon: '🧩', idea: 'Group so a common factor appears',
      master: {
        prompt: 'Factorise <i>a</i><sup>2</sup> − <i>b</i><sup>2</sup> + 2<i>a</i> + 2<i>b</i>.',
        try: { template: '{0}', blanks: [{ kind: 'expr', answer: '(a+b)(a-b+2)', factored: true }], hint: 'Group the first two terms and the last two. Both groups contain (<i>a</i> + <i>b</i>).' },
        steps: [
          { why: 'Group in twos.', text: '(<i>a</i><sup>2</sup> − <i>b</i><sup>2</sup>) + (2<i>a</i> + 2<i>b</i>).' },
          { why: 'Factorise each group.', text: '(<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i>) + 2(<i>a</i> + <i>b</i>).' },
          { why: 'Take out the common factor.', text: '<b>(<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i> + 2)</b>.' },
        ],
        tip: 'Common groupings are "2 + 2" (two pairs) and "3 + 1" (a perfect square of three terms, then a difference of squares with the last term). If no grouping works, try another order.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'Factorise <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup> − 2<i>x</i> + 1.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x-1+y)(x-1-y)', factored: true }],
          hint: 'Group "3 + 1": <i>x</i><sup>2</sup> − 2<i>x</i> + 1 is a perfect square.', solution: ['(<i>x</i><sup>2</sup> − 2<i>x</i> + 1) − <i>y</i><sup>2</sup> = (<i>x</i> − 1)<sup>2</sup> − <i>y</i><sup>2</sup>.', '= <b>(<i>x</i> − 1 + <i>y</i>)(<i>x</i> − 1 − <i>y</i>)</b>.'] },
        { id: '1b', level: 1, type: 'blanks', prompt: '<i>m</i> + <i>n</i> = 2. Find <i>m</i><sup>2</sup> − <i>n</i><sup>2</sup> − 2<i>m</i> + 2<i>n</i>.', template: '{0}', blanks: [{ answer: 0 }],
          hint: 'Group as (<i>m</i><sup>2</sup> − <i>n</i><sup>2</sup>) − 2(<i>m</i> − <i>n</i>).', solution: ['(<i>m</i> + <i>n</i>)(<i>m</i> − <i>n</i>) − 2(<i>m</i> − <i>n</i>) = (<i>m</i> − <i>n</i>)(<i>m</i> + <i>n</i> − 2).', '<i>m</i> + <i>n</i> − 2 = 0, so the value is <b>0</b>.'] },
        { id: '1c', level: 1, type: 'blanks', prompt: 'Factorise <i>x</i><sup>2</sup> + <i>xy</i> − <i>xz</i> − <i>yz</i>.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x+y)(x-z)', factored: true }],
          hint: 'Group the first two terms and the last two.', solution: ['<i>x</i>(<i>x</i> + <i>y</i>) − <i>z</i>(<i>x</i> + <i>y</i>) = <b>(<i>x</i> + <i>y</i>)(<i>x</i> − <i>z</i>)</b>.'] },
        { id: '1d', level: 3, type: 'blanks', prompt: '<i>a</i> and <i>b</i> are integers with 2<i>ab</i> + <i>b</i> = 4<i>a</i> + 3. Find every possible value of <i>a</i> + <i>b</i>.', template: '<i>a</i> + <i>b</i> = {0}', blanks: [{ kind: 'set', answer: [3, 0] }],
          hint: 'Move everything to one side and group: <i>b</i>(2<i>a</i> + 1) − 2(2<i>a</i> + 1) = 1.', solution: ['(2<i>a</i> + 1)(<i>b</i> − 2) = 1, a product of two integers.', 'Either both are 1 (<i>a</i> = 0, <i>b</i> = 3) or both are −1 (<i>a</i> = −1, <i>b</i> = 1).', 'So <i>a</i> + <i>b</i> = <b>3 or 0</b>.'] },
      ],
    },
    {
      title: 'The cross method', icon: '✖️', idea: 'Multiply to the end, add to the middle',
      master: {
        prompt: 'Factorise (1) <i>x</i><sup>2</sup> + 11<i>x</i> + 30; (2) 2<i>x</i><sup>2</sup> − <i>x</i> − 3.',
        try: { ask: 'Try part (2).', template: '2<i>x</i>² − <i>x</i> − 3 = {0}', blanks: [{ kind: 'expr', answer: '(2x-3)(x+1)', factored: true }], hint: 'Split 2<i>x</i><sup>2</sup> as 2<i>x</i> × <i>x</i>, and −3 as a pair of factors. Test the cross products.' },
        steps: [
          { why: '(1) Two numbers that multiply to 30 and add to 11.', text: '5 and 6, so <i>x</i><sup>2</sup> + 11<i>x</i> + 30 = <b>(<i>x</i> + 5)(<i>x</i> + 6)</b>.' },
          { why: '(2) Write 2<i>x</i> and <i>x</i> on the left, a factor pair of −3 on the right.', text: 'Try −3 and 1: the cross products are 2<i>x</i> × 1 = 2<i>x</i> and <i>x</i> × (−3) = −3<i>x</i>.' },
          { why: 'They add to the middle term.', text: '2<i>x</i> − 3<i>x</i> = −<i>x</i> ✓, so 2<i>x</i><sup>2</sup> − <i>x</i> − 3 = <b>(2<i>x</i> − 3)(<i>x</i> + 1)</b>.' },
        ],
        tip: 'For <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i>: split <i>a</i> = <i>a</i><sub>1</sub><i>a</i><sub>2</sub> and <i>c</i> = <i>c</i><sub>1</sub><i>c</i><sub>2</sub> so that <i>a</i><sub>1</sub><i>c</i><sub>2</sub> + <i>a</i><sub>2</sub><i>c</i><sub>1</sub> = <i>b</i>. Then <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i> = (<i>a</i><sub>1</sub><i>x</i> + <i>c</i><sub>1</sub>)(<i>a</i><sub>2</sub><i>x</i> + <i>c</i><sub>2</sub>). Always expand to check.',
      },
      explorer: {
        title: 'Search the factor pairs',
        intro: 'Factorise <i>x</i><sup>2</sup> + <i>x</i> − 12. Slide through the pairs of numbers that multiply to −12 until the cross products add to <i>x</i>.',
        slider: { min: 0, max: 11, step: 1, value: 0, label: 'Pair', fmt: i => `${PAIRS[i]} and ${-12 / PAIRS[i]}` },
        view: i => { const m = PAIRS[i], n = -12 / m; return { svg: cross(m), readout: `(<i>x</i> ${m < 0 ? '−' : '+'} ${Math.abs(m)})(<i>x</i> ${n < 0 ? '−' : '+'} ${Math.abs(n)}) has middle term ${m + n}<i>x</i>`, note: m + n === 1 ? 'Found it: 4 and −3. <i>x</i><sup>2</sup> + <i>x</i> − 12 = (<i>x</i> + 4)(<i>x</i> − 3).' : '' }; },
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: 'Which is the factorisation of <i>x</i><sup>2</sup> + 6<i>x</i> − 16?', options: ['(<i>x</i> + 8)(<i>x</i> − 2)', '(<i>x</i> − 8)(<i>x</i> + 2)', '(<i>x</i> − 8)(<i>x</i> − 2)', '(<i>x</i> − 4)<sup>2</sup>'], answer: 0,
          hint: 'Multiply to −16, add to 6.', solution: ['8 × (−2) = −16 and 8 + (−2) = 6: <b>(<i>x</i> + 8)(<i>x</i> − 2)</b>.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: '<i>x</i><sup>2</sup> + <i>mx</i> − 12 = (<i>x</i> + <i>p</i>)(<i>x</i> + <i>q</i>), where <i>m</i>, <i>p</i> and <i>q</i> are integers. What is the largest possible <i>m</i>?', options: ['1', '4', '11', '12'], answer: 2,
          hint: '<i>pq</i> = −12 and <i>m</i> = <i>p</i> + <i>q</i>. List the pairs.', solution: ['The pairs are 12 and −1, 6 and −2, 4 and −3, and the same with signs swapped.', 'The largest sum is 12 + (−1) = <b>11</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'Factorise 3<i>x</i><sup>2</sup> − 10<i>x</i> − 8.', template: '{0}', blanks: [{ kind: 'expr', answer: '(3x+2)(x-4)', factored: true }],
          hint: '3<i>x</i> × <i>x</i> on the left. Try factor pairs of −8 on the right.', solution: ['3<i>x</i> with 2 and <i>x</i> with −4: cross products −12<i>x</i> + 2<i>x</i> = −10<i>x</i> ✓.', '<b>(3<i>x</i> + 2)(<i>x</i> − 4)</b>.'] },
        { id: '2d', level: 2, type: 'blanks', prompt: 'Factorise <i>x</i><sup>2</sup> − 5<i>xy</i> − 6<i>y</i><sup>2</sup>.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x-6y)(x+y)', factored: true }],
          hint: 'Treat <i>y</i> like a number: you need two terms that multiply to −6<i>y</i><sup>2</sup> and add to −5<i>y</i>.', solution: ['−6<i>y</i> and <i>y</i>: <b>(<i>x</i> − 6<i>y</i>)(<i>x</i> + <i>y</i>)</b>.'] },
        { id: '2e', level: 3, type: 'blanks', prompt: 'Two classmates factorise <i>x</i><sup>2</sup> + <i>px</i> + <i>q</i>. Jun misreads the <i>x</i> coefficient and gets (<i>x</i> + 3)(<i>x</i> − 4). Nurul misreads the constant term and gets (<i>x</i> − 1)(<i>x</i> − 3). What is the correct factorisation?', template: '{0}', blanks: [{ kind: 'expr', answer: '(x-6)(x+2)', factored: true }],
          hint: 'Jun\'s constant term is right; Nurul\'s <i>x</i> coefficient is right.', solution: ['Jun: (<i>x</i> + 3)(<i>x</i> − 4) = <i>x</i><sup>2</sup> − <i>x</i> − 12, so <i>q</i> = −12.', 'Nurul: (<i>x</i> − 1)(<i>x</i> − 3) = <i>x</i><sup>2</sup> − 4<i>x</i> + 3, so <i>p</i> = −4.', '<i>x</i><sup>2</sup> − 4<i>x</i> − 12 = <b>(<i>x</i> − 6)(<i>x</i> + 2)</b>.'] },
        { id: '2f', level: 3, type: 'blanks', prompt: '<i>x</i><sup>2</sup> − <i>mx</i> + 4 = (<i>x</i> + <i>a</i>)(<i>x</i> + <i>b</i>), where <i>a</i> and <i>b</i> are integers. Find every possible value of <i>m</i>.', template: '<i>m</i> = {0}', blanks: [{ kind: 'set', answer: [5, 4, -4, -5] }],
          hint: '<i>ab</i> = 4 and <i>m</i> = −(<i>a</i> + <i>b</i>).', solution: ['The pairs are 1 and 4, 2 and 2, −1 and −4, −2 and −2, with sums 5, 4, −5, −4.', 'So <b><i>m</i> = −5, −4, 4 or 5</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which factorisation is correct?', options: ['<i>x</i><sup>2</sup> − <i>y</i><sup>2</sup> = (<i>x</i> − <i>y</i>)<sup>2</sup>', '<i>a</i><sup>2</sup> − 4 = (<i>a</i> − 2)<sup>2</sup>', '<i>m</i><sup>2</sup> − 4<i>m</i> + 4 = (<i>m</i> − 2)<sup>2</sup>', '<i>x</i><sup>2</sup> + 2<i>x</i> + 1 = (<i>x</i> − 1)<sup>2</sup>'], answer: 2,
      hint: 'Expand each right-hand side.', solution: ['(<i>m</i> − 2)<sup>2</sup> = <i>m</i><sup>2</sup> − 4<i>m</i> + 4 ✓. The others need (<i>x</i> + <i>y</i>)(<i>x</i> − <i>y</i>), (<i>a</i> + 2)(<i>a</i> − 2) and (<i>x</i> + 1)<sup>2</sup>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Factorise 4<i>x</i><sup>2</sup> + 4<i>x</i> − 15.', options: ['(<i>x</i> − 3)(4<i>x</i> + 5)', '(2<i>x</i> − 3)(2<i>x</i> + 5)', '(2<i>x</i> + 3)(2<i>x</i> − 5)', '(4<i>x</i> + 3)(<i>x</i> − 5)'], answer: 1,
      hint: 'Expand each option and check the middle term.', solution: ['(2<i>x</i> − 3)(2<i>x</i> + 5) = 4<i>x</i><sup>2</sup> + 10<i>x</i> − 6<i>x</i> − 15 = 4<i>x</i><sup>2</sup> + 4<i>x</i> − 15 ✓.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'Factorise <i>x</i><sup>4</sup> + <i>x</i><sup>2</sup> + 1.', options: ['(<i>x</i><sup>2</sup> + <i>x</i> + 1)(<i>x</i><sup>2</sup> − <i>x</i> + 1)', '(<i>x</i><sup>2</sup> + 1)<sup>2</sup>', '(<i>x</i><sup>2</sup> + <i>x</i> + 1)<sup>2</sup>', '(<i>x</i><sup>2</sup> + 1)(<i>x</i><sup>2</sup> − 1)'], answer: 0,
      hint: 'Write it as (<i>x</i><sup>4</sup> + 2<i>x</i><sup>2</sup> + 1) − <i>x</i><sup>2</sup>.', solution: ['(<i>x</i><sup>2</sup> + 1)<sup>2</sup> − <i>x</i><sup>2</sup> = <b>(<i>x</i><sup>2</sup> + <i>x</i> + 1)(<i>x</i><sup>2</sup> − <i>x</i> + 1)</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> − 4<i>a</i> + 2<i>b</i> + 5 = 0. Factorise <i>ax</i><sup>2</sup> + <i>bx</i> − 3.', template: '{0}', blanks: [{ kind: 'expr', answer: '(2x-3)(x+1)', factored: true }],
      hint: 'Complete two squares: (<i>a</i> − 2)<sup>2</sup> + (<i>b</i> + 1)<sup>2</sup> = 0.', solution: ['Both squares must be 0, so <i>a</i> = 2 and <i>b</i> = −1.', '2<i>x</i><sup>2</sup> − <i>x</i> − 3 = <b>(2<i>x</i> − 3)(<i>x</i> + 1)</b>.'] },
    { id: 'e', level: 3, type: 'blanks', prompt: 'Factorise 9<i>a</i><sup>2</sup> − 4<i>b</i><sup>2</sup> + 4<i>bc</i> − <i>c</i><sup>2</sup>.', template: '{0}', blanks: [{ kind: 'expr', answer: '(3a+2b-c)(3a-2b+c)', factored: true }],
      hint: 'Group "1 + 3": the last three terms are −(2<i>b</i> − <i>c</i>)<sup>2</sup>.', solution: ['9<i>a</i><sup>2</sup> − (4<i>b</i><sup>2</sup> − 4<i>bc</i> + <i>c</i><sup>2</sup>) = (3<i>a</i>)<sup>2</sup> − (2<i>b</i> − <i>c</i>)<sup>2</sup>.', '= <b>(3<i>a</i> + 2<i>b</i> − <i>c</i>)(3<i>a</i> − 2<i>b</i> + <i>c</i>)</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<i>x</i><sup>2</sup> + <i>kx</i> + 18 factorises into two brackets with whole-number coefficients, and <i>k</i> is a positive integer. Find every possible <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ kind: 'set', answer: [19, 11, 9] }],
      hint: '<i>k</i> is the sum of a positive factor pair of 18.', solution: ['18 = 1 × 18 = 2 × 9 = 3 × 6, with sums 19, 11, 9.', '<b><i>k</i> = 9, 11 or 19</b>.'] },
    { id: 'w1', level: 2, think: 'compare', type: 'mcq', prompt: 'Wei Ming factorises <i>x</i><sup>2</sup> − 8<i>x</i> + 7 by completing the square: (<i>x</i> − 4)<sup>2</sup> − 9, then a difference of squares. Aisyah uses the cross method. Which answer should they both get?', options: ['(<i>x</i> − 1)(<i>x</i> − 7)', '(<i>x</i> + 1)(<i>x</i> − 7)', '(<i>x</i> − 4)(<i>x</i> + 2)', '(<i>x</i> − 1)(<i>x</i> + 7)'], answer: 0,
      hint: 'Wei Ming: (<i>x</i> − 4 + 3)(<i>x</i> − 4 − 3). Aisyah: multiply to 7, add to −8.', solution: ['Wei Ming: (<i>x</i> − 4)<sup>2</sup> − 3<sup>2</sup> = (<i>x</i> − 1)(<i>x</i> − 7). Aisyah: −1 and −7.', 'Both give <b>(<i>x</i> − 1)(<i>x</i> − 7)</b>. The cross method is quicker here; completing the square also works when no whole-number pair exists.'] },
    { id: 'w2', level: 2, think: 'create', type: 'proof', prompt: 'Invent your own: write three different quadratics <i>x</i><sup>2</sup> + <i>bx</i> + <i>c</i> with <i>c</i> = −12 that factorise into whole-number brackets. Factorise each one, and explain how many such quadratics there are.',
      hint: 'Each one comes from a pair of whole numbers that multiply to −12.', solution: ['Examples: <i>x</i><sup>2</sup> + <i>x</i> − 12 = (<i>x</i> + 4)(<i>x</i> − 3); <i>x</i><sup>2</sup> − 4<i>x</i> − 12 = (<i>x</i> − 6)(<i>x</i> + 2); <i>x</i><sup>2</sup> + 11<i>x</i> − 12 = (<i>x</i> + 12)(<i>x</i> − 1).', 'The pairs multiplying to −12 are ±1 and ∓12, ±2 and ∓6, ±3 and ∓4.', 'So <i>b</i> = ±11, ±4 or ±1: <b>six</b> such quadratics.'],
      checklist: ['Each of my quadratics has constant term −12.', 'I expanded each factorisation to check it.', 'I listed the factor pairs of −12 to count them all.'] },
    { id: 'g', level: 1, exam: true, type: 'mcq', prompt: '(<i>x</i> + 3<i>y</i>)( ____ ) = −<i>x</i><sup>2</sup> + 9<i>y</i><sup>2</sup>. What goes in the blank?', options: ['<i>x</i> + 3<i>y</i>', '<i>x</i> − 3<i>y</i>', '−<i>x</i> − 3<i>y</i>', '−<i>x</i> + 3<i>y</i>'], answer: 3,
      hint: '−<i>x</i><sup>2</sup> + 9<i>y</i><sup>2</sup> = (3<i>y</i>)<sup>2</sup> − <i>x</i><sup>2</sup>.', solution: ['(3<i>y</i> + <i>x</i>)(3<i>y</i> − <i>x</i>), so the blank is <b>−<i>x</i> + 3<i>y</i></b>.'] },
    { id: 'h', level: 2, exam: true, type: 'blanks', prompt: '<i>x</i><sup>2</sup> + <i>ax</i> − 3 = (<i>x</i> + <i>b</i>)(<i>x</i> + 3). Find <i>a</i> + <i>b</i><sup>2026</sup>.', template: '{0}', blanks: [{ answer: 3 }],
      hint: 'Expand the right side and compare.', solution: ['(<i>x</i> + <i>b</i>)(<i>x</i> + 3) = <i>x</i><sup>2</sup> + (<i>b</i> + 3)<i>x</i> + 3<i>b</i>, so 3<i>b</i> = −3 and <i>b</i> = −1, <i>a</i> = 2.', '2 + (−1)<sup>2026</sup> = 2 + 1 = <b>3</b>.'] },
    { id: 'i', level: 3, exam: true, type: 'blanks', prompt: 'Factorise 2<i>kx</i><sup>2</sup> + (3<i>k</i> − 2)<i>x</i> + <i>k</i> − 2, where <i>k</i> is a constant.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x+1)(2kx+k-2)', factored: true }],
      hint: 'Cross method with 2<i>kx</i> and <i>x</i> on the left, <i>k</i> − 2 and 1 on the right.', solution: ['Cross products: 2<i>kx</i> × 1 + <i>x</i> × (<i>k</i> − 2) = (3<i>k</i> − 2)<i>x</i> ✓.', '<b>(<i>x</i> + 1)(2<i>kx</i> + <i>k</i> − 2)</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Factorising quadratics <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i> is core Sec 2 (N3). Factorising by grouping four or more terms, with letters for constants, is Sec 2 enrichment.<br><b>Common mistakes.</b> Finding a pair that multiplies correctly but adds to the wrong middle term; stopping before the factorisation is complete. Answers here must be typed as a product, e.g. (x − 1)(x + 2).<br><b>How this page works.</b> The opening puzzle (algebra tiles into a rectangle) is tried first, then explored with different numbers of unit squares. A second explorer steps through the factor pairs of −12. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (comparing completing the square with the cross method) and creativity (inventing quadratics with a given constant term and counting them all).',
};

export default { s2t08, s2t09 };
