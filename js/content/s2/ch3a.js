// S2 Chapter 3 · Expanding and factorising — topics 6 (laws of powers) and 7 (the special products). Original content, Singapore context.
import { frac } from '../../format.js';
import { geo, INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const box = (w, h, inner, label, maxw = 460) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${maxw}px;width:100%;height:auto;display:block">${inner}</svg>`;
const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="2" ${extra}/>`;
const big = n => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// Hook (s2t06): three game upgrades. A doubles 4n times, B triples 3n times, C quadruples 2n times.
function upgrades(n) {
  const v = [[2n, 4 * n, 'A: ×2, ' + 4 * n + ' times', '#4b4fc9'], [3n, 3 * n, 'B: ×3, ' + 3 * n + ' times', '#ff6b5b'], [4n, 2 * n, 'C: ×4, ' + 2 * n + ' times', '#0f9d94']]
    .map(([b, e, lab, col]) => ({ val: b ** BigInt(e), lab, col, lg: e * Math.log10(Number(b)) }));
  const top = 15 * Math.log10(27) + 0.4;
  let g = '';
  v.forEach((u, i) => {
    const y = 18 + i * 58, w = Math.max(6, u.lg / top * 300);
    g += T(8, y + 22, u.lab, { size: 14, anchor: 'start' }) + `<rect x="150" y="${y + 4}" width="${w}" height="28" rx="6" fill="${u.col}"/>` + T(158 + w, y + 24, big(u.val), { size: 13, anchor: 'start' });
  });
  return { svg: box(560, 190, g, `Bars comparing 2 to the ${4 * n}, 3 to the ${3 * n} and 4 to the ${2 * n}`, 560), v };
}

// Hook (s2t07): a 10 by 10 square with a b by b corner cut away, and the rectangle (10 + b) by (10 − b) made from it.
function cutSquare(b) {
  const s = 14, a = 10, x0 = 20, y0 = 30, x1 = 210;
  let g = rect(x0, y0, a * s, (a - b) * s, '#ffd27a') + rect(x0, y0 + (a - b) * s, (a - b) * s, b * s, '#9fd8f5');
  g += `<rect x="${x0 + (a - b) * s}" y="${y0 + (a - b) * s}" width="${b * s}" height="${b * s}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>`;
  g += T(x0 + a * s / 2, y0 - 10, '10', { size: 14 }) + T(x0 + (a - b / 2) * s, y0 + a * s + 18, 'b = ' + b, { size: 13 });
  g += rect(x1, y0, a * s, (a - b) * s, '#ffd27a') + rect(x1 + a * s, y0, b * s, (a - b) * s, '#9fd8f5');
  g += T(x1 + (a + b) * s / 2, y0 - 10, (10 + b) + ' = 10 + b', { size: 14 }) + T(x1 + (a + b) * s + 6, y0 + (a - b) * s / 2 + 5, (10 - b) + '', { size: 14, anchor: 'start' });
  return box(440, 200, g, `A 10 by 10 square with a ${b} by ${b} corner removed, and the same pieces as a ${10 + b} by ${10 - b} rectangle`);
}

// Type 2 explorer (s2t07): the square of side a + b split into a², ab, ab and b², with a = 6.
function sqSplit(b) {
  const s = 22, a = 6, x0 = 40, y0 = 26;
  let g = rect(x0, y0, a * s, a * s, '#ffd27a') + rect(x0 + a * s, y0, b * s, a * s, '#c9c3ff') + rect(x0, y0 + a * s, a * s, b * s, '#c9c3ff') + rect(x0 + a * s, y0 + a * s, b * s, b * s, '#9fd8f5');
  g += T(x0 + a * s / 2, y0 + a * s / 2 + 5, 'a² = 36', { size: 14 }) + T(x0 + (a + b / 2) * s, y0 + a * s / 2 + 5, b > 1 ? 'ab' : '', { size: 13 }) + T(x0 + a * s / 2, y0 + (a + b / 2) * s + 5, b > 1 ? 'ab' : '', { size: 13 });
  g += T(x0 + a * s / 2, y0 - 8, 'a = 6', { size: 13 }) + T(x0 + (a + b / 2) * s, y0 - 8, 'b = ' + b, { size: 13 });
  return box(360, (a + b) * s + 50, g, `A square of side 6 + ${b} split into four pieces`, 320);
}

// Figure for practice e: squares on BC (side 6) and CG (side 2) on opposite sides of BG.
const KSQ = { A: [0, 6], B: [0, 0], C: [6, 0], D: [6, 6], E: [6, -2], F: [8, -2], G: [8, 0] };

