// S3 Chapter 3 · Inverse Proportion Graphs — topic 10 (curves meet straight lines). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { plane } from './draw.js';

const X = '<i>x</i>', K = '<i>k</i>', N = '<i>n</i>';
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;

const s3t10 = {
  id: 's3t10',
  title: 'Curves Meet Straight Lines',
  intro: 'A hyperbola and a straight line can meet in two points, touch, or miss each other. The meeting points split the <i>x</i>-axis into pieces, and on each piece one graph is above the other. Use this to solve inequalities and to find when a curve reaches a shape.',
  skills: ['Which graph is higher?', 'Does the curve reach the shape?'],
  hook: {
    kicker: 'Start here',
    title: 'Coach or tickets?',
    story: 'Sec 3 classes are visiting the Science Centre. The level can hire a coach for <b>$360</b>, shared equally, or everyone can take public transport, which works out at about <b>$15</b> each with the entry discount lost. Aisyah wants to know when the coach is cheaper per person.',
    talk: [
      { who: 'aisyah', mood: 'think', text: 'If only 10 people go, the coach is $36 each. Way more.' },
      { who: 'weiming', mood: 'happy', text: 'But with 40 people it\'s $9 each.' },
      { who: 'chloe', mood: 'think', text: 'So there\'s a number of people where they swap over.' },
    ],
    try: { ask: 'What is the smallest number of people for which the coach costs less than $15 each?', template: '{0} people', blanks: [{ answer: 25 }],
      nudge: v => { const p = Math.round(num(v[0])); if (!(p >= 1)) return 'Type a number of people.'; return `${p} people: $360 ÷ ${p} = $${(360 / p).toFixed(2)} each. ` + (360 / p < 15 ? 'Cheaper. Is it the smallest such number?' : 'Not less than $15 yet.'); } },
    explorer: {
      title: 'Count the class',
      intro: 'The curve is the coach cost per person; the line is $15. Slide the number of people.',
      slider: { min: 10, max: 44, step: 1, value: 18, label: 'People', unit: '' },
      view: p => ({
        svg: plane({ x0: -4, x1: 48, y0: -3, y1: 40, sx: 8, sy: 7, xt: 10, yt: 10, xName: 'n', yName: '$', curves: [{ f: x => 360 / x, from: 9, to: 46, color: '#4b4fc9' }], lines: [{ y: 15, color: '#ff6b5b', text: '$15' }], pts: [{ x: p, y: 360 / p, color: 360 / p < 15 ? '#3dbb6b' : '#ff6b5b', label: '$' + r2(360 / p), d: 'ne' }, { x: 24, y: 15, label: '(24, 15)', d: 'sw' }], grid: false, drag: { min: 10, max: 44 }, maxw: 420, label: 'Coach cost per person against number of people, with the $15 line' }),
        readout: `${p} people: coach $${r2(360 / p)} each, ${360 / p < 15 ? '<b>cheaper</b>' : 360 / p === 15 ? '<b>the same</b>' : '<b>dearer</b>'} than $15.`,
        note: p === 24 ? 'The graphs meet here: 360 ÷ 24 = 15.' : '',
      }),
    },
    build: {
      head: 'Now find the meeting point',
      intro: 'Solve [[f:360/n]] = 15 to find where the curve meets the line.',
      rows: [{ label: N + ' = ', answer: '24', show: '24' }],
      after: 'The graphs meet at ' + N + ' = 24. To the right of it the curve is <b>below</b> the line, so the coach is cheaper for ' + N + ' &gt; 24, that is from <b>25 people</b>. The meeting point splits the axis; the picture tells you which piece you want.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'The coach company offers a bigger coach for $420. From how many people is it cheaper than $15 each?', template: '{0} people', blanks: [{ answer: 29 }],
      hint: 'Solve [[f:420/n]] = 15 first.', solution: ['[[f:420/n]] = 15 at ' + N + ' = 28. Cheaper for ' + N + ' &gt; 28: from <b>29 people</b>.'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: '38 have signed up, so the coach it is. I\'ll ask the teacher if the savings can pay for the two classmates who can\'t afford it.' },
      { who: 'leo', mood: 'teach', text: 'Find where the graphs meet, then read off which is higher. <b>Type 1</b> does this when the line slopes too.' },
    ],
  },
  types: [
    {
      title: 'Which graph is higher?', icon: '📶', idea: 'Cut at the meeting points',
      master: {
        prompt: 'The graphs of <i>y</i> = [[f:k/x]] and <i>y</i> = <i>ax</i> + <i>b</i> meet at A(1, ' + N + '²) and B(' + N + ', −2), with ' + N + ' ≠ 0. Solve [[f:k/x]] ≥ <i>ax</i> + <i>b</i>.',
        try: { ask: 'Have a go first.', template: X + ' ≤ {0} or 0 &lt; ' + X + ' ≤ {1}', blanks: [{ answer: -2, signed: true, label: 'left part' }, { answer: 1, label: 'right part' }], hint: 'Both points are on the hyperbola, so 1 × ' + N + '² = ' + N + ' × (−2).' },
        steps: [
          { why: 'Both points have <i>xy</i> = ' + K + '.', text: N + '² = −2' + N + ', so ' + N + ' = −2 and ' + K + ' = 4. A(1, 4), B(−2, −2); the line is <i>y</i> = 2' + X + ' + 2.' },
          { why: 'Cut the <i>x</i>-axis at −2, 0 and 1, and read each piece from the picture.', text: '', art: () => plane({ x0: -5, x1: 4, y0: -6, y1: 7, s: 24, xt: 1, yt: 1, curves: [{ f: x => 4 / x, color: '#4b4fc9' }, { f: x => 2 * x + 2, color: '#ff6b5b' }], lines: [{ x: -2, color: '#c9cde6' }, { x: 1, color: '#c9cde6' }], pts: [{ x: 1, y: 4, label: 'A(1, 4)', d: 'e' }, { x: -2, y: -2, label: 'B(−2, −2)', d: 'w' }], maxw: 300, label: 'The hyperbola y = 4/x and the line y = 2x + 2 meeting at A and B' }) },
          { why: 'The hyperbola is on or above the line left of B, and between the <i>y</i>-axis and A.', text: '<b>' + X + ' ≤ −2 or 0 &lt; ' + X + ' ≤ 1</b> (never ' + X + ' = 0).' },
        ],
        tip: 'Steps: (1) find the meeting points; (2) draw vertical lines through them, plus the <i>y</i>-axis, where the hyperbola breaks; (3) in each piece, see which graph is higher. Never include ' + X + ' = 0.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: '<i>y</i>₁ = <i>k</i>₁' + X + ' (<i>k</i>₁ &lt; 0) and <i>y</i>₂ = [[f:k₂/x]] (<i>k</i>₂ &lt; 0) meet at A and B, and A has ' + X + '-coordinate −1. When is <i>y</i>₁ &lt; <i>y</i>₂?', options: [X + ' &lt; −1 or ' + X + ' &gt; 1', X + ' &lt; −1 or 0 &lt; ' + X + ' &lt; 1', '−1 &lt; ' + X + ' &lt; 0 or ' + X + ' &gt; 1', '−1 &lt; ' + X + ' &lt; 0 or 0 &lt; ' + X + ' &lt; 1'], answer: 2,
          hint: 'Both graphs are symmetric about O, so B has ' + X + ' = 1. Sketch a falling line through O and a hyperbola in II and IV.', solution: ['The line is below the hyperbola just right of −1 (e.g. at ' + X + ' = −[[f:1/2]]) and beyond 1.', '<b>−1 &lt; ' + X + ' &lt; 0 or ' + X + ' &gt; 1</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: '<i>y</i> = [[f:k/x]] and <i>y</i> = <i>ax</i> + <i>b</i> meet at A(−1, <i>m</i>) and B(2, 1). Solve [[f:k/x]] &gt; <i>ax</i> + <i>b</i>.', template: X + ' &lt; {0} or 0 &lt; ' + X + ' &lt; {1}', blanks: [{ answer: -1, signed: true, label: 'left part' }, { answer: 2, label: 'right part' }],
          hint: K + ' = 2 × 1. Find <i>m</i>, then sketch.', solution: [K + ' = 2, <i>m</i> = −2; the line is <i>y</i> = ' + X + ' − 1.', 'The hyperbola is above the line for <b>' + X + ' &lt; −1 or 0 &lt; ' + X + ' &lt; 2</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'For every ' + X + ' ≤ −1, the value of <i>y</i> = [[f:m/x]] (<i>m</i> ≠ 0) is greater than the value of <i>y</i> = 2' + X + ' − 1. What is the largest whole number <i>m</i> can be?', template: '<i>m</i> = {0}', blanks: [{ answer: 2 }],
          hint: 'Multiply by ' + X + ' (negative!): <i>m</i> &lt; 2' + X + '² − ' + X + ' for every ' + X + ' ≤ −1.', solution: ['2' + X + '² − ' + X + ' gets bigger as ' + X + ' moves left from −1, so its smallest value on ' + X + ' ≤ −1 is 3, at ' + X + ' = −1.', 'We need <i>m</i> &lt; 3 (and <i>m</i> ≠ 0). Largest whole number: <b>2</b>.'] },
      ],
    },
    {
      title: 'Does the curve reach the shape?', icon: '🎯', idea: 'Check corners and touching',
      master: {
        prompt: 'Through C(1, 2), lines parallel to the axes meet the line <i>y</i> = −' + X + ' + 6 at A and B. The curve <i>y</i> = [[f:k/x]] (' + X + ' &gt; 0) has at least one point in common with triangle ABC. Find the range of ' + K + '.',
        try: { ask: 'Have a go first. Use the explorer if you like.', template: '{0}', blanks: [{ kind: 'ineq', answer: '2<=k<=9' }], hint: 'The smallest ' + K + ' passes through the corner nearest O. The biggest touches the slanted side.' },
        steps: [
          { why: 'Find the corners.', text: 'A(4, 2) (same height as C), B(1, 5) (directly above C).' },
          { why: 'Smallest ' + K + ': the curve just reaches the nearest corner C.', text: K + ' = 1 × 2 = 2.' },
          { why: 'Biggest ' + K + ': the curve just touches side AB. On AB, ' + X + '<i>y</i> = ' + X + '(6 − ' + X + ') is biggest at ' + X + ' = 3 (which lies between 1 and 4).', text: K + ' = 3 × 3 = 9.' },
          { why: 'Every ' + K + ' between gives a curve crossing the triangle.', text: '<b>2 ≤ ' + K + ' ≤ 9</b>.' },
        ],
        tip: 'Along any shape, ' + K + ' = <i>xy</i> changes smoothly, so the curve meets the shape exactly when ' + K + ' is between the smallest and biggest <i>xy</i> on it. Check the corners, and on a slanted side check whether <i>xy</i> has a top inside it.',
      },
      explorer: {
        title: 'Slide k',
        intro: 'Watch the curve sweep across the triangle.',
        slider: { min: 1, max: 11, step: 0.5, value: 4, label: 'Value of k', unit: '' },
        view: k => {
          const hit = k >= 2 && k <= 9;
          return {
            svg: plane({ x0: -0.6, x1: 7, y0: -0.6, y1: 7, s: 36, xt: 1, yt: 1, polys: [{ pts: [[1, 2], [4, 2], [1, 5]], fill: hit ? '#d7f5df' : '#eef1ff', stroke: '#1f2a44' }], curves: [{ f: x => -x + 6, color: '#9aa3c7', dash: true }, { f: x => k / x, from: 0.15, to: 7, color: hit ? '#3dbb6b' : '#ff6b5b' }], pts: [{ x: 1, y: 2, label: 'C', d: 'sw' }, { x: 4, y: 2, label: 'A', d: 'se' }, { x: 1, y: 5, label: 'B', d: 'nw' }], maxw: 300, label: `The curve y = ${k}/x and triangle ABC` }),
            readout: `<i>k</i> = ${k}: the curve ${hit ? '<b>meets</b>' : '<b>misses</b>'} the triangle.`,
            note: k === 2 ? 'Just through the corner C.' : k === 9 ? 'Just touching AB at (3, 3).' : k === 5 ? 'Through the corner B (1 × 5 = 5).' : k === 8 ? 'Through the corner A (4 × 2 = 8).' : '',
          };
        },
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'A(1, 4) and B(4, 1) are given. The curve <i>y</i> = [[f:k/x]] (' + K + ' &gt; 0) meets segment AB at two points. Find the range of ' + K + '.', template: '{0}', blanks: [{ kind: 'ineq', answer: '4<=k<25/4' }],
          hint: 'AB is part of <i>y</i> = 5 − ' + X + '. Look at ' + X + '(5 − ' + X + ') for 1 ≤ ' + X + ' ≤ 4.', solution: ['On AB, <i>xy</i> = ' + X + '(5 − ' + X + '): 4 at both ends, up to [[f:25/4]] at ' + X + ' = 2.5.', 'Each ' + K + ' from 4 up to (not including) [[f:25/4]] is reached twice; [[f:25/4]] only once (touching).', '<b>4 ≤ ' + K + ' &lt; [[f:25/4]]</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'The line <i>y</i> = −' + X + ' + 2 touches <i>y</i> = [[f:1/x]] at exactly one point. For which <i>b</i> does <i>y</i> = −' + X + ' + <i>b</i> meet <i>y</i> = [[f:1/x]] at two points?', template: '<i>b</i> &lt; {0} or <i>b</i> &gt; {1}', blanks: [{ answer: -2, signed: true, label: 'left part' }, { answer: 2, label: 'right part' }],
          hint: '[[f:1/x]] = −' + X + ' + <i>b</i> gives ' + X + '² − <i>bx</i> + 1 = 0. When are there two roots?', solution: ['Δ = <i>b</i>² − 4 &gt; 0.', '<b><i>b</i> &lt; −2 or <i>b</i> &gt; 2</b>. (The line can slide down to touch the branch in quadrant III too.)'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'Triangle ABC has A(−6, 2), B(−4, 4) and C(−4, 2). How many whole numbers ' + K + ' make <i>y</i> = [[f:k/x]] (' + X + ' &lt; 0) meet a side of the triangle?', template: '{0}', blanks: [{ answer: 9 }],
          hint: 'Find the smallest and biggest <i>xy</i> on the triangle.', solution: ['Corners: C gives −8, A gives −12, B gives −16. On AB (<i>y</i> = ' + X + ' + 8), <i>xy</i> = ' + X + '(' + X + ' + 8) runs between −12 and −16 with no turning point inside.', 'So ' + K + ' runs from −16 to −8: <b>9</b> whole numbers.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'A(3, 2) is on <i>y</i> = [[f:k/x]]. When ' + X + ' &gt; −3, what values can <i>y</i> take?', options: ['<i>y</i> &gt; −2', '<i>y</i> &lt; −2', '<i>y</i> &gt; −2 and <i>y</i> ≠ 0', '<i>y</i> &lt; −2 or <i>y</i> &gt; 0'], answer: 3,
      hint: K + ' = 6. Look at −3 &lt; ' + X + ' &lt; 0 and ' + X + ' &gt; 0 separately.', solution: ['−3 &lt; ' + X + ' &lt; 0: <i>y</i> &lt; −2. ' + X + ' &gt; 0: <i>y</i> &gt; 0.', '<b><i>y</i> &lt; −2 or <i>y</i> &gt; 0</b>.'] },
    { id: 'b', level: 2, type: 'mcq', prompt: 'A rectangle has corners (2, 1), (6, 1), (6, 2) and (2, 2). The curve <i>y</i> = [[f:k/x]] (' + X + ' &gt; 0) sweeps across the plane. Which value of ' + K + ' would make the curve <b>miss</b> the rectangle?', options: ['4', '√10', '2.2', '1'], answer: 3,
      hint: 'Find the smallest and biggest <i>xy</i> at the corners.', solution: ['<i>xy</i> runs from 2 (at (2, 1)) to 12 (at (6, 2)).', '4, √10 ≈ 3.16 and 2.2 are inside [2, 12]; <b>1</b> is not.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: '<i>y</i> = <i>kx</i> + <i>b</i> and <i>y</i> = [[f:m/x]] meet at A(−1, −2) and B(2, <i>n</i>). When is <i>kx</i> + <i>b</i> &gt; [[f:m/x]]?', options: [X + ' &gt; 2', X + ' &lt; −1', '−1 &lt; ' + X + ' &lt; 2', '−1 &lt; ' + X + ' &lt; 0 or ' + X + ' &gt; 2'], answer: 3,
      hint: '<i>m</i> = 2, so <i>n</i> = 1. The line is <i>y</i> = ' + X + ' − 1.', solution: ['Line above hyperbola: just right of −1 (until the break at 0), and beyond 2.', '<b>−1 &lt; ' + X + ' &lt; 0 or ' + X + ' &gt; 2</b>.'] },
    { id: 'w1', level: 2, think: 'compare', type: 'mcq', prompt: 'To solve [[f:6/x]] &gt; ' + X + ' + 1, Chloe sketches both graphs. Arjun multiplies both sides by ' + X + ' and gets ' + X + '² + ' + X + ' − 6 &lt; 0, so −3 &lt; ' + X + ' &lt; 2. Which statements are true? Choose all that apply.', options: ['Arjun\'s answer is wrong: when ' + X + ' &lt; 0, multiplying by ' + X + ' flips the inequality.', 'Done correctly, both methods give ' + X + ' &lt; −3 or 0 &lt; ' + X + ' &lt; 2.', 'Chloe\'s sketch shows straight away that ' + X + ' = 0 must be left out.', 'Multiplying by ' + X + '² instead of ' + X + ' can never help.'], answer: [0, 1, 2],
      hint: 'Test ' + X + ' = −1 in the original inequality.', solution: ['At ' + X + ' = −1: −6 &gt; 0 is false, yet −1 is in Arjun\'s answer, so it is wrong ✓.', 'Cases: ' + X + ' &gt; 0 gives 0 &lt; ' + X + ' &lt; 2; ' + X + ' &lt; 0 gives ' + X + ' &lt; −3 ✓. The sketch shows the break at 0 ✓.', 'Multiplying by ' + X + '² (always positive) is actually a neat fix, so the last statement is false. <b>The first three</b>.'] },
    { id: 'w2', level: 2, think: 'world', type: 'mcq', prompt: 'In the opening story, the coach is cheaper per person from 25 people. Which other things should the level consider before choosing? Choose all that apply.', options: ['How many seats the coach has.', 'Whether some pupils live closer to the Science Centre and could meet there.', 'Travel time and safety for the whole group.', 'Nothing else: the cheaper option per person is always the right one.'], answer: [0, 1, 2],
      hint: 'The model only counts money.', solution: ['Seats, convenience, time and safety all matter, so <b>the first three</b>. A model answers one question well; people still decide.'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: '<i>y</i> = [[f:k₁/x]] and <i>y</i> = <i>k</i>₂' + X + ' + <i>b</i> meet at A(<i>a</i>, 6) and B(−6, 1). C is on line AB with ' + X + '-coordinate −4; a horizontal line through C meets the hyperbola at D. Find the area of triangle BOD.', template: '{0}', blanks: [{ answer: 8 }],
      hint: '<i>k</i>₁ = −6 × 1. Then find A, the line, C and D.', solution: ['<i>k</i>₁ = −6, so <i>a</i> = −1. The line through (−1, 6) and (−6, 1) is <i>y</i> = ' + X + ' + 7.', 'C = (−4, 3); D on <i>y</i> = −[[f:6/x]] at height 3: D = (−2, 3).', 'Area BOD = [[f:1/2]]|(−6)(3) − (−2)(1)| = [[f:1/2]] × 16 = <b>8</b>.'] },
    { id: 'e', level: 3, exam: true, type: 'blanks', prompt: 'B(−1, <i>m</i>) is on <i>y</i> = [[f:k/x]]; BK is perpendicular to the <i>y</i>-axis at K; A is on the positive <i>x</i>-axis, and the area of triangle ABK is 2. The line <i>l</i>: <i>y</i> = ' + X + ' + <i>b</i> passes through B. By how many units must <i>l</i> be moved <b>down</b> so that it meets the hyperbola at exactly one point? Give both answers.', template: '{0}', blanks: [{ kind: 'set', answer: [1, 9] }],
      hint: 'Area ABK = [[f:1/2]] × BK × (height of B above the <i>x</i>-axis).', solution: ['[[f:1/2]] × 1 × <i>m</i> = 2, so <i>m</i> = 4, ' + K + ' = −4, and <i>l</i>: <i>y</i> = ' + X + ' + 5.', 'One meeting point with <i>y</i> = ' + X + ' + <i>c</i>: ' + X + '² + <i>c</i>' + X + ' + 4 = 0 has Δ = <i>c</i>² − 16 = 0, <i>c</i> = ±4.', 'From 5 to 4 or to −4: down <b>1 or 9</b> units.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics (Sec 3–4) solves equations graphically using the meeting points of two graphs, including <i>y</i> = [[f:k/x]]. Solving the related inequalities and "common point" range problems goes beyond the syllabus.<br><b>Common mistakes.</b> Including <i>x</i> = 0; multiplying an inequality by <i>x</i> without splitting into cases; checking only the corners of a shape when a slanted side bulges out to a bigger <i>xy</i>.<br><b>Tip.</b> Always sketch: the meeting points and the break at <i>x</i> = 0 split the axis into pieces. <b>21st Century Competencies.</b> Pupils compare a graphical and an algebraic method and see where one goes wrong (critical thinking), and weigh a cost model against seats, distance and safety (civic literacy). The opening story shows Aisyah thinking of classmates who cannot afford the trip (care).',
};

export default { s3t10 };
