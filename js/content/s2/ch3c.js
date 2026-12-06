// S2 Chapter 3 · Expanding and factorising — topic 10 (using factorisation). Original content, Singapore context.
import { frac } from '../../format.js';
import { INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const box = (w, h, inner, label, maxw = 460) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${maxw}px;width:100%;height:auto;display:block">${inner}</svg>`;
const r2 = v => Math.round(v * 100) / 100;

// Hook: 20 m of fencing on three sides of a bed against a wall; the two short sides are x m.
function bed(x) {
  const s = 18, L = 20 - 2 * x, x0 = 40, y0 = 34;
  let g = `<rect x="${x0 - 10}" y="${y0 - 14}" width="${20 * s + 20}" height="12" fill="#b9a58a"/>` + T(x0 + 10 * s, y0 - 18, 'school wall', { size: 13, fill: '#8a6d3b' });
  g += `<rect x="${x0 + (20 - L) * s / 2}" y="${y0}" width="${L * s}" height="${x * s}" fill="#bfe8c7" stroke="#3dbb6b" stroke-width="4"/>`;
  g += T(x0 + 10 * s, y0 + x * s + 22, `${r2(L)} m`, { size: 14 }) + T(x0 + (20 - L) * s / 2 - 8, y0 + x * s / 2 + 5, `${x} m`, { size: 14, anchor: 'end' });
  g += T(x0 + 10 * s, y0 + x * s / 2 + 5, `${r2(x * L)} m²`, { size: 16 });
  return box(440, 230, g, `A garden bed ${x} m by ${r2(L)} m against the wall, area ${r2(x * L)} square metres`);
}

// Type 2 explorer: y = x² − 4x + 7 = (x − 2)² + 3 for −1 ≤ x ≤ 5.
function curve(x) {
  const f = t => t * t - 4 * t + 7, X = t => 50 + (t + 1) * 70, Y = v => 250 - v * 18;
  let d = '';
  for (let t = -1; t <= 5.0001; t += 0.1) d += (d ? ' L' : 'M') + X(t).toFixed(1) + ' ' + Y(f(t)).toFixed(1);
  let g = `<path d="M50 ${Y(0)} H480 M50 ${Y(0)} V20" stroke="${INK}" stroke-width="2"/>`;
  for (let t = -1; t <= 5; t++) g += T(X(t), Y(0) + 20, t, { size: 13, fill: '#56627a' });
  for (let v = 0; v <= 12; v += 3) g += T(42, Y(v) + 5, v, { size: 13, fill: '#56627a', anchor: 'end' });
  g += `<path d="${d}" fill="none" stroke="#7b61ff" stroke-width="3"/><path d="M50 ${Y(3)} H480" stroke="#0f9d94" stroke-width="1.5" stroke-dasharray="6 5"/>`;
  g += `<circle cx="${X(x)}" cy="${Y(f(x))}" r="8" fill="#ffc94a" stroke="${INK}" stroke-width="2.5"/>`;
  return box(500, 280, g, `Graph of x squared minus 4x plus 7 with a point at x = ${x}`, 460);
}

const s2t10 = {
  id: 's2t10',
  title: 'Using Factorisation',
  beyond: 'Sec 2 enrichment',
  intro: 'Factorising is a tool, not just an answer. Turn a condition on a triangle\'s sides into a product equal to 0 and you learn its shape. Complete the square and you find the smallest or largest value an expression can take. Know one factor and you can find the missing constants.',
  skills: ['The shape of a triangle', 'Largest and smallest values', 'Finding constants from a factor'],
  hook: {
    kicker: 'Start here',
    title: 'The biggest garden bed',
    story: 'The Eco Club has <b>20 m of fencing</b> to make a rectangular vegetable bed against the school wall. The wall is one long side, so the fence only goes along the other three sides. They want the <b>biggest</b> bed they can get.',
    talk: [
      { who: 'arjun', mood: 'think', text: 'Make it long and thin, like 2 m out from the wall and 16 m along?' },
      { who: 'chloe', mood: 'think', text: 'Or a square-ish one, like 6 m out and 8 m along?' },
      { who: 'weiming', mood: 'happy', text: 'Let me see: 32 m² against 48 m². Can we beat 48?' },
    ],
    try: {
      ask: 'What is the biggest area the bed can have?',
      template: '{0} m²', blanks: [{ answer: 50 }],
      nudge: v => +v[0] > 50 ? 'Too big. Check your length: it is 20 − 2<i>x</i> when each short side is <i>x</i> m.' : 'Try more short sides between 4 m and 6 m. The area is <i>x</i>(20 − 2<i>x</i>).',
    },
    explorer: {
      title: 'Move the fence',
      intro: 'Each short side is <i>x</i> m, so the long side is 20 − 2<i>x</i> m. Slide to change <i>x</i>.',
      slider: { min: 1, max: 9, step: 0.5, value: 2, label: 'Short side x', unit: 'm' },
      view: x => { const A = x * (20 - 2 * x); return { svg: bed(x), readout: `Area = ${x} × ${r2(20 - 2 * x)} = <b>${r2(A)} m²</b> = 50 − 2(${x} − 5)²`, note: x === 5 ? 'The biggest bed: 5 m by 10 m, 50 m². Here (<i>x</i> − 5)² = 0, so nothing is taken away from 50.' : '' }; },
    },
    after: 'Area = <i>x</i>(20 − 2<i>x</i>) = −2(<i>x</i><sup>2</sup> − 10<i>x</i>) = −2[(<i>x</i> − 5)<sup>2</sup> − 25] = 50 − 2(<i>x</i> − 5)<sup>2</sup>. A square is never negative, so the area is at most 50 m², exactly when <i>x</i> = 5.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Which form of the area shows the biggest value straight away?', options: ['50 − 2(<i>x</i> − 5)<sup>2</sup>', '<i>x</i>(20 − 2<i>x</i>)', '20<i>x</i> − 2<i>x</i><sup>2</sup>', '2<i>x</i><sup>2</sup> − 20<i>x</i>'], answer: 0,
      hint: 'Which form shows a number minus something that is never negative?', solution: ['In 50 − 2(<i>x</i> − 5)<sup>2</sup> the subtracted part is never negative, so the area is <b>at most 50</b>, reached at <i>x</i> = 5. The last option is not even equal to the area.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: '5 m out and 10 m along: 50 m². My square-ish idea was close!' },
      { who: 'arjun', mood: 'happy', text: 'I\'ll tell the teacher in charge before we buy the posts, so nobody measures it twice.' },
      { who: 'leo', mood: 'teach', text: 'Write the expression as a number plus or minus a square. The square can only be 0 or more, so the number is the limit.' },
    ],
  },
  types: [
    {
      title: 'The shape of a triangle', icon: '🔺', idea: 'Factorise to a product equal to 0',
      master: {
        prompt: 'The sides <i>a</i>, <i>b</i>, <i>c</i> of △ABC satisfy <i>a</i><sup>2</sup> − <i>c</i><sup>2</sup> + <i>ab</i> − <i>bc</i> = 0. What kind of triangle is △ABC?',
        try: { template: 'An {0} triangle', blanks: [{ kind: 'text', answer: ['isosceles'] }], hint: 'Group (<i>a</i><sup>2</sup> − <i>c</i><sup>2</sup>) + (<i>ab</i> − <i>bc</i>).' },
        steps: [
          { why: 'Group and factorise.', text: '(<i>a</i> + <i>c</i>)(<i>a</i> − <i>c</i>) + <i>b</i>(<i>a</i> − <i>c</i>) = (<i>a</i> − <i>c</i>)(<i>a</i> + <i>b</i> + <i>c</i>) = 0.' },
          { why: 'Side lengths are positive.', text: '<i>a</i> + <i>b</i> + <i>c</i> &gt; 0, so <i>a</i> − <i>c</i> = 0.' },
          { why: 'So:', text: '<i>a</i> = <i>c</i>: △ABC is <b>isosceles</b>.' },
        ],
        tip: 'A product is 0 only if a factor is 0. Factors like <i>a</i> + <i>b</i> + <i>c</i> can never be 0 for side lengths, and <i>a</i> − <i>b</i> − <i>c</i> can never be 0 either (the triangle side rule), so the remaining factor gives the shape.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'Two sides of a triangle are <i>x</i> and <i>y</i>, with <i>x</i><sup>3</sup> + <i>x</i><sup>2</sup><i>y</i> − <i>xy</i><sup>2</sup> − <i>y</i><sup>3</sup> = 0. The triangle must be', options: ['isosceles', 'equilateral', 'scalene', 'impossible to tell'], answer: 0,
          hint: 'Group: <i>x</i><sup>2</sup>(<i>x</i> + <i>y</i>) − <i>y</i><sup>2</sup>(<i>x</i> + <i>y</i>).', solution: ['(<i>x</i> + <i>y</i>)(<i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>) = (<i>x</i> + <i>y</i>)<sup>2</sup>(<i>x</i> − <i>y</i>) = 0.', 'So <i>x</i> = <i>y</i>: <b>isosceles</b>. Nothing is known about the third side.'] },
        { id: '1b', level: 2, type: 'mcq', prompt: 'The sides of △ABC satisfy <i>a</i><sup>2</sup> + 2<i>b</i><sup>2</sup> + <i>c</i><sup>2</sup> − 2<i>b</i>(<i>a</i> + <i>c</i>) = 0. The triangle must be', options: ['isosceles but not equilateral', 'equilateral', 'scalene', 'impossible to tell'], answer: 1,
          hint: 'Split 2<i>b</i><sup>2</sup> into <i>b</i><sup>2</sup> + <i>b</i><sup>2</sup> and make two perfect squares.', solution: ['(<i>a</i><sup>2</sup> − 2<i>ab</i> + <i>b</i><sup>2</sup>) + (<i>b</i><sup>2</sup> − 2<i>bc</i> + <i>c</i><sup>2</sup>) = (<i>a</i> − <i>b</i>)<sup>2</sup> + (<i>b</i> − <i>c</i>)<sup>2</sup> = 0.', 'Both squares are 0, so <i>a</i> = <i>b</i> = <i>c</i>: <b>equilateral</b>.'] },
        { id: '1c', level: 3, type: 'mcq', prompt: 'The sides of △ABC satisfy <i>a</i><sup>2</sup> − <i>ab</i> + <i>c</i><sup>2</sup> = 2<i>ac</i> − <i>bc</i>. The triangle must be', options: ['isosceles', 'equilateral', 'right-angled', 'scalene'], answer: 0,
          hint: 'Move everything to the left: (<i>a</i><sup>2</sup> − 2<i>ac</i> + <i>c</i><sup>2</sup>) − (<i>ab</i> − <i>bc</i>) = 0.', solution: ['(<i>a</i> − <i>c</i>)<sup>2</sup> − <i>b</i>(<i>a</i> − <i>c</i>) = (<i>a</i> − <i>c</i>)(<i>a</i> − <i>c</i> − <i>b</i>) = 0.', 'In a triangle <i>a</i> &lt; <i>b</i> + <i>c</i>, so <i>a</i> − <i>c</i> − <i>b</i> ≠ 0.', 'So <i>a</i> = <i>c</i>: <b>isosceles</b>.'] },
      ],
    },
    {
      title: 'Largest and smallest values', icon: '⛰️', idea: 'Complete the square',
      master: {
        prompt: 'Find the smallest value of ' + F(1, 3) + '<i>x</i><sup>2</sup> − 2<i>x</i> + 8.',
        try: { template: '{0}', blanks: [{ answer: 5 }], hint: 'Take out ' + F(1, 3) + ' from the first two terms: ' + F(1, 3) + '(<i>x</i><sup>2</sup> − 6<i>x</i>) + 8.' },
        steps: [
          { why: 'Take out the coefficient of <i>x</i><sup>2</sup> from the <i>x</i> terms.', text: F(1, 3) + '(<i>x</i><sup>2</sup> − 6<i>x</i>) + 8.' },
          { why: 'Complete the square inside.', text: F(1, 3) + '[(<i>x</i> − 3)<sup>2</sup> − 9] + 8 = ' + F(1, 3) + '(<i>x</i> − 3)<sup>2</sup> + 5.' },
          { why: 'A square is never negative.', text: 'The smallest value is <b>5</b>, when <i>x</i> = 3.' },
        ],
        tip: 'When you take out the coefficient of <i>x</i><sup>2</sup>, divide every <i>x</i> term by it. A positive coefficient gives a smallest value; a negative one gives a largest value.',
      },
      explorer: {
        title: 'Find the lowest point',
        intro: 'This graph shows <i>x</i><sup>2</sup> − 4<i>x</i> + 7 = (<i>x</i> − 2)<sup>2</sup> + 3. Slide <i>x</i> and watch the value.',
        slider: { min: -1, max: 5, step: 0.5, value: 0, label: 'x' },
        view: x => ({ svg: curve(x), readout: `(${x} − 2)² + 3 = ${r2((x - 2) ** 2)} + 3 = <b>${r2((x - 2) ** 2 + 3)}</b>`, note: x === 2 ? 'The lowest point: (<i>x</i> − 2)² = 0, so the value is 3. Anywhere else, the square adds something on.' : '' }),
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Find the smallest value of <i>m</i><sup>2</sup> − 4<i>m</i> + 6.', template: '{0}', blanks: [{ answer: 2 }],
          hint: '<i>m</i><sup>2</sup> − 4<i>m</i> + 6 = (<i>m</i> − 2)<sup>2</sup> + ?', solution: ['(<i>m</i> − 2)<sup>2</sup> + 2, so the smallest value is <b>2</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Find the largest value of −2<i>m</i><sup>2</sup> − 4<i>m</i> + 3.', template: '{0}', blanks: [{ answer: 5 }],
          hint: 'Take out −2: −2(<i>m</i><sup>2</sup> + 2<i>m</i>) + 3.', solution: ['−2[(<i>m</i> + 1)<sup>2</sup> − 1] + 3 = −2(<i>m</i> + 1)<sup>2</sup> + 5.', 'The largest value is <b>5</b>, when <i>m</i> = −1.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'Find the smallest value of 4<i>m</i><sup>2</sup> − 4<i>m</i> + <i>n</i><sup>2</sup> + 2<i>n</i> + 3.', template: '{0}', blanks: [{ answer: 1 }],
          hint: 'Make one square in <i>m</i> and one in <i>n</i>.', solution: ['(2<i>m</i> − 1)<sup>2</sup> + (<i>n</i> + 1)<sup>2</sup> + 1.', 'The smallest value is <b>1</b>, when <i>m</i> = ' + F(1, 2) + ' and <i>n</i> = −1.'] },
        { id: '2d', level: 3, type: 'blanks', prompt: 'For which <i>x</i> and <i>y</i> is <i>x</i><sup>2</sup> − 2<i>xy</i> + 2<i>y</i><sup>2</sup> + 4<i>x</i> − 10<i>y</i> + 29 smallest? What is that smallest value?', template: '<i>x</i> = {0}, <i>y</i> = {1}, smallest value {2}', blanks: [{ answer: 1 }, { answer: 3 }, { answer: 16 }],
          hint: 'Collect the <i>x</i> terms into (<i>x</i> − <i>y</i> + 2)<sup>2</sup>, then complete a square in <i>y</i>.', solution: ['(<i>x</i> − <i>y</i> + 2)<sup>2</sup> = <i>x</i><sup>2</sup> − 2<i>xy</i> + <i>y</i><sup>2</sup> + 4<i>x</i> − 4<i>y</i> + 4.', 'What is left: <i>y</i><sup>2</sup> − 6<i>y</i> + 25 = (<i>y</i> − 3)<sup>2</sup> + 16.', 'Smallest value <b>16</b>, when <i>y</i> = 3 and <i>x</i> = <i>y</i> − 2 = 1.'] },
      ],
    },
    {
      title: 'Finding constants from a factor', icon: '🔑', idea: 'A factor gives a zero',
      master: {
        prompt: '2<i>x</i><sup>2</sup> − <i>bx</i> − 15 has a factor (<i>x</i> + 3). Find <i>b</i>, and factorise 2<i>x</i><sup>2</sup> − <i>bx</i> − 15.',
        try: { template: '<i>b</i> = {0}', blanks: [{ answer: -1, signed: true }], hint: 'If (<i>x</i> + 3) is a factor, the expression is 0 when <i>x</i> = −3.' },
        steps: [
          { why: 'A factor (<i>x</i> + 3) makes the whole product 0 at <i>x</i> = −3.', text: '2(−3)<sup>2</sup> − <i>b</i>(−3) − 15 = 18 + 3<i>b</i> − 15 = 0.' },
          { why: 'Solve.', text: '<b><i>b</i> = −1</b>, so the expression is 2<i>x</i><sup>2</sup> + <i>x</i> − 15.' },
          { why: 'The other factor must give 2<i>x</i><sup>2</sup> and −15.', text: '2<i>x</i><sup>2</sup> + <i>x</i> − 15 = <b>(<i>x</i> + 3)(2<i>x</i> − 5)</b>.' },
        ],
        tip: 'Two ways: substitute the value that makes the known factor 0, or write the other factor with unknowns and compare coefficients. Use one to check the other.',
      },
      practice: [
        { id: '3a', level: 1, type: 'mcq', prompt: '2<i>x</i><sup>2</sup> − 13<i>x</i> + <i>n</i> has a factor (<i>x</i> − 5). What is <i>n</i>?', options: ['15', '40', '−40', '−15'], answer: 0,
          hint: 'Put <i>x</i> = 5.', solution: ['50 − 65 + <i>n</i> = 0, so <b><i>n</i> = 15</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: '<i>kx</i><sup>2</sup> − 13<i>x</i> + 12 has a factor (<i>x</i> − 3). Find <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ answer: 3 }],
          hint: 'Put <i>x</i> = 3.', solution: ['9<i>k</i> − 39 + 12 = 0, so <b><i>k</i> = 3</b>.', 'Check: 3<i>x</i><sup>2</sup> − 13<i>x</i> + 12 = (<i>x</i> − 3)(3<i>x</i> − 4) ✓.'] },
        { id: '3c', level: 3, type: 'blanks', prompt: '(<i>x</i> + 1) is a factor of 3<i>x</i><sup>3</sup> + <i>ax</i><sup>2</sup> − 3<i>x</i> + 2. Factorise the expression completely.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x+1)(x-1)(3x-2)', factored: true }],
          hint: 'Put <i>x</i> = −1 to find <i>a</i>. Then group in pairs.', solution: ['−3 + <i>a</i> + 3 + 2 = 0, so <i>a</i> = −2.', '3<i>x</i><sup>3</sup> − 2<i>x</i><sup>2</sup> − 3<i>x</i> + 2 = <i>x</i><sup>2</sup>(3<i>x</i> − 2) − (3<i>x</i> − 2) = (3<i>x</i> − 2)(<i>x</i><sup>2</sup> − 1).', '= <b>(<i>x</i> + 1)(<i>x</i> − 1)(3<i>x</i> − 2)</b>.'] },
        { id: '3d', level: 2, type: 'blanks', prompt: '<i>x</i><sup>4</sup> + <i>ax</i><sup>2</sup> + <i>b</i> = (<i>x</i><sup>2</sup> + <i>x</i> + 1)(<i>x</i><sup>2</sup> − <i>x</i> + 1). Find (<i>a</i> − <i>b</i>)<sup>2026</sup>.', template: '{0}', blanks: [{ answer: 0 }],
          hint: 'The right side is a difference of squares: (<i>x</i><sup>2</sup> + 1)<sup>2</sup> − <i>x</i><sup>2</sup>.', solution: ['(<i>x</i><sup>2</sup> + 1)<sup>2</sup> − <i>x</i><sup>2</sup> = <i>x</i><sup>4</sup> + <i>x</i><sup>2</sup> + 1, so <i>a</i> = <i>b</i> = 1.', '0<sup>2026</sup> = <b>0</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'The sides of △ABC satisfy <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup> = <i>ab</i> + <i>bc</i> + <i>ca</i>. △ABC is', options: ['isosceles but not equilateral', 'right-angled', 'equilateral', 'an isosceles right-angled triangle'], answer: 2,
      hint: 'Double both sides and make three squares.', solution: ['2(<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup> − <i>ab</i> − <i>bc</i> − <i>ca</i>) = (<i>a</i> − <i>b</i>)<sup>2</sup> + (<i>b</i> − <i>c</i>)<sup>2</sup> + (<i>c</i> − <i>a</i>)<sup>2</sup> = 0.', 'So <i>a</i> = <i>b</i> = <i>c</i>: <b>equilateral</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: '<i>x</i><sup>2</sup> − 5<i>x</i> + <i>m</i> = (<i>x</i> − <i>n</i>)(<i>x</i> − 3). What is <i>m</i><sup><i>n</i></sup>?', options: ['25', '36', '27', '16'], answer: 1,
      hint: 'Expand: <i>x</i><sup>2</sup> − (<i>n</i> + 3)<i>x</i> + 3<i>n</i>.', solution: ['<i>n</i> + 3 = 5 gives <i>n</i> = 2, and <i>m</i> = 3<i>n</i> = 6.', '6<sup>2</sup> = <b>36</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'What is the smallest value of 2<i>x</i><sup>2</sup> − 4<i>x</i> + 5?', options: ['1', '2', '3', '4'], answer: 2,
      hint: '2(<i>x</i><sup>2</sup> − 2<i>x</i>) + 5.', solution: ['2(<i>x</i> − 1)<sup>2</sup> + 3, so the smallest value is <b>3</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'For a class display, Nurul has 9 square cards of side <i>a</i>, 4 square cards of side <i>b</i> and 12 rectangular cards <i>a</i> by <i>b</i>. She uses all of them to make one big square. What is its side length?', template: '{0}', blanks: [{ kind: 'expr', answer: '3a+2b' }],
      hint: 'The total area is 9<i>a</i><sup>2</sup> + 12<i>ab</i> + 4<i>b</i><sup>2</sup>. Is it a perfect square?', solution: ['9<i>a</i><sup>2</sup> + 12<i>ab</i> + 4<i>b</i><sup>2</sup> = (3<i>a</i> + 2<i>b</i>)<sup>2</sup>.', 'So the side is <b>3<i>a</i> + 2<i>b</i></b>.'] },
    { id: 'e', level: 3, type: 'mcq', prompt: 'The sides of △ABC satisfy <i>a</i><sup>2</sup> + 2<i>b</i><sup>2</sup> + 3<i>c</i><sup>2</sup> − 2<i>ab</i> − 2<i>b</i> − 6<i>c</i> + 4 = 0. △ABC is', options: ['isosceles but not equilateral', 'equilateral', 'right-angled', 'scalene'], answer: 1,
      hint: 'Make three squares: in <i>a</i> − <i>b</i>, in <i>b</i> − 1 and in <i>c</i> − 1.', solution: ['(<i>a</i> − <i>b</i>)<sup>2</sup> + (<i>b</i> − 1)<sup>2</sup> + 3(<i>c</i> − 1)<sup>2</sup> = 0.', 'So <i>a</i> = <i>b</i> = 1 and <i>c</i> = 1: <b>equilateral</b>.'] },
    { id: 'w1', level: 2, think: 'explain', type: 'proof', prompt: 'Explain why <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + 4<i>x</i> − 6<i>y</i> + 15 is positive for every value of <i>x</i> and <i>y</i>.',
      hint: 'Complete a square in <i>x</i> and one in <i>y</i>. What number is left over?', solution: ['<i>x</i><sup>2</sup> + 4<i>x</i> = (<i>x</i> + 2)<sup>2</sup> − 4 and <i>y</i><sup>2</sup> − 6<i>y</i> = (<i>y</i> − 3)<sup>2</sup> − 9.', 'So the expression is (<i>x</i> + 2)<sup>2</sup> + (<i>y</i> − 3)<sup>2</sup> + 2.', 'Squares are never negative, so the value is at least 2, which is <b>positive</b>.'],
      checklist: ['I completed the square in <i>x</i> and in <i>y</i>.', 'I found the number left over (2).', 'I explained that a square is never negative.'] },
    { id: 'w2', level: 2, think: 'compare', type: 'mcq', prompt: '<i>M</i> = 5<i>a</i><sup>2</sup> + 9<i>a</i> + 6 and <i>N</i> = 4<i>a</i><sup>2</sup> + 5<i>a</i>. Arjun tries <i>a</i> = 0, 1 and −1 and sees <i>M</i> &gt; <i>N</i> each time. Which statement is right?', options: ['<i>M</i> &gt; <i>N</i> for every <i>a</i>, because <i>M</i> − <i>N</i> = (<i>a</i> + 2)<sup>2</sup> + 2', 'Three examples prove <i>M</i> &gt; <i>N</i> for every <i>a</i>', '<i>M</i> &lt; <i>N</i> when <i>a</i> is a large negative number', 'It depends on <i>a</i>, so it cannot be decided'], answer: 0,
      hint: 'Work out <i>M</i> − <i>N</i> and complete the square.', solution: ['<i>M</i> − <i>N</i> = <i>a</i><sup>2</sup> + 4<i>a</i> + 6 = (<i>a</i> + 2)<sup>2</sup> + 2 ≥ 2.', 'So <b><i>M</i> &gt; <i>N</i> always</b>. Examples suggest it; only the algebra proves it.'] },
    { id: 'g', level: 1, exam: true, type: 'mcq', prompt: '<i>P</i> = 2<i>a</i><sup>2</sup> − 2<i>a</i> + 3 and <i>Q</i> = <i>a</i><sup>2</sup> + 1. Which is true?', options: ['<i>P</i> &gt; <i>Q</i>', '<i>P</i> = <i>Q</i>', '<i>P</i> &lt; <i>Q</i>', 'It cannot be decided'], answer: 0,
      hint: 'Look at <i>P</i> − <i>Q</i>.', solution: ['<i>P</i> − <i>Q</i> = <i>a</i><sup>2</sup> − 2<i>a</i> + 2 = (<i>a</i> − 1)<sup>2</sup> + 1 &gt; 0, so <b><i>P</i> &gt; <i>Q</i></b>.'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: '(<i>x</i> − 1) and (<i>x</i> + 3) are both factors of <i>x</i><sup>4</sup> + <i>mx</i><sup>3</sup> + <i>nx</i> − 81. Find <i>m</i> and <i>n</i>.', template: '<i>m</i> = {0}, <i>n</i> = {1}', blanks: [{ answer: -10, signed: true }, { answer: 90 }],
      hint: 'Put <i>x</i> = 1 and <i>x</i> = −3. You get two equations.', solution: ['<i>x</i> = 1: 1 + <i>m</i> + <i>n</i> − 81 = 0, so <i>m</i> + <i>n</i> = 80.', '<i>x</i> = −3: 81 − 27<i>m</i> − 3<i>n</i> − 81 = 0, so <i>n</i> = −9<i>m</i>.', '<i>m</i> − 9<i>m</i> = 80: <b><i>m</i> = −10, <i>n</i> = 90</b>.'] },
    { id: 'i', level: 2, exam: true, type: 'blanks', prompt: '<i>x</i><sup>3</sup> + <i>ax</i><sup>2</sup> + <i>bx</i> − 2 factorises into three linear factors, two of which are <i>x</i> − 1 and <i>x</i> + 1. Find the third factor.', template: '{0}', blanks: [{ kind: 'expr', answer: 'x+2' }],
      hint: 'Call it <i>x</i> + <i>k</i> and compare the constant terms.', solution: ['(<i>x</i> − 1)(<i>x</i> + 1)(<i>x</i> + <i>k</i>) has constant term −<i>k</i>, so −<i>k</i> = −2.', 'The third factor is <b><i>x</i> + 2</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> The shape-of-a-triangle and factor questions use only Sec 2 factorisation (with the triangle side rule from Chapter 1). Completing the square to find a largest or smallest value is formally a Sec 3 skill; it appears here as Sec 2 enrichment.<br><b>Common mistakes.</b> Dividing only the <i>x</i><sup>2</sup> term when taking out a coefficient; trusting a few examples instead of a proof (question w2).<br><b>How this page works.</b> The opening puzzle (the biggest garden bed from 20 m of fence) is tried first, then explored by moving the fence. A second explorer shows the lowest point of a curve. First attempts are not scored.<br><b>21st Century Competencies.</b> Communication (explaining why an expression is always positive) and critical thinking (comparing evidence from examples with an algebraic proof).',
};

export default { s2t10 };