const s2t06 = {
  id: 's2t06',
  title: 'Laws of Powers',
  beyond: 'Sec 3 topic',
  intro: 'The laws of powers work in both directions: <i>a</i><sup>m</sup> × <i>a</i><sup>n</sup> = <i>a</i><sup>m+n</sup>, <i>a</i><sup>m</sup> ÷ <i>a</i><sup>n</sup> = <i>a</i><sup>m−n</sup>, (<i>a</i><sup>m</sup>)<sup>n</sup> = <i>a</i><sup>mn</sup> and (<i>ab</i>)<sup>n</sup> = <i>a</i><sup>n</sup><i>b</i><sup>n</sup>. Reading them backwards breaks a hard power into pieces you know, and lets you compare huge numbers without working them out.',
  skills: ['Laws of powers, forwards and backwards', 'Comparing powers'],
  hook: {
    kicker: 'Start here',
    title: 'Which upgrade wins?',
    story: 'In Wei Ming\'s phone game you start with 1 coin and choose one upgrade. <b>Upgrade A</b> doubles your coins 40 times. <b>Upgrade B</b> triples them 30 times. <b>Upgrade C</b> multiplies them by 4, 20 times. Each costs the same number of gems.',
    talk: [
      { who: 'weiming', mood: 'happy', text: 'A, obviously. 40 is the biggest number of times.' },
      { who: 'chloe', mood: 'think', text: 'But C multiplies by 4 each time, and that\'s the biggest step.' },
      { who: 'aisyah', mood: 'think', text: 'So one has the most steps and one has the biggest step. We need to compare 2<sup>40</sup>, 3<sup>30</sup> and 4<sup>20</sup> properly.' },
    ],
    try: {
      ask: 'Which upgrade ends with the most coins? Type A, B or C.',
      template: 'Upgrade {0}', blanks: [{ kind: 'text', answer: ['B', 'b', 'upgrade b'] }],
      nudge: v => String(v[0]).trim().toUpperCase() === 'A' ? 'A has the most steps, but each step only doubles. Try writing every number with the exponent 10.' : String(v[0]).trim().toUpperCase() === 'C' ? 'C has the biggest step, but only 20 of them. Try writing every number with the exponent 10.' : 'Type A, B or C.',
    },
    explorer: {
      title: 'Grow the three towers',
      intro: 'Each bar is the number of coins after <i>n</i> rounds of the pattern (A: 4<i>n</i> doublings, B: 3<i>n</i> triplings, C: 2<i>n</i> times ×4). The bar lengths follow the number of digits.',
      slider: { min: 1, max: 10, step: 1, value: 1, label: 'Rounds n' },
      view: n => { const u = upgrades(n); return { svg: u.svg, readout: `2<sup>${4 * n}</sup> = 16<sup>${n}</sup>, 3<sup>${3 * n}</sup> = 27<sup>${n}</sup>, 4<sup>${2 * n}</sup> = 16<sup>${n}</sup>`, note: n === 10 ? 'This is the game: 2<sup>40</sup> = 16<sup>10</sup>, 3<sup>30</sup> = 27<sup>10</sup> and 4<sup>20</sup> = 16<sup>10</sup>. B wins, and A and C tie exactly.' : n === 1 ? 'Already at n = 1, B is ahead: 27 beats 16.' : '' }; },
    },
    after: 'All three exponents share the factor 10, so rewrite each with the exponent 10: 2<sup>40</sup> = (2<sup>4</sup>)<sup>10</sup> = 16<sup>10</sup>, 3<sup>30</sup> = (3<sup>3</sup>)<sup>10</sup> = 27<sup>10</sup>, 4<sup>20</sup> = (4<sup>2</sup>)<sup>10</sup> = 16<sup>10</sup>. With the same exponent, the bigger base wins.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Why does Upgrade B give the most coins?', options: ['3<sup>30</sup> = 27<sup>10</sup>, and 27<sup>10</sup> is bigger than 16<sup>10</sup>', 'Because 3 is the biggest base', 'Because 30 is the biggest exponent', 'Because 3 × 30 = 90 is the biggest product'], answer: 0,
      hint: 'Use (<i>a</i><sup>m</sup>)<sup>n</sup> = <i>a</i><sup>mn</sup> backwards to give all three the same exponent.', solution: ['2<sup>40</sup> = 16<sup>10</sup>, 3<sup>30</sup> = 27<sup>10</sup> and 4<sup>20</sup> = 16<sup>10</sup>.', 'Same exponent, so compare the bases: 27 &gt; 16. <b>B gives the most coins.</b>'] },
    wrap: [
      { who: 'weiming', mood: 'think', text: 'I nearly spent my gems on A just because 40 looked biggest.' },
      { who: 'chloe', mood: 'happy', text: 'And I was wrong about C too. Good thing we checked before anyone spent anything.' },
      { who: 'leo', mood: 'teach', text: 'To compare powers, make the exponents the same, or make the bases the same. Then only one thing is left to compare.' },
    ],
  },
  types: [
    {
      title: 'Laws of powers, forwards and backwards', icon: '⚡', idea: 'Split the exponent',
      master: {
        prompt: 'Given 3<sup><i>x</i></sup> = 4 and 3<sup><i>y</i></sup> = 5, find the value of 3<sup>2<i>x</i> − <i>y</i></sup>.',
        try: { template: '3<sup>2x − y</sup> = {0}', blanks: [{ answer: '16/5' }], hint: 'A minus in the exponent means a division. A 2 in front means a square.' },
        steps: [
          { why: 'A difference in the exponent is a division of powers.', text: '3<sup>2<i>x</i> − <i>y</i></sup> = 3<sup>2<i>x</i></sup> ÷ 3<sup><i>y</i></sup>.' },
          { why: 'A product in the exponent is a power of a power.', text: '3<sup>2<i>x</i></sup> = (3<sup><i>x</i></sup>)<sup>2</sup> = 4<sup>2</sup> = 16.' },
          { why: 'Put the pieces together.', text: '3<sup>2<i>x</i> − <i>y</i></sup> = 16 ÷ 5 = <b>' + F(16, 5) + '</b>.' },
        ],
        tip: 'Exponent is a sum: multiply. Exponent is a difference: divide. Exponent is a product: power of a power. Read each law backwards to break the unknown power into ones you know.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'Given 3<i>x</i> + 2<i>y</i> − 5 = 0, what is 8<sup><i>x</i></sup> × 4<sup><i>y</i></sup>?', options: ['8', '16', '32', '64'], answer: 2,
          hint: 'Write 8 and 4 as powers of 2.', solution: ['8<sup><i>x</i></sup> × 4<sup><i>y</i></sup> = 2<sup>3<i>x</i></sup> × 2<sup>2<i>y</i></sup> = 2<sup>3<i>x</i> + 2<i>y</i></sup>.', '3<i>x</i> + 2<i>y</i> = 5, so the value is 2<sup>5</sup> = <b>32</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Given 2<sup><i>m</i></sup> = 3 and 2<sup><i>n</i></sup> = 7, find 2<sup>2<i>m</i> + <i>n</i></sup> − 2<sup><i>m</i> + <i>n</i> − 1</sup>.', template: '{0}', blanks: [{ answer: 52.5 }],
          hint: '2<sup><i>m</i> + <i>n</i> − 1</sup> = 2<sup><i>m</i></sup> × 2<sup><i>n</i></sup> ÷ 2.', solution: ['2<sup>2<i>m</i> + <i>n</i></sup> = (2<sup><i>m</i></sup>)<sup>2</sup> × 2<sup><i>n</i></sup> = 9 × 7 = 63.', '2<sup><i>m</i> + <i>n</i> − 1</sup> = 3 × 7 ÷ 2 = 10.5.', '63 − 10.5 = <b>52.5</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'Given <i>x</i><sup>2<i>n</i></sup> = 5, find (2<i>x</i><sup>3<i>n</i></sup>)<sup>2</sup> − 3(<i>x</i><sup>2</sup>)<sup>2<i>n</i></sup>.', template: '{0}', blanks: [{ answer: 425 }],
          hint: 'Write both terms as powers of <i>x</i><sup>2<i>n</i></sup>.', solution: ['(2<i>x</i><sup>3<i>n</i></sup>)<sup>2</sup> = 4<i>x</i><sup>6<i>n</i></sup> = 4(<i>x</i><sup>2<i>n</i></sup>)<sup>3</sup> = 4 × 125 = 500.', '3(<i>x</i><sup>2</sup>)<sup>2<i>n</i></sup> = 3<i>x</i><sup>4<i>n</i></sup> = 3(<i>x</i><sup>2<i>n</i></sup>)<sup>2</sup> = 3 × 25 = 75.', '500 − 75 = <b>425</b>.'] },
      ],
    },
    {
      title: 'Comparing powers', icon: '⚖️', idea: 'Same exponent or same base',
      master: {
        prompt: '<i>a</i> = 2<sup>55</sup>, <i>b</i> = 3<sup>44</sup>, <i>c</i> = 4<sup>33</sup> and <i>d</i> = 5<sup>22</sup>. Put <i>a</i>, <i>b</i>, <i>c</i> and <i>d</i> in order of size.',
        try: { template: 'The smallest is {0}', blanks: [{ kind: 'text', answer: ['d'] }], hint: 'All four exponents are multiples of 11.' },
        steps: [
          { why: 'The exponents 55, 44, 33, 22 share the factor 11.', text: '<i>a</i> = (2<sup>5</sup>)<sup>11</sup> = 32<sup>11</sup>, <i>b</i> = (3<sup>4</sup>)<sup>11</sup> = 81<sup>11</sup>, <i>c</i> = (4<sup>3</sup>)<sup>11</sup> = 64<sup>11</sup>, <i>d</i> = (5<sup>2</sup>)<sup>11</sup> = 25<sup>11</sup>.' },
          { why: 'Same exponent: compare the bases.', text: '25 &lt; 32 &lt; 64 &lt; 81.' },
          { why: 'So:', text: '<b><i>d</i> &lt; <i>a</i> &lt; <i>c</i> &lt; <i>b</i></b>.' },
        ],
        tip: 'Look for a common factor of the exponents (same exponent), or write the bases as powers of one number (same base). If neither works, divide one by the other and compare with 1.',
      },
      practice: [
        { id: '2a', level: 2, type: 'mcq', prompt: '<i>a</i> = 3<sup>12</sup> × 5<sup>10</sup>, <i>b</i> = 3<sup>10</sup> × 5<sup>12</sup> and <i>c</i> = 3<sup>11</sup> × 5<sup>11</sup>. Which order is correct?', options: ['<i>a</i> &lt; <i>c</i> &lt; <i>b</i>', '<i>c</i> &lt; <i>a</i> &lt; <i>b</i>', '<i>b</i> &lt; <i>a</i> &lt; <i>c</i>', '<i>b</i> &lt; <i>c</i> &lt; <i>a</i>'], answer: 0,
          hint: 'Divide all three by 3<sup>10</sup> × 5<sup>10</sup>.', solution: ['Dividing by 3<sup>10</sup> × 5<sup>10</sup> leaves <i>a</i>: 3<sup>2</sup> = 9, <i>b</i>: 5<sup>2</sup> = 25, <i>c</i>: 3 × 5 = 15.', 'So <b><i>a</i> &lt; <i>c</i> &lt; <i>b</i></b>.'] },
        { id: '2b', level: 3, type: 'mcq', prompt: 'Which is bigger, 17<sup>14</sup> or 31<sup>11</sup>?', options: ['17<sup>14</sup>', '31<sup>11</sup>', 'They are equal.'], answer: 0,
          hint: '17 is a little more than 16 = 2<sup>4</sup>, and 31 is a little less than 32 = 2<sup>5</sup>.', solution: ['17<sup>14</sup> &gt; 16<sup>14</sup> = 2<sup>56</sup>.', '31<sup>11</sup> &lt; 32<sup>11</sup> = 2<sup>55</sup>.', 'So 17<sup>14</sup> &gt; 2<sup>56</sup> &gt; 2<sup>55</sup> &gt; 31<sup>11</sup>: <b>17<sup>14</sup> is bigger</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: '<i>A</i> = 2<sup>2024</sup> × 3<sup>2027</sup> and <i>B</i> = 2<sup>2026</sup> × 3<sup>2025</sup>. Work out <i>A</i> ÷ <i>B</i>, and so decide which is bigger.', template: '<i>A</i> ÷ <i>B</i> = {0}', blanks: [{ answer: '9/4' }],
          hint: 'Subtract the exponents of 2, then of 3.', solution: ['<i>A</i> ÷ <i>B</i> = 2<sup>2024 − 2026</sup> × 3<sup>2027 − 2025</sup> = 3<sup>2</sup> ÷ 2<sup>2</sup> = <b>' + F(9, 4) + '</b>.', 'This is more than 1, so <i>A</i> &gt; <i>B</i>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Given 3<sup><i>x</i></sup> = 5 and 3<sup><i>y</i></sup> = 2, what is 3<sup><i>x</i> + <i>y</i> − 1</sup>?', options: ['10', '3', F(10, 3), '7'], answer: 2,
      hint: '3<sup><i>x</i> + <i>y</i> − 1</sup> = 3<sup><i>x</i></sup> × 3<sup><i>y</i></sup> ÷ 3.', solution: ['5 × 2 ÷ 3 = <b>' + F(10, 3) + '</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'What is 2<sup>2026</sup> − 2<sup>2025</sup>?', options: ['2', '4', '2<sup>2025</sup>', '2<sup>2024</sup>'], answer: 2,
      hint: 'Take out the common factor 2<sup>2025</sup>.', solution: ['2<sup>2026</sup> − 2<sup>2025</sup> = 2<sup>2025</sup>(2 − 1) = <b>2<sup>2025</sup></b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: '3<sup>1</sup> = 3, 3<sup>2</sup> = 9, 3<sup>3</sup> = 27, 3<sup>4</sup> = 81, 3<sup>5</sup> = 243, … What is the last digit of 3<sup>2026</sup>?', template: '{0}', blanks: [{ answer: 9 }],
      hint: 'The last digits repeat in a cycle of four.', solution: ['The last digits go 3, 9, 7, 1, 3, 9, 7, 1, …', '2026 = 4 × 506 + 2, so 3<sup>2026</sup> ends like 3<sup>2</sup>: <b>9</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: '<i>a</i> and <i>b</i> are positive whole numbers with 4<sup><i>a</i></sup> + 4<sup><i>a</i></sup> + 4<sup><i>a</i></sup> + 4<sup><i>a</i></sup> = 4<sup><i>b</i></sup> × 4<sup><i>b</i></sup> × 4<sup><i>b</i></sup> × 4<sup><i>b</i></sup>. Which is true?', options: ['<i>a</i> = <i>b</i>', '<i>a</i> + 1 = 4<i>b</i>', '4<i>a</i> = <i>b</i>', '<i>a</i> = 4<i>b</i>'], answer: 1,
      hint: 'Adding four equal terms multiplies by 4. Multiplying four equal powers adds their exponents.', solution: ['Left: 4 × 4<sup><i>a</i></sup> = 4<sup><i>a</i> + 1</sup>. Right: 4<sup>4<i>b</i></sup>.', 'So <b><i>a</i> + 1 = 4<i>b</i></b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '(2<i>a</i><sup><i>m</i></sup><i>b</i><sup><i>m</i> + <i>n</i></sup>)<sup>3</sup> = 8<i>a</i><sup>9</sup><i>b</i><sup>15</sup>. Find <i>m</i> and <i>n</i>.', template: '<i>m</i> = {0}, <i>n</i> = {1}', blanks: [{ answer: 3 }, { answer: 2 }],
      hint: 'Cube each factor, then match the exponents of <i>a</i> and of <i>b</i>.', solution: ['(2<i>a</i><sup><i>m</i></sup><i>b</i><sup><i>m</i> + <i>n</i></sup>)<sup>3</sup> = 8<i>a</i><sup>3<i>m</i></sup><i>b</i><sup>3<i>m</i> + 3<i>n</i></sup>.', '3<i>m</i> = 9 gives <b><i>m</i> = 3</b>; 3(<i>m</i> + <i>n</i>) = 15 gives <b><i>n</i> = 2</b>.'] },
    { id: 'f', level: 3, type: 'mcq', prompt: '<i>a</i> and <i>b</i> are positive, with <i>a</i><sup>3</sup> = 2 and <i>b</i><sup>5</sup> = 3. Which is true?', options: ['<i>a</i> &gt; <i>b</i>', '<i>a</i> &lt; <i>b</i>', '<i>a</i> = <i>b</i>'], answer: 0,
      hint: 'Raise both to the power 15.', solution: ['<i>a</i><sup>15</sup> = (<i>a</i><sup>3</sup>)<sup>5</sup> = 2<sup>5</sup> = 32 and <i>b</i><sup>15</sup> = (<i>b</i><sup>5</sup>)<sup>3</sup> = 3<sup>3</sup> = 27.', '32 &gt; 27, so <i>a</i><sup>15</sup> &gt; <i>b</i><sup>15</sup> and <b><i>a</i> &gt; <i>b</i></b>, even though 3 &gt; 2.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '2<sup><i>x</i></sup> = 4<sup><i>y</i> + 1</sup> and 27<sup><i>y</i></sup> = 3<sup><i>x</i> − 1</sup>. Find <i>x</i> − <i>y</i>.', template: '<i>x</i> − <i>y</i> = {0}', blanks: [{ answer: 3 }],
      hint: 'Write each side with the same base, then the exponents must be equal.', solution: ['2<sup><i>x</i></sup> = 2<sup>2<i>y</i> + 2</sup>, so <i>x</i> = 2<i>y</i> + 2.', '3<sup>3<i>y</i></sup> = 3<sup><i>x</i> − 1</sup>, so 3<i>y</i> = <i>x</i> − 1 = 2<i>y</i> + 1, giving <i>y</i> = 1 and <i>x</i> = 4.', '<i>x</i> − <i>y</i> = <b>3</b>.'] },
    { id: 'w1', level: 1, think: 'error', type: 'blanks', prompt: 'Kumar simplifies 2<sup>3</sup> × 4<sup>2</sup> and writes 8<sup>5</sup>. Find his mistake. What is 2<sup>3</sup> × 4<sup>2</sup> as a power of 2?', template: '2 to the power {0}', blanks: [{ answer: 7 }],
      hint: 'You can only add exponents when the bases are the same. Write 4 as 2<sup>2</sup> first.', solution: ['Kumar multiplied the bases and added the exponents. That only works for neither law.', '4<sup>2</sup> = (2<sup>2</sup>)<sup>2</sup> = 2<sup>4</sup>, so 2<sup>3</sup> × 4<sup>2</sup> = 2<sup>3 + 4</sup> = 2<sup><b>7</b></sup> = 128.', 'Check: 8 × 16 = 128, but 8<sup>5</sup> = 32 768.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'A sheet of paper is about 0.1 mm thick. Each time you fold it in half, the thickness doubles. If you could keep folding, what is the smallest number of folds that would make it taller than the 8.6 m Merlion at Merlion Park?', template: '{0} folds', blanks: [{ answer: 17 }],
      hint: '8.6 m = 8600 mm. You need 0.1 × 2<sup><i>n</i></sup> &gt; 8600, so 2<sup><i>n</i></sup> &gt; 86 000.', solution: ['After <i>n</i> folds the thickness is 0.1 × 2<sup><i>n</i></sup> mm.', '2<sup>16</sup> = 65 536 is too small and 2<sup>17</sup> = 131 072 is enough.', 'So <b>17 folds</b> (about 13.1 m). In real life, paper stops folding after about 7.'] },
    { id: 'h', level: 2, exam: true, type: 'blanks', prompt: 'If <i>a</i><sup><i>m</i></sup> = <i>b</i>, we write T(<i>a</i>, <i>b</i>) = <i>m</i>. For example, 3<sup>4</sup> = 81, so T(3, 81) = 4. Find T(2, 64) + T(3, 27) + T(−2, −32).', template: '{0}', blanks: [{ answer: 14 }],
      hint: 'For each pair, ask: which power of <i>a</i> gives <i>b</i>?', solution: ['2<sup>6</sup> = 64, 3<sup>3</sup> = 27 and (−2)<sup>5</sup> = −32.', '6 + 3 + 5 = <b>14</b>.'] },
    { id: 'i', level: 3, exam: true, type: 'mcq', prompt: '3<sup><i>a</i></sup> = 2, 3<sup><i>b</i></sup> = 6 and 3<sup><i>c</i></sup> = 18. Which is true?', options: ['<i>a</i> + <i>c</i> = 2<i>b</i>', '<i>a</i> + <i>b</i> = <i>c</i>', '2<i>a</i> = <i>c</i>', '<i>c</i> = 3<i>a</i>'], answer: 0,
      hint: 'Compare 6 with 2, and 18 with 6.', solution: ['3<sup><i>b</i></sup> = 3 × 3<sup><i>a</i></sup> = 3<sup><i>a</i> + 1</sup>, so <i>b</i> = <i>a</i> + 1.', '3<sup><i>c</i></sup> = 3 × 3<sup><i>b</i></sup>, so <i>c</i> = <i>b</i> + 1.', 'So <i>a</i>, <i>b</i>, <i>c</i> go up in equal steps: <b><i>a</i> + <i>c</i> = 2<i>b</i></b>.'] },
  ],
  adult: '<b>Syllabus link.</b> The laws of indices are a Sec 3 topic in the MOE syllabus. This page uses only whole-number exponents, which Sec 2 pupils can reason about from the meaning of a power.<br><b>Common mistakes.</b> Multiplying the bases as well as adding the exponents (2<sup>3</sup> × 4<sup>2</sup> ≠ 8<sup>5</sup>); comparing powers by the exponent alone.<br><b>How this page works.</b> The opening puzzle (three game upgrades) is tried first, then explored: the bars grow round by round so the pupil sees that B leads from the start. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (finding the error in a "multiply everything" shortcut) and global awareness (paper folding measured against a Singapore landmark).',
};

const s2t07 = {
  id: 's2t07',
  title: 'The Special Products',
  intro: 'Three products appear so often that they have names: (<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i>) = <i>a</i><sup>2</sup> − <i>b</i><sup>2</sup>, (<i>a</i> + <i>b</i>)<sup>2</sup> = <i>a</i><sup>2</sup> + 2<i>ab</i> + <i>b</i><sup>2</sup> and (<i>a</i> − <i>b</i>)<sup>2</sup> = <i>a</i><sup>2</sup> − 2<i>ab</i> + <i>b</i><sup>2</sup>. Spot them and long calculations collapse, and from two facts about <i>a</i> and <i>b</i> you can find a third.',
  skills: ['Difference of two squares', 'Perfect squares'],
  hook: {
    kicker: 'Start here',
    title: 'The quick-fire round',
    story: 'In the Maths Week quiz, the class has 10 seconds to work out <b>49 × 51</b> in their heads. Chloe answers first, and she is right.',
    talk: [
      { who: 'arjun', mood: 'think', text: 'How? I only got as far as 49 × 50.' },
      { who: 'chloe', mood: 'happy', text: '49 and 51 are both 1 away from 50. That was the whole trick.' },
      { who: 'aisyah', mood: 'think', text: 'So 50 × 50 is nearly it. But nearly by how much?' },
    ],
    try: {
      ask: 'Work out 49 × 51. Start from 50 × 50 = 2500 and fix it.',
      template: '49 × 51 = {0}', blanks: [{ answer: 2499 }],
      nudge: v => +v[0] === 2500 ? '2500 is 50 × 50. 49 × 51 is a little less: by how much?' : 'Try 50 × 50 = 2500, then think about what changes when one number goes down 1 and the other goes up 1.',
    },
    explorer: {
      title: 'Cut a corner, make a rectangle',
      intro: 'Cut a <i>b</i> × <i>b</i> square from the corner of a 10 × 10 square. Move the bottom strip to the side. The pieces make a rectangle.',
      slider: { min: 1, max: 6, step: 1, value: 1, label: 'Corner side b' },
      view: b => ({ svg: cutSquare(b), readout: `10² − ${b}² = ${100 - b * b} and (10 + ${b})(10 − ${b}) = ${10 + b} × ${10 - b} = ${(10 + b) * (10 - b)}`, note: b === 1 ? '11 × 9 = 10² − 1. In the same way, 49 × 51 = (50 − 1)(50 + 1) = 50² − 1² = 2499.' : '' }),
    },
    after: 'The same pieces make both shapes, so (<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i>) = <i>a</i><sup>2</sup> − <i>b</i><sup>2</sup>. For 49 × 51: (50 − 1)(50 + 1) = 2500 − 1 = 2499.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Which is the quickest way to work out 98 × 102?', options: ['(100 − 2)(100 + 2) = 100² − 2²', '98 × 100 + 98 × 2', '(98 + 102)² ÷ 4', '100 × 100 − 2'], answer: 0,
      hint: '98 and 102 are the same distance from 100.', solution: ['98 × 102 = (100 − 2)(100 + 2) = 10 000 − 4 = <b>9996</b>.', 'The last option forgets to square the 2.'] },
    wrap: [
      { who: 'arjun', mood: 'happy', text: 'So 99 × 101 = 9999. I\'m ready for the next round.' },
      { who: 'chloe', mood: 'happy', text: 'I\'ll show the whole class after the quiz. A trick is more fun when everyone can use it.' },
      { who: 'leo', mood: 'teach', text: 'Two numbers the same distance either side of a middle number: (middle)² − (distance)². Look out for it in algebra too.' },
    ],
  },
  types: [
    {
      title: 'Difference of two squares', icon: '✂️', idea: 'Make (a − b)(a + b) appear',
      master: {
        prompt: 'Work out 3 × (4 + 1)(4<sup>2</sup> + 1)(4<sup>4</sup> + 1) + 1.',
        try: { template: '{0}', blanks: [{ answer: 65536 }], hint: '3 = 4 − 1. What does (4 − 1)(4 + 1) give?' },
        steps: [
          { why: 'Write 3 as 4 − 1 to start a chain of differences of squares.', text: '3 × (4 + 1) = (4 − 1)(4 + 1) = 4<sup>2</sup> − 1.' },
          { why: 'Each new bracket pairs with the last result.', text: '(4<sup>2</sup> − 1)(4<sup>2</sup> + 1) = 4<sup>4</sup> − 1, then (4<sup>4</sup> − 1)(4<sup>4</sup> + 1) = 4<sup>8</sup> − 1.' },
          { why: 'Add the last 1.', text: '4<sup>8</sup> − 1 + 1 = 4<sup>8</sup> = <b>65 536</b>.' },
        ],
        tip: 'If you see a run of (<i>x</i> + 1)(<i>x</i><sup>2</sup> + 1)(<i>x</i><sup>4</sup> + 1)…, supply the missing (<i>x</i> − 1) and let the brackets collapse one by one.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'Work out 2025<sup>2</sup> − 2024 × 2026.', template: '{0}', blanks: [{ answer: 1 }],
          hint: '2024 × 2026 = (2025 − 1)(2025 + 1).', solution: ['2024 × 2026 = 2025<sup>2</sup> − 1.', 'So 2025<sup>2</sup> − (2025<sup>2</sup> − 1) = <b>1</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Work out 100<sup>2</sup> − 99<sup>2</sup> + 98<sup>2</sup> − 97<sup>2</sup> + … + 2<sup>2</sup> − 1<sup>2</sup>.', template: '{0}', blanks: [{ answer: 5050 }],
          hint: 'Each pair is a difference of squares: 100<sup>2</sup> − 99<sup>2</sup> = (100 + 99)(100 − 99).', solution: ['Each pair gives (100 + 99) × 1, (98 + 97) × 1, …, (2 + 1) × 1.', 'So the total is 100 + 99 + 98 + … + 1 = <b>5050</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'Work out (1 − ' + F(1, '2<sup>2</sup>') + ')(1 − ' + F(1, '3<sup>2</sup>') + ')(1 − ' + F(1, '4<sup>2</sup>') + ') … (1 − ' + F(1, '50<sup>2</sup>') + ').', template: '{0}', blanks: [{ answer: '51/100' }],
          hint: '1 − ' + F(1, '<i>n</i><sup>2</sup>') + ' = (1 − ' + F(1, '<i>n</i>') + ')(1 + ' + F(1, '<i>n</i>') + ') = ' + F('<i>n</i> − 1', '<i>n</i>') + ' × ' + F('<i>n</i> + 1', '<i>n</i>') + '.', solution: ['The product is ' + F(1, 2) + ' × ' + F(3, 2) + ' × ' + F(2, 3) + ' × ' + F(4, 3) + ' × … × ' + F(49, 50) + ' × ' + F(51, 50) + '.', 'Almost everything cancels, leaving ' + F(1, 2) + ' × ' + F(51, 50) + ' = <b>' + F(51, 100) + '</b>.'] },
      ],
    },
    {
      title: 'Perfect squares', icon: '🟧', idea: 'Two facts give the third',
      master: {
        prompt: '<i>a</i> + <i>b</i> = 5 and <i>ab</i> = −6. Find <i>a</i><sup>2</sup> − 3<i>ab</i> + <i>b</i><sup>2</sup>.',
        try: { template: '{0}', blanks: [{ answer: 55 }], hint: 'Start from (<i>a</i> + <i>b</i>)<sup>2</sup> = <i>a</i><sup>2</sup> + 2<i>ab</i> + <i>b</i><sup>2</sup>.' },
        steps: [
          { why: 'Use the perfect square to get <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>.', text: '<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = (<i>a</i> + <i>b</i>)<sup>2</sup> − 2<i>ab</i> = 25 + 12 = 37.' },
          { why: 'Then subtract 3<i>ab</i>.', text: '37 − 3 × (−6) = 37 + 18 = <b>55</b>.' },
        ],
        tip: 'Among <i>a</i> + <i>b</i>, <i>a</i> − <i>b</i>, <i>ab</i> and <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>, any two give the others: <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = (<i>a</i> + <i>b</i>)<sup>2</sup> − 2<i>ab</i> = (<i>a</i> − <i>b</i>)<sup>2</sup> + 2<i>ab</i>, and (<i>a</i> − <i>b</i>)<sup>2</sup> = (<i>a</i> + <i>b</i>)<sup>2</sup> − 4<i>ab</i>.',
      },
      explorer: {
        title: 'See (a + b)²',
        intro: 'A square of side <i>a</i> + <i>b</i> (here <i>a</i> = 6) splits into <i>a</i><sup>2</sup>, two rectangles <i>ab</i> and <i>b</i><sup>2</sup>.',
        slider: { min: 1, max: 5, step: 1, value: 2, label: 'b' },
        view: b => ({ svg: sqSplit(b), readout: `(6 + ${b})² = ${(6 + b) ** 2} and 36 + 2 × 6 × ${b} + ${b}² = 36 + ${12 * b} + ${b * b} = ${36 + 12 * b + b * b}`, note: b === 4 ? '(6 + 4)² = 100, but 6² + 4² is only 52. The two rectangles make up the missing 48.' : '' }),
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: '<i>a</i> + <i>b</i> = 4 and <i>ab</i> = 3. What is <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>?', options: ['8', '10', '12', '16'], answer: 1,
          hint: '(<i>a</i> + <i>b</i>)<sup>2</sup> − 2<i>ab</i>.', solution: ['16 − 6 = <b>10</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: '(<i>a</i> + <i>b</i>)<sup>2</sup> = 49 and (<i>a</i> − <i>b</i>)<sup>2</sup> = 9. Find <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>.', template: '{0}', blanks: [{ answer: 29 }],
          hint: 'Add the two expansions.', solution: ['(<i>a</i> + <i>b</i>)<sup>2</sup> + (<i>a</i> − <i>b</i>)<sup>2</sup> = 2(<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>) = 58.', 'So <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = <b>29</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: '<i>x</i> + ' + F(1, '<i>x</i>') + ' = 4. Find <i>x</i><sup>2</sup> + ' + F(1, '<i>x</i><sup>2</sup>') + ' and <i>x</i><sup>4</sup> + ' + F(1, '<i>x</i><sup>4</sup>') + '.', template: '{0} and {1}', blanks: [{ answer: 14 }, { answer: 194 }],
          hint: 'Square <i>x</i> + ' + F(1, '<i>x</i>') + '. The middle term is 2 × <i>x</i> × ' + F(1, '<i>x</i>') + ' = 2.', solution: ['(<i>x</i> + ' + F(1, '<i>x</i>') + ')<sup>2</sup> = <i>x</i><sup>2</sup> + 2 + ' + F(1, '<i>x</i><sup>2</sup>') + ' = 16, so <i>x</i><sup>2</sup> + ' + F(1, '<i>x</i><sup>2</sup>') + ' = <b>14</b>.', 'Square again: 14<sup>2</sup> − 2 = <b>194</b>.'] },
        { id: '2d', level: 2, type: 'blanks', prompt: '9<i>x</i><sup>2</sup> + (<i>m</i> + 1)<i>x</i> + 16 is a perfect square. Find every possible value of <i>m</i>.', template: '<i>m</i> = {0}', blanks: [{ kind: 'set', answer: [23, -25] }],
          hint: 'It must be (3<i>x</i> + 4)<sup>2</sup> or (3<i>x</i> − 4)<sup>2</sup>.', solution: ['(3<i>x</i> ± 4)<sup>2</sup> = 9<i>x</i><sup>2</sup> ± 24<i>x</i> + 16, so <i>m</i> + 1 = 24 or −24.', '<b><i>m</i> = 23 or −25</b>.'] },
        { id: '2e', level: 3, type: 'blanks', prompt: '(2030 − <i>a</i>)(2028 − <i>a</i>) = 15. Find (2030 − <i>a</i>)<sup>2</sup> + (<i>a</i> − 2028)<sup>2</sup>.', template: '{0}', blanks: [{ answer: 34 }],
          hint: 'Let <i>u</i> = 2030 − <i>a</i> and <i>v</i> = 2028 − <i>a</i>. Then <i>u</i> − <i>v</i> = 2.', solution: ['(<i>a</i> − 2028)<sup>2</sup> = <i>v</i><sup>2</sup>, and <i>u</i> − <i>v</i> = 2, <i>uv</i> = 15.', '<i>u</i><sup>2</sup> + <i>v</i><sup>2</sup> = (<i>u</i> − <i>v</i>)<sup>2</sup> + 2<i>uv</i> = 4 + 30 = <b>34</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which is correct?', options: ['<i>a</i><sup>2</sup> × <i>a</i><sup>3</sup> = <i>a</i><sup>6</sup>', '(−<i>a</i><sup>2</sup>)<sup>3</sup> = −<i>a</i><sup>6</sup>', '(<i>a</i> + <i>b</i>)<sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>', '(<i>ab</i>)<sup>3</sup> = <i>ab</i><sup>3</sup>'], answer: 1,
      hint: 'Test each with <i>a</i> = 2, <i>b</i> = 1.', solution: ['<i>a</i><sup>2</sup> × <i>a</i><sup>3</sup> = <i>a</i><sup>5</sup>; (<i>a</i> + <i>b</i>)<sup>2</sup> also has 2<i>ab</i>; (<i>ab</i>)<sup>3</sup> = <i>a</i><sup>3</sup><i>b</i><sup>3</sup>.', '(−<i>a</i><sup>2</sup>)<sup>3</sup> = −<i>a</i><sup>6</sup> is <b>correct</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: '<i>x</i><sup>2</sup> − (<i>m</i> − 2)<i>xy</i> + 36<i>y</i><sup>2</sup> is a perfect square. Find every possible value of <i>m</i>.', template: '<i>m</i> = {0}', blanks: [{ kind: 'set', answer: [14, -10] }],
      hint: '(<i>x</i> ± 6<i>y</i>)<sup>2</sup> = <i>x</i><sup>2</sup> ± 12<i>xy</i> + 36<i>y</i><sup>2</sup>.', solution: ['−(<i>m</i> − 2) = ±12, so <i>m</i> − 2 = ∓12.', '<b><i>m</i> = 14 or −10</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: '<i>a</i> − <i>b</i> = 6 and <i>ab</i> = 4. Find <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> + <i>ab</i>.', template: '{0}', blanks: [{ answer: 48 }],
      hint: '<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = (<i>a</i> − <i>b</i>)<sup>2</sup> + 2<i>ab</i>.', solution: ['<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = 36 + 8 = 44.', '44 + 4 = <b>48</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<i>a</i> + <i>b</i> = 3. Find <i>a</i><sup>2</sup> − <i>b</i><sup>2</sup> + 6<i>b</i>.', template: '{0}', blanks: [{ answer: 9 }],
      hint: '<i>a</i><sup>2</sup> − <i>b</i><sup>2</sup> = (<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i>) = 3(<i>a</i> − <i>b</i>).', solution: ['3(<i>a</i> − <i>b</i>) + 6<i>b</i> = 3<i>a</i> + 3<i>b</i> = 3(<i>a</i> + <i>b</i>) = <b>9</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'C is a point on BG with BG = 8. Square ABCD is drawn on BC and square CEFG on CG, on opposite sides of BG. The two squares have a total area of 40. Find the area of the shaded △BCE.', template: '{0}', blanks: [{ answer: 6 }],
      art: () => geo({ P: KSQ, segs: 'AB BC CD DA CE EF FG GC BE', fills: [['BCE', '#ffd27a']], right: ['BCE'], scale: 22, maxw: 240, lab: { E: 's', F: 's', G: 'e' }, label: 'Square ABCD above BG and a smaller square CEFG below it; triangle BCE shaded' }),
      hint: 'Let BC = <i>x</i> and CG = <i>y</i>. You know <i>x</i> + <i>y</i> and <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>. The area is ' + F(1, 2) + '<i>xy</i>.', solution: ['<i>x</i> + <i>y</i> = 8 and <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 40.', '2<i>xy</i> = 64 − 40 = 24, so <i>xy</i> = 12.', 'Area △BCE = ' + F(1, 2) + ' × BC × CE = ' + F(1, 2) + '<i>xy</i> = <b>6</b>.'] },
    { id: 'f', level: 3, type: 'blanks', prompt: '<i>x</i><sup>2</sup> − 4<i>x</i> + 1 = 0. Find <i>x</i><sup>2</sup> + ' + F(1, '<i>x</i><sup>2</sup>') + ' − 3(<i>x</i> + ' + F(1, '<i>x</i>') + ').', template: '{0}', blanks: [{ answer: 2 }],
      hint: 'Divide the equation by <i>x</i> (<i>x</i> ≠ 0): <i>x</i> − 4 + ' + F(1, '<i>x</i>') + ' = 0.', solution: ['<i>x</i> + ' + F(1, '<i>x</i>') + ' = 4, so <i>x</i><sup>2</sup> + ' + F(1, '<i>x</i><sup>2</sup>') + ' = 16 − 2 = 14.', '14 − 3 × 4 = <b>2</b>.'] },
    { id: 'w1', level: 1, think: 'explain', type: 'blanks', prompt: 'Aisyah\'s friend says (<i>a</i> + <i>b</i>)<sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>. Aisyah explains why not with <i>a</i> = 3 and <i>b</i> = 4. How much bigger is (3 + 4)<sup>2</sup> than 3<sup>2</sup> + 4<sup>2</sup>?', template: '{0}', blanks: [{ answer: 24 }],
      hint: 'Work out both sides. Then compare the gap with 2<i>ab</i>.', solution: ['(3 + 4)<sup>2</sup> = 49 and 3<sup>2</sup> + 4<sup>2</sup> = 25.', 'The gap is <b>24</b> = 2 × 3 × 4 = 2<i>ab</i>: the two rectangles in the square picture.'] },
    { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'The Gardening Club and the Nature Club each look after a square plot, with sides <i>a</i> m and <i>b</i> m. The plots overlap in a corner, and the shared part (area <i>M</i>) is used by neither club. <i>a</i> + <i>b</i> = 12 and <i>a</i> − <i>b</i> = 6. How many more square metres can the Gardening Club (side <i>a</i>) use than the Nature Club?', template: '{0} m²', blanks: [{ answer: 72 }],
      hint: 'Each club can use its square minus <i>M</i>. Subtract: the <i>M</i>s cancel.', solution: ['Difference = (<i>a</i><sup>2</sup> − <i>M</i>) − (<i>b</i><sup>2</sup> − <i>M</i>) = <i>a</i><sup>2</sup> − <i>b</i><sup>2</sup>.', '= (<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i>) = 12 × 6 = <b>72 m²</b>. The clubs do not even need to know <i>M</i>.'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: '<i>a</i> = <i>x</i> + 1, <i>b</i> = <i>x</i> + 2 and <i>c</i> = <i>x</i> + 3, where <i>x</i> = ' + F(1, 2026) + '. Find 2(<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup> − <i>ab</i> − <i>bc</i> − <i>ca</i>).', template: '{0}', blanks: [{ answer: 6 }],
      hint: '2(<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup> − <i>ab</i> − <i>bc</i> − <i>ca</i>) = (<i>a</i> − <i>b</i>)<sup>2</sup> + (<i>b</i> − <i>c</i>)<sup>2</sup> + (<i>c</i> − <i>a</i>)<sup>2</sup>.', solution: ['<i>a</i> − <i>b</i> = −1, <i>b</i> − <i>c</i> = −1 and <i>c</i> − <i>a</i> = 2.', '1 + 1 + 4 = <b>6</b>. The value of <i>x</i> never mattered.'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: '<i>x</i> + <i>y</i> = 2 and <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 10. Find <i>xy</i> and <i>x</i><sup>3</sup> + <i>y</i><sup>3</sup>.', template: '<i>xy</i> = {0}, <i>x</i><sup>3</sup> + <i>y</i><sup>3</sup> = {1}', blanks: [{ answer: -3, signed: true }, { answer: 26 }],
      hint: '<i>x</i><sup>3</sup> + <i>y</i><sup>3</sup> = (<i>x</i> + <i>y</i>)<sup>3</sup> − 3<i>xy</i>(<i>x</i> + <i>y</i>).', solution: ['2<i>xy</i> = (<i>x</i> + <i>y</i>)<sup>2</sup> − (<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>) = 4 − 10, so <b><i>xy</i> = −3</b>.', '<i>x</i><sup>3</sup> + <i>y</i><sup>3</sup> = 8 − 3(−3)(2) = 8 + 18 = <b>26</b>.'] },
    { id: 'i', level: 2, exam: true, type: 'blanks', prompt: 'Use a special product to work out 30' + F(1, 3) + ' × 29' + F(2, 3) + '.', template: '{0}', blanks: [{ answer: '8099/9' }],
      hint: '30' + F(1, 3) + ' = 30 + ' + F(1, 3) + ' and 29' + F(2, 3) + ' = 30 − ' + F(1, 3) + '.', solution: ['(30 + ' + F(1, 3) + ')(30 − ' + F(1, 3) + ') = 900 − ' + F(1, 9) + ' = 899' + F(8, 9) + ' = <b>' + F(8099, 9) + '</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Expansion using (<i>a</i> ± <i>b</i>)<sup>2</sup> and (<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i>) is core Sec 2 (N3 Algebraic expressions). Using them backwards on long products and to link <i>a</i> + <i>b</i>, <i>ab</i> and <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> stretches pupils within the syllabus.<br><b>Common mistakes.</b> (<i>a</i> + <i>b</i>)<sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>; forgetting the ± when a perfect square has an unknown middle term.<br><b>How this page works.</b> The opening puzzle (49 × 51 in a quiz) is tried first, then explored by cutting and moving a corner of a square. A second explorer shows the four pieces of (<i>a</i> + <i>b</i>)<sup>2</sup>. First attempts are not scored.<br><b>21st Century Competencies.</b> Communication (explaining a common mistake with a counter-example) and collaboration (two clubs sharing ground fairly).',
};

export default { s2t06, s2t07 };
