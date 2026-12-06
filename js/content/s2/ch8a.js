// S2 Chapter 8 · Linear functions — topics 21 (lines and equations), 22 (lines and inequalities), 23 (moving lines). Original content, Singapore context.
import { frac } from '../../format.js';
import { lineGraph, money } from '../../explorer.js';
import { plane } from './plane.js';

const F = (a, b) => frac(a, b);
const r2 = v => Math.round(v * 100) / 100;
const sgn = v => (v < 0 ? '− ' + r2(-v) : '+ ' + r2(v));

// s2t21 type 2 explorer: y = −|x + 1| + 2 and the level line y = a.
function veeLevel(a) {
  const f = x => -Math.abs(x + 1) + 2;
  const n = a > 2 ? 0 : a === 2 ? 1 : 2;
  return {
    svg: plane({ xr: [-5, 3], yr: [-4, 4], lines: [{ f, color: '#3a7bd5', label: 'y = −|x + 1| + 2', at: 0.4, dy: -4 }, { f: () => a, color: '#d6453a', dash: true, label: `y = ${a}`.replace('-', '−'), at: -4.8, dy: -6 }],
      pts: n === 2 ? [[-1 - (2 - a), a, '', '#3dbb6b'], [-1 + (2 - a), a, '', '#3dbb6b']] : n === 1 ? [[-1, 2, '', '#3dbb6b']] : [], label: `V-shaped graph with its top at (−1, 2) and the line y = ${a}`, maxw: 340 }),
    readout: `−|<i>x</i> + 1| + 2 = ${String(a).replace('-', '−')} has <b>${n} solution${n === 1 ? '' : 's'}</b>`,
    note: a === 2 ? 'The level line just touches the top of the V.' : a > 2 ? 'The line is above the highest point of the graph, so it never meets it.' : '',
  };
}

// s2t22 type 2 explorer: y = min{−x + 3, 2x + 1}.
function minView(x) {
  const f1 = t => -t + 3, f2 = t => 2 * t + 1, m = t => Math.min(f1(t), f2(t));
  return {
    svg: plane({ xr: [-3, 4], yr: [-4, 5], lines: [{ f: f1, color: '#f0a35d', dash: true, label: 'y = −x + 3', at: 3.5, dx: -40, dy: 34 }, { f: f2, color: '#9aa3b5', dash: true, label: 'y = 2x + 1', at: 1.4, dx: 10, dy: 4 }, { f: m, color: '#3a7bd5', width: 4 }],
      pts: [[x, m(x), `(${r2(x)}, ${r2(m(x))})`.replace(/-/g, '−'), '#d6453a', 8, 18], [2 / 3, 7 / 3, '', '#3dbb6b']], label: `The lower of two lines, with the point at x = ${x}`, maxw: 340 }),
    readout: `min{${r2(f1(x))}, ${r2(f2(x))}} = <b>${r2(m(x))}</b>`.replace(/-/g, '−'),
    note: Math.abs(x - 2 / 3) < 0.2 ? 'Near x = ⅔ the two lines meet: that corner is the highest point of the blue graph.' : '',
  };
}

// s2t23 hook explorer: y = 2x − 3 moved h units right and 1 unit up.
function slide(h) {
  const f0 = x => 2 * x - 3, f1 = x => 2 * (x - h) - 3 + 1, c = -3 - 2 * h + 1;
  return {
    svg: plane({ xr: [-2, 7], yr: [-6, 5], lines: [{ f: f0, color: '#9aa3b5', dash: true, label: 'y = 2x − 3', at: 3.4, dx: -86, dy: -2 }, { f: f1, color: '#d6453a', label: 'new laser', at: 4.6 + h / 3, dx: 8, dy: 10 }],
      pts: [[1, -1, 'P', '#9aa3b5', -16, 4], [1 + h, 0, "P′", '#d6453a', 8, 16]], label: `The line y = 2x − 3 moved ${h} right and 1 up`, maxw: 340 }),
    readout: `New line: <b>y = 2x ${sgn(c)}</b>`,
    note: h === 3 ? 'This is the move in the puzzle: y-intercept −8.' : '',
  };
}

