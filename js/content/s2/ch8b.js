// S2 Chapter 8 · Linear functions — topics 24 (lines and geometry), 25 (existence problems), 26 (real-life uses) and the method page "put geometry on a grid". Original content, Singapore context.
import { frac } from '../../format.js';
import { money } from '../../explorer.js';
import { INK, T } from './draw.js';
import { plane } from './plane.js';

const F = (a, b) => frac(a, b);
const r2 = v => Math.round(v * 100) / 100;
const m = s => String(s).replace(/-/g, '−');

// s2t24 hook: herb bed between y = x + 2, y = −2x + c and the x-axis.
function herbBed(c) {
  const px = (c - 2) / 3, py = (c + 4) / 3, area = (c + 4) ** 2 / 12;
  return {
    svg: plane({ xr: [-3, 8], yr: [-1, 6], lines: [{ f: x => x + 2, color: '#3a7bd5', label: 'y = x + 2', at: 2.6, dx: 8, dy: 6 }, { f: x => -2 * x + c, color: '#f08a5d', label: m(`y = −2x + ${c}`), at: c / 2 - 0.4, dx: 8, dy: -4 }],
      polys: [{ pts: [[-2, 0], [c / 2, 0], [px, py]], close: true, fill: '#7fd39b', color: '#3dbb6b', width: 2 }], pts: [[-2, 0, 'A', INK, -14, 16], [c / 2, 0, 'B', INK, 4, 16], [px, py, 'P', '#d6453a', 6, -8]], label: `Triangle between two paths and the fence, path 2 crossing the y-axis at ${c}`, maxw: 380 }),
    readout: `Base AB = ${r2(c / 2 + 2)} m, height = ${r2(py)} m, area = <b>${r2(area)} m²</b>`,
    note: c === 8 ? 'This is the herb bed in the puzzle.' : '',
  };
}

// s2t25 hook: A(0, 3), B(4, 0), M(m, 0) on the ground.
function bunting(x) {
  const AM = Math.hypot(x, 3), BM = Math.abs(4 - x), iso = [Math.abs(AM - BM) < 1e-9, Math.abs(AM - 5) < 1e-9 && x !== 4, Math.abs(BM - 5) < 1e-9];
  const ok = iso.some(Boolean) && x !== 4;
  return {
    svg: plane({ xr: [-5, 10], yr: [-1, 4], k: 24, polys: [{ pts: [[0, 3], [4, 0], [x, 0]], close: true, fill: ok ? '#ffd27a' : '#dfe6f1', color: ok ? '#e0a100' : '#8a93a6', width: 2 }], pts: [[0, 3, 'A', INK, 8, -6], [4, 0, 'B', INK, 4, 16], [x, 0, 'M', '#d6453a', 4, -8]], label: `Triangle ABM with M at ${x} on the ground`, maxw: 440 }),
    readout: `AB = 5, AM = ${r2(AM)}, BM = ${r2(BM)}${ok ? ' → <b>isosceles</b>' : ''}`,
    note: x === 4 ? 'M is on top of B: no triangle.' : '',
  };
}

// s2t26 hook: food packs from two centres; x boxes go from South to Block A.
function packs(x) {
  const cells = [[10 - x, 2 + x], [x, 6 - x]], cost = 86 + 2 * x;
  const rate = [[4, 8], [3, 5]], who = ['North (12)', 'South (6)'], to = ['Block A (10)', 'Block B (8)'];
  let g = '';
  to.forEach((t, j) => { g += T(220 + j * 150, 24, t, { size: 14 }); });
  who.forEach((w, i) => {
    g += T(70, 74 + i * 64, w, { size: 14 });
    cells[i].forEach((n, j) => { g += `<rect x="${160 + j * 150}" y="${44 + i * 64}" width="120" height="50" rx="10" fill="${i === 1 && j === 0 ? '#ffe9b3' : '#eef3fa'}" stroke="#c7d1e0"/>` + T(220 + j * 150, 72 + i * 64, `${n} boxes`, { size: 15 }) + T(220 + j * 150, 88 + i * 64, `@ $${rate[i][j]}`, { size: 11, fill: '#56627a' }); });
  });
  return {
    svg: `<svg viewBox="0 0 470 180" role="img" aria-label="Delivery plan with ${x} boxes from South to Block A" style="max-width:470px;width:100%;height:auto;display:block">${g}</svg>`,
    readout: `Cost <i>y</i> = 86 + 2 × ${x} = <b>${money(cost)}</b>`,
    note: x === 0 ? 'The cheapest plan: South sends all 6 boxes to Block B.' : '',
  };
}

