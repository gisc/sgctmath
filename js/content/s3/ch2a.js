// S3 Chapter 2 · Quadratic Functions — topic 4 (reading quadratic graphs). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { plane, table } from './draw.js';

const X = '<i>x</i>', Y = '<i>y</i>', a = '<i>a</i>', b = '<i>b</i>', c = '<i>c</i>';
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;
const sg = v => (v < 0 ? '−' + r2(-v) : String(r2(v)));

// A small sketch: parabola y = A x² + B x + C and (optionally) line y = M x + K, no tick labels.
const mini = ({ A = 0, B = 0, C = 0, M = null, K = 0, label }) => plane({ x0: -3.2, x1: 3.2, y0: -3.2, y1: 3.2, s: 19, labels: false, grid: false,
  curves: [...(A ? [{ f: x => A * x * x + B * x + C, color: '#4b4fc9' }] : []), ...(M !== null ? [{ f: x => M * x + K, color: '#ff6b5b' }] : [])], maxw: 150, label: label || 'A sketch of a line and a parabola' });

const s3t04 = {
  id: 's3t04',
  title: 'Reading Quadratic Graphs',
  intro: 'The graph of <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i> is a parabola, and its shape gives the coefficients away: <i>a</i> decides which way it opens, <i>c</i> is where it meets the <i>y</i>-axis, and the axis of symmetry <i>x</i> = −[[f:b/2a]] ties <i>a</i> and <i>b</i> together. Read signs, test statements, and decide which sketches can be drawn together.',
  skills: ['Signs of a, b and c', 'Testing statements with special points', 'Which graphs fit together?'],
  hook: {
    kicker: 'Start here',
    title: 'Read the launcher\'s arc',
    story: 'The Robotics Club has built a ball launcher for a competition. Wei Ming films a shot in slow motion and traces the path on a grid: the ball leaves the launcher <b>1 m</b> above the floor, rises, and comes down in a smooth arc. The arc is symmetrical, and its highest point is <b>4 m</b> in front of the launcher.',
    talk: [
      { who: 'chloe', mood: 'think', text: 'The judges place a hoop at the same height as the launcher. How far away should it be to catch the ball?' },
      { who: 'arjun', mood: 'happy', text: 'The top is at 4 m, so the hoop goes at 4 m.' },
      { who: 'weiming', mood: 'think', text: 'But at 4 m the ball is at its highest, not back at 1 m.' },
    ],
    try: {
      ask: 'How far in front of the launcher is the ball back at a height of 1 m? Use the symmetry of the arc.',
      template: '{0} m in front', blanks: [{ answer: 8 }],
      nudge: v => {
        const d = num(v[0]);
        if (!(d > 0)) return 'Try a distance in metres, such as 6.';
        return `${r2(d)} m is ${r2(Math.abs(d - 4))} m ${d < 4 ? 'before' : 'past'} the top. The launcher (0 m, height 1 m) is 4 m before the top, so its mirror image is 4 m <b>past</b> the top. ` + (d < 8 ? 'Try <b>further</b>.' : d > 8 ? 'Try <b>nearer</b>.' : '');
      },
    },
    explorer: {
      title: 'Turn the "b" dial',
      intro: 'The launcher\'s path is <i>y</i> = −0.25<i>x</i>² + <i>bx</i> + 1. The −0.25 (the <i>a</i> dial) and the 1 (the <i>c</i> dial) stay fixed. Slide <i>b</i> and watch where the top of the arc goes.',
      slider: { min: -2, max: 2, step: 0.5, value: 2, label: 'Value of b', unit: '' },
      view: bv => {
        const h = bv / 0.5, k = 1 + bv * bv;
        return {
          svg: plane({ x0: -9, x1: 9, y0: -1, y1: 6, sx: 22, sy: 26, xt: 2, curves: [{ f: x => -0.25 * x * x + bv * x + 1, color: '#4b4fc9' }], lines: [{ x: h, color: '#7b61ff', text: 'x = ' + sg(h) }], pts: [{ x: 0, y: 1, label: '(0, 1)', d: 'w' }, { x: h, y: k, color: '#ff6b5b', label: 'top', d: 'n' }], maxw: 440, label: `Graph of y = −0.25x² + ${bv}x + 1` }),
          readout: `Axis of symmetry: <i>x</i> = −[[f:b/2a]] = −${bv < 0 ? '(' + sg(bv) + ')' : sg(bv)} ÷ (2 × (−0.25)) = <b>${sg(h)}</b>. The top is ${h > 0 ? 'in front of' : h < 0 ? 'behind' : 'right above'} the launcher.`.replace('[[f:b/2a]]', 'b/(2a)'),
          note: bv === 2 ? 'b = 2 puts the top 4 m in front, as in the video: with a &lt; 0, a <b>positive</b> b moves the top to the right.' : bv === 0 ? 'b = 0: the top is on the y-axis. The sign of b tells you which side of the y-axis the top is on.' : '',
        };
      },
    },
    build: {
      head: 'Now say it with the coefficients',
      intro: 'For <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i>, type each feature in terms of <i>a</i>, <i>b</i> and <i>c</i>. A tick appears when it matches.',
      rows: [{ label: 'Height where the graph meets the <i>y</i>-axis: ', answer: 'c', show: 'c' }, { label: 'Axis of symmetry: <i>x</i> = ', answer: '-b/(2a)', show: '−b/(2a)' }],
      after: 'Put <i>x</i> = 0 and only <i>c</i> survives, so the start height is <b><i>c</i> = 1</b>. The axis <b><i>x</i> = −[[f:b/2a]] = 4</b> with <i>a</i> = −0.25 gives <i>b</i> = 2. And the mirror image of the start point (0, 1) in the line <i>x</i> = 4 is <b>(8, 1)</b>: the hoop goes 8 m away.',
    },
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'For the arc in the video, what are the signs of <i>a</i>, <i>b</i> and <i>c</i>?', options: ['<i>a</i> &gt; 0, <i>b</i> &gt; 0, <i>c</i> &gt; 0', '<i>a</i> &lt; 0, <i>b</i> &gt; 0, <i>c</i> &gt; 0', '<i>a</i> &lt; 0, <i>b</i> &lt; 0, <i>c</i> &gt; 0', '<i>a</i> &lt; 0, <i>b</i> &gt; 0, <i>c</i> &lt; 0'], answer: 1,
      hint: 'Which way does it open? Where does it meet the y-axis? Which side of the y-axis is the top?', solution: ['It opens downwards: <i>a</i> &lt; 0. It meets the <i>y</i>-axis at 1: <i>c</i> &gt; 0.', 'The top is to the right, so −[[f:b/2a]] &gt; 0; with <i>a</i> &lt; 0 this means <i>b</i> &gt; 0.', 'So <b><i>a</i> &lt; 0, <i>b</i> &gt; 0, <i>c</i> &gt; 0</b>.'] },
    wrap: [
      { who: 'weiming', mood: 'happy', text: 'I\'ll send the traced arc to the other teams too. The judges said everyone should get the same practice data.' },
      { who: 'leo', mood: 'teach', text: 'Three features, three coefficients: which way it opens (<i>a</i>), where it starts (<i>c</i>), and the axis (−<i>b</i>/2<i>a</i>). <b>Type 1</b> reads all three from a graph.' },
    ],
  },
  types: [
    {
      title: 'Signs of a, b and c', icon: '🔎', idea: 'Open, axis, y-intercept',
      master: {
        prompt: 'The graph of <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i> is shown. Which of these statements are true?<br>① <i>abc</i> &lt; 0 &nbsp; ② 2<i>a</i> + <i>b</i> = 0 &nbsp; ③ 9<i>a</i> + 3<i>b</i> + <i>c</i> &gt; 0 &nbsp; ④ <i>b</i>² − 4<i>ac</i> &gt; 0 &nbsp; ⑤ <i>a</i> + <i>b</i> ≥ <i>m</i>(<i>am</i> + <i>b</i>) for every number <i>m</i>',
        art: () => plane({ x0: -2.5, x1: 4.5, y0: -2, y1: 5, s: 30, curves: [{ f: x => -x * x + 2 * x + 3 }], lines: [{ x: 1, text: 'x = 1' }], pts: [{ x: -1, y: 0, label: '−1', d: 'nw' }, { x: 3, y: 0, label: '3', d: 'ne' }, { x: 0, y: 3, d: 'w' }], maxw: 300, label: 'A parabola opening downwards through (−1, 0) and (3, 0), with axis of symmetry x = 1 and a positive y-intercept' }),
        try: { ask: 'Have a go first. Read the signs from the graph, and try substituting a special value of <i>x</i> for ③ and ⑤.', template: 'True statements: {0}', blanks: [{ kind: 'set', answer: [1, 2, 4, 5] }], hint: '9<i>a</i> + 3<i>b</i> + <i>c</i> is the value of <i>y</i> when <i>x</i> = 3. <i>a</i> + <i>b</i> + <i>c</i> is the value at <i>x</i> = 1, the top.' },
        steps: [
          { why: 'Opens down: <i>a</i> &lt; 0. Meets the <i>y</i>-axis above O: <i>c</i> &gt; 0. Axis <i>x</i> = −[[f:b/2a]] = 1 &gt; 0, so <i>b</i> &gt; 0.', text: '① <i>abc</i> = (−)(+)(+) &lt; 0 ✓' },
          { why: '−[[f:b/2a]] = 1 means <i>b</i> = −2<i>a</i>.', text: '② 2<i>a</i> + <i>b</i> = 0 ✓' },
          { why: 'Special points: the value of <i>y</i> at <i>x</i> = 3 is 9<i>a</i> + 3<i>b</i> + <i>c</i>.', text: '③ The graph crosses the axis at <i>x</i> = 3, so 9<i>a</i> + 3<i>b</i> + <i>c</i> = 0, not &gt; 0 ✗' },
          { why: 'Two <i>x</i>-intercepts.', text: '④ <i>b</i>² − 4<i>ac</i> &gt; 0 ✓' },
          { why: 'At <i>x</i> = 1 the function takes its biggest value <i>a</i> + <i>b</i> + <i>c</i>; at <i>x</i> = <i>m</i> it is <i>am</i>² + <i>bm</i> + <i>c</i>.', text: '⑤ <i>a</i> + <i>b</i> + <i>c</i> ≥ <i>am</i>² + <i>bm</i> + <i>c</i>, so <i>a</i> + <i>b</i> ≥ <i>m</i>(<i>am</i> + <i>b</i>) ✓. True: <b>①, ②, ④ and ⑤</b>.' },
        ],
        tip: 'Read: <i>a</i> from the opening, <i>c</i> from the <i>y</i>-intercept, <i>b</i> from the side of the axis ("<i>a</i> and <i>b</i> same sign: axis on the left"). Expressions like <i>a</i> + <i>b</i> + <i>c</i>, <i>a</i> − <i>b</i> + <i>c</i>, 4<i>a</i> + 2<i>b</i> + <i>c</i> are just <i>y</i> at <i>x</i> = 1, −1, 2.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'The parabola <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i> opens upwards, has axis of symmetry <i>x</i> = −1 and passes through (1, 0), as shown. Which statements are true?',
          art: plane({ x0: -4, x1: 2.5, y0: -4.5, y1: 3, s: 28, curves: [{ f: x => x * x + 2 * x - 3 }], lines: [{ x: -1, text: 'x = −1' }], pts: [{ x: 1, y: 0, label: '1', d: 'se' }], maxw: 280, label: 'A parabola opening upwards with axis x = −1 through (1, 0)' }),
          options: ['<i>b</i>² &gt; 4<i>ac</i>', '<i>abc</i> &gt; 0', '2<i>a</i> − <i>b</i> = 0', '<i>a</i> − <i>b</i> + <i>c</i> &lt; 0', '3<i>a</i> + <i>c</i> &gt; 0'], answer: [0, 2, 3],
          hint: 'From the axis, <i>b</i> = 2<i>a</i>. From the point (1, 0), <i>a</i> + <i>b</i> + <i>c</i> = 0. <i>a</i> − <i>b</i> + <i>c</i> is <i>y</i> at <i>x</i> = −1, the bottom.', solution: ['Two <i>x</i>-intercepts: <i>b</i>² &gt; 4<i>ac</i> ✓.', '<i>a</i> &gt; 0, <i>b</i> = 2<i>a</i> &gt; 0, <i>c</i> &lt; 0 (meets the <i>y</i>-axis below O): <i>abc</i> &lt; 0, so the second is false.', '<i>b</i> = 2<i>a</i>: 2<i>a</i> − <i>b</i> = 0 ✓.', '<i>a</i> − <i>b</i> + <i>c</i> is the lowest value of <i>y</i>, below the axis: &lt; 0 ✓.', '<i>a</i> + 2<i>a</i> + <i>c</i> = 0 gives 3<i>a</i> + <i>c</i> = 0, so the last is false. True: <b>the first, third and fourth</b>.'] },
        { id: '1b', level: 3, type: 'mcq', prompt: 'The graph of <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i> is shown. It meets the <i>x</i>-axis once between −1 and 0 and once between 1 and 2. Which statements are true?',
          art: plane({ x0: -2, x1: 3, y0: -2.5, y1: 2, s: 40, curves: [{ f: x => -x * x + x + 1 }], pts: [{ x: 1, y: 1, label: '(1, 1)', d: 'ne' }, { x: -1, y: -1, label: '(−1, −1)', d: 'w' }], maxw: 280, label: 'A parabola opening downwards, positive at x = 1 and negative at x = −1' }),
          options: ['(<i>a</i> + <i>c</i>)² &lt; <i>b</i>²', '4<i>a</i> + 2<i>b</i> + <i>c</i> &gt; 0', '<i>c</i> &gt; 0', '<i>b</i> &lt; 0'], answer: [0, 2],
          hint: '(<i>a</i> + <i>c</i>)² − <i>b</i>² factorises as (<i>a</i> + <i>b</i> + <i>c</i>)(<i>a</i> − <i>b</i> + <i>c</i>): the values at <i>x</i> = 1 and <i>x</i> = −1.', solution: ['(<i>a</i> + <i>c</i>)² − <i>b</i>² = (<i>a</i> + <i>b</i> + <i>c</i>)(<i>a</i> − <i>b</i> + <i>c</i>) = (positive)(negative) &lt; 0 ✓.', '4<i>a</i> + 2<i>b</i> + <i>c</i> is <i>y</i> at <i>x</i> = 2, beyond the right-hand root, so it is negative ✗.', 'The graph meets the <i>y</i>-axis above O: <i>c</i> &gt; 0 ✓.', 'One root is between −1 and 0 and the other between 1 and 2, so their sum −[[f:b/a]] is positive; with <i>a</i> &lt; 0 this means <i>b</i> &gt; 0 ✗. True: <b>the first and third</b>.'] },
      ],
    },
    {
      title: 'Which graphs fit together?', icon: '🧩', idea: 'Read signs from the simpler graph',
      master: {
        prompt: 'The graphs of <i>y</i> = <i>ax</i> + <i>b</i> and <i>y</i> = <i>ax</i>² + <i>bx</i> (with the same <i>a</i> and <i>b</i>) are drawn on the same axes. Which picture could be right?<div class="opts-pics">' +
          [['A', { A: 0.5, B: 1, M: 0.5, K: 1 }], ['B', { A: 0.5, B: 1, M: 0.5, K: -1 }], ['C', { A: 0.5, B: 1, M: -0.6, K: 1 }], ['D', { A: -0.5, B: 1, M: -0.6, K: -1 }]].map(([n, p]) => `<figure><figcaption>${n}</figcaption>${mini({ ...p, label: 'Option ' + n })}</figure>`).join('') + '</div>',
        try: { ask: 'Have a go first. For each picture, read <i>a</i> and <i>b</i> from the line, then check the parabola.', template: 'Picture {0}', blanks: [{ kind: 'text', answer: 'A' }], hint: 'The line\'s gradient is <i>a</i> and its <i>y</i>-intercept is <i>b</i>. The parabola passes through O, opens the way <i>a</i> says, and has its axis at −[[f:b/2a]].' },
        steps: [
          { why: 'Read the line first: it is the simpler graph.', text: 'A: <i>a</i> &gt; 0, <i>b</i> &gt; 0. B: <i>a</i> &gt; 0, <i>b</i> &lt; 0. C: <i>a</i> &lt; 0, <i>b</i> &gt; 0. D: <i>a</i> &lt; 0, <i>b</i> &lt; 0.' },
          { why: 'Opening must match the sign of <i>a</i>.', text: 'C\'s parabola opens up although <i>a</i> &lt; 0 ✗.' },
          { why: 'The axis −[[f:b/2a]] is on the left when <i>a</i> and <i>b</i> have the same sign, on the right when they differ.', text: 'B: signs differ, axis should be on the right, but it is on the left ✗. D: same signs, axis should be on the left, but it is on the right ✗.' },
          { why: 'A: same signs, opens up, axis on the left ✓.', text: 'The answer is <b>A</b>.' },
        ],
        tip: 'Use the simpler graph (usually the line) to fix the signs of the letters, then test the harder graph feature by feature: opening, axis side, <i>y</i>-intercept.',
      },
      practice: [
        { id: '2a', level: 2, type: 'mcq', prompt: '<i>k</i> ≠ 0. Which picture could show <i>y</i> = <i>kx</i> and <i>y</i> = <i>kx</i>² − <i>k</i> on the same axes?', options: [[0.8, 0.8, -0.8], [0.8, -0.8, 0.8], [-0.8, 0.8, -0.8], [-0.8, -0.6, -0.6]].map(([k1, A, C], i) => mini({ A, B: 0, C, M: k1, K: 0, label: 'Option ' + 'ABCD'[i] })), answer: 0,
          hint: 'The parabola has its top or bottom at (0, −<i>k</i>) and crosses the <i>x</i>-axis at ±1.', solution: ['If <i>k</i> &gt; 0: the line rises, and the parabola opens up with its bottom at (0, −<i>k</i>) below O.', 'If <i>k</i> &lt; 0: the line falls, and the parabola opens down with its top above O.', 'A: rising line, upward parabola with its lowest point below O ✓. B: rising line but the parabola opens down ✗. C: falling line but the parabola opens up ✗. D: falling line and a downward parabola, but its top is below O, where it should be above ✗.', 'Only <b>A</b> matches.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'Which picture could show <i>y</i> = <i>ax</i> + <i>c</i> and <i>y</i> = <i>a</i>(<i>x</i> + <i>c</i>)² on the same axes?', options: [[0.6, 1, 0.6, 1], [0.6, -1, -0.6, -1], [0.6, 1, 0.6, -1], [-0.6, -1, -0.6, 1]].map(([m1, k1, a2, c2], i) => mini({ A: a2, B: 2 * a2 * c2, C: a2 * c2 * c2, M: m1, K: k1, label: 'Option ' + 'ABCD'[i] })), answer: 0,
          hint: 'The parabola touches the <i>x</i>-axis at <i>x</i> = −<i>c</i>. The line meets the <i>y</i>-axis at <i>c</i>.', solution: ['The parabola\'s vertex is (−<i>c</i>, 0): on the left if <i>c</i> &gt; 0.', 'A: line rising (<i>a</i> &gt; 0) with intercept above O (<i>c</i> &gt; 0); parabola opens up with vertex on the left ✓.', 'B: the line says <i>a</i> &gt; 0 but the parabola opens down ✗. C: the line says <i>c</i> &gt; 0 but the vertex is on the right ✗. D: the line says <i>c</i> &lt; 0 but the vertex is on the left ✗.', 'Answer: <b>A</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the axis of symmetry and the lowest value of <i>y</i> = 2<i>x</i>² − 8<i>x</i> + 3.', template: X + ' = {0}, lowest value {1}', blanks: [{ answer: 2, label: 'axis' }, { answer: -5, label: 'lowest value', signed: true }],
      hint: 'Axis <i>x</i> = −[[f:b/2a]]. Then substitute.', solution: ['<i>x</i> = −[[f:−8/4]] = <b>2</b>.', '<i>y</i> = 8 − 16 + 3 = <b>−5</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: '<i>m</i> &gt; 1. Which sketch could be the graph of <i>y</i> = <i>x</i>² − 2<i>mx</i> + <i>m</i>² − 1?', options: [[1, -3, 1.25], [1, 3, 1.25], [1, -2, 1], [-1, 3, -1.25]].map(([A, B, C], i) => mini({ A, B, C, label: 'Option ' + 'ABCD'[i] })), answer: 0,
      hint: 'Write it as (<i>x</i> − <i>m</i>)² − 1. Where is the vertex, and where are the roots <i>m</i> ± 1?', solution: ['<i>y</i> = (<i>x</i> − <i>m</i>)² − 1: opens up, vertex (<i>m</i>, −1) on the right.', 'Roots <i>m</i> − 1 and <i>m</i> + 1 are both positive (because <i>m</i> &gt; 1), so the graph meets the <i>y</i>-axis above O.', 'Only <b>A</b> fits. (C has its vertex at (1, 0), which needs <i>m</i> = 1.)'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'The graph of <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i> is shown; its axis of symmetry is <i>x</i> = 1.5. Simplify |<i>a</i> − <i>b</i> + <i>c</i>| + |2<i>a</i> + <i>b</i>|.', template: '{0}', blanks: [{ kind: 'expr', answer: 'a+2b-c' }],
      art: plane({ x0: -1.8, x1: 4, y0: -3.5, y1: 3.8, s: 30, curves: [{ f: x => -x * x + 3 * x + 1 }], lines: [{ x: 1.5, text: 'x = 1.5' }], pts: [{ x: -1, y: -3, label: 'x = −1', d: 'e' }], maxw: 260, label: 'A parabola opening downwards with axis x = 1.5; at x = −1 it is below the x-axis' }),
      hint: 'At <i>x</i> = −1 the graph is below the axis. And −[[f:b/2a]] = 1.5 gives <i>b</i> = −3<i>a</i>, with <i>a</i> &lt; 0.', solution: ['<i>a</i> − <i>b</i> + <i>c</i> = <i>y</i>(−1) &lt; 0, so |<i>a</i> − <i>b</i> + <i>c</i>| = −<i>a</i> + <i>b</i> − <i>c</i>.', '<i>b</i> = −3<i>a</i>, so 2<i>a</i> + <i>b</i> = −<i>a</i> &gt; 0 and |2<i>a</i> + <i>b</i>| = 2<i>a</i> + <i>b</i>.', 'Sum: −<i>a</i> + <i>b</i> − <i>c</i> + 2<i>a</i> + <i>b</i> = <b><i>a</i> + 2<i>b</i> − <i>c</i></b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'Chloe looks at a parabola that opens downwards with its top to the <b>left</b> of the <i>y</i>-axis and says: "It opens down, so <i>a</i> &lt; 0, and so <i>b</i> must be negative too." Which correction is right?', options: ['She is right: <i>b</i> always has the same sign as <i>a</i>.', 'Her answer <i>b</i> &lt; 0 is right, but for the wrong reason: the top is on the left, so −[[f:b/2a]] &lt; 0, which means <i>a</i> and <i>b</i> have the same sign.', '<i>b</i> must be positive, because the top is on the left.', 'You cannot tell anything about <i>b</i> from a graph.'], answer: 1,
      hint: 'The opening alone says nothing about <i>b</i>. What does the position of the axis say?', solution: ['The sign of <i>b</i> comes from the <b>axis</b>, not from the opening: −[[f:b/2a]] &lt; 0 means [[f:b/a]] &gt; 0, so <i>a</i> and <i>b</i> have the same sign.', 'Here <i>a</i> &lt; 0, so <i>b</i> &lt; 0. Her conclusion happens to be right, but "it opens down" is not a reason: a downward parabola with its top on the right has <i>b</i> &gt; 0.'] },
    { id: 'w2', level: 2, think: 'data', type: 'blanks', prompt: 'A table of values for a quadratic function <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i>:' + table([X, '−1', '0', '1', '2', '3'], [[Y, '5', '0', '−3', '−4', '−3']]) + 'Find the axis of symmetry, and the other value of <i>x</i> for which <i>y</i> = 5.', template: X + ' = {0}; other ' + X + ' = {1}', blanks: [{ answer: 2, label: 'axis' }, { answer: 5, label: 'other x' }],
      hint: 'Look for two values of <i>x</i> with the same <i>y</i>. Equal values sit symmetrically about the axis.', solution: ['<i>y</i> = −3 at <i>x</i> = 1 and <i>x</i> = 3, so the axis is <i>x</i> = <b>2</b> (and <i>y</i> = −4 there is the lowest value).', 'The mirror image of <i>x</i> = −1 in <i>x</i> = 2 is <i>x</i> = <b>5</b>. (The function is <i>y</i> = <i>x</i>² − 4<i>x</i>, and indeed 25 − 20 = 5.)'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: 'The parabola <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i> has its vertex at (−1, 3) and meets the <i>x</i>-axis at (−4, 0). Find the other <i>x</i>-intercept, and the number of real roots of <i>ax</i>² + <i>bx</i> + <i>c</i> = 3.', template: 'other intercept ' + X + ' = {0}; number of roots {1}', blanks: [{ answer: 2, label: 'other x-intercept' }, { answer: 1, label: 'number of roots' }],
      hint: 'Reflect (−4, 0) in the line <i>x</i> = −1. Then: how many points of the graph are at height 3?', solution: ['The mirror image of −4 in <i>x</i> = −1 is −1 + 3 = <b>2</b>.', 'Height 3 is the top of the parabola: the line <i>y</i> = 3 touches it only at the vertex, so <b>1</b> root (two equal roots).'] },
    { id: 'e', level: 3, exam: true, type: 'blanks', prompt: 'The parabola <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i> passes through (−1, 0) and (3, 0) and meets the <i>y</i>-axis at (0, <i>c</i>) with 2 &lt; <i>c</i> &lt; 3. Find the range of <i>a</i>.', template: '{0}', blanks: [{ kind: 'ineq', answer: '-1<a<-2/3' }],
      hint: 'Write <i>y</i> = <i>a</i>(<i>x</i> + 1)(<i>x</i> − 3) and put <i>x</i> = 0.', solution: ['<i>y</i> = <i>a</i>(<i>x</i> + 1)(<i>x</i> − 3), so <i>c</i> = −3<i>a</i>.', '2 &lt; −3<i>a</i> &lt; 3 gives <b>−1 &lt; <i>a</i> &lt; −[[f:2/3]]</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> MOE O-level Mathematics: graphs of quadratic functions and their properties (Sec 2), and sketching <i>y</i> = ±(<i>x</i> − <i>p</i>)² + <i>q</i> and <i>y</i> = ±(<i>x</i> − <i>a</i>)(<i>x</i> − <i>b</i>) (Sec 3–4). Reading the signs of <i>a</i>, <i>b</i> and <i>c</i>, and testing statements such as "9<i>a</i> + 3<i>b</i> + <i>c</i> &gt; 0", go beyond the syllabus; they train the link between an equation and its graph that A-Math pupils need.<br><b>Common mistakes.</b> Reading the sign of <i>b</i> from the opening instead of from the axis; forgetting that <i>a</i> + <i>b</i> + <i>c</i>, <i>a</i> − <i>b</i> + <i>c</i>, 4<i>a</i> + 2<i>b</i> + <i>c</i> are simply <i>y</i> at <i>x</i> = 1, −1, 2.<br><b>Tip.</b> In "which graphs fit together" questions, read the letters from the simpler graph first. <b>21st Century Competencies.</b> Pupils correct a classmate\'s right answer given for a wrong reason (critical thinking), and find the axis of symmetry from a table of values before predicting a missing value (information skills).',
};

export default { s3t04 };