const s2t21 = {
  id: 's2t21',
  title: 'Lines and Equations',
  beyond: 'Sec 2 enrichment',
  intro: 'Every solution of a linear equation in <i>x</i> and <i>y</i> is a point on a straight line. So solving two equations together means finding where two lines meet, and an equation such as <i>kx</i> + <i>b</i> = 0 asks where a line crosses the <i>x</i>-axis. Graphs with |<i>x</i>| are made of two straight pieces joined at a corner.',
  skills: ['Where two lines meet', 'V-shaped graphs'],
  hook: {
    kicker: 'Start here',
    title: 'Who saves more?',
    story: 'Aisyah has $20 in her savings tin and adds $5 every week. Leo already has $50 but only adds $2 a week. Both are saving for the same pair of running shoes for NAPFA training.',
    talk: [
      { who: 'leo', mood: 'happy', text: 'I\'m $30 ahead. I\'ll always have more.' },
      { who: 'aisyah', mood: 'think', text: 'But I catch up by $3 every week...' },
      { who: 'weiming', mood: 'think', text: 'If we draw both savings as lines, the answer is where they cross.' },
    ],
    try: {
      ask: 'After how many weeks will they have the same amount?',
      template: '{0} weeks', blanks: [{ answer: 10 }],
      nudge: () => 'Aisyah gains $3 a week on Leo, and she has to make up $30.',
    },
    explorer: {
      title: 'Watch the gap close',
      intro: 'Drag along the graph or use the slider to change the week.',
      slider: { min: 0, max: 14, step: 1, value: 4, label: 'Week' },
      view: w => ({
        svg: lineGraph({ x: w, xMax: 14, yMax: 100, xStep: 2, yStep: 20, xLabel: 'Week', yLabel: 'Savings', label: 'Savings of Aisyah and Leo week by week',
          lines: [{ f: t => 20 + 5 * t, color: '#3a7bd5', label: 'Aisyah: y = 5x + 20' }, { f: t => 50 + 2 * t, color: '#f08a5d', label: 'Leo: y = 2x + 50' }] }),
        readout: `Week ${w}: Aisyah ${money(20 + 5 * w)}, Leo ${money(50 + 2 * w)}`,
        note: w === 10 ? 'The lines meet at (10, 70): the solution of y = 5x + 20 and y = 2x + 50.' : '',
      }),
    },
    after: 'Solve 5<i>x</i> + 20 = 2<i>x</i> + 50: 3<i>x</i> = 30, so <b><i>x</i> = 10</b>, when both have $70. The meeting point (10, 70) of the two lines <i>is</i> the solution of the pair of equations.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'The lines y = 2x + b and y = ax − 3 meet at P(−2, −5). What is the solution of the two equations?', options: ['x = −2, y = −5', 'x = −5, y = −2', 'x = 2, y = 5', 'You need a and b first'], answer: 0,
      hint: 'The meeting point lies on both lines.', solution: ['The meeting point satisfies both equations, so the solution is <b><i>x</i> = −2, <i>y</i> = −5</b>, without finding <i>a</i> or <i>b</i>.'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: 'Week 10, and from week 11 I\'m ahead.' },
      { who: 'leo', mood: 'think', text: 'Fair. A head start isn\'t everything.' },
      { who: 'chloe', mood: 'teach', text: 'Solve the equations, or read the crossing point: same answer, two views.' },
    ],
  },
  types: [
    {
      title: 'Where two lines meet', icon: '✖️', idea: 'The meeting point solves both',
      master: {
        prompt: 'The lines <i>y</i> = 2<i>x</i> + <i>b</i> and <i>y</i> = <i>ax</i> − 3 meet at P(−2, −5). Find <i>a</i> and <i>b</i>.',
        try: { template: '<i>a</i> = {0}, <i>b</i> = {1}', blanks: [{ answer: 1, signed: true }, { answer: -1, signed: true }], hint: 'Put <i>x</i> = −2, <i>y</i> = −5 into each equation.' },
        steps: [
          { why: 'P is on the first line.', text: '−5 = 2(−2) + <i>b</i>, so <b><i>b</i> = −1</b>.' },
          { why: 'P is on the second line.', text: '−5 = −2<i>a</i> − 3, so <b><i>a</i> = 1</b>.' },
        ],
        tip: 'A point on a line makes its equation true. Substituting a known point is the quickest way to find a missing number.',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'The lines <i>y</i> = <i>kx</i> + <i>b</i> and <i>y</i> = <i>mx</i> + <i>n</i> meet at P(2, 4). What is the solution of <i>kx</i> − <i>y</i> + <i>b</i> = 0 and <i>mx</i> − <i>y</i> + <i>n</i> = 0?', options: ['x = 2, y = 4', 'x = 4, y = 2', 'x = −2, y = 4', 'x = 2, y = −4'], answer: 0,
          hint: 'Rearrange: <i>kx</i> − <i>y</i> + <i>b</i> = 0 is just <i>y</i> = <i>kx</i> + <i>b</i>.', solution: ['They are the same two lines, so the solution is their meeting point: <b><i>x</i> = 2, <i>y</i> = 4</b>.'] },
        { id: '1b', level: 1, type: 'blanks', prompt: 'Find where the lines <i>y</i> = 3<i>x</i> − 1 and <i>y</i> = −<i>x</i> + 7 meet.', template: '{0}', blanks: [{ kind: 'pair', answer: [2, 5] }],
          hint: 'Set 3<i>x</i> − 1 = −<i>x</i> + 7.', solution: ['4<i>x</i> = 8, <i>x</i> = 2, <i>y</i> = 5: <b>(2, 5)</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'The equations 6<i>x</i> + 3<i>y</i> = 1 and 2<i>kx</i> − <i>y</i> = −' + F(1, 3) + ' have infinitely many solutions. Find <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ answer: -1, signed: true }],
          hint: 'Infinitely many solutions means the two equations give the same line.', solution: ['First line: <i>y</i> = −2<i>x</i> + ' + F(1, 3) + '. Second: <i>y</i> = 2<i>kx</i> + ' + F(1, 3) + '.', 'Same line: 2<i>k</i> = −2, so <b><i>k</i> = −1</b>.'] },
      ],
    },
    {
      title: 'V-shaped graphs', icon: '✔️', idea: 'Find the corner first',
      master: {
        prompt: 'Look at <i>y</i> = −|<i>x</i> + 1| + 2. (1) How many solutions does −|<i>x</i> + 1| + 2 = 0 have? (2) For which values of <i>a</i> does −|<i>x</i> + 1| + 2 = <i>a</i> have no solution?',
        try: { template: '(1) {0} solutions (2) {1}', blanks: [{ answer: 2 }, { kind: 'ineq', answer: 'a>2' }], hint: 'The graph is an upside-down V with its top at (−1, 2).' },
        steps: [
          { why: '|<i>x</i> + 1| is smallest (0) at <i>x</i> = −1.', text: 'The top corner is (−1, 2); the graph opens downwards with slopes 1 and −1.' },
          { why: 'The level line <i>y</i> = 0 is below the top.', text: 'It cuts both arms: <b>2 solutions</b> (<i>x</i> = 1 and <i>x</i> = −3).' },
          { why: 'The highest value of <i>y</i> is 2.', text: 'A level line above it misses the graph: no solution when <b><i>a</i> &gt; 2</b>.' },
        ],
        tip: 'Corner first: find the highest or lowest point and which way the V opens. Then count where a horizontal line <i>y</i> = <i>a</i> meets it.',
      },
      explorer: {
        title: 'Raise the level line',
        intro: 'Slide the red line <i>y</i> = <i>a</i> up and down and count the meeting points.',
        slider: { min: -2, max: 4, step: 0.5, value: 0, label: 'a' },
        view: veeLevel,
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Solve |<i>x</i> − 3| + 1 = 2.', template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: [2, 4] }],
          hint: '|<i>x</i> − 3| = 1.', solution: ['<i>x</i> − 3 = 1 or −1, so <b><i>x</i> = 4 or 2</b>. On the graph of <i>y</i> = |<i>x</i> − 3| + 1, these are where <i>y</i> = 2.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'For <i>y</i> = |<i>x</i> − 1| + 1, find <i>y</i> when <i>x</i> = −10, and find every <i>x</i> that gives <i>y</i> = 2026.', template: '<i>y</i> = {0}; <i>x</i> = {1}', blanks: [{ answer: 12 }, { kind: 'set', answer: [2026, -2024] }],
          hint: '|<i>x</i> − 1| = 2025 has two solutions.', solution: ['<i>x</i> = −10: |−11| + 1 = <b>12</b>.', '|<i>x</i> − 1| = 2025: <b><i>x</i> = 2026 or −2024</b>.'] },
        { id: '2c', level: 3, type: 'mcq', prompt: 'The graphs of <i>y</i> = |<i>x</i> − 1| (for −1 ≤ <i>x</i> ≤ 2) and <i>y</i> = ' + F(1, 2) + '<i>x</i> + <i>m</i> meet at exactly two points. What is the range of <i>m</i>?', options: ['0 &lt; m ≤ ' + F(5, 2), 'm = −' + F(1, 2), '−' + F(1, 2) + ' &lt; m ≤ 0', '−' + F(1, 2) + ' ≤ m ≤ ' + F(5, 2)], answer: 2,
          hint: 'The piece runs from (−1, 2) down to (1, 0) and up to (2, 1). Slide the line up from the corner.', solution: ['Through the corner (1, 0): <i>m</i> = −' + F(1, 2) + ', only one point.', 'Through the right end (2, 1): <i>m</i> = 0, still two points. Higher, the line misses the right arm.', 'So <b>−' + F(1, 2) + ' &lt; <i>m</i> ≤ 0</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'mcq', prompt: 'A line passes through A(−1, 1) and B(2, 2). What are the solutions of <i>y</i> = |<i>x</i>| together with this line?', options: ['(−1, 1) and (2, 2)', '(2, 2) only', '(−1, 1) only', '(1, 1) and (2, 2)'], answer: 0,
      hint: 'Both A and B are on the graph of <i>y</i> = |<i>x</i>| already.', solution: ['|−1| = 1 and |2| = 2, so A and B lie on both graphs. A straight line meets a V at most twice: <b>(−1, 1) and (2, 2)</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'blanks', prompt: 'Wei Ming says, "Two straight lines always meet, so 2<i>x</i> − <i>y</i> = 3 and 4<i>x</i> − 2<i>y</i> = −6 must have exactly one solution." How many solutions do they really have?', template: '{0}', blanks: [{ answer: 0 }],
      hint: 'Write both as <i>y</i> = ... and compare the gradients.', solution: ['<i>y</i> = 2<i>x</i> − 3 and <i>y</i> = 2<i>x</i> + 3: same gradient, different <i>y</i>-intercepts. The lines are parallel, so there are <b>0</b> solutions.'] },
    { id: 'w2', level: 1, think: 'world', type: 'blanks', prompt: 'On the park connector, Chloe is 300 m ahead of Arjun and jogs at 60 m per minute. Arjun cycles after her at 160 m per minute. Write both distances as lines and find when Arjun catches up.', template: 'after {0} minutes', blanks: [{ answer: 3 }],
      hint: 'Chloe: <i>y</i> = 60<i>t</i> + 300. Arjun: <i>y</i> = 160<i>t</i>.', solution: ['160<i>t</i> = 60<i>t</i> + 300 gives <b><i>t</i> = 3</b>, 480 m from Arjun\'s start.'] },
    { id: 'b', level: 2, exam: true, type: 'mcq', prompt: 'Point P(<i>x</i>, <i>y</i>) is on the line <i>y</i> = −' + F(3, 4) + '<i>x</i> + 4, and also satisfies 5<i>x</i> − 6<i>y</i> = 33. Where is P?', options: ['First quadrant', 'Second quadrant', 'Third quadrant', 'Fourth quadrant'], answer: 3,
      hint: 'Substitute the first equation into the second.', solution: ['5<i>x</i> − 6(−' + F(3, 4) + '<i>x</i> + 4) = 33 gives 9.5<i>x</i> = 57, <i>x</i> = 6, <i>y</i> = −0.5.', 'P(6, −0.5) is in the <b>fourth quadrant</b>.'] },
    { id: 'c', level: 3, exam: true, type: 'blanks', prompt: 'The equations 2<i>x</i> + <i>ay</i> = 5 and 3<i>x</i> + 6<i>y</i> = 7 have no solution. Find <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ answer: 4 }],
      hint: 'No solution means parallel lines: the coefficients of <i>x</i> and <i>y</i> are in the same ratio.', solution: [F(2, 3) + ' = ' + F('<i>a</i>', 6) + ', so <b><i>a</i> = 4</b>. Check: ' + F(5, 7) + ' ≠ ' + F(2, 3) + ', so the lines are not the same.'] },
  ],
  adult: '<b>Syllabus link.</b> Solving a pair of linear equations by graphs is in the Sec 2 syllabus; graphs involving |<i>x</i>| go beyond it, so the page is tagged Sec 2 enrichment.<br><b>Common mistakes.</b> Thinking two lines always meet (parallel lines never do); forgetting that |<i>x</i>| = <i>k</i> has two solutions.<br><b>How this page works.</b> The opening puzzle (two savings plans) is tried first, then explored on a live graph. First attempts are not scored.<br><b>21st Century Competencies.</b> Finding a flaw in an argument, and modelling a real chase with two lines.',
};

const s2t22 = {
  id: 's2t22',
  title: 'Lines and Inequalities',
  beyond: 'Sec 2 enrichment',
  intro: 'An inequality such as <i>kx</i> + <i>b</i> &gt; 0 asks: for which <i>x</i> is the line above the <i>x</i>-axis? And <i>kx</i> + <i>b</i> &gt; <i>mx</i> + <i>n</i> asks: where is one line above the other? Find the crossing points, then read off the side you want.',
  skills: ['Above or below a line', 'The lower of two lines'],
  hook: {
    kicker: 'Start here',
    title: 'Which print shop?',
    story: 'Arjun needs to print flyers for the Robotics Club open house. Shop A charges a $3 set-up fee plus $0.10 per page. Shop B has no set-up fee but charges $0.25 per page.',
    talk: [
      { who: 'arjun', mood: 'think', text: 'Shop B looks cheaper, no set-up fee.' },
      { who: 'chloe', mood: 'think', text: 'Only for small jobs. Shop A\'s pages are cheaper.' },
      { who: 'weiming', mood: 'happy', text: 'So there\'s a point where Shop A starts winning.' },
    ],
    try: {
      ask: 'What is the smallest number of pages for which Shop A is cheaper?',
      template: '{0} pages', blanks: [{ answer: 21 }],
      nudge: () => 'Solve 3 + 0.10<i>p</i> &lt; 0.25<i>p</i>. Careful: at exactly the break-even number they cost the same.',
    },
    explorer: {
      title: 'Compare the two shops',
      intro: 'Drag along the graph or use the slider to change the number of pages.',
      slider: { min: 0, max: 40, step: 1, value: 10, label: 'Pages' },
      view: p => ({
        svg: lineGraph({ x: p, xMax: 40, yMax: 12, xStep: 5, yStep: 2, xLabel: 'Number of pages', yLabel: 'Cost', label: 'Printing cost at two shops',
          lines: [{ f: t => 3 + 0.1 * t, color: '#3a7bd5', label: 'Shop A: y = 0.1x + 3' }, { f: t => 0.25 * t, color: '#f08a5d', label: 'Shop B: y = 0.25x' }] }),
        readout: `${p} pages: A ${money(3 + 0.1 * p)}, B ${money(0.25 * p)}: ${p > 20 ? '<b>A is cheaper</b>' : p === 20 ? '<b>same cost</b>' : '<b>B is cheaper</b>'}`,
      }),
    },
    after: '3 + 0.1<i>p</i> &lt; 0.25<i>p</i> gives 0.15<i>p</i> &gt; 3, so <i>p</i> &gt; 20. Shop A is cheaper from <b>21 pages</b>: that is where its line is <i>below</i> Shop B\'s.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'A line y = kx + b is above the x-axis exactly when x < 3. Which is true?', options: ['The line falls and crosses the x-axis at (3, 0)', 'The line rises and crosses the x-axis at (3, 0)', 'The line crosses the y-axis at (0, 3)', 'The line is horizontal'], answer: 0,
      hint: 'Above the axis on the left, below on the right.', solution: ['It is above the axis to the left of 3 and below to the right, so it <b>falls and crosses at (3, 0)</b>.'] },
    wrap: [
      { who: 'arjun', mood: 'happy', text: 'We need 60 flyers, so Shop A it is: $9 instead of $15.' },
      { who: 'chloe', mood: 'teach', text: 'Find where the lines cross, then pick the side you want.' },
    ],
  },
  types: [
    {
      title: 'Above or below a line', icon: '↕️', idea: 'Crossing points split the number line',
      master: {
        prompt: 'The lines <i>y</i> = −<i>x</i> + <i>m</i> and <i>y</i> = <i>nx</i> + 4<i>n</i> (which rises) meet where <i>x</i> = −2. Solve −<i>x</i> + <i>m</i> &gt; <i>nx</i> + 4<i>n</i> &gt; 0.',
        try: { template: '{0}', blanks: [{ kind: 'ineq', answer: '-4<x<-2' }], hint: '<i>nx</i> + 4<i>n</i> = <i>n</i>(<i>x</i> + 4) is zero at <i>x</i> = −4.' },
        steps: [
          { why: '<i>nx</i> + 4<i>n</i> &gt; 0: the rising line is above the <i>x</i>-axis.', text: 'It crosses at <i>x</i> = −4, so <i>x</i> &gt; −4.' },
          { why: '−<i>x</i> + <i>m</i> &gt; <i>nx</i> + 4<i>n</i>: the falling line is above the rising one.', text: 'That is to the left of the crossing: <i>x</i> &lt; −2.' },
          { why: 'Both together:', text: '<b>−4 &lt; <i>x</i> &lt; −2</b>.' },
        ],
        tip: 'Each inequality is a question about which graph is higher. Mark every crossing point on the <i>x</i>-axis and test each side.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'The lines <i>y</i> = <i>x</i> + <i>b</i> and <i>y</i> = <i>kx</i> − 4<i>k</i> (which falls) meet where <i>x</i> = 2. Which whole number solves <i>x</i> + <i>b</i> &gt; <i>kx</i> − 4<i>k</i> &gt; 0?', options: ['0', '1', '2', '3'], answer: 3,
          hint: '<i>kx</i> − 4<i>k</i> = <i>k</i>(<i>x</i> − 4), and <i>k</i> &lt; 0.', solution: ['<i>k</i>(<i>x</i> − 4) &gt; 0 with <i>k</i> &lt; 0 gives <i>x</i> &lt; 4.', 'The rising line is above the falling one for <i>x</i> &gt; 2.', '2 &lt; <i>x</i> &lt; 4, so <b>3</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'The line <i>y</i> = <i>kx</i> + <i>b</i> passes through A(−1, 3) and B(4, −1). Solve −' + F(1, 4) + '<i>x</i> &lt; <i>kx</i> + <i>b</i> ≤ 3.', template: '{0}', blanks: [{ kind: 'ineq', answer: '-1<=x<4' }],
          hint: '<i>y</i> = −' + F(1, 4) + '<i>x</i> also passes through B.', solution: ['The line falls, so <i>kx</i> + <i>b</i> ≤ 3 when <i>x</i> ≥ −1.', '<i>y</i> = −' + F(1, 4) + '<i>x</i> passes through B(4, −1) too; the line AB is above it to the left of B: <i>x</i> &lt; 4.', '<b>−1 ≤ <i>x</i> &lt; 4</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'The lines <i>y</i> = <i>kx</i> + 1 (<i>k</i> &lt; 0) and <i>y</i> = <i>mx</i> (<i>m</i> &gt; 0) meet at (0.5, 0.5<i>m</i>). Solve <i>mx</i> − 2 &lt; <i>kx</i> + 1 &lt; <i>mx</i>.', template: '{0}', blanks: [{ kind: 'ineq', answer: '0.5<x<1.5' }],
          hint: 'From the meeting point, 0.5<i>k</i> + 1 = 0.5<i>m</i>, so <i>k</i> = <i>m</i> − 2.', solution: ['<i>kx</i> + 1 &lt; <i>mx</i>: right of the crossing, <i>x</i> &gt; 0.5.', '<i>mx</i> − 2 &lt; (<i>m</i> − 2)<i>x</i> + 1 simplifies to 2<i>x</i> &lt; 3, <i>x</i> &lt; 1.5.', '<b>0.5 &lt; <i>x</i> &lt; 1.5</b>.'] },
      ],
    },
    {
      title: 'The lower of two lines', icon: '⛰️', idea: 'The highest point is the crossing',
      master: {
        prompt: 'min{<i>a</i>, <i>b</i>} means the smaller of <i>a</i> and <i>b</i>. Find the largest value of <i>y</i> = min{−<i>x</i> + 3, 2<i>x</i> + 1}.',
        try: { template: '{0}', blanks: [{ answer: '7/3' }], hint: 'The graph follows whichever line is lower. Where is it highest?' },
        steps: [
          { why: 'Left of the crossing, 2<i>x</i> + 1 is lower (and rising); right of it, −<i>x</i> + 3 is lower (and falling).', text: 'So the graph rises, then falls: its top is the crossing point.' },
          { why: '−<i>x</i> + 3 = 2<i>x</i> + 1.', text: '<i>x</i> = ' + F(2, 3) + ', <i>y</i> = <b>' + F(7, 3) + '</b>.' },
        ],
        tip: 'Draw both lines and trace the lower one. A rising line and a falling line make a "tent" whose peak is where they cross.',
      },
      explorer: {
        title: 'Trace the lower line',
        intro: 'Move along the <i>x</i>-axis. The blue graph always follows the lower of the two dashed lines.',
        slider: { min: -2, max: 3.5, step: 0.25, value: -1, label: 'x' },
        view: minView,
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Find the largest value of <i>y</i> = min{<i>x</i> + 5, −2<i>x</i> + 11}.', template: '{0}', blanks: [{ answer: 7 }],
          hint: 'Find where the lines cross.', solution: ['<i>x</i> + 5 = −2<i>x</i> + 11 gives <i>x</i> = 2, so the largest value is <b>7</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'For which <i>x</i> is min{2<i>x</i>, 6 − <i>x</i>} ≥ 2?', template: '{0}', blanks: [{ kind: 'ineq', answer: '1<=x<=4' }],
          hint: 'The smaller one is at least 2 only if both are.', solution: ['2<i>x</i> ≥ 2 and 6 − <i>x</i> ≥ 2: <b>1 ≤ <i>x</i> ≤ 4</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'The line <i>y</i><sub>1</sub> = <i>x</i> + 4 meets the graph of <i>y</i><sub>2</sub> = 2|<i>x</i>| + 2 at two points. For which <i>x</i> is <i>y</i><sub>1</sub> &gt; <i>y</i><sub>2</sub>?', template: '{0}', blanks: [{ kind: 'ineq', answer: '-2/3<x<2' }],
          hint: 'Split into <i>x</i> ≥ 0 and <i>x</i> &lt; 0.', solution: ['<i>x</i> ≥ 0: <i>x</i> + 4 &gt; 2<i>x</i> + 2 gives <i>x</i> &lt; 2.', '<i>x</i> &lt; 0: <i>x</i> + 4 &gt; −2<i>x</i> + 2 gives <i>x</i> &gt; −' + F(2, 3) + '.', '<b>−' + F(2, 3) + ' &lt; <i>x</i> &lt; 2</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A line crosses the <i>x</i>-axis at (3, 0) and the <i>y</i>-axis at (0, 2). For which <i>x</i> is the line below the <i>x</i>-axis?', template: '{0}', blanks: [{ kind: 'ineq', answer: 'x>3' }],
      hint: 'The line falls from (0, 2) to (3, 0).', solution: ['It falls, so it is below the axis to the right of the crossing: <b><i>x</i> &gt; 3</b>.'] },
    { id: 'w1', level: 1, think: 'error', type: 'blanks', prompt: 'Chloe solves 3 − 2<i>x</i> &gt; 7 and writes <i>x</i> &gt; −2. Check with <i>x</i> = 0, then give the correct answer.', template: '{0}', blanks: [{ kind: 'ineq', answer: 'x<-2' }],
      hint: 'Dividing both sides by −2 flips the sign.', solution: ['<i>x</i> = 0 gives 3 &gt; 7, false, so <i>x</i> &gt; −2 cannot be right.', '−2<i>x</i> &gt; 4, divide by −2 and flip: <b><i>x</i> &lt; −2</b>. On a graph: <i>y</i> = 3 − 2<i>x</i> falls, so it is above 7 on the left.'] },
    { id: 'w2', level: 1, think: 'world', type: 'blanks', prompt: 'Leo has $15 for bubble tea for his group. Each cup costs $3.50 and he wants at least $1 left for the bus. What is the greatest number of cups he can buy?', template: '{0} cups', blanks: [{ answer: 4 }],
      hint: '15 − 3.5<i>n</i> ≥ 1.', solution: ['3.5<i>n</i> ≤ 14, so <i>n</i> ≤ 4: <b>4 cups</b>, with exactly $1 left.'] },
    { id: 'b', level: 2, exam: true, type: 'mcq', prompt: 'For which <i>x</i> is the line <i>y</i> = 2<i>x</i> − 4 between the lines <i>y</i> = −2 and <i>y</i> = 2 (that is, −2 &lt; 2<i>x</i> − 4 &lt; 2)?', options: ['1 &lt; x &lt; 3', '−1 &lt; x &lt; 3', '0 &lt; x &lt; 2', '2 &lt; x &lt; 6'], answer: 0,
      hint: 'Add 4, then divide by 2.', solution: ['2 &lt; 2<i>x</i> &lt; 6, so <b>1 &lt; <i>x</i> &lt; 3</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Solving linear inequalities is in the Sec 2 syllabus; reading them from graphs, and the min{ } function, go further, so the page is tagged Sec 2 enrichment.<br><b>Common mistakes.</b> Not flipping the sign when dividing by a negative number; including the break-even point when the question says "cheaper".<br><b>How this page works.</b> The opening puzzle (two print shops) is tried first, then explored on a live graph. First attempts are not scored.<br><b>21st Century Competencies.</b> Spotting and correcting an error by testing a value, and budgeting for a group outing.',
};

const s2t23 = {
  id: 's2t23',
  title: 'Moving Lines',
  beyond: 'Sec 2 enrichment',
  intro: 'A line can be slid (translated), flipped (reflected) or turned (rotated). Sliding keeps the gradient: moving right by <i>h</i> replaces <i>x</i> with (<i>x</i> − <i>h</i>), and moving up by <i>k</i> adds <i>k</i>. Flipping in the <i>y</i>-axis replaces <i>x</i> with −<i>x</i>; flipping in the <i>x</i>-axis replaces <i>y</i> with −<i>y</i>. For a turn, follow one point and find the new gradient.',
  skills: ['Translations', 'Reflections', 'Rotations'],
  hook: {
    kicker: 'Start here',
    title: 'The laser in the game',
    story: 'Weiming is coding a laser-dodging game for the Infocomm Club. The laser beam runs along the line <i>y</i> = 2<i>x</i> − 3. For level 2 he moves the beam 3 units to the right and then 1 unit up.',
    talk: [
      { who: 'weiming', mood: 'think', text: 'Moving right by 3... so I add 3? <i>y</i> = 2<i>x</i>?' },
      { who: 'aisyah', mood: 'think', text: 'Hmm, a line moved right should go <i>down</i> at the <i>y</i>-axis, not up.' },
      { who: 'leo', mood: 'teach', text: 'Track one point and see where it lands.' },
    ],
    try: {
      ask: 'What is the y-intercept of the new laser line?',
      template: '{0}', blanks: [{ answer: -8, signed: true }],
      nudge: () => 'Take the point (1, −1) on the line. After the move it is at (4, 0). The gradient is still 2.',
    },
    explorer: {
      title: 'Slide the laser',
      intro: 'Move the beam to the right, then 1 unit up. Watch P(1, −1) move to P′.',
      slider: { min: 0, max: 5, step: 1, value: 3, label: 'Right by' },
      view: slide,
    },
    after: 'Moving right by 3 replaces <i>x</i> with <i>x</i> − 3, and moving up 1 adds 1: <i>y</i> = 2(<i>x</i> − 3) − 3 + 1 = <b>2<i>x</i> − 8</b>. "Right subtract, up add."',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'The line y = 3x + 1 is moved 2 units up. What is its new equation?', options: ['y = 3x + 3', 'y = 5x + 1', 'y = 3x − 1', 'y = 3(x + 2) + 1'], answer: 0,
      hint: 'Up adds to <i>y</i>; the gradient stays the same.', solution: ['<b><i>y</i> = 3<i>x</i> + 3</b>.'] },
    wrap: [
      { who: 'weiming', mood: 'happy', text: '<i>y</i> = 2<i>x</i> − 8. The beam is in the right place now.' },
      { who: 'aisyah', mood: 'teach', text: 'When in doubt, move one point and keep the gradient.' },
    ],
  },
  types: [
    {
      title: 'Translations', icon: '➡️', idea: 'Right: x − h; up: + k',
      master: {
        prompt: 'The line <i>y</i> = −2<i>x</i> + 5 is moved 2 units left and then 3 units down. Find the new equation.',
        try: { template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '-2x-2' }], hint: 'Left 2: replace <i>x</i> with <i>x</i> + 2. Down 3: subtract 3.' },
        steps: [
          { why: 'Left by 2.', text: '<i>y</i> = −2(<i>x</i> + 2) + 5 = −2<i>x</i> + 1.' },
          { why: 'Down by 3.', text: '<i>y</i> = <b>−2<i>x</i> − 2</b>.' },
        ],
        tip: 'Check with a point: (0, 5) moves to (−2, 2), and −2(−2) − 2 = 2 ✓.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'The line <i>y</i> = 2<i>x</i> is moved up by <i>m</i> units (<i>m</i> &gt; 0). Where could the new line meet <i>y</i> = <i>x</i> + 3?', options: ['(0, 2)', '(3, 6)', '(1, −4)', '(2, 5)'], answer: 3,
          hint: 'The meeting point must be on <i>y</i> = <i>x</i> + 3, and <i>m</i> must be positive.', solution: ['2<i>x</i> + <i>m</i> = <i>x</i> + 3 gives <i>x</i> = 3 − <i>m</i> &lt; 3.', '(0, 2) and (1, −4) are not on <i>y</i> = <i>x</i> + 3; (3, 6) needs <i>m</i> = 0. <b>(2, 5)</b> works with <i>m</i> = 1.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Parallelogram OABC has O(0, 0), A(3, 2) and C(4, 0). The line <i>y</i> = 4<i>x</i> − 1 is moved <i>m</i> units right so that it cuts the parallelogram into two equal areas. Find <i>m</i>.', template: '<i>m</i> = {0}', blanks: [{ answer: 3 }],
          hint: 'A line halves a parallelogram\'s area exactly when it passes through the centre. B = (7, 2).', solution: ['The centre is the midpoint of OB: (3.5, 1).', '1 = 4(3.5 − <i>m</i>) − 1 gives 3.5 − <i>m</i> = 0.5, so <b><i>m</i> = 3</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'A line is moved 5 units down and then 2 units left, giving <i>y</i> = 4<i>x</i> − 6. What was the original line?', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '4x-9' }],
          hint: 'Undo the moves: 2 right, then 5 up.', solution: ['Right 2: <i>y</i> = 4(<i>x</i> − 2) − 6 = 4<i>x</i> − 14. Up 5: <b><i>y</i> = 4<i>x</i> − 9</b>.'] },
      ],
    },
    {
      title: 'Reflections', icon: '🪞', idea: 'Flip the sign of x or y',
      master: {
        prompt: 'The line <i>y</i> = ' + F(3, 4) + '<i>x</i> + 6 meets the <i>x</i>- and <i>y</i>-axes at A and B. A line through B meets the <i>x</i>-axis at C and cuts △ABO into two equal areas. Find the reflection of line BC in the <i>y</i>-axis.',
        try: { template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '-3x/2+6' }], hint: 'A(−8, 0), B(0, 6). Equal areas means C is the midpoint of AO.' },
        steps: [
          { why: 'C is the midpoint of AO.', text: 'C(−4, 0), so BC has gradient ' + F(6, 4) + ' = ' + F(3, 2) + ': <i>y</i> = ' + F(3, 2) + '<i>x</i> + 6.' },
          { why: 'Reflect in the <i>y</i>-axis: replace <i>x</i> with −<i>x</i>.', text: '<b><i>y</i> = −' + F(3, 2) + '<i>x</i> + 6</b>.' },
        ],
        tip: 'Reflect <i>y</i> = <i>kx</i> + <i>b</i>: in the <i>y</i>-axis → <i>y</i> = −<i>kx</i> + <i>b</i>; in the <i>x</i>-axis → <i>y</i> = −<i>kx</i> − <i>b</i>; in the line <i>y</i> = <i>x</i> → swap <i>x</i> and <i>y</i>.',
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: 'The line <i>y</i> = <i>kx</i> + 2 is reflected in the <i>x</i>-axis, and the image passes through (−2, 2). What is <i>k</i>?', options: ['−2', '2', '1', '−1'], answer: 1,
          hint: 'The image is <i>y</i> = −<i>kx</i> − 2.', solution: ['2 = −<i>k</i>(−2) − 2 gives <b><i>k</i> = 2</b>.'] },
        { id: '2b', level: 1, type: 'blanks', prompt: 'The line <i>y</i> = <i>kx</i> + 4 passes through A(−2, 2). It is reflected in the <i>y</i>-axis to give line <i>l</i>. Find <i>l</i>.', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '-x+4' }],
          hint: 'First find <i>k</i>.', solution: ['2 = −2<i>k</i> + 4, so <i>k</i> = 1: <i>y</i> = <i>x</i> + 4.', 'Reflected: <b><i>y</i> = −<i>x</i> + 4</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'Reflect the line <i>y</i> = −2<i>x</i> − 4 in the line <i>y</i> = <i>x</i>.', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '-x/2-2' }],
          hint: 'Swap <i>x</i> and <i>y</i>, then make <i>y</i> the subject.', solution: ['<i>x</i> = −2<i>y</i> − 4, so <b><i>y</i> = −' + F(1, 2) + '<i>x</i> − 2</b>.'] },
      ],
    },
    {
      title: 'Rotations', icon: '🔄', idea: 'Turn the gradient, keep the centre',
      master: {
        prompt: 'The line <i>y</i> = ' + F(1, 2) + '<i>x</i> + 2 meets the <i>x</i>-axis at A. It is turned 45° anticlockwise about A. Find the new line.',
        try: { template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '3x+12' }], hint: 'A(−4, 0) and B(0, 2). Turn AB a quarter turn about B to make a K-shape, and find a point on the new line.' },
        steps: [
          { why: 'K-shape: turn A(−4, 0) a quarter turn about B(0, 2) to get D(−2, 6). △ABD is isosceles right-angled at B, so ∠BAD = 45°.', text: 'The new line passes through A(−4, 0) and D(−2, 6).' },
          { why: 'Gradient ' + F(6, 2) + ' = 3, through A.', text: '<b><i>y</i> = 3<i>x</i> + 12</b>.' },
        ],
        tip: 'Turning by 90° about a point: the new gradient is −1 ÷ the old one. Turning by 45°: build an isosceles right triangle on the line (a K-shape) to find a second point.',
      },
      practice: [
        { id: '3a', level: 1, type: 'mcq', prompt: 'The line <i>y</i> = <i>x</i> − 1 is turned 90° anticlockwise about A(1, 0). What is the new line?', options: ['y = x + 1', 'y = −x + 1', 'y = −x − 1', 'y = −x'], answer: 1,
          hint: 'The new gradient is −1 and the line still passes through A.', solution: ['Gradient −1 through (1, 0): <b><i>y</i> = −<i>x</i> + 1</b>.'] },
        { id: '3b', level: 2, type: 'mcq', prompt: 'The line <i>y</i> = −<i>x</i> + 6 passes through A(1, <i>a</i>). It is turned 90° clockwise about A to give line <i>l</i>. B(<i>m</i>, <i>n</i>) is on <i>l</i> with <i>m</i> &gt; 1. Which could <i>n</i> be?', options: ['−2', '0', '5', '6'], answer: 3,
          hint: 'A(1, 5); <i>l</i> has gradient 1.', solution: ['<i>l</i>: <i>y</i> = <i>x</i> + 4. With <i>m</i> &gt; 1, <i>n</i> = <i>m</i> + 4 &gt; 5, so <b>6</b>.'] },
        { id: '3c', level: 3, type: 'blanks', prompt: 'The line <i>y</i> = 2<i>x</i> + 1 meets the axes at A and B. It is turned 45° clockwise about A to give line <i>l</i>. The line through B perpendicular to AB meets <i>l</i> at C. Find C.', template: 'C = {0}', blanks: [{ kind: 'pair', answer: [1, '1/2'] }],
          hint: 'A(−' + F(1, 2) + ', 0), B(0, 1). Turn A a quarter turn about B.', solution: ['△ABC is isosceles right-angled at B, so C is A turned a quarter turn about B: from B, A is ' + F(1, 2) + ' left and 1 down, so C is 1 right and ' + F(1, 2) + ' down.', '<b>C(1, ' + F(1, 2) + ')</b>, and <i>l</i> is <i>y</i> = ' + F(1, 3) + '<i>x</i> + ' + F(1, 6) + '.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, exam: true, type: 'mcq', prompt: 'A(−3, 1) and B(−1, 1). The line <i>y</i> = <i>x</i> is moved up <i>d</i> units so that it meets segment AB. What is the range of <i>d</i>?', options: ['−3 ≤ d ≤ −1', '1 ≤ d ≤ 3', '−4 ≤ d ≤ −2', '2 ≤ d ≤ 4'], answer: 3,
      hint: 'Find <i>d</i> when the moved line passes through A, and through B.', solution: ['Through A: 1 = −3 + <i>d</i>, <i>d</i> = 4. Through B: 1 = −1 + <i>d</i>, <i>d</i> = 2.', '<b>2 ≤ <i>d</i> ≤ 4</b>.'] },
    { id: 'w1', level: 1, think: 'error', type: 'blanks', prompt: 'Leo moves <i>y</i> = 2<i>x</i> + 1 three units to the right and writes <i>y</i> = 2<i>x</i> + 4. Find the correct line.', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '2x-5' }],
      hint: 'Follow the point (0, 1): it moves to (3, 1).', solution: ['<i>y</i> = 2(<i>x</i> − 3) + 1 = <b>2<i>x</i> − 5</b>. Leo\'s line passes through (0, 4), which is the old line moved <i>up</i> 3 (or left 1.5).'] },
    { id: 'w2', level: 2, think: 'check', type: 'blanks', prompt: 'Reflect <i>y</i> = 3<i>x</i> − 2 in the <i>y</i>-axis. Check your answer: the point (1, 1) is on the original line, so its mirror image (−1, 1) must be on the new one.', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '-3x-2' }],
      hint: 'Replace <i>x</i> with −<i>x</i>.', solution: ['<b><i>y</i> = −3<i>x</i> − 2</b>. Check: −3(−1) − 2 = 1 ✓.'] },
    { id: 'b', level: 2, type: 'mcq', prompt: 'The line <i>y</i> = 2<i>x</i> + <i>b</i> is reflected in the <i>y</i>-axis, and the image passes through (−1, 4). What is <i>b</i>?', options: ['3', '2', '4', '6'], answer: 1,
      hint: 'The image is <i>y</i> = −2<i>x</i> + <i>b</i>.', solution: ['4 = 2 + <i>b</i>, so <b><i>b</i> = 2</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Gradient and <i>y</i>-intercept of <i>y</i> = <i>mx</i> + <i>c</i> are in the Sec 2 syllabus; moving lines by translations, reflections and rotations goes further and is tagged Sec 2 enrichment.<br><b>Common mistakes.</b> Adding <i>h</i> when moving right (it is <i>x</i> − <i>h</i>); changing the gradient when translating.<br><b>How this page works.</b> The opening puzzle (a laser in a student-made game) is tried first, then explored by sliding the line. First attempts are not scored.<br><b>21st Century Competencies.</b> Diagnosing an error, and checking an answer with a test point.',
};

export default { s2t21, s2t22, s2t23 };
