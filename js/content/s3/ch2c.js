// S3 Chapter 2 · Quadratic Functions — topic 6 (moving and reflecting parabolas). Original content, Singapore context.
import { plane } from './draw.js';

const X = '<i>x</i>', K = '<i>k</i>';
const r2 = v => Math.round(v * 100) / 100;
const sg = v => (v < 0 ? '−' + r2(-v) : String(r2(v)));
const jump = h => x => -0.5 * (x - h) * (x - h) + 4 * (x - h);

const s3t06 = {
  id: 's3t06',
  title: 'Moving and Reflecting Parabolas',
  beyond: 'A-Math topic',
  intro: 'Slide a parabola, flip it over an axis, or fold the part below the <i>x</i>-axis upwards. Each move changes the equation in a simple way, and the vertex tells you where everything has gone.',
  skills: ['Sliding a parabola', 'Reflecting in an axis', 'Folding up: |y|'],
  hook: {
    kicker: 'Start here',
    title: 'Can the jump start from the ledge?',
    story: 'Arjun is coding a platform game in Infocomm Club. His character jumps along the curve <i>y</i> = −0.5<i>x</i>² + 4<i>x</i>: it takes off at (0, 0), lands at (8, 0) and reaches its top at (4, 8). Now he wants exactly the same jump to start from a ledge at <b>(3, 2)</b>.',
    talk: [
      { who: 'arjun', mood: 'think', text: 'Same shape, just moved 3 right and 2 up. Do I have to work out a whole new equation?' },
      { who: 'chloe', mood: 'think', text: 'Every point moves the same way, so the top moves too.' },
      { who: 'weiming', mood: 'happy', text: 'Then the top is easy. The equation is the tricky part.' },
    ],
    try: { ask: 'Where is the top of the jump from the ledge?', template: '({0}, {1})', blanks: [{ answer: 7, label: 'x' }, { answer: 10, label: 'y' }],
      hint: 'The old top was (4, 8). Move it 3 right and 2 up.' },
    explorer: {
      title: 'Slide the jump',
      intro: 'Slide the take-off point along the ground. The dashed curve is the original jump.',
      slider: { min: -2, max: 5, step: 1, value: 2, label: 'Moved right by', unit: '' },
      view: h => ({
        svg: plane({ x0: -3, x1: 14, y0: -1, y1: 10, s: 24, xt: 2, yt: 2, curves: [{ f: jump(0), from: 0, to: 8, color: '#9aa3c7', dash: true }, { f: jump(h), from: h, to: h + 8, color: '#4b4fc9' }], pts: [{ x: 4 + h, y: 8, label: `(${sg(4 + h)}, 8)`, d: 'n', color: '#ff6b5b' }], grid: false, drag: { min: -2, max: 5 }, maxw: 460, label: 'The jump curve slid along the x-axis' }),
        readout: `Moved ${h < 0 ? sg(-h) + ' to the left' : h + ' to the right'}: <i>y</i> = −0.5(<i>x</i> − ${h < 0 ? '(' + sg(h) + ')' : h})² + 4(<i>x</i> − ${h < 0 ? '(' + sg(h) + ')' : h}). Top at (<b>${sg(4 + h)}</b>, 8).`,
        note: h === 3 ? 'Each new point at <i>x</i> has the height the old jump had at <i>x</i> − 3. That is why <i>x</i> is replaced by <i>x</i> − 3.' : h < 0 ? 'Moving left: <i>x</i> − (−2) = <i>x</i> + 2.' : '',
      }),
    },
    build: {
      head: 'Now write the new equation',
      intro: 'In vertex form the original jump is <i>y</i> = −0.5(<i>x</i> − 4)² + 8. Write the jump from the ledge in vertex form.',
      rows: [{ label: '<i>y</i> = ', answer: '-0.5(x-7)^2+10', show: '−0.5(x − 7)² + 10' }],
      after: 'Moving 3 right replaces <i>x</i> by <i>x</i> − 3; moving 2 up adds 2. In vertex form, the vertex simply moves from (4, 8) to (7, 10), and the −0.5 (the shape) does not change. Check: at <i>x</i> = 3, <i>y</i> = −0.5 × 16 + 10 = 2, the ledge ✓',
    },
    decide: { id: 'hook', level: 2, type: 'mcq', prompt: 'Chloe suggests a "gravity flip" level, where the whole screen is flipped upside down in the <i>x</i>-axis. What does the original jump <i>y</i> = −0.5<i>x</i>² + 4<i>x</i> become?', options: ['<i>y</i> = 0.5<i>x</i>² − 4<i>x</i>', '<i>y</i> = 0.5<i>x</i>² + 4<i>x</i>', '<i>y</i> = −0.5<i>x</i>² − 4<i>x</i>', '<i>y</i> = −0.5<i>x</i>² + 4<i>x</i> − 8'], answer: 0,
      hint: 'Flipping in the <i>x</i>-axis sends (<i>x</i>, <i>y</i>) to (<i>x</i>, −<i>y</i>). The top (4, 8) goes to (4, −8).', solution: ['Every height changes sign: <i>y</i> = −(−0.5<i>x</i>² + 4<i>x</i>) = <b>0.5<i>x</i>² − 4<i>x</i></b>.', 'Check: the vertex is now at (4, −8), and the curve still passes through (0, 0) and (8, 0).'] },
    wrap: [
      { who: 'arjun', mood: 'happy', text: 'Both levels work. I\'m putting "Gravity flip: idea by Chloe" in the credits screen.' },
      { who: 'leo', mood: 'teach', text: 'Moving and flipping change the equation in a fixed way. <b>Type 1</b> is sliding; <b>Type 2</b> is flipping.' },
    ],
  },
  types: [
    {
      title: 'Sliding a parabola', icon: '↔️', idea: 'Move the vertex',
      master: {
        prompt: 'The parabola <i>y</i> = 2' + X + '² + 8' + X + ' + 5 is moved 3 units to the right and then 4 units up. Find the equation of the new parabola in the form <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i>.',
        try: { ask: 'Have a go first.', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '2x^2-4x+3' }], hint: 'Complete the square to find the vertex. Then move the vertex.' },
        steps: [
          { why: 'Vertex form shows the vertex.', text: '<i>y</i> = 2(' + X + '² + 4' + X + ') + 5 = 2(' + X + ' + 2)² − 8 + 5 = 2(' + X + ' + 2)² − 3. Vertex (−2, −3).' },
          { why: 'Move the vertex 3 right and 4 up. The shape (the 2) stays.', text: 'New vertex (1, 1): <i>y</i> = 2(' + X + ' − 1)² + 1.' },
          { why: 'Expand.', text: '<b><i>y</i> = 2' + X + '² − 4' + X + ' + 3</b>.' },
        ],
        tip: 'To move <i>y</i> = <i>f</i>(<i>x</i>) <i>h</i> units right and <i>k</i> units up, write <i>y</i> = <i>f</i>(<i>x</i> − <i>h</i>) + <i>k</i>. "Right" goes with a minus sign inside the bracket. In vertex form <i>y</i> = <i>a</i>(<i>x</i> − <i>p</i>)² + <i>q</i>, just move the vertex (<i>p</i>, <i>q</i>).',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'The parabola <i>y</i> = (' + X + ' − 1)² + 2 is moved 2 units to the left and 3 units down. Find its new equation in the form <i>y</i> = ' + X + '² + <i>bx</i> + <i>c</i>.', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: 'x^2+2x' }],
          hint: 'The vertex moves from (1, 2) to (−1, −1).', solution: ['New vertex (−1, −1): <i>y</i> = (' + X + ' + 1)² − 1.', 'Expanded: <b><i>y</i> = ' + X + '² + 2' + X + '</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'How must <i>y</i> = ' + X + '² + 2' + X + ' − 1 be moved to give <i>y</i> = ' + X + '² − 4' + X + ' + 1?', template: '{0} units right and {1} units down', blanks: [{ answer: 3, label: 'right' }, { answer: 1, label: 'down' }],
          hint: 'Compare the two vertices.', solution: ['<i>y</i> = (' + X + ' + 1)² − 2 has vertex (−1, −2). <i>y</i> = (' + X + ' − 2)² − 3 has vertex (2, −3).', 'The vertex moves <b>3 right and 1 down</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'The parabola <i>y</i> = −2' + X + '² is moved so that its vertex is at (3, −1). Where does the new parabola cross the <i>y</i>-axis?', template: '(0, {0})', blanks: [{ answer: -19, signed: true }],
          hint: 'The new equation is <i>y</i> = −2(' + X + ' − 3)² − 1. Put ' + X + ' = 0.', solution: ['<i>y</i> = −2(0 − 3)² − 1 = −18 − 1 = <b>−19</b>.'] },
      ],
    },
    {
      title: 'Reflecting in an axis', icon: '🪞', idea: 'Change a sign',
      master: {
        prompt: 'The parabola <i>y</i> = ' + X + '² + 2' + X + ' − 3 is reflected in the <i>x</i>-axis, and the result is then reflected in the <i>y</i>-axis. Find the final equation.',
        art: () => plane({ x0: -4.5, x1: 4.5, y0: -5, y1: 5, s: 26, xt: 1, yt: 1, curves: [{ f: x => x * x + 2 * x - 3, label: 'start', at: -3.6, dx: -4, dy: 4 }, { f: x => -x * x - 2 * x + 3, color: '#9aa3c7', dash: true }, { f: x => -x * x + 2 * x + 3, color: '#ff6b5b', label: 'end', at: 3.5, dx: 4 }], pts: [{ x: -1, y: -4, label: '(−1, −4)', d: 's' }, { x: 1, y: 4, label: '(1, 4)', d: 'ne' }], maxw: 320, label: 'A parabola, its reflection in the x-axis (dashed), and then in the y-axis' }),
        try: { ask: 'Have a go first.', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '-x^2+2x+3' }], hint: 'Reflecting in the <i>x</i>-axis changes the sign of <i>y</i>. Reflecting in the <i>y</i>-axis changes the sign of ' + X + '.' },
        steps: [
          { why: 'In the <i>x</i>-axis: (' + X + ', <i>y</i>) → (' + X + ', −<i>y</i>). Replace <i>y</i> by −<i>y</i>.', text: '−<i>y</i> = ' + X + '² + 2' + X + ' − 3, so <i>y</i> = −' + X + '² − 2' + X + ' + 3 (dashed).' },
          { why: 'In the <i>y</i>-axis: (' + X + ', <i>y</i>) → (−' + X + ', <i>y</i>). Replace ' + X + ' by −' + X + '.', text: '<i>y</i> = −(−' + X + ')² − 2(−' + X + ') + 3 = <b>−' + X + '² + 2' + X + ' + 3</b>.' },
          { why: 'Check with the vertex.', text: '(−1, −4) → (−1, 4) → (1, 4). And −' + X + '² + 2' + X + ' + 3 = −(' + X + ' − 1)² + 4 has vertex (1, 4) ✓' },
        ],
        tip: 'Reflect in the <i>x</i>-axis: <i>y</i> = −<i>f</i>(<i>x</i>), and the parabola opens the other way. Reflect in the <i>y</i>-axis: <i>y</i> = <i>f</i>(−<i>x</i>), so only the odd-power terms change sign. Doing both is a half-turn about the origin.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Reflect <i>y</i> = 2' + X + '² − 4' + X + ' + 1 in the <i>y</i>-axis. Give the new equation.', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '2x^2+4x+1' }],
          hint: 'Replace ' + X + ' by −' + X + '.', solution: ['2(−' + X + ')² − 4(−' + X + ') + 1 = <b>2' + X + '² + 4' + X + ' + 1</b>.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'Which move takes <i>y</i> = ' + X + '² − 4' + X + ' + 3 onto <i>y</i> = −' + X + '² − 4' + X + ' − 3?', options: ['A reflection in the <i>x</i>-axis', 'A reflection in the <i>y</i>-axis', 'A reflection in the <i>x</i>-axis, then in the <i>y</i>-axis', 'A translation'], answer: 2,
          hint: 'Try each one. The vertex (2, −1) must go to the new vertex.', solution: ['The new parabola is −(' + X + ' + 2)² + 1, vertex (−2, 1). The old vertex is (2, −1): both coordinates changed sign.', 'So it is <b>both reflections</b> (a half-turn about the origin). The opening also flipped, so it cannot be a translation.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'Reflect <i>y</i> = ' + X + '² − 2' + X + ' − 3 in the line ' + X + ' = 3. Give the new equation in the form <i>y</i> = ' + X + '² + <i>bx</i> + <i>c</i>.', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: 'x^2-10x+21' }],
          hint: 'The shape stays the same; only the vertex moves. Where does (1, −4) go?', solution: ['The vertex (1, −4) is 2 left of the line ' + X + ' = 3, so its image is 2 right: (5, −4).', 'The shape and direction stay: <i>y</i> = (' + X + ' − 5)² − 4 = <b>' + X + '² − 10' + X + ' + 21</b>.'] },
      ],
    },
    {
      title: 'Folding up: |y|', icon: '〽️', idea: 'Flip the part below',
      master: {
        prompt: 'The equation |' + X + '² − 2' + X + ' − 3| = ' + K + ' has exactly four solutions. Find the range of ' + K + '.',
        try: { ask: 'Have a go first. What does the graph of <i>y</i> = |' + X + '² − 2' + X + ' − 3| look like?', template: '{0}', blanks: [{ kind: 'ineq', answer: '0<k<4' }], hint: 'Draw <i>y</i> = ' + X + '² − 2' + X + ' − 3 and fold the part below the <i>x</i>-axis upwards. Then slide a flat line <i>y</i> = ' + K + '.' },
        steps: [
          { why: '<i>y</i> = ' + X + '² − 2' + X + ' − 3 = (' + X + ' − 1)² − 4 dips below the axis between −1 and 3, down to (1, −4).', text: 'Taking | | keeps the parts above the axis and folds the dip up: the vertex (1, −4) becomes a bump at (1, 4). The graph looks like a W.' },
          { why: 'Count where the flat line <i>y</i> = ' + K + ' meets the W.', text: K + ' &lt; 0: none. ' + K + ' = 0: two. 0 &lt; ' + K + ' &lt; 4: <b>four</b>. ' + K + ' = 4: three (it touches the bump). ' + K + ' &gt; 4: two.' },
          { why: 'Answer.', text: '<b>0 &lt; ' + K + ' &lt; 4</b>.' },
        ],
        tip: 'To draw <i>y</i> = |<i>f</i>(<i>x</i>)|, draw <i>y</i> = <i>f</i>(<i>x</i>) and reflect only the parts below the <i>x</i>-axis. The number of solutions of |<i>f</i>(<i>x</i>)| = <i>k</i> is the number of times the line <i>y</i> = <i>k</i> meets this graph.',
      },
      explorer: {
        title: 'Slide the line y = k',
        intro: 'The W is <i>y</i> = |' + X + '² − 2' + X + ' − 3|. Count the crossings as you move the line.',
        slider: { min: -1, max: 6, step: 0.5, value: 2, label: 'Value of k', unit: '' },
        view: k => {
          const n = k < 0 ? 0 : k === 0 ? 2 : k < 4 ? 4 : k === 4 ? 3 : 2;
          const xs = [];
          if (k >= 0) { const a = Math.sqrt(4 + k); xs.push(1 - a, 1 + a); if (k < 4) { const b = Math.sqrt(4 - k); xs.push(1 - b); if (k > 0) xs.push(1 + b); } else if (k === 4) xs.push(1); }
          return {
            svg: plane({ x0: -3, x1: 5, y0: -2, y1: 7, s: 30, xt: 1, yt: 1, curves: [{ f: x => x * x - 2 * x - 3, color: '#c9cde6', dash: true }, { f: x => Math.abs(x * x - 2 * x - 3), color: '#4b4fc9' }], lines: [{ y: k, color: '#ff6b5b', text: 'y = ' + sg(k) }], pts: xs.map(x => ({ x, y: k, color: '#ff6b5b' })), grid: false, maxw: 360, label: 'The W-shaped graph of y = |x² − 2x − 3| and the line y = k' }),
            readout: `<i>k</i> = ${sg(k)}: the line meets the W at <b>${n}</b> point${n === 1 ? '' : 's'}.`,
            note: k === 4 ? 'Touching the top of the bump counts once: 3 solutions.' : k === 0 ? 'On the axis the line only meets the two roots, −1 and 3.' : '',
          };
        },
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'How many solutions does |' + X + '² − 2' + X + ' − 3| = 4 have?', template: '{0}', blanks: [{ answer: 3 }],
          hint: 'The line <i>y</i> = 4 passes through the top of the folded bump.', solution: ['' + X + '² − 2' + X + ' − 3 = 4 gives ' + X + ' = 1 ± 2√2 (two solutions).', X + '² − 2' + X + ' − 3 = −4 gives (' + X + ' − 1)² = 0, ' + X + ' = 1 (one solution).', 'Total <b>3</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'For |' + X + '² − 4' + X + '| = 3, how many solutions are there, and what is the largest one (exact value)?', template: '{0} solutions; largest {1}', blanks: [{ answer: 4, label: 'how many' }, { kind: 'exact', answer: '2+√7', label: 'largest' }],
          hint: 'The fold of <i>y</i> = ' + X + '² − 4' + X + ' reaches up to 4. Solve ' + X + '² − 4' + X + ' = 3 and ' + X + '² − 4' + X + ' = −3.', solution: [X + '² − 4' + X + ' = −3: (' + X + ' − 1)(' + X + ' − 3) = 0, ' + X + ' = 1 or 3.', X + '² − 4' + X + ' = 3: (' + X + ' − 2)² = 7, ' + X + ' = 2 ± √7.', '<b>4</b> solutions; the largest is <b>2 + √7</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The parabola <i>y</i> = 3(' + X + ' + 2)² − 5 is moved 4 units to the right. Where is its new vertex?', template: '({0}, {1})', blanks: [{ answer: 2, label: 'x' }, { answer: -5, signed: true, label: 'y' }],
      hint: 'The old vertex is (−2, −5).', solution: ['(−2 + 4, −5) = <b>(2, −5)</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Reflect <i>y</i> = ' + X + '² + 3' + X + ' in the <i>x</i>-axis.', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '-x^2-3x' }],
      hint: 'Every <i>y</i> changes sign.', solution: ['<b><i>y</i> = −' + X + '² − 3' + X + '</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Moving <i>y</i> = ' + X + '² + <i>b</i>' + X + ' + <i>c</i> 2 units right and 3 units down gives <i>y</i> = ' + X + '² − 2' + X + ' + 1. Find <i>b</i> and <i>c</i>.', template: '<i>b</i> = {0}, <i>c</i> = {1}', blanks: [{ answer: 2, label: 'b' }, { answer: 4, label: 'c' }],
      hint: 'Work backwards: move <i>y</i> = (' + X + ' − 1)² 2 units left and 3 units up.', solution: ['The final vertex is (1, 0). Before the move it was (−1, 3).', '<i>y</i> = (' + X + ' + 1)² + 3 = ' + X + '² + 2' + X + ' + 4: <b><i>b</i> = 2, <i>c</i> = 4</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'Wei Ming says: "Moving <i>y</i> = ' + X + '² 3 units to the right gives <i>y</i> = (' + X + ' + 3)², because right is the plus direction." Which is the best explanation of his mistake?', options: ['The new graph has its vertex at ' + X + ' = 3, and (' + X + ' + 3)² is 0 at ' + X + ' = −3. He needs (' + X + ' − 3)².', 'He should write <i>y</i> = ' + X + '² + 3.', 'He is right.', 'He should write <i>y</i> = 3' + X + '².'], answer: 0,
      hint: 'Where is the vertex of <i>y</i> = (' + X + ' + 3)²?', solution: ['(' + X + ' + 3)² is smallest at ' + X + ' = −3, so that graph moved <b>left</b>.', 'The new point at ' + X + ' has the height the old graph had at ' + X + ' − 3, so the answer is <i>y</i> = (' + X + ' − 3)². <b>The first explanation</b>.'] },
    { id: 'w2', level: 2, think: 'check', type: 'mcq', prompt: 'Chloe claims: "Reflecting a parabola in the <i>x</i>-axis and then in the <i>y</i>-axis gives the same result as doing it in the other order." Test her claim on <i>y</i> = ' + X + '² − 4' + X + ' + 3. What do you find?', options: ['Both orders give <i>y</i> = −' + X + '² − 4' + X + ' − 3, so the claim holds here.', 'One order gives <i>y</i> = −' + X + '² + 4' + X + ' − 3, so the claim is false.', 'Both orders give <i>y</i> = ' + X + '² + 4' + X + ' + 3.', 'The claim only works for parabolas through the origin.'], answer: 0,
      hint: 'Do it both ways. Each reflection changes the sign of one coordinate.', solution: ['<i>x</i>-axis first: −' + X + '² + 4' + X + ' − 3; then <i>y</i>-axis: −' + X + '² − 4' + X + ' − 3.', '<i>y</i>-axis first: ' + X + '² + 4' + X + ' + 3; then <i>x</i>-axis: −' + X + '² − 4' + X + ' − 3.', 'The same: <b>the first option</b>. In general both orders send (' + X + ', <i>y</i>) to (−' + X + ', −<i>y</i>), so Chloe is right for every graph.'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: 'The parabola <i>y</i> = ' + X + '² − 6' + X + ' + 8 is moved <i>h</i> units to the left (<i>h</i> &gt; 0) so that it passes through the origin. Find every possible value of <i>h</i>.', template: '<i>h</i> = {0}', blanks: [{ kind: 'set', answer: [2, 4] }],
      hint: 'The parabola crosses the <i>x</i>-axis at 2 and 4. Which of those points can be moved to the origin?', solution: ['The roots are 2 and 4. Moving left by <i>h</i> puts a root at 0 when <i>h</i> = 2 or 4.', 'Check with algebra: (0 + <i>h</i>)² − 6<i>h</i> + 8 = 0 → <i>h</i> = 2 or 4. <b><i>h</i> = 2 or 4</b>.'] },
    { id: 'e', level: 3, exam: true, type: 'blanks', prompt: 'Solve |' + X + '² − 2' + X + ' − 3| = ' + X + ' + 1.', template: X + ' = {0}', blanks: [{ kind: 'set', answer: [-1, 2, 4] }],
      hint: X + '² − 2' + X + ' − 3 = (' + X + ' − 3)(' + X + ' + 1). Split into the parts where it is ≥ 0 and &lt; 0.', solution: [X + ' ≤ −1 or ' + X + ' ≥ 3: (' + X + ' − 3)(' + X + ' + 1) = ' + X + ' + 1 → (' + X + ' + 1)(' + X + ' − 4) = 0 → ' + X + ' = −1 or 4.', '−1 &lt; ' + X + ' &lt; 3: −(' + X + ' − 3)(' + X + ' + 1) = ' + X + ' + 1 → (' + X + ' + 1)(2 − ' + X + ') = 0 → ' + X + ' = 2.', '<b>' + X + ' = −1, 2 or 4</b>. (A sketch of the W and the line <i>y</i> = ' + X + ' + 1 shows three meeting points.)'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics (Sec 3–4) sketches <i>y</i> = ±(<i>x</i> − <i>p</i>)² + <i>q</i>; moving a graph and reflecting it in an axis go a little further, and graphs of |<i>f</i>(<i>x</i>)| are <b>Additional Mathematics</b> (modulus functions).<br><b>Common mistakes.</b> Writing (<i>x</i> + 3) for a move 3 to the right; changing the sign of every term when reflecting in the <i>y</i>-axis (only the odd powers change); folding the whole graph rather than only the part below the axis.<br><b>Tip.</b> Track the vertex: it tells you where the parabola has gone, and the coefficient of <i>x</i>² tells you its shape. <b>21st Century Competencies.</b> Pupils spot and explain a sign error (critical thinking) and test a classmate\'s general claim on an example before trusting it (critical thinking). The opening story shows Arjun crediting a classmate\'s idea in his game (integrity, respect).',
};

export default { s3t06 };
