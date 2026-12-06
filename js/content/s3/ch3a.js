// S3 Chapter 3 · Inverse Proportion Graphs — topic 8 (graphs of y = k/x). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { plane, table } from './draw.js';

const X = '<i>x</i>', Y = '<i>y</i>', K = '<i>k</i>', N = '<i>n</i>';
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;
const sg = v => (v < 0 ? '−' + r2(-v) : String(r2(v)));

// small sketch: hyperbola y = k/x with an optional line y = m x + c and parabola y = A x² + B x + C
export const hmini = ({ k, m, c, A, B, C, label }) => plane({
  x0: -3.2, x1: 3.2, y0: -3.2, y1: 3.2, s: 22, xt: 10, yt: 10, labels: false, grid: false, xName: 'x', yName: 'y',
  curves: [{ f: x => k / x, color: '#4b4fc9' }].concat(m !== undefined ? [{ f: x => m * x + c, color: '#ff6b5b' }] : []).concat(A !== undefined ? [{ f: x => A * x * x + B * x + C, color: '#0f9d94' }] : []),
  maxw: 150, label: label || 'Sketch of a hyperbola with other graphs',
});

const s3t08 = {
  id: 's3t08',
  title: 'Graphs of y = k/x',
  intro: 'When one quantity halves as the other doubles, the two are in <b>inverse proportion</b>: <i>y</i> = [[f:k/x]], or <i>xy</i> = <i>k</i>. The graph is a <b>hyperbola</b> with two branches. The sign of <i>k</i> decides which quadrants they sit in, and moving the graph gives a whole family of new curves.',
  skills: ['Graphs on the same axes', 'New curves from y = k/x', 'Inverse proportion in real life'],
  hook: {
    kicker: 'Start here',
    title: 'How many people share the gift?',
    story: 'For Teachers\' Day, Class 3-2 is buying Mdm Tan a <b>$120</b> hamper, shared equally by everyone who joins in. Wei Ming is collecting the money and wants each person to pay <b>at most $4</b>.',
    talk: [
      { who: 'weiming', mood: 'think', text: 'If 24 of us join, it\'s $5 each. Too much for some people.' },
      { who: 'arjun', mood: 'happy', text: 'Then get more people. Double the people, half the price!' },
      { who: 'chloe', mood: 'think', text: 'And nobody should feel forced to pay. We just need enough people to join.' },
    ],
    try: { ask: 'At least how many people must join so that each pays at most $4?', template: '{0} people', blanks: [{ answer: 30 }],
      nudge: v => { const p = num(v[0]); if (!(p >= 1)) return 'Type a number of people, such as 25.'; return `${Math.round(p)} people: $120 ÷ ${Math.round(p)} = $${(120 / Math.round(p)).toFixed(2)} each. ` + (120 / p > 4 ? 'Still more than $4.' : 'That works. Is it the fewest?'); } },
    explorer: {
      title: 'Add people',
      intro: 'Slide the number of people. Each dot is (people, cost each).',
      slider: { min: 4, max: 40, step: 2, value: 12, label: 'People', unit: '' },
      view: p => ({
        svg: plane({ x0: -3, x1: 44, y0: -2, y1: 32, sx: 9, sy: 9, xt: 10, yt: 5, xName: 'n', yName: 'y', curves: [{ f: x => 120 / x, from: 3.8, to: 42, color: '#4b4fc9' }], lines: [{ y: 4, color: '#3dbb6b', text: '$4' }], pts: [{ x: p, y: 120 / p, color: 120 / p <= 4 ? '#3dbb6b' : '#ff6b5b', label: '$' + r2(120 / p), d: 'ne' }], grid: false, drag: { min: 4, max: 40 }, maxw: 420, label: 'Cost per person against number of people for a $120 gift' }),
        readout: `${p} people × $${r2(120 / p)} = <b>$120</b>`,
        note: p === 30 ? 'Exactly $4 each. The product of the two numbers is always 120.' : p === 24 ? 'Double 12 people, and the cost halves from $10 to $5.' : '',
      }),
    },
    build: {
      head: 'Now write the rule',
      intro: 'Write the cost per person <i>y</i> (in dollars) in terms of the number of people ' + N + '.',
      rows: [{ label: '<i>y</i> = ', answer: '120/n', show: '120/n' }],
      after: '<i>y</i> = [[f:120/n]], so ' + N + '<i>y</i> = 120: the product stays the same. This is inverse proportion, with <i>k</i> = 120. The graph curves down towards the axis but never touches it: there is always some cost.',
    },
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Which description fits the graph of <i>y</i> = [[f:120/n]] for ' + N + ' &gt; 0?', options: ['A curve that falls, steeply at first and then more and more slowly, never reaching the axis', 'A straight line that falls and meets the axis at ' + N + ' = 120', 'A curve that rises more and more slowly', 'A U-shaped curve with a lowest point'], answer: 0,
      hint: 'What happens to <i>y</i> as ' + N + ' gets very large? Is the drop from 4 to 8 people the same as from 32 to 36?', solution: ['From 4 to 8 people the cost falls from $30 to $15; from 32 to 36 people it falls only from $3.75 to $3.33.', 'It never reaches 0, because 120 ÷ ' + N + ' is never 0: <b>the first description</b>.'] },
    wrap: [
      { who: 'weiming', mood: 'happy', text: '31 people joined, so it\'s $3.88 each and a few cents over. I\'ll put the extra towards the card.' },
      { who: 'leo', mood: 'teach', text: 'That curve is one branch of a hyperbola. <b>Type 1</b> puts it beside lines and parabolas and asks what can be true together.' },
    ],
  },
  types: [
    {
      title: 'Graphs on the same axes', icon: '🧩', idea: 'Signs first',
      master: {
        prompt: 'The graphs of <i>y</i> = [[f:k/x]] and <i>y</i> = <i>ax</i>² + <i>bx</i> are drawn on the same axes, as shown. Describe the graph of the straight line <i>y</i> = <i>abx</i> + ' + K + '.',
        art: () => plane({ x0: -4, x1: 4, y0: -4, y1: 4, s: 28, xt: 1, yt: 1, curves: [{ f: x => 2 / x, color: '#4b4fc9' }, { f: x => -x * x + 2 * x, color: '#0f9d94' }], maxw: 260, label: 'A hyperbola in the first and third quadrants, and a downward parabola through O with its top in the first quadrant' }),
        try: { ask: 'Have a go first.', template: 'The line {0}', blanks: [{ kind: 'text', answer: ['falls', 'goes down', 'slopes down', 'is falling'] }], hint: 'Find the signs of <i>k</i>, <i>a</i> and <i>b</i> from the pictures. Then the sign of the gradient <i>ab</i>.' },
        steps: [
          { why: 'Hyperbola in quadrants I and III.', text: K + ' &gt; 0.' },
          { why: 'Parabola opens down, and its axis is to the right of the <i>y</i>-axis.', text: '<i>a</i> &lt; 0 and −[[f:b/2a]] &gt; 0, so <i>b</i> &gt; 0.' },
          { why: 'The line has gradient <i>ab</i> and <i>y</i>-intercept ' + K + '.', text: '<i>ab</i> &lt; 0: it <b>falls</b>, and it crosses the <i>y</i>-axis <b>above O</b>.' },
        ],
        tip: 'For <i>y</i> = [[f:k/x]]: <i>k</i> &gt; 0 puts the branches in quadrants I and III; <i>k</i> &lt; 0 puts them in II and IV. With several graphs, read every sign you can from the given graphs, then build the one you need.',
      },
      explorer: {
        title: 'Turn the k dial',
        intro: 'Slide <i>k</i> and watch the branches move between quadrants.',
        slider: { min: -6, max: 6, step: 1, value: 2, label: 'Value of k', unit: '' },
        view: k => ({
          svg: plane({ x0: -6, x1: 6, y0: -6, y1: 6, s: 22, xt: 2, yt: 2, curves: k === 0 ? [] : [{ f: x => k / x, color: k > 0 ? '#4b4fc9' : '#ff6b5b' }], pts: k === 0 ? [] : [{ x: 1, y: k, label: `(1, ${sg(k)})`, d: k > 0 ? 'ne' : 'se' }], maxw: 320, label: `Graph of y = ${k}/x` }),
          readout: k === 0 ? '<i>k</i> = 0 gives <i>y</i> = 0, not a hyperbola: that is why <i>k</i> ≠ 0.' : `<i>k</i> = ${sg(k)}: branches in quadrants <b>${k > 0 ? 'I and III' : 'II and IV'}</b>. The point (1, ${sg(k)}) is on the curve.`,
          note: Math.abs(k) >= 5 ? 'A bigger |<i>k</i>| pushes the branches further from the axes.' : '',
        }),
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: K + ' ≠ 0. Which sketch could show <i>y</i> = ' + K + X + '² − ' + K + ' (green) and <i>y</i> = [[f:k/x]] (blue) on the same axes?', options: [{ k: -1.5, A: 1, C: 1 }, { k: 1.5, A: 1, C: 1 }, { k: 1.5, A: -1, C: -1 }, { k: -1.5, A: -1, C: 1.5 }].map((o, i) => hmini({ k: o.k, A: o.A, B: 0, C: o.C, label: 'Option ' + 'ABCD'[i] })), answer: 3,
          hint: 'Try ' + K + ' &gt; 0 and ' + K + ' &lt; 0. Where is the parabola\'s vertex (0, −' + K + ')?', solution: [K + ' &gt; 0: parabola opens up with vertex (0, −' + K + ') <b>below</b> O; hyperbola in I and III. No option shows this.', K + ' &lt; 0: parabola opens down with vertex <b>above</b> O; hyperbola in II and IV: <b>D</b>.'] },
        { id: '1b', level: 2, type: 'mcq', prompt: 'Which sketch could show <i>y</i> = [[f:k/x]] (blue) and <i>y</i> = ' + K + X + ' − ' + K + ' (red) on the same axes?', options: [{ k: 1.5, m: -1, c: 1 }, { k: 1.5, m: 1, c: 1 }, { k: 1.5, m: 1, c: -1 }, { k: -1.5, m: -1, c: -1 }].map((o, i) => hmini({ ...o, label: 'Option ' + 'ABCD'[i] })), answer: 2,
          hint: 'The line has gradient ' + K + ' and <i>y</i>-intercept −' + K + ': opposite signs.', solution: [K + ' &gt; 0: hyperbola in I and III, rising line crossing below O: <b>C</b>.', '(If ' + K + ' &lt; 0 the line would fall and cross above O; D has it crossing below.)'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'The graphs of <i>y</i> = ' + X + ' − 2' + N + ' + 4, <i>y</i> = ' + X + '² + (' + N + ' − 1)' + X + ' − 3 and <i>y</i> = [[f:n + 1/x]] are drawn on the same axes: the line crosses the <i>y</i>-axis above O, the parabola\'s vertex is to the right of the <i>y</i>-axis, and the hyperbola is in quadrants I and III. Find the range of ' + N + '.', template: '{0}', blanks: [{ kind: 'ineq', answer: '-1<n<1' }],
          hint: 'Write one inequality for each graph, then combine.', solution: ['Line: −2' + N + ' + 4 &gt; 0, so ' + N + ' &lt; 2.', 'Parabola: −[[f:n − 1/2]] &gt; 0, so ' + N + ' &lt; 1.', 'Hyperbola: ' + N + ' + 1 &gt; 0, so ' + N + ' &gt; −1.', 'Together: <b>−1 &lt; ' + N + ' &lt; 1</b>.'] },
      ],
    },
    {
      title: 'New curves from y = k/x', icon: '🔀', idea: 'Slide the hyperbola',
      master: {
        prompt: 'Aisyah plots some points of <i>y</i> = [[f:3/x − 1]] − 2. (1) How is its graph obtained from <i>y</i> = [[f:3/x]]? (2) Solve [[f:3/x − 1]] − 2 &gt; −3.',
        art: () => plane({ x0: -6, x1: 7, y0: -7, y1: 4, s: 22, xt: 1, yt: 1, curves: [{ f: x => 3 / (x - 1) - 2, color: '#4b4fc9' }], lines: [{ x: 1, color: '#9aa3c7' }, { y: -2, color: '#9aa3c7' }, { y: -3, color: '#ff6b5b', text: 'y = −3' }], pts: [{ x: -2, y: -3, label: '(−2, −3)', d: 'nw' }], maxw: 320, label: 'The graph of y = 3/(x − 1) − 2 with dashed lines x = 1 and y = −2, and the line y = −3' }),
        try: { ask: 'Have a go at (2).', template: X + ' &lt; {0} or ' + X + ' &gt; {1}', blanks: [{ answer: -2, signed: true, label: 'left part' }, { answer: 1, label: 'right part' }], hint: 'Where does the curve cross <i>y</i> = −3? Then look at the picture: where is the curve above that line?' },
        steps: [
          { why: '(1) ' + X + ' − 1 in place of ' + X + ' moves the graph 1 right; "− 2" moves it 2 down.', text: 'Move <i>y</i> = [[f:3/x]] <b>1 unit right and 2 units down</b>. The axes it never touches move to the lines ' + X + ' = 1 and <i>y</i> = −2.' },
          { why: '(2) Where is the curve at height −3?', text: '[[f:3/x − 1]] = −1 → ' + X + ' − 1 = −3 → ' + X + ' = −2.' },
          { why: 'Read the picture: the right branch is always above −2; the left branch is above −3 to the left of ' + X + ' = −2.', text: '<b>' + X + ' &lt; −2 or ' + X + ' &gt; 1</b>.' },
        ],
        tip: 'The graph of <i>y</i> = [[f:k/x − h]] + <i>q</i> is <i>y</i> = [[f:k/x]] moved <i>h</i> right and <i>q</i> up. Its branches hug the lines <i>x</i> = <i>h</i> and <i>y</i> = <i>q</i>, and it is symmetric about the point (<i>h</i>, <i>q</i>).',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'The graph of <i>y</i> = −[[f:4/x − 1]] is symmetric about one point. Which?', template: '({0}, {1})', blanks: [{ answer: 1, label: 'x' }, { answer: 0, label: 'y' }],
          hint: '<i>y</i> = −[[f:4/x]] is symmetric about O. How has it moved?', solution: ['It is <i>y</i> = −[[f:4/x]] moved 1 right, so the centre moves from O to <b>(1, 0)</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Explore <i>y</i> = −[[f:12/x² + 2]] with a table:' + table([X, '−2', '−1', '0', '1', '2'], [[Y, '−2', '−4', '<i>a</i>', '−4', '−2']]) + 'Find <i>a</i>, and the smallest value of the function.', template: '<i>a</i> = {0}; smallest value {1}', blanks: [{ answer: -6, signed: true, label: 'a' }, { answer: -6, signed: true, label: 'smallest' }],
          hint: '' + X + '² + 2 is smallest when ' + X + ' = 0. What does that do to the fraction?', solution: ['<i>a</i> = −[[f:12/2]] = −6.', X + '² + 2 ≥ 2, so [[f:12/x² + 2]] ≤ 6 and <i>y</i> ≥ −6: the smallest value is <b>−6</b>, at ' + X + ' = 0. (The graph is a valley shape, symmetric about the <i>y</i>-axis.)'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'Solve −[[f:4/x − 1]] + 2 ≥ −2.', template: X + ' &lt; {0} or ' + X + ' ≥ {1}', blanks: [{ answer: 1, label: 'left part' }, { answer: 2, label: 'right part' }],
          hint: 'The graph is <i>y</i> = −[[f:4/x]] moved 1 right and 2 up. Where does it equal −2?', solution: ['−[[f:4/x − 1]] = −4 gives ' + X + ' = 2.', 'Left of ' + X + ' = 1 the curve is above 2 (always ≥ −2). Right of ' + X + ' = 1 it rises from far below towards 2, passing −2 at ' + X + ' = 2.', '<b>' + X + ' &lt; 1 or ' + X + ' ≥ 2</b>.'] },
      ],
    },
    {
      title: 'Inverse proportion in real life', icon: '💡', idea: 'Product stays the same',
      master: {
        prompt: 'In a Science lab, Chloe connects a 12 V battery, a bulb with resistance 2 Ω and a variable resistor <i>R</i> Ω in series. The current is <i>I</i> = [[f:12/R + 2]] amperes. (1) For what <i>R</i> is the current 3 A? (2) What is the current when <i>R</i> = 6?',
        try: { ask: 'Have a go first.', template: '(1) <i>R</i> = {0} Ω; (2) <i>I</i> = {1} A', blanks: [{ answer: 2, label: 'R' }, { answer: 1.5, label: 'I' }], hint: 'The product <i>I</i>(<i>R</i> + 2) is always 12.' },
        steps: [
          { why: '(1) 3(<i>R</i> + 2) = 12.', text: '<i>R</i> + 2 = 4, <b><i>R</i> = 2 Ω</b>.' },
          { why: '(2) Substitute.', text: '<i>I</i> = [[f:12/8]] = <b>1.5 A</b>.' },
          { why: 'The graph is <i>I</i> = [[f:12/R]] moved 2 left, kept for <i>R</i> ≥ 0.', text: 'As <i>R</i> grows, <i>I</i> keeps falling towards 0 but never reaches it.' },
        ],
        tip: 'In real life, look for a <b>product that stays the same</b>: cost × people, speed × time, current × resistance. Only the part of the graph that makes sense in the story (often ' + X + ' &gt; 0) is used.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'Arjun cycles 12 km along the Park Connector. At 16 km/h, how many minutes does it take? At what speed would it take 1 hour?', template: '{0} min; {1} km/h', blanks: [{ answer: 45, label: 'minutes' }, { answer: 12, label: 'speed' }],
          hint: 'Time = [[f:12/speed]] hours.', solution: ['[[f:12/16]] h = 0.75 h = <b>45 min</b>.', '12 km in 1 h: <b>12 km/h</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'In Chloe\'s circuit, <i>I</i> = [[f:12/R + 2]]. For which values of <i>R</i> &gt; 0 is <i>I</i> ≥ 6 − <i>R</i>?', template: '<i>R</i> ≥ {0}', blanks: [{ answer: 4 }],
          hint: 'Multiply by <i>R</i> + 2 (positive): 12 ≥ (6 − <i>R</i>)(<i>R</i> + 2).', solution: ['12 ≥ −<i>R</i>² + 4<i>R</i> + 12 ⇔ <i>R</i>² − 4<i>R</i> ≥ 0 ⇔ <i>R</i>(<i>R</i> − 4) ≥ 0.', 'With <i>R</i> &gt; 0: <b><i>R</i> ≥ 4</b>. (At <i>R</i> = 0 the two sides are equal too, but the question asks for <i>R</i> &gt; 0.)'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The point (2, −3) is on the graph of <i>y</i> = [[f:k/x]]. Find ' + K + '.', template: K + ' = {0}', blanks: [{ answer: -6, signed: true }],
      hint: K + ' = <i>xy</i>.', solution: [K + ' = 2 × (−3) = <b>−6</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'In which quadrants is the graph of <i>y</i> = −[[f:6/x]]?', options: ['I and III', 'II and IV', 'I and II', 'III and IV'], answer: 1,
      hint: K + ' = −6 &lt; 0.', solution: ['<i>k</i> &lt; 0: <b>II and IV</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'The graph of <i>y</i> = [[f:m − 2/x]] lies in quadrants II and IV. Find the range of <i>m</i>.', template: '{0}', blanks: [{ kind: 'ineq', answer: 'm<2' }],
      hint: 'Quadrants II and IV need a negative constant.', solution: ['<i>m</i> − 2 &lt; 0: <b><i>m</i> &lt; 2</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'Wei Ming says: "For <i>y</i> = −[[f:6/x]], <i>y</i> increases as ' + X + ' increases, so <i>y</i> at ' + X + ' = 1 is bigger than <i>y</i> at ' + X + ' = −1." What is wrong?', options: ['<i>y</i> increases along each branch separately, not across the gap at ' + X + ' = 0: <i>y</i>(−1) = 6 but <i>y</i>(1) = −6.', 'Nothing: −6 is bigger than 6.', '<i>y</i> decreases as ' + X + ' increases for this graph.', 'The graph is not defined at ' + X + ' = 1.'], answer: 0,
      hint: 'Work out both values.', solution: ['<i>y</i>(−1) = 6 and <i>y</i>(1) = −6, so his conclusion is false.', 'On each branch, <i>y</i> does increase. But the graph breaks at ' + X + ' = 0, so you cannot compare across the two branches: <b>the first option</b>.'] },
    { id: 'w2', level: 2, think: 'data', type: 'mcq', prompt: 'Aisyah times her 12 km ride at different average speeds and records:' + table(['Speed (km/h)', '8', '10', '12', '15'], [['Time (h)', '1.5', '1.3', '1', '0.8']]) + 'One time was written down wrongly. Which?', options: ['1.5', '1.3', '1', '0.8'], answer: 1,
      hint: 'Speed × time should always be 12.', solution: ['8 × 1.5 = 12, 12 × 1 = 12, 15 × 0.8 = 12, but 10 × 1.3 = 13.', 'The time at 10 km/h should be 1.2 h: <b>1.3</b> is wrong.'] },
    { id: 'd', level: 2, exam: true, type: 'mcq', prompt: 'The parabola <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i> opens upwards, crosses the <i>y</i>-axis below O, and has its vertex just to the right of the <i>y</i>-axis. Which sketch could show <i>y</i> = <i>ax</i> + <i>b</i> (red) and <i>y</i> = [[f:c/x]] (blue)?', options: [{ k: -1.5, m: 1, c: -1 }, { k: -1.5, m: 1, c: 1 }, { k: 1.5, m: -1, c: -1 }, { k: 1.5, m: 1, c: -1 }].map((o, i) => hmini({ ...o, label: 'Option ' + 'ABCD'[i] })), answer: 0,
      hint: 'From the parabola: <i>a</i> &gt; 0, <i>c</i> &lt; 0, and −[[f:b/2a]] &gt; 0.', solution: ['<i>a</i> &gt; 0, so <i>b</i> &lt; 0; and <i>c</i> &lt; 0.', 'Line: rising, crossing the <i>y</i>-axis below O. Hyperbola: quadrants II and IV. <b>A</b>.'] },
    { id: 'e', level: 3, exam: true, type: 'blanks', prompt: 'Solve [[f:6/x]] &gt; ' + X + ' + 1.', template: X + ' &lt; {0} or 0 &lt; ' + X + ' &lt; {1}', blanks: [{ answer: -3, signed: true, label: 'left part' }, { answer: 2, label: 'right part' }],
      hint: 'The two graphs meet where 6 = ' + X + '(' + X + ' + 1). Sketch both.', solution: [X + '² + ' + X + ' − 6 = 0 at ' + X + ' = −3 and 2: the meeting points (−3, −2) and (2, 3).', 'The hyperbola is above the line for ' + X + ' &lt; −3 and for 0 &lt; ' + X + ' &lt; 2 (it is not defined at 0).', '<b>' + X + ' &lt; −3 or 0 &lt; ' + X + ' &lt; 2</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics (Sec 3–4) includes graphs of <i>y</i> = <i>ax</i><sup><i>n</i></sup> for <i>n</i> = −1 and −2, and inverse proportion in context. Moved hyperbolas such as <i>y</i> = [[f:3/x − 1]] − 2 go beyond the syllabus and preview Additional Mathematics.<br><b>Common mistakes.</b> Saying "<i>y</i> decreases as <i>x</i> increases" for the whole graph rather than on each branch; joining the two branches across <i>x</i> = 0; forgetting that the curve never meets the axes.<br><b>Tip.</b> In stories, look for a product that stays the same. <b>21st Century Competencies.</b> Pupils find the flaw in a claim that compares across the two branches (critical thinking) and spot a wrong entry in a data table by checking the constant product (information literacy). The opening story shows a class sharing a gift for their teacher without pressuring anyone to pay (respect, care).',
};

export default { s3t08 };