const s2t24 = {
  id: 's2t24',
  title: 'Lines and Geometry',
  beyond: 'Sec 2 enrichment',
  intro: 'Once lines are written as equations, geometry turns into algebra: crossing points come from solving equations, lengths along the axes are coordinates, and areas come from bases and heights on the grid. Shortest paths use the reflection trick on a grid, and angle conditions often hide a parallel line or an isosceles triangle.',
  skills: ['Areas on a grid', 'Shortest paths on a grid', 'Equal angles'],
  hook: {
    kicker: 'Start here',
    title: 'The herb bed',
    story: 'The eco-club is planting a triangular herb bed. On the school map (in metres), it is bounded by the fence along the <i>x</i>-axis and two paths: <i>y</i> = <i>x</i> + 2 and <i>y</i> = −2<i>x</i> + 8. Chloe needs the area to order compost.',
    talk: [
      { who: 'chloe', mood: 'think', text: 'Where do I even start? There are no lengths on the map.' },
      { who: 'arjun', mood: 'think', text: 'The paths hit the fence where <i>y</i> = 0, so that gives the base.' },
      { who: 'aisyah', mood: 'happy', text: 'And the tip of the triangle is where the two paths cross. Its <i>y</i>-value is the height.' },
    ],
    try: {
      ask: 'What is the area of the herb bed?',
      template: '{0} m²', blanks: [{ answer: 12 }],
      nudge: () => 'The base runs from (−2, 0) to (4, 0). The paths cross where <i>x</i> + 2 = −2<i>x</i> + 8.',
    },
    explorer: {
      title: 'Move the second path',
      intro: 'Change where the second path crosses the <i>y</i>-axis and watch the bed grow or shrink.',
      slider: { min: 2, max: 12, step: 2, value: 8, label: 'c' },
      view: herbBed,
    },
    after: 'Base: from A(−2, 0) to B(4, 0), 6 m. Tip: <i>x</i> + 2 = −2<i>x</i> + 8 gives P(2, 4), so the height is 4 m. Area = ' + F(1, 2) + ' × 6 × 4 = <b>12 m²</b>.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Two lines and the x-axis make a triangle. Which length is its height (on the x-axis base)?', options: ['The y-coordinate of the point where the lines meet', 'The x-coordinate of the point where the lines meet', 'The distance between the two x-intercepts', 'The y-intercept of the steeper line'], answer: 0,
      hint: 'Height is measured straight up from the base.', solution: ['The height is how far the top vertex is above the <i>x</i>-axis: <b>its <i>y</i>-coordinate</b>.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: '12 m². Two bags of compost should do.' },
      { who: 'leo', mood: 'teach', text: 'Axis intercepts give bases; crossing points give heights. That\'s most area questions on a grid.' },
    ],
  },
  types: [
    {
      title: 'Areas on a grid', icon: '🔺', idea: 'Cut or fill to get easy triangles',
      master: {
        prompt: 'The line <i>y</i> = <i>x</i> + 1 meets the <i>y</i>-axis at Q and the <i>x</i>-axis at A. The line <i>y</i> = −2<i>x</i> + 2 meets the <i>x</i>-axis at B. The lines meet at P. Find the area of quadrilateral PQOB.',
        try: { template: '{0}', blanks: [{ answer: '5/6' }], hint: 'Area PQOB = area △PAB − area △AQO.' },
        steps: [
          { why: 'Key points.', text: 'A(−1, 0), Q(0, 1), B(1, 0); <i>x</i> + 1 = −2<i>x</i> + 2 gives P(' + F(1, 3) + ', ' + F(4, 3) + ').' },
          { why: 'Big triangle minus small triangle.', text: F(1, 2) + ' × 2 × ' + F(4, 3) + ' − ' + F(1, 2) + ' × 1 × 1 = ' + F(4, 3) + ' − ' + F(1, 2) + ' = <b>' + F(5, 6) + '</b>.' },
        ],
        tip: 'Cut and fill: if a shape is awkward, either split it into triangles with sides on the axes, or complete it to a bigger triangle and subtract.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'The line <i>y</i> = −2<i>x</i> + 6 meets the axes at A and B. C is (1, 0) and D is on segment AB. The area of quadrilateral OCDB is 7. What is the <i>x</i>-coordinate of D?', options: ['1', '2', '3', '4'], answer: 1,
          hint: 'Split OCDB along OD: △OBD + △OCD.', solution: ['D(<i>d</i>, 6 − 2<i>d</i>). △OBD = ' + F(1, 2) + ' × 6 × <i>d</i> = 3<i>d</i>; △OCD = ' + F(1, 2) + ' × 1 × (6 − 2<i>d</i>) = 3 − <i>d</i>.', '3<i>d</i> + 3 − <i>d</i> = 7 gives <b><i>d</i> = 2</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'The line <i>y</i> = <i>kx</i> + 3 passes through B(−1, 4) and A(5, <i>m</i>), and meets the <i>x</i>-axis at C. Find the area of △AOB.', template: '{0}', blanks: [{ answer: 9 }],
          hint: 'Split △AOB along the <i>x</i>-axis at C.', solution: ['4 = −<i>k</i> + 3, so <i>k</i> = −1: <i>y</i> = −<i>x</i> + 3. C(3, 0), A(5, −2).', 'Area = ' + F(1, 2) + ' × OC × (4 + 2) = ' + F(1, 2) + ' × 3 × 6 = <b>9</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'Line AB: <i>y</i> = ' + F(1, 2) + '<i>x</i> + 1 meets the axes at A and B. Line CD: <i>y</i> = <i>x</i> + <i>b</i> meets the <i>y</i>-axis at D (below O). The lines meet at P, and the area of △ABD is 2. Find <i>b</i> and P.', template: '<i>b</i> = {0}, P = {1}', blanks: [{ answer: -1, signed: true }, { kind: 'pair', answer: [4, 3] }],
          hint: 'A(−2, 0), B(0, 1). △ABD has base BD on the <i>y</i>-axis and height OA = 2.', solution: [F(1, 2) + ' × (1 − <i>b</i>) × 2 = 2 gives <i>b</i> = −1.', F(1, 2) + '<i>x</i> + 1 = <i>x</i> − 1 gives <b>P(4, 3)</b>.'] },
      ],
    },
    {
      title: 'Shortest paths on a grid', icon: '🪞', idea: 'Reflect, then find a line',
      master: {
        prompt: '△ABC has A(0, 4), B(−2, −2) and C(3, 0). P(1, <i>m</i>) is on AC. Find the point Q on the <i>y</i>-axis that makes the perimeter of △PQC smallest.',
        try: { template: 'Q = {0}', blanks: [{ kind: 'pair', answer: [0, 2] }], hint: 'PC is fixed. Reflect P in the <i>y</i>-axis to P′ and join P′C.' },
        steps: [
          { why: 'AC: <i>y</i> = −' + F(4, 3) + '<i>x</i> + 4.', text: 'P(1, ' + F(8, 3) + '), so P′(−1, ' + F(8, 3) + ').' },
          { why: 'Line P′C: gradient (0 − ' + F(8, 3) + ') ÷ 4 = −' + F(2, 3) + '.', text: '<i>y</i> = −' + F(2, 3) + '(<i>x</i> − 3) crosses the <i>y</i>-axis at <b>Q(0, 2)</b>.' },
        ],
        tip: 'Reflecting a point in an axis just changes one sign: in the <i>y</i>-axis, (<i>a</i>, <i>b</i>) → (−<i>a</i>, <i>b</i>). Then the meeting point is an axis intercept of a line.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'The line <i>y</i> = ' + F(1, 2) + '<i>x</i> + 4 meets the axes at A and B. C and D are the midpoints of AB and OB. P moves along OA. Where is P when PC + PD is smallest?', template: 'P = {0}', blanks: [{ kind: 'pair', answer: [-2, 0] }],
          hint: 'C(−4, 2), D(0, 2). Reflect D in the <i>x</i>-axis.', solution: ['D′(0, −2). Line CD′: <i>y</i> = −<i>x</i> − 2, which meets the <i>x</i>-axis at <b>P(−2, 0)</b>.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'C is (1, 0). The line <i>y</i> = −<i>x</i> + 7 meets the axes at A and B. D moves on AB and E moves on the <i>y</i>-axis. What is the smallest perimeter of △CDE?', options: ['4√2', '10', '4√2 + 4', '12'], answer: 1,
          hint: 'Reflect C in the <i>y</i>-axis and in the line <i>x</i> + <i>y</i> = 7.', solution: ['In the <i>y</i>-axis: (−1, 0). In <i>x</i> + <i>y</i> = 7: (7, 6).', 'Smallest perimeter = distance between them = √(8<sup>2</sup> + 6<sup>2</sup>) = <b>10</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'The line through B(0, 2) and C(4, 6) is drawn. D and E move along the <i>x</i>-axis with DE = 2 (E to the right of D). Find the smallest perimeter of quadrilateral BDEC.', template: '{0}', blanks: [{ kind: 'exact', answer: '4sqrt2+2+2sqrt17' }],
          hint: 'BC and DE are fixed. Slide B right by 2, then reflect it in the <i>x</i>-axis.', solution: ['BC = 4√2 and DE = 2.', 'BD = B₁E with B₁(2, 2); reflect to (2, −2). Shortest B₁E + EC = √(2<sup>2</sup> + 8<sup>2</sup>) = 2√17.', '<b>4√2 + 2 + 2√17</b>.'] },
      ],
    },
    {
      title: 'Equal angles', icon: '📐', idea: 'Parallel line or isosceles triangle',
      master: {
        prompt: 'A(0, 8) and B(4, 0). E moves along the line <i>y</i> = <i>x</i> + 4. Find every position of E with ∠EAB = ∠ABO.',
        try: { template: 'Higher point E = {0}, lower point E = {1}', blanks: [{ kind: 'pair', answer: [4, 8] }, { kind: 'pair', answer: [-12, -8] }], hint: 'Case 1: AE ∥ OB (alternate angles). Case 2: AE meets the <i>x</i>-axis at F with FA = FB. Give the higher point first.' },
        steps: [
          { why: 'Case 1: AE parallel to the <i>x</i>-axis.', text: '<i>y</i> = 8 on <i>y</i> = <i>x</i> + 4: <b>E(4, 8)</b>.' },
          { why: 'Case 2: line AE meets the <i>x</i>-axis at F(<i>f</i>, 0) with FA = FB.', text: '<i>f</i><sup>2</sup> + 64 = (4 − <i>f</i>)<sup>2</sup> gives <i>f</i> = −6. Line AF: <i>y</i> = ' + F(4, 3) + '<i>x</i> + 8.' },
          { why: 'Meet <i>y</i> = <i>x</i> + 4.', text: F(4, 3) + '<i>x</i> + 8 = <i>x</i> + 4 gives <b>E(−12, −8)</b>.' },
        ],
        tip: 'An angle equal to an angle at the axis: either draw a parallel (alternate angles), or look for an isosceles triangle with its apex on the axis. Check both sides.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'The line <i>y</i> = −2<i>x</i> − 2 meets the axes at A and B. Line AB is turned 45° clockwise about B. Find the new line BC.', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '3x-2' }],
          hint: 'A(−1, 0), B(0, −2). Turn A a quarter turn about B (K-shape) and use the 45° diagonal.', solution: ['Turn A a quarter turn clockwise about B: BA = (−1, 2) becomes (2, 1), giving D(2, −1). Then BA = BD and ∠ABD = 90°, so the line from B to the midpoint M(0.5, −0.5) of AD makes 45° with BA.', 'Gradient of BM = (−0.5 + 2) ÷ 0.5 = 3, so <b><i>y</i> = 3<i>x</i> − 2</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'Line <i>l</i><sub>1</sub>: <i>y</i> = −' + F(3, 4) + '<i>x</i> + 6 meets the <i>y</i>-axis at A. Line <i>l</i><sub>2</sub> passes through B(−2, 0) and C(0, 1) and meets <i>l</i><sub>1</sub> at D. Find the area of △ABD.', template: '{0}', blanks: [{ answer: 15 }],
          hint: '<i>l</i><sub>2</sub>: <i>y</i> = ' + F(1, 2) + '<i>x</i> + 1. Split △ABD along AC.', solution: ['D: −' + F(3, 4) + '<i>x</i> + 6 = ' + F(1, 2) + '<i>x</i> + 1 gives D(4, 3).', 'AC = 5 on the <i>y</i>-axis. Area = ' + F(1, 2) + ' × 5 × (2 + 4) = <b>15</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A point where the line <i>y</i> = <i>kx</i> + <i>b</i> meets <i>y</i> = −<i>x</i> is called its "near point". Find the near point of <i>y</i> = −2<i>x</i> − 3.', template: '{0}', blanks: [{ kind: 'pair', answer: [-3, 3] }],
      hint: 'Solve −<i>x</i> = −2<i>x</i> − 3.', solution: ['<i>x</i> = −3, <i>y</i> = 3: <b>(−3, 3)</b>.'] },
    { id: 'w1', level: 2, think: 'compare', type: 'blanks', prompt: 'In the worked example (area of PQOB), Leo uses a different cut: he joins OP and adds △POQ and △POB. Find the area of △POB and check that his total matches.', template: '△POB = {0}', blanks: [{ answer: '2/3' }],
      hint: 'Base OB = 1, height = <i>y</i> of P = ' + F(4, 3) + '.', solution: ['△POB = ' + F(1, 2) + ' × 1 × ' + F(4, 3) + ' = <b>' + F(2, 3) + '</b>. △POQ = ' + F(1, 2) + ' × 1 × ' + F(1, 3) + ' = ' + F(1, 6) + '.', F(2, 3) + ' + ' + F(1, 6) + ' = ' + F(5, 6) + ' ✓. Two cuts, same answer: choose the one with fewer awkward numbers.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'On a map of the school field (1 unit = 10 m), the field is the rectangle 0 ≤ <i>x</i> ≤ 6, 0 ≤ <i>y</i> ≤ 8. A drone for the Sports Day photos flies along <i>y</i> = 2<i>x</i> + 1. How far does it fly above the field, to the nearest metre?', template: '{0} m', blanks: [{ answer: 78 }],
      hint: 'It enters at (0, 1) and leaves through the top edge <i>y</i> = 8.', solution: ['It leaves at (3.5, 8). Distance = √(3.5<sup>2</sup> + 7<sup>2</sup>) ≈ 7.83 units ≈ <b>78 m</b>.'] },
    { id: 'b', level: 2, exam: true, type: 'blanks', prompt: 'A is on the positive <i>y</i>-axis and B on the positive <i>x</i>-axis, with OA = 2OB. The area of △AOB is 16. Find A and B.', template: 'A = {0}, B = {1}', blanks: [{ kind: 'pair', answer: [0, 8] }, { kind: 'pair', answer: [4, 0] }],
      hint: F(1, 2) + ' × OB × 2OB = 16.', solution: ['OB<sup>2</sup> = 16, OB = 4, OA = 8: <b>A(0, 8), B(4, 0)</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Coordinates, gradients and equations of lines are in the Sec 2 syllabus; combining them with area, shortest-path and angle conditions is multi-step and tagged Sec 2 enrichment.<br><b>Common mistakes.</b> Using a negative coordinate as a length; finding only one case for an angle condition.<br><b>How this page works.</b> The opening puzzle (a herb bed between two paths) is tried first, then explored by moving one path. First attempts are not scored.<br><b>21st Century Competencies.</b> Comparing two solution methods, and measuring a drone\'s flight path on a map.',
};

const s2t25 = {
  id: 's2t25',
  title: 'Does Such a Point Exist?',
  beyond: 'Sec 2 enrichment',
  intro: '"Is there a point that makes this shape isosceles / right-angled / a parallelogram?" Such questions need a careful list of cases. For an isosceles triangle with a known side AB, either AB is one of the equal sides (two cases) or it is the base. For a parallelogram with three known corners, any of the three can be opposite the new one.',
  skills: ['Special triangles', 'Special quadrilaterals'],
  hook: {
    kicker: 'Start here',
    title: 'The bunting peg',
    story: 'For the Racial Harmony Day stage, Chloe ties a string of bunting from the top of a pole, A(0, 3), to a peg B(4, 0) in the ground (in metres). She wants a third peg M on the ground line so that the bunting makes an isosceles triangle ABM.',
    talk: [
      { who: 'chloe', mood: 'think', text: 'I\'ll put M straight under... no, wait, where exactly?' },
      { who: 'weiming', mood: 'think', text: 'Equal sides could be AM and BM, or AB and AM, or AB and BM.' },
      { who: 'arjun', mood: 'happy', text: 'So there might be more than one spot!' },
    ],
    try: {
      ask: 'How many places on the ground line (the x-axis) can M go?',
      template: '{0}', blanks: [{ answer: 4 }],
      nudge: () => 'AB = 5. Try MA = MB, AM = AB and BM = AB one at a time. M cannot be at B itself.',
    },
    explorer: {
      title: 'Slide the peg',
      intro: 'Move M along the ground. The triangle turns yellow when it is isosceles.',
      slider: { min: -4, max: 9, step: 0.125, value: 2, label: 'M at x =' },
      view: bunting,
    },
    after: 'AB = 5. AM = AB: M(−4, 0). BM = BA: M(9, 0) or M(−1, 0). MA = MB: <i>m</i><sup>2</sup> + 9 = (4 − <i>m</i>)<sup>2</sup>, M(' + F(7, 8) + ', 0). <b>4 places</b>.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'A and B are fixed. To find every point M making △ABM isosceles, which cases must you check?', options: ['AM = AB, BM = AB and MA = MB', 'Only MA = MB', 'Only AM = AB and BM = AB', 'AB = AM + BM'], answer: 0,
      hint: 'Any two of the three sides can be the equal pair.', solution: ['Each vertex can be the apex: <b>AM = AB, BM = AB, MA = MB</b>.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: 'M(' + F(7, 8) + ', 0) looks best on stage: the two strings are the same length.' },
      { who: 'leo', mood: 'teach', text: 'List the cases first, then solve each. Throw away any that land on top of another point.' },
    ],
  },
  types: [
    {
      title: 'Special triangles', icon: '🔺', idea: 'Three cases for isosceles, three for right-angled',
      master: {
        prompt: 'P is (4, 4) and Q is on the <i>x</i>-axis. △PQO is isosceles. Find every possible <i>x</i>-coordinate of Q.',
        try: { template: '{0}', blanks: [{ kind: 'set', answer: ['4√2', '−4√2', 8, 4] }], hint: 'OP = 4√2. Cases: OQ = OP, PQ = PO, QO = QP.' },
        steps: [
          { why: 'OQ = OP = 4√2.', text: 'Q(4√2, 0) or Q(−4√2, 0).' },
          { why: 'PQ = PO: Q is the mirror image of O in the vertical line <i>x</i> = 4.', text: 'Q(8, 0).' },
          { why: 'QO = QP: Q is on the perpendicular bisector of OP.', text: '<i>q</i><sup>2</sup> = (4 − <i>q</i>)<sup>2</sup> + 16 gives Q(4, 0).' },
        ],
        tip: 'Two cases use circles (equal to a known side), one uses a perpendicular bisector. Write the cases down before you calculate.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'A(−4, 0) and B(2, 0). C is on the line <i>y</i> = ' + F(1, 2) + '<i>x</i> + 2 and △ABC is right-angled. How many positions are there for C?', options: ['1', '2', '3', '4'], answer: 1,
          hint: 'The line passes through A itself! Check the right angle at A, at B and at C.', solution: ['At A: impossible, since A is on the line.', 'At B: C(2, 3).', 'At C: C on the circle with diameter AB gives C(0.8, 2.4) (the other solution is A).', '<b>2</b> positions.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'A(0, 3) and B(4, 0). M is on the <i>y</i>-axis and △ABM is isosceles. Find every possible <i>y</i>-coordinate of M.', template: '{0}', blanks: [{ kind: 'set', answer: [8, -2, -3, '-7/6'] }],
          hint: 'AB = 5. Three cases again.', solution: ['AM = AB: M(0, 8) or (0, −2).', 'BM = BA: M(0, −3).', 'MA = MB: (3 − <i>m</i>)<sup>2</sup> = 16 + <i>m</i><sup>2</sup> gives <i>m</i> = −' + F(7, 6) + '.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'The line <i>y</i> = 2<i>x</i> − 4 meets the <i>x</i>-axis at A and passes through B(<i>m</i>, 4). P is on the positive <i>x</i>-axis, and △ABP is isosceles with AB as one of the two equal sides. Find every possible <i>x</i>-coordinate of P.', template: '{0}', blanks: [{ kind: 'set', answer: [6, '2+2√5'] }],
          hint: 'A(2, 0), B(4, 4), AB = 2√5.', solution: ['AP = AB: P(2 + 2√5, 0) (the other choice, 2 − 2√5, is negative).', 'BP = BA: P is the mirror of A in <i>x</i> = 4: P(6, 0).'] },
      ],
    },
    {
      title: 'Special quadrilaterals', icon: '▱', idea: 'Each known corner can be opposite the new one',
      master: {
        prompt: 'A(0, 2), B(−1, 0) and C(3, 0). D is a point such that A, B, C, D are the corners of a parallelogram. Find all three positions of D.',
        try: { template: 'right of A: {0}; left of A: {1}; below the <i>x</i>-axis: {2}', blanks: [{ kind: 'pair', answer: [4, 2] }, { kind: 'pair', answer: [-4, 2] }, { kind: 'pair', answer: [2, -2] }], hint: 'The diagonals of a parallelogram bisect each other, so opposite corners add up to the same total.' },
        steps: [
          { why: 'D opposite B: D = A + C − B.', text: '(0 + 3 + 1, 2 + 0 − 0) = <b>(4, 2)</b>.' },
          { why: 'D opposite C: D = A + B − C.', text: '<b>(−4, 2)</b>.' },
          { why: 'D opposite A: D = B + C − A.', text: '<b>(2, −2)</b>.' },
        ],
        tip: 'Opposite corners have the same midpoint, so A + C = B + D (adding coordinates). This gives each D in one line.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Line <i>l</i><sub>1</sub>: <i>y</i> = −' + F(1, 2) + '<i>x</i> + 3 meets the <i>y</i>-axis at C. D is on the line <i>y</i> = ' + F(1, 2) + '<i>x</i> with <i>x</i> &gt; 0, and △COD has area 3. How many points P make O, C, D, P the corners of a parallelogram, and which one is in the first quadrant?', template: '{0} points; first quadrant: {1}', blanks: [{ answer: 3 }, { kind: 'pair', answer: [2, 4] }],
          hint: 'C(0, 3). Area = ' + F(1, 2) + ' × 3 × <i>x</i><sub>D</sub>.', solution: ['<i>x</i><sub>D</sub> = 2, D(2, 1).', 'P = C + D − O = (2, 4), O + D − C = (2, −2), O + C − D = (−2, 2): <b>3</b> points; <b>(2, 4)</b> is in the first quadrant.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'A(1, 1) and B(5, 1). C is on the line <i>y</i> = <i>x</i> + 2, and ABCD (in that order) is a rectangle. Find D.', template: 'D = {0}', blanks: [{ kind: 'pair', answer: [1, 7] }],
          hint: 'BC is perpendicular to AB, so C is straight above B.', solution: ['C(5, 7), so D = A + C − B = <b>(1, 7)</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, exam: true, type: 'blanks', prompt: 'Rectangle OACB has A(4, 0) and B(0, 3). F is on BC with AF = BF. Find FC.', template: 'FC = {0}', blanks: [{ answer: '7/8' }],
      hint: 'F(<i>f</i>, 3): BF = <i>f</i> and AF<sup>2</sup> = (4 − <i>f</i>)<sup>2</sup> + 9.', solution: ['<i>f</i><sup>2</sup> = (4 − <i>f</i>)<sup>2</sup> + 9 gives <i>f</i> = ' + F(25, 8) + '.', 'FC = 4 − ' + F(25, 8) + ' = <b>' + F(7, 8) + '</b>.'] },
    { id: 'w1', level: 1, think: 'check', type: 'blanks', prompt: 'In the bunting puzzle, check the answer M(' + F(7, 8) + ', 0): work out MA and MB.', template: 'MA = MB = {0}', blanks: [{ answer: '25/8' }],
      hint: 'MB = 4 − ' + F(7, 8) + '.', solution: ['MB = ' + F(25, 8) + '. MA = √((' + F(7, 8) + ')<sup>2</sup> + 9) = √(' + F(625, 64) + ') = ' + F(25, 8) + ' ✓.'] },
    { id: 'w2', level: 1, think: 'world', type: 'blanks', prompt: 'For a NAPFA shuttle-run drill, Weiming places cones at (0, 0), (6, 0) and (2, 4) on a grid of the court. He wants a fourth cone so the four make a parallelogram with (0, 0) to (6, 0) as one side and the fourth cone in the first quadrant. Where does it go?', template: '{0}', blanks: [{ kind: 'pair', answer: [8, 4] }],
      hint: 'Move (2, 4) by the same step as (0, 0) → (6, 0).', solution: ['(2 + 6, 4 + 0) = <b>(8, 4)</b>.'] },
    { id: 'b', level: 2, exam: true, type: 'blanks', prompt: 'The line <i>y</i> = −' + F(3, 4) + '<i>x</i> + <i>b</i> meets the <i>x</i>-axis at A(4, 0) and the <i>y</i>-axis at B. The line <i>y</i> = <i>kx</i> cuts △ABO into two equal areas. Find <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ answer: '3/4' }],
      hint: 'A line through O halves the triangle when it passes through the midpoint of AB.', solution: ['<i>b</i> = 3, B(0, 3). Midpoint of AB: (2, 1.5).', '<b><i>k</i> = ' + F(3, 4) + '</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> These existence questions use Sec 2 ideas (coordinates, Pythagoras, properties of parallelograms) but need systematic case analysis, so the page is tagged Sec 2 enrichment.<br><b>Common mistakes.</b> Missing a case; keeping a "solution" that lands on an existing point and makes no triangle.<br><b>How this page works.</b> The opening puzzle (pegs for stage bunting) is tried first, then explored by sliding the peg. First attempts are not scored.<br><b>21st Century Competencies.</b> Checking an answer, and planning a PE drill layout.',
};

const s2t26 = {
  id: 's2t26',
  title: 'Linear Functions in Real Life',
  intro: 'Many plans can be described by one number <i>x</i>: how many boxes go one way, how many items of one kind to buy. Write the cost or profit as a linear function of <i>x</i>, find the range of <i>x</i> allowed, then use the gradient. To make a <b>cost</b> as small as possible, a positive gradient means taking the smallest <i>x</i> and a negative one the largest; to make a <b>profit</b> as large as possible, it is the other way round.',
  skills: ['Sending supplies', 'Best profit', 'Reading graphs'],
  hook: {
    kicker: 'Start here',
    title: 'Food packs for two blocks',
    story: 'Class 2E is helping a food bank deliver packs. The North centre has 12 boxes and the South centre has 6. Block A needs 10 boxes and Block B needs 8. The delivery cost per box is: North → A $4, North → B $8, South → A $3, South → B $5.',
    talk: [
      { who: 'arjun', mood: 'think', text: 'South → A is the cheapest route, so send as many that way as possible?' },
      { who: 'aisyah', mood: 'think', text: 'But then North has to send more to B, which is the most expensive.' },
      { who: 'weiming', mood: 'happy', text: 'Let <i>x</i> be the boxes from South to A. Everything else follows from <i>x</i>.' },
    ],
    try: {
      ask: 'What is the cheapest total delivery cost?',
      template: '${0}', blanks: [{ answer: 86 }],
      nudge: () => 'South → B = 6 − <i>x</i>, North → A = 10 − <i>x</i>, North → B = 2 + <i>x</i>. Write the total cost and simplify.',
    },
    explorer: {
      title: 'Try every plan',
      intro: '<i>x</i> = boxes from South to Block A (highlighted). The other three numbers follow.',
      slider: { min: 0, max: 6, step: 1, value: 6, label: 'x' },
      view: packs,
    },
    after: 'Cost <i>y</i> = 4(10 − <i>x</i>) + 8(2 + <i>x</i>) + 3<i>x</i> + 5(6 − <i>x</i>) = 2<i>x</i> + 86, for 0 ≤ <i>x</i> ≤ 6. The gradient is positive, so take <i>x</i> = 0: <b>$86</b>. Arjun\'s "greedy" plan (<i>x</i> = 6) costs $98.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'A cost is y = 2x + 86 for 0 ≤ x ≤ 6. When is it least?', options: ['x = 0', 'x = 6', 'x = 3', 'It is the same for every x'], answer: 0,
      hint: 'The cost goes up by $2 for each extra <i>x</i>.', solution: ['Positive gradient: least at the smallest <i>x</i>, <b><i>x</i> = 0</b>.'] },
    wrap: [
      { who: 'arjun', mood: 'think', text: 'So the cheapest single route wasn\'t the answer. Good thing we checked.' },
      { who: 'leo', mood: 'teach', text: 'One variable, one formula, one range. Then the gradient tells you which end wins.' },
    ],
  },
  types: [
    {
      title: 'Sending supplies', icon: '🚚', idea: 'Express every route in x',
      master: {
        prompt: 'Store P has 100 boxes and store Q has 80. Centre A needs 70 boxes and centre B needs 110. Cost per box: P → A $3, P → B $2, Q → A $2, Q → B $4. Let <i>x</i> boxes go from P to A. Find the total cost <i>y</i> in terms of <i>x</i>, and the least cost.',
        try: { template: '<i>y</i> = {0}; least cost ${1}', blanks: [{ kind: 'expr', answer: '3x+380' }, { answer: 380 }], hint: 'P → B = 100 − <i>x</i>, Q → A = 70 − <i>x</i>, Q → B = 10 + <i>x</i>.' },
        steps: [
          { why: 'Cost of each route.', text: '<i>y</i> = 3<i>x</i> + 2(100 − <i>x</i>) + 2(70 − <i>x</i>) + 4(10 + <i>x</i>) = 3<i>x</i> + 380.' },
          { why: 'Every amount must be ≥ 0: 0 ≤ <i>x</i> ≤ 70.', text: 'Positive gradient, so <i>x</i> = 0: least cost <b>$380</b>.' },
        ],
        tip: 'Fill in a 2 × 2 table using the row and column totals. Then check that every cell is never negative: that gives the range of <i>x</i>.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'In the food-pack puzzle, the South → B cost goes up from $5 to $7 a box. What is the total cost now?', template: '${0}', blanks: [{ answer: 98 }],
          hint: 'Redo the formula with 7(6 − <i>x</i>).', solution: ['<i>y</i> = 4(10 − <i>x</i>) + 8(2 + <i>x</i>) + 3<i>x</i> + 7(6 − <i>x</i>) = 98.', 'The <i>x</i> terms cancel: every plan costs <b>$98</b>.'] },
        { id: '1b', level: 3, type: 'blanks', prompt: 'Centre C has 240 boxes and centre D has 260. All are sent to towns A and B, and A needs 100 boxes fewer than B. Cost per box: C → A $10, C → B $25, D → A $15, D → B $20. Let <i>x</i> boxes go from C to A. Find the cheapest plan.', template: '<i>x</i> = {0}, least cost ${1}', blanks: [{ answer: 200 }, { answer: 8200 }],
          hint: 'A needs 200 and B needs 300.', solution: ['C → B = 240 − <i>x</i>, D → A = 200 − <i>x</i>, D → B = 60 + <i>x</i>, with 0 ≤ <i>x</i> ≤ 200.', '<i>y</i> = 10<i>x</i> + 25(240 − <i>x</i>) + 15(200 − <i>x</i>) + 20(60 + <i>x</i>) = 10 200 − 10<i>x</i>.', 'Negative gradient: <b><i>x</i> = 200</b>, cost <b>$8200</b>.'] },
      ],
    },
    {
      title: 'Best profit', icon: '💰', idea: 'Profit formula + a limit on x',
      master: {
        prompt: 'The Enterprise Club buys 50 cartons of drinks for Sports Day. Juice costs $51 a carton and sells for $61; isotonic drinks cost $36 and sell for $43. Let <i>x</i> be the cartons of juice. The club can spend at most $2100. Find the profit <i>W</i> in terms of <i>x</i>, and the greatest profit.',
        try: { template: '<i>W</i> = {0}; greatest profit ${1}', blanks: [{ kind: 'expr', answer: '3x+350' }, { answer: 410 }], hint: 'Profit per carton: juice $10, isotonic $7. Budget: 51<i>x</i> + 36(50 − <i>x</i>) ≤ 2100.' },
        steps: [
          { why: 'Profit.', text: '<i>W</i> = 10<i>x</i> + 7(50 − <i>x</i>) = 3<i>x</i> + 350.' },
          { why: 'Budget.', text: '15<i>x</i> + 1800 ≤ 2100, so <i>x</i> ≤ 20.' },
          { why: 'Positive gradient: largest <i>x</i>.', text: '<i>x</i> = 20: <i>W</i> = <b>$410</b> (20 juice, 30 isotonic).' },
        ],
        tip: 'The constraint (budget, space, a ratio) sets the range of <i>x</i>. The best value is always at one end of that range.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'A class stall at the Food Fair will sell 200 snacks: curry puffs (profit $0.50 each) and kueh (profit $0.80 each). There can be at most 3 times as many kueh as curry puffs. What is the greatest profit?', template: '${0}', blanks: [{ answer: 145 }],
          hint: 'Let <i>x</i> curry puffs: profit = 0.5<i>x</i> + 0.8(200 − <i>x</i>), and 200 − <i>x</i> ≤ 3<i>x</i>.', solution: ['Profit = 160 − 0.3<i>x</i>, with <i>x</i> ≥ 50.', 'Negative gradient: <i>x</i> = 50 gives <b>$145</b> (50 curry puffs, 150 kueh).'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'A town council charges $2 per unit of water for the first 40 units in a month and $3 per unit above 40. A household pays $116. How many units did it use?', template: '{0} units', blanks: [{ answer: 52 }],
          hint: 'The first 40 units cost $80.', solution: ['80 + 3(<i>u</i> − 40) = 116 gives <b><i>u</i> = 52</b>.'] },
      ],
    },
    {
      title: 'Reading graphs', icon: '📈', idea: 'Each straight piece is a constant speed',
      master: {
        prompt: 'Weiming walks from home to a park 1500 m away at 50 m/min. 6 minutes later Aisyah cycles from the same home along the same route at 200 m/min; at the park she turns straight back at the same speed. When do they meet for the second time?',
        try: { template: '{0} minutes after Weiming sets off', blanks: [{ answer: 16.8 }], hint: 'Aisyah reaches the park at 6 + 7.5 = 13.5 min. On her way back, her distance from home is 1500 − 200(<i>t</i> − 13.5).' },
        steps: [
          { why: 'First meeting (Aisyah overtakes).', text: '50<i>t</i> = 200(<i>t</i> − 6) gives <i>t</i> = 8.' },
          { why: 'Second meeting (Aisyah coming back).', text: '1500 − 200(<i>t</i> − 13.5) = 50<i>t</i> gives 250<i>t</i> = 4200, <b><i>t</i> = 16.8</b>.' },
        ],
        tip: 'Write each person\'s distance from home as a line for each stage of the journey. Meetings are where the lines cross.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'Chloe walks 0.6 km from home to a bookshop in 6 min, browses for 12 min, then walks 1.2 km further to a park in 12 min. How far from home is she 23 minutes after leaving?', template: '{0} km', blanks: [{ answer: 1.1 }],
          hint: 'She leaves the bookshop at 18 min, walking at 0.1 km/min.', solution: ['0.6 + 0.1 × 5 = <b>1.1 km</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 1, think: 'compare', type: 'blanks', prompt: 'Phone plan A costs $20 a month plus $0.05 per minute of calls. Plan B costs $35 a month with unlimited calls. For how many minutes of calls <i>m</i> is plan A cheaper?', template: '{0}', blanks: [{ kind: 'ineq', answer: 'm<300' }],
      hint: '20 + 0.05<i>m</i> &lt; 35.', solution: ['0.05<i>m</i> &lt; 15, so <b><i>m</i> &lt; 300</b>. Compare your own usage before you choose.'] },
    { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'Class 2E (36 students) plans an outing. Each student chooses the Science Centre ($8) or the zoo ($20). The class committee agrees that at least twice as many should go to the Science Centre as to the zoo. What is the most that can go to the zoo, and what would the total cost be?', template: '{0} students, cost ${1}', blanks: [{ answer: 12 }, { answer: 432 }],
      hint: '<i>s</i> + <i>z</i> = 36 and <i>s</i> ≥ 2<i>z</i>.', solution: ['36 − <i>z</i> ≥ 2<i>z</i> gives <i>z</i> ≤ 12.', 'Cost = 24 × 8 + 12 × 20 = <b>$432</b>. Agreeing on a fair rule first makes the maths easy.'] },
    { id: 'a', level: 2, exam: true, type: 'mcq', prompt: 'A profit is <i>W</i> = 160 − 0.3<i>x</i> with 50 ≤ <i>x</i> ≤ 200. What is the greatest profit?', options: ['$145', '$100', '$160', '$115'], answer: 0,
      hint: 'Negative gradient: smallest <i>x</i>.', solution: ['<i>x</i> = 50: 160 − 15 = <b>$145</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Linear functions and their graphs in real-world contexts are in the Sec 2 syllabus. The optimisation steps (finding the range of <i>x</i>, then choosing an end point) stretch the routine work.<br><b>Common mistakes.</b> Forgetting the range of <i>x</i>; choosing the cheapest single route instead of comparing whole plans.<br><b>How this page works.</b> The opening puzzle (delivering food packs) is tried first, then explored by changing the plan. First attempts are not scored.<br><b>21st Century Competencies.</b> Comparing options as a consumer, and making a fair group decision.',
};

const s2M8 = {
  id: 's2M8',
  title: 'Method: Put Geometry on a Grid',
  beyond: 'Sec 2 enrichment',
  intro: 'When a figure has right angles (squares, rectangles), place it on a coordinate grid. Midpoints are averages, lengths come from Pythagoras, and two lines are perpendicular when their gradients multiply to −1. No clever construction needed.',
  skills: ['Midpoints and lengths', 'Gradients and right angles'],
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>Set up a grid.</b> Put a right-angled corner at the origin and the sides along the axes. Then: midpoint of (<i>a</i>, <i>b</i>) and (<i>c</i>, <i>d</i>) = (' + F('<i>a</i> + <i>c</i>', 2) + ', ' + F('<i>b</i> + <i>d</i>', 2) + '); distance = √(Δ<i>x</i><sup>2</sup> + Δ<i>y</i><sup>2</sup>); crossing points come from solving two line equations.' },
  types: [
    {
      label: 'Model 1', title: 'Midpoints and lengths', icon: '📍', idea: 'Average the coordinates',
      master: {
        prompt: 'Square ABCD has side 2√2. E and F are the midpoints of AB and BC. G and H are the midpoints of EC and FD. Find GH.',
        try: { template: 'GH = {0}', blanks: [{ answer: 1 }], hint: 'Let <i>s</i> = 2√2. Put B(0, 0), A(0, <i>s</i>), C(<i>s</i>, 0), D(<i>s</i>, <i>s</i>).' },
        steps: [
          { why: 'E(0, ' + F('<i>s</i>', 2) + ') and F(' + F('<i>s</i>', 2) + ', 0).', text: 'G = midpoint of EC = (' + F('<i>s</i>', 2) + ', ' + F('<i>s</i>', 4) + '); H = midpoint of FD = (' + F('3<i>s</i>', 4) + ', ' + F('<i>s</i>', 2) + ').' },
          { why: 'Distance.', text: 'GH = √((' + F('<i>s</i>', 4) + ')<sup>2</sup> + (' + F('<i>s</i>', 4) + ')<sup>2</sup>) = ' + F('√2', 4) + '<i>s</i> = <b>1</b>.' },
        ],
        tip: 'Keep the side as a letter until the end: the working stays tidy and you see that GH is always ' + F('√2', 4) + ' of the side.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'Square ABCD has side 4. E is on AB and F is on CD with EF ∥ BC. G is on EF with GF = 1. M and N are the midpoints of GD and EC. Find MN.', template: 'MN = {0}', blanks: [{ answer: 2.5 }],
          hint: 'B(0, 0), C(4, 0), A(0, 4), D(4, 4). Let E(0, <i>e</i>), F(4, <i>e</i>), G(3, <i>e</i>).', solution: ['M(3.5, ' + F('<i>e</i> + 4', 2) + '), N(2, ' + F('<i>e</i>', 2) + ').', 'MN = √(1.5<sup>2</sup> + 2<sup>2</sup>) = <b>2.5</b>, whatever <i>e</i> is.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Squares of side 6, 4 and 2 sit side by side on a line, left to right. P, Q, R are their top-right corners. Find the area of △PQR.', template: '{0}', blanks: [{ answer: 2 }],
          hint: 'P(6, 6), Q(10, 4), R(12, 2).', solution: ['Area = ' + F(1, 2) + '|6(4 − 2) + 10(2 − 6) + 12(6 − 4)| = ' + F(1, 2) + '|12 − 40 + 24| = <b>2</b>. (So P, Q, R are <i>not</i> in a straight line.)'] },
      ],
    },
    {
      label: 'Model 2', title: 'Gradients and right angles', icon: '⊥', idea: 'Perpendicular: gradients multiply to −1',
      master: {
        prompt: 'In square ABCD with side 4, E is the midpoint of AB and F is on BC with BF = AE. DE meets AF at G. Find ∠DGF and CG.',
        try: { template: '∠DGF = {0}°, CG = {1}', blanks: [{ answer: 90 }, { answer: 4 }], hint: 'A(0, 0), B(4, 0), C(4, 4), D(0, 4), E(2, 0), F(4, 2).' },
        steps: [
          { why: 'DE: <i>y</i> = −2<i>x</i> + 4; AF: <i>y</i> = ' + F(1, 2) + '<i>x</i>.', text: 'Gradients −2 × ' + F(1, 2) + ' = −1, so <b>∠DGF = 90°</b>.' },
          { why: 'Solve the two equations.', text: 'G(1.6, 0.8). CG = √(2.4<sup>2</sup> + 3.2<sup>2</sup>) = <b>4</b>.' },
        ],
        tip: 'CG equals the side of the square: a surprise that coordinates reveal at once. (So G lies on the circle with centre C through B and D.)',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Parallelogram OABC has OC = 4, CA ⊥ OC and ∠COA = 60°. Find the length of OB.', template: 'OB = {0}', blanks: [{ kind: 'exact', answer: '4sqrt7' }],
          hint: 'O(0, 0), C(4, 0), A(4, 4√3). B = A + C − O.', solution: ['B(8, 4√3). OB = √(64 + 48) = √112 = <b>4√7</b>.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'In the same parallelogram, P starts at O and moves along ray OC at 2 units/s; at the same time Q starts at A and moves along AO towards O at 1 unit/s. After how many seconds is PQ ⊥ OA?', template: '<i>t</i> = {0}', blanks: [{ answer: 4 }],
          hint: 'OA = 8, so OQ = 8 − <i>t</i>. A right angle at Q in △OPQ with ∠O = 60° means OP = 2OQ.', solution: ['2<i>t</i> = 2(8 − <i>t</i>) gives <b><i>t</i> = 4</b>. Coordinates confirm it: P(8, 0), Q(2, 2√3), and (Q − P)·(1, √3) = −6 + 6 = 0.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 1, think: 'compare', type: 'blanks', prompt: 'For the worked example in Model 1, Chloe puts B at the origin but Arjun puts A at the origin. Will they get the same length GH? Type yes or no.', template: '{0}', blanks: [{ kind: 'text', answer: ['yes', 'y'] }],
      hint: 'Does moving the grid change any length in the figure?', solution: ['<b>Yes.</b> Moving or turning the grid does not change the figure; only the coordinates change. Choose the origin that makes the numbers easiest.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'The school hall is a 30 m × 20 m rectangle. The stage is at the midpoint of one 20 m wall. How far is it in a straight line to a fire exit at a far corner, to 1 decimal place?', template: '{0} m', blanks: [{ answer: 31.6 }],
      hint: 'Put the stage at (0, 10); the far corners are (30, 0) and (30, 20).', solution: ['√(30<sup>2</sup> + 10<sup>2</sup>) = 10√10 ≈ <b>31.6 m</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Coordinates, gradient and length of a line segment are Sec 2 topics; using them to solve geometry problems is enrichment.<br><b>Common mistakes.</b> Placing the origin awkwardly so every point has messy coordinates; forgetting that perpendicular gradients multiply to −1.<br><b>21st Century Competencies.</b> Comparing set-ups, and measuring a real space.',
};

export default { s2t24, s2t25, s2t26, s2M8 };
