// S2 Chapter 5 · Investigation 5 (all kinds of averages: arithmetic and geometric means). Original content, Singapore context.
import { frac } from '../../format.js';
import { INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const box = (w, h, inner, label, maxw = 460) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${maxw}px;width:100%;height:auto;display:block">${inner}</svg>`;
const r2 = v => Math.round(v * 100) / 100;

// Four a × b rectangles in a pinwheel inside a square of side a + b (a + b = 10), with the small square of side |a − b| in the middle.
function pinwheel(a) {
  const b = 10 - a, s = 22, o = 20, L = 10 * s, A = a * s, B = b * s;
  const rect = (x, y, w, h, c) => `<rect x="${o + x}" y="${o + y}" width="${w}" height="${h}" fill="${c}" stroke="${INK}" stroke-width="1.5"/>`;
  let g = rect(0, 0, A, B, '#ffb38a') + rect(A, 0, B, A, '#9fd8f5') + rect(B, A, A, B, '#ffb38a') + rect(0, B, B, A, '#9fd8f5');
  if (a !== b) g += rect(Math.min(A, B), Math.min(A, B), Math.abs(A - B), Math.abs(A - B), '#fff3b0');
  g += `<rect x="${o}" y="${o}" width="${L}" height="${L}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
  g += T(o + A / 2, o - 6, `a = ${a}`, { size: 12 }) + T(o + A + B / 2, o - 6, `b = ${b}`, { size: 12 });
  return box(L + 2 * o, L + 2 * o, g, `A square of side 10 made of four ${a} by ${b} rectangles${a !== b ? ' around a small square of side ' + Math.abs(a - b) : ''}`, 300);
}

const s2E5 = {
  id: 's2E5',
  title: 'Investigation: All Kinds of Averages',
  beyond: 'Beyond Sec 2',
  intro: 'For two positive numbers <i>a</i> and <i>b</i>, the usual average ' + F('<i>a</i> + <i>b</i>', 2) + ' is the <b>arithmetic mean</b> (AM). Another average, √(<i>ab</i>), is the <b>geometric mean</b> (GM): it is the side of a square with the same area as an <i>a</i> × <i>b</i> rectangle. Which is bigger? Collect data, prove what you find, then use it to find the smallest or largest value of an expression.',
  skills: ['Collect the data', 'Prove it two ways', 'Find the minimum'],
  practiceTitle: 'More to Explore',
  types: [
    {
      label: 'Task 1', title: 'Collect the data', icon: '📊', idea: 'Compare AM and GM for many pairs',
      master: {
        prompt: 'Work out the AM and the GM of 2 and 8. Which is bigger?',
        try: { template: 'AM = {0}, GM = {1}', blanks: [{ answer: 5 }, { answer: 4 }], hint: 'GM = √(2 × 8).' },
        steps: [
          { why: 'AM.', text: F('2 + 8', 2) + ' = 5.' },
          { why: 'GM.', text: '√16 = 4.' },
          { why: 'Try more pairs (1 and 9, 3 and 12, 4 and 4, …).', text: 'Every time, AM ≥ GM, and they are equal only when the two numbers are equal.' },
        ],
        tip: 'Include both kinds of pair in your table: unequal numbers (like 2 and 8) and equal numbers (like 4 and 4). A pattern needs evidence from every case.',
      },
      explorer: {
        title: 'Four rectangles in a square',
        intro: 'Here <i>a</i> + <i>b</i> = 10. Four <i>a</i> × <i>b</i> rectangles fit inside a 10 × 10 square. Slide <i>a</i> and watch the gap in the middle.',
        slider: { min: 1, max: 9, step: 1, value: 2, label: 'a' },
        view: a => ({ svg: pinwheel(a), readout: `4<i>ab</i> = ${4 * a * (10 - a)}, square = 100, gap = (<i>a</i> − <i>b</i>)² = ${(2 * a - 10) ** 2}. AM = 5, GM = √${a * (10 - a)} ≈ <b>${r2(Math.sqrt(a * (10 - a)))}</b>`, note: a === 5 ? 'With <i>a</i> = <i>b</i> the gap disappears: 4<i>ab</i> = (<i>a</i> + <i>b</i>)<sup>2</sup>, so GM = AM.' : '' }),
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'Work out the AM and GM of 4 and 4.', template: 'AM = {0}, GM = {1}', blanks: [{ answer: 4 }, { answer: 4 }],
          hint: 'GM = √16.', solution: ['Both are <b>4</b>: equal numbers give equal means.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Work out the AM and GM of 3 and 12. By how much is the AM bigger?', template: '{0}', blanks: [{ answer: 1.5 }],
          hint: 'GM = √36.', solution: ['AM = 7.5, GM = 6, difference <b>1.5</b>.'] },
      ],
    },
    {
      label: 'Task 2', title: 'Prove it two ways', icon: '✍️', idea: 'A square is never negative',
      master: {
        prompt: 'For <i>a</i> = 9 and <i>b</i> = 4, work out (<i>a</i> + <i>b</i>) − 2√(<i>ab</i>) and (√<i>a</i> − √<i>b</i>)<sup>2</sup>.',
        try: { template: '{0} and {1}', blanks: [{ answer: 1 }, { answer: 1 }], hint: '√9 = 3 and √4 = 2.' },
        steps: [
          { why: 'Both give the same answer.', text: '13 − 12 = 1 and (3 − 2)<sup>2</sup> = 1.' },
          { why: 'In general (method 1, subtract):', text: '(<i>a</i> + <i>b</i>) − 2√(<i>ab</i>) = (√<i>a</i>)<sup>2</sup> − 2√<i>a</i>√<i>b</i> + (√<i>b</i>)<sup>2</sup> = (√<i>a</i> − √<i>b</i>)<sup>2</sup> ≥ 0.' },
          { why: 'So:', text: '<b>' + F('<i>a</i> + <i>b</i>', 2) + ' ≥ √(<i>ab</i>)</b>, with equality exactly when √<i>a</i> = √<i>b</i>, that is <i>a</i> = <i>b</i>.' },
        ],
        tip: 'Method 2 is the picture in Task 1: the big square (<i>a</i> + <i>b</i>)<sup>2</sup> holds four rectangles of area <i>ab</i>, plus a gap. So (<i>a</i> + <i>b</i>)<sup>2</sup> ≥ 4<i>ab</i>, which gives the same result.',
      },
      practice: [
        { id: '2a', level: 2, type: 'proof', prompt: 'Use the picture of four <i>a</i> × <i>b</i> rectangles in a square of side <i>a</i> + <i>b</i> to prove that <i>a</i> + <i>b</i> ≥ 2√(<i>ab</i>) for positive <i>a</i>, <i>b</i>.',
          hint: 'Compare the area of the big square with the area of the four rectangles.', solution: ['The big square has area (<i>a</i> + <i>b</i>)<sup>2</sup>. The four rectangles have area 4<i>ab</i> and fit inside it, leaving a gap of (<i>a</i> − <i>b</i>)<sup>2</sup>.', 'So (<i>a</i> + <i>b</i>)<sup>2</sup> ≥ 4<i>ab</i>. Both sides are positive, so taking roots: <i>a</i> + <i>b</i> ≥ 2√(<i>ab</i>).', 'The gap is 0 only when <i>a</i> = <i>b</i>: that is when equality holds.'],
          checklist: ['I compared the area of the big square with the four rectangles.', 'I took square roots and said why that is allowed (both sides positive).', 'I said when the two sides are equal.'] },
      ],
    },
    {
      label: 'Task 3', title: 'Find the minimum', icon: '🎯', idea: 'Positive, fixed product, can be equal',
      master: {
        prompt: '<i>x</i> &gt; 0. Find the smallest value of <i>x</i> + ' + F(1, '<i>x</i>') + '.',
        try: { template: '{0}', blanks: [{ answer: 2 }], hint: 'The product <i>x</i> × ' + F(1, '<i>x</i>') + ' is fixed. Use <i>a</i> + <i>b</i> ≥ 2√(<i>ab</i>).' },
        steps: [
          { why: 'Both terms are positive and their product is 1.', text: '<i>x</i> + ' + F(1, '<i>x</i>') + ' ≥ 2√1 = 2.' },
          { why: 'Can it equal 2? Equality needs <i>x</i> = ' + F(1, '<i>x</i>') + '.', text: '<i>x</i> = 1 gives exactly 2. So the minimum is <b>2</b>.' },
        ],
        tip: 'Check three things: (1) both terms are <b>positive</b>; (2) their <b>product is fixed</b> (or their sum, for a maximum); (3) the two terms <b>can be equal</b>. Only then is 2√(product) really reached.',
      },
      practice: [
        { id: '3a', level: 1, type: 'mcq', prompt: '<i>x</i> &gt; 0. What is the smallest value of ' + F('<i>x</i><sup>2</sup> + 2', '<i>x</i>') + '?', options: ['2', '2√2', '4', '√2'], answer: 1,
          hint: 'Split it: <i>x</i> + ' + F(2, '<i>x</i>') + '.', solution: ['<i>x</i> + ' + F(2, '<i>x</i>') + ' ≥ 2√2, with equality at <i>x</i> = √2.', 'So <b>2√2</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: '<i>a</i> &gt; 0. Find the smallest value of <i>a</i> + ' + F(4, '<i>a</i>') + ' and the <i>a</i> that gives it.', template: 'minimum {0} when <i>a</i> = {1}', blanks: [{ answer: 4 }, { answer: 2 }],
          hint: 'The product is 4.', solution: ['<i>a</i> + ' + F(4, '<i>a</i>') + ' ≥ 2√4 = 4, equal when <i>a</i> = ' + F(4, '<i>a</i>') + ', so <i>a</i> = 2.', '<b>4, at <i>a</i> = 2</b>.'] },
        { id: '3c', level: 2, type: 'blanks', prompt: '<i>x</i> &gt; 0. Find the smallest value of 3<i>x</i> + ' + F(6, '<i>x</i>') + ' and the <i>x</i> that gives it.', template: 'minimum {0} when <i>x</i> = {1}', blanks: [{ kind: 'exact', answer: '6sqrt2' }, { kind: 'exact', answer: 'sqrt2' }],
          hint: 'The product of 3<i>x</i> and ' + F(6, '<i>x</i>') + ' is 18.', solution: ['3<i>x</i> + ' + F(6, '<i>x</i>') + ' ≥ 2√18 = 6√2.', 'Equality: 3<i>x</i> = ' + F(6, '<i>x</i>') + ', so <i>x</i><sup>2</sup> = 2: <b>6√2 at <i>x</i> = √2</b>.'] },
        { id: '3d', level: 3, type: 'mcq', prompt: '<i>a</i> and <i>b</i> are positive. What is the smallest value of (1 + ' + F('<i>b</i>', '<i>a</i>') + ')(1 + ' + F('4<i>a</i>', '<i>b</i>') + ')?', options: ['5', '7', '9', '11'], answer: 2,
          hint: 'Expand first.', solution: ['1 + 4 + ' + F('<i>b</i>', '<i>a</i>') + ' + ' + F('4<i>a</i>', '<i>b</i>') + ' ≥ 5 + 2√4 = 9.', 'Equality when <i>b</i> = 2<i>a</i>: <b>9</b>.'] },
      ],
    },
  ],
  practice: [
    { id: '1', level: 1, type: 'blanks', prompt: '<i>m</i> &gt; 0. Find the smallest value of <i>m</i> + ' + F(9, '<i>m</i>') + ' + 1.', template: '{0}', blanks: [{ answer: 7 }],
      hint: '<i>m</i> + ' + F(9, '<i>m</i>') + ' ≥ 2√9.', solution: ['6 + 1 = <b>7</b>, at <i>m</i> = 3.'] },
    { id: 'w1', level: 2, think: 'world', type: 'blanks', prompt: 'The eco-club wants a rectangular vegetable bed of area 100 m<sup>2</sup>, with as little fencing as possible. What is the shortest fence?', template: '{0} m', blanks: [{ answer: 40 }],
      hint: 'With sides <i>x</i> and ' + F(100, '<i>x</i>') + ', the fence is 2(<i>x</i> + ' + F(100, '<i>x</i>') + ').', solution: ['<i>x</i> + ' + F(100, '<i>x</i>') + ' ≥ 2√100 = 20, equal at <i>x</i> = 10.', 'A 10 m × 10 m square needs <b>40 m</b>: for a fixed area, the square uses the least fence.'] },
    { id: '2', level: 2, type: 'blanks', prompt: '<i>x</i> &gt; 0. Find the largest value of ' + F('<i>x</i>', '<i>x</i><sup>2</sup> − 2<i>x</i> + 4') + '.', template: '{0}', blanks: [{ answer: '1/2' }],
      hint: 'Flip it: ' + F('<i>x</i><sup>2</sup> − 2<i>x</i> + 4', '<i>x</i>') + ' = <i>x</i> + ' + F(4, '<i>x</i>') + ' − 2.', solution: ['The flip is at least 4 − 2 = 2 (at <i>x</i> = 2).', 'So the fraction is at most <b>' + F(1, 2) + '</b>.'] },
    { id: '3', level: 3, type: 'blanks', prompt: 'The diagonals of quadrilateral ABCD meet at O. Triangles AOD and BOC have areas 4 and 12. Find the smallest possible area of ABCD.', template: '{0}', blanks: [{ kind: 'exact', answer: '16+8sqrt3' }],
      hint: 'Call the other two triangles\' areas <i>S</i><sub>1</sub> (AOB) and <i>S</i><sub>2</sub> (COD). Triangles sharing a height have areas in the ratio of their bases, so <i>S</i><sub>1</sub> × <i>S</i><sub>2</sub> = 4 × 12.', solution: ['AO : OC = 4 : <i>S</i><sub>2</sub> = <i>S</i><sub>1</sub> : 12, so <i>S</i><sub>1</sub><i>S</i><sub>2</sub> = 48.', 'Area = 16 + <i>S</i><sub>1</sub> + <i>S</i><sub>2</sub> ≥ 16 + 2√48 = <b>16 + 8√3</b>, when <i>S</i><sub>1</sub> = <i>S</i><sub>2</sub> = 4√3.'] },
    { id: 'w2', level: 1, think: 'data', type: 'blanks', prompt: 'Arjun records the AM and GM for the pairs (2, 8), (1, 9), (3, 12), (5, 5) and (6, 6). In how many rows are the AM and GM equal?', template: '{0}', blanks: [{ answer: 2 }],
      hint: 'Which pairs have equal numbers?', solution: ['Only (5, 5) and (6, 6): <b>2</b> rows. The data supports "equal only when <i>a</i> = <i>b</i>", and Task 2 proves it.'] },
  ],
  adult: '<b>Syllabus link.</b> The AM–GM inequality and its use for minimum values are not in the O-level syllabus; they appear in competition maths and later study, so this investigation is tagged Beyond Sec 2. It needs only squares and square roots.<br><b>Common mistakes.</b> Using 2√(product) when the product is not fixed, or when the two terms can never be equal.<br><b>21st Century Competencies.</b> Collecting and reading data before proving a conjecture, and a real design problem (least fencing for a garden).',
};

export default { s2E5 };
