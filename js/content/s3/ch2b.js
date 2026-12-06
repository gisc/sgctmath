// S3 Chapter 2 · Quadratic Functions — topic 5 (graphs, equations and inequalities). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { plane, table } from './draw.js';

const X = '<i>x</i>', Y = '<i>y</i>', M = '<i>m</i>', K = '<i>k</i>', Tt = '<i>t</i>';
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;
const sg = v => (v < 0 ? '−' + r2(-v) : String(r2(v)));
const pr = v => (v < 0 ? '(' + sg(v) + ')' : sg(v));

const s3t05 = {
  id: 's3t05',
  title: 'Graphs, Equations and Inequalities',
  beyond: 'A-Math topic',
  intro: 'Where a parabola meets the <i>x</i>-axis, you have the roots of an equation. Where it lies above or below the axis (or a line), you have the answer to an inequality. Use the graph to see the answer before you calculate it, and to find the biggest and smallest values on an interval.',
  skills: ['Where the graph meets the x-axis', 'Quadratic inequalities', 'Above or below a line', 'Biggest and smallest on an interval'],
  hook: {
    kicker: 'Start here',
    title: 'How long is the rocket in the shot?',
    story: 'The Science Club launches a water rocket straight up from the school field. Its height after <i>t</i> seconds is <i>h</i> = 20<i>t</i> − 5<i>t</i>² metres. Aisyah is flying the club\'s camera drone, which hovers at <b>15 m</b> and can only see the rocket while it is <b>higher than 15 m</b>.',
    talk: [
      { who: 'arjun', mood: 'happy', text: 'The rocket goes up 20 m a second. It passes 15 m before one second is up.' },
      { who: 'chloe', mood: 'think', text: 'It slows down though, because of the −5<i>t</i>². And it has to come down again.' },
      { who: 'aisyah', mood: 'think', text: 'So when does it pass the drone going up, and when going down?' },
    ],
    try: {
      ask: 'For how many seconds is the rocket higher than 15 m? Try some times in the formula first.',
      template: '{0} seconds', blanks: [{ answer: 2 }],
      nudge: v => {
        const s = num(v[0]);
        if (!(s > 0)) return 'Type a number of seconds, such as 3. Then test some times: what is the height at t = 1, 2, 3?';
        return `Heights: t = 1 → 15 m, t = 2 → 20 m, t = 3 → 15 m, t = 4 → 0 m. Your answer of ${r2(s)} s ` + (s < 2 ? 'is too short: the rocket passes 15 m going up at one time and going down at another.' : 'is too long: when exactly is it at 15 m?');
      },
    },
    explorer: {
      title: 'Run the clock',
      intro: 'The curve is the rocket\'s height; the dashed line is the drone. Drag along the graph or use the slider.',
      slider: { min: 0, max: 4, step: 0.25, value: 0.5, label: 'Time', unit: 's' },
      view: t => {
        const h = 20 * t - 5 * t * t, up = h > 15;
        return {
          svg: plane({ x0: -0.3, x1: 4.3, y0: -2, y1: 23, sx: 90, sy: 13, xt: 1, yt: 5, xName: 't', yName: 'h', curves: [{ f: x => 20 * x - 5 * x * x, from: 0, to: 4, color: '#4b4fc9' }], lines: [{ y: 15, color: '#ff6b5b', text: 'drone 15 m' }], pts: [{ x: t, y: h, color: up ? '#3dbb6b' : '#ff6b5b', label: r2(h) + ' m', d: t > 3 ? 'w' : 'e' }], grid: false, drag: { min: 0, max: 4 }, maxw: 460, label: 'Height of the rocket against time, with the drone at 15 m' }),
          readout: `At <i>t</i> = ${t} s: <i>h</i> = 20 × ${t} − 5 × ${t}² = <b>${r2(h)} m</b>. ` + (up ? 'Above the drone: <b>in the shot</b>.' : 'Not above the drone.'),
          note: t === 1 ? 'At 1 s the rocket passes the drone on the way up.' : t === 3 ? 'At 3 s it passes the drone on the way down. In the shot for 3 − 1 = 2 seconds.' : t === 2 ? 'The top: 20 m at 2 s, exactly halfway between 1 s and 3 s.' : '',
        };
      },
    },
    build: {
      head: 'Now say it as an inequality',
      intro: 'In the shot means 20<i>t</i> − 5<i>t</i>² &gt; 15. Move everything to one side and divide by 5. Type the quadratic that must be <b>negative</b>, with <i>t</i>² first.',
      rows: [{ label: 'Negative when in the shot: ', answer: 't^2-4t+3', show: 't² − 4t + 3' }],
      after: '<i>t</i>² − 4<i>t</i> + 3 &lt; 0, that is (<i>t</i> − 1)(<i>t</i> − 3) &lt; 0. The graph of <i>y</i> = (<i>t</i> − 1)(<i>t</i> − 3) opens upwards and dips below the axis <b>between its roots</b>: 1 &lt; <i>t</i> &lt; 3. So the rocket is in the shot for <b>2 seconds</b>.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'For the next launch Aisyah moves the drone up to 18.75 m. Between which times is the rocket in the shot now?', template: '{0} s &lt; <i>t</i> &lt; {1} s', blanks: [{ answer: 1.5, label: 'from' }, { answer: 2.5, label: 'to' }],
      hint: 'Solve 20<i>t</i> − 5<i>t</i>² = 18.75, that is <i>t</i>² − 4<i>t</i> + 3.75 = 0.', solution: ['<i>t</i>² − 4<i>t</i> + 3.75 = 0 gives (<i>t</i> − 1.5)(<i>t</i> − 2.5) = 0.', 'In the shot for <b>1.5 &lt; <i>t</i> &lt; 2.5</b>: only 1 second, because the drone is nearer the top.'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: 'I\'ll keep the drone at 15 m: two seconds of footage is better. And I checked with Mr Rahman that we may fly it over the field before launching.' },
      { who: 'leo', mood: 'teach', text: 'The rocket problem was an inequality, and the graph showed the answer as a stretch of time between two roots. <b>Type 2</b> does this for any quadratic.' },
    ],
  },
  types: [
    {
      title: 'Where the graph meets the x-axis', icon: '✖️', idea: 'Roots = x-intercepts',
      master: {
        prompt: 'The graph of <i>y</i> = (' + M + ' − 2)' + X + '² − 4' + X + ' + ' + M + ' + 1 meets the <i>x</i>-axis at exactly one point. Find every possible value of ' + M + '.',
        try: { ask: 'Have a go first. Careful: the question says "graph", not "quadratic".', template: M + ' = {0}', blanks: [{ kind: 'set', answer: [2, 3, -2] }], hint: 'Two cases: the graph is a straight line (' + M + ' = 2), or it is a parabola that just touches the axis (Δ = 0).' },
        steps: [
          { why: '<b>Case 1:</b> ' + M + ' − 2 = 0. The graph is a line.', text: M + ' = 2: <i>y</i> = −4' + X + ' + 3, which crosses the <i>x</i>-axis exactly once ✓' },
          { why: '<b>Case 2:</b> ' + M + ' ≠ 2. A parabola touches the axis once when Δ = 0.', text: 'Δ = 16 − 4(' + M + ' − 2)(' + M + ' + 1) = 0 → (' + M + ' − 2)(' + M + ' + 1) = 4 → ' + M + '² − ' + M + ' − 6 = 0.' },
          { why: 'Solve.', text: '(' + M + ' − 3)(' + M + ' + 2) = 0: ' + M + ' = 3 or −2.' },
          { why: 'Collect both cases.', text: '<b>' + M + ' = 2, 3 or −2.</b>' },
        ],
        tip: 'The <i>x</i>-intercepts of <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i> are the roots of <i>ax</i>² + <i>bx</i> + <i>c</i> = 0: two, one or none as Δ &gt; 0, = 0, &lt; 0. If the <i>x</i>² coefficient can be 0, the "graph" may be a straight line.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'The parabola <i>y</i> = ' + X + '² − 2' + X + ' + ' + M + ' − 1 meets the <i>x</i>-axis at two points. Find the range of ' + M + '.', template: '{0}', blanks: [{ kind: 'ineq', answer: 'm<2' }],
          hint: 'Two points: Δ &gt; 0.', solution: ['Δ = 4 − 4(' + M + ' − 1) = 8 − 4' + M + ' &gt; 0, so <b>' + M + ' &lt; 2</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'The parabola <i>y</i> = [[f:1/2]]' + X + '² and the line <i>y</i> = <i>bx</i> + <i>c</i> meet at A(−2, 2) and B(4, 8), as shown. Without finding <i>b</i> and <i>c</i>, solve [[f:1/2]]' + X + '² − <i>bx</i> − <i>c</i> = 0.', template: X + ' = {0}', blanks: [{ kind: 'set', answer: [-2, 4] }],
          art: plane({ x0: -4.8, x1: 5, y0: -1, y1: 9, s: 24, xt: 1, yt: 2, curves: [{ f: x => x * x / 2 }, { f: x => x + 4, color: '#ff6b5b' }], pts: [{ x: -2, y: 2, label: 'A(−2, 2)', d: 'w' }, { x: 4, y: 8, label: 'B(4, 8)', d: 'w' }], maxw: 280, label: 'The parabola y = x²/2 and a line meeting at A(−2, 2) and B(4, 8)' }),
          hint: '[[f:1/2]]' + X + '² − <i>bx</i> − <i>c</i> = 0 means [[f:1/2]]' + X + '² = <i>bx</i> + <i>c</i>: where the two graphs meet.', solution: ['The equation says the parabola and the line have the same <i>y</i>.', 'They meet at <i>x</i> = −2 and <i>x</i> = 4, so <b>' + X + ' = −2 or 4</b>.'] },
        { id: '1c', level: 2, type: 'mcq', prompt: 'A table of values of <i>y</i> = ' + X + '² − 2' + X + ' − 1:' + table([X, '2.3', '2.4', '2.5', '2.6'], [[Y, '−0.31', '−0.04', '0.25', '0.56']]) + 'Which gives the best estimates (to 1 decimal place) of the two roots of ' + X + '² − 2' + X + ' − 1 = 0?', options: ['2.4 and −0.4', '2.4 and 0.4', '2.5 and −0.5', '2.4 only'], answer: 0,
          hint: '<i>y</i> changes sign between 2.4 and 2.5, and is much closer to 0 at 2.4. The axis of symmetry is <i>x</i> = 1.', solution: ['One root is between 2.4 and 2.5, nearer 2.4 (−0.04 is closer to 0 than 0.25): about 2.4.', 'The roots are symmetric about <i>x</i> = 1, so the other is about 1 − 1.4 = −0.4.', 'Answer: <b>2.4 and −0.4</b>. (The exact roots are 1 ± √2.)'] },
      ],
    },
    {
      title: 'Quadratic inequalities', icon: '〰️', idea: 'Above or below the x-axis',
      master: {
        prompt: 'Solve ' + X + '² − ' + X + ' − 6 &lt; 0.',
        try: { ask: 'Have a go first: test some values of ' + X + ', or sketch.', template: '{0} &lt; ' + X + ' &lt; {1}', blanks: [{ answer: -2, label: 'lower', signed: true }, { answer: 3, label: 'upper' }], hint: 'Factorise. The expression is negative between the roots.' },
        steps: [
          { why: 'Find where the graph of <i>y</i> = ' + X + '² − ' + X + ' − 6 meets the axis.', text: X + '² − ' + X + ' − 6 = (' + X + ' + 2)(' + X + ' − 3) = 0 at ' + X + ' = −2 and 3.' },
          { why: 'It opens upwards, so it is below the axis between the roots.', text: '', art: () => plane({ x0: -3.5, x1: 4.5, y0: -7, y1: 4, sx: 30, sy: 14, xt: 1, yt: 2, curves: [{ f: x => x * x - x - 6, color: '#4b4fc9' }], polys: [{ pts: [[-2, 0.3], [3, 0.3], [3, -0.3], [-2, -0.3]], fill: '#ff6b5b' }], pts: [{ x: -2, y: 0, label: '−2', d: 'nw' }, { x: 3, y: 0, label: '3', d: 'ne' }], maxw: 300, label: 'The graph of y = x² − x − 6 is below the x-axis between −2 and 3' }) },
          { why: '"&lt; 0" means below the axis.', text: '<b>−2 &lt; ' + X + ' &lt; 3</b>.' },
        ],
        tip: 'For <i>a</i> &gt; 0 with roots <i>p</i> &lt; <i>q</i>: <i>ax</i>² + <i>bx</i> + <i>c</i> &lt; 0 when <i>p</i> &lt; ' + X + ' &lt; <i>q</i> (between), and &gt; 0 when ' + X + ' &lt; <i>p</i> or ' + X + ' &gt; <i>q</i> (outside). If <i>a</i> &lt; 0, multiply by −1 and flip the sign first. If Δ &lt; 0 the graph never meets the axis.',
      },
      explorer: {
        title: 'Test a value of x',
        intro: 'Slide <i>x</i>. Green means ' + X + '² − ' + X + ' − 6 is negative (below the axis).',
        slider: { min: -4, max: 5, step: 0.5, value: 1, label: 'x', unit: '' },
        view: x => {
          const y = x * x - x - 6;
          return {
            svg: plane({ x0: -4.5, x1: 5.5, y0: -8.5, y1: 15, sx: 30, sy: 9, xt: 1, yt: 5, curves: [{ f: v => v * v - v - 6, color: '#4b4fc9' }], pts: [{ x, y, color: y < 0 ? '#3dbb6b' : '#ff6b5b', label: sg(y), d: x > 2 ? 'w' : 'e' }], lines: [{ x, color: y < 0 ? '#3dbb6b' : '#ff6b5b' }], grid: false, drag: { min: -4, max: 5 }, maxw: 400, label: 'Graph of y = x² − x − 6 with the chosen x marked' }),
            readout: `${pr(x)}² − ${pr(x)} − 6 = <b>${sg(y)}</b>: ` + (y < 0 ? 'negative ✓' : y === 0 ? 'zero, so "&lt; 0" fails' : 'positive ✗'),
            note: y === 0 ? 'A root: the boundary of the answer, not part of it (the inequality is strict).' : '',
          };
        },
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'For which values of ' + X + ' is √(6 + ' + X + ' − ' + X + '²) defined?', template: '{0}', blanks: [{ kind: 'ineq', answer: '-2<=x<=3' }],
          hint: 'The expression under the square root must be ≥ 0. Multiply by −1 and flip the sign.', solution: ['6 + ' + X + ' − ' + X + '² ≥ 0 ⇔ ' + X + '² − ' + X + ' − 6 ≤ 0 ⇔ (' + X + ' + 2)(' + X + ' − 3) ≤ 0.', '<b>−2 ≤ ' + X + ' ≤ 3</b> (the ends are allowed, since √0 = 0).'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Solve (' + X + ' − 1)(' + X + ' + 4) &gt; 0.', template: X + ' &lt; {0} or ' + X + ' &gt; {1}', blanks: [{ answer: -4, signed: true, label: 'left part' }, { answer: 1, label: 'right part' }],
          hint: 'Roots −4 and 1; the graph opens upwards. Where is it above the axis?', solution: ['Above the axis outside the roots: <b>' + X + ' &lt; −4 or ' + X + ' &gt; 1</b>.'] },
        { id: '2c', level: 2, type: 'mcq', prompt: 'Solve −2' + X + '² + 5' + X + ' − 4 &gt; 0.', options: ['Every real number ' + X, 'No real number ' + X, X + ' &gt; 2', '1 &lt; ' + X + ' &lt; 1.5'], answer: 1,
          hint: 'Work out Δ. Which way does the graph open?', solution: ['Δ = 25 − 32 = −7 &lt; 0: the graph never meets the axis.', 'It opens downwards, so it is <b>always below</b> the axis: <b>no real ' + X + '</b> makes it positive.'] },
        { id: '2d', level: 3, type: 'blanks', prompt: 'Solve [[f:1/3]]' + X + '² − [[f:8/3]]' + X + ' + 5 ≤ 0.', template: '{0}', blanks: [{ kind: 'ineq', answer: '3<=x<=5' }],
          hint: 'Multiply by 3 first (a positive number, so the sign stays).', solution: [X + '² − 8' + X + ' + 15 ≤ 0 ⇔ (' + X + ' − 3)(' + X + ' − 5) ≤ 0.', '<b>3 ≤ ' + X + ' ≤ 5</b>.'] },
      ],
    },
    {
      title: 'Above or below a line', icon: '📉', idea: 'Compare two graphs',
      master: {
        prompt: 'The parabola <i>y</i> = ' + X + '² − 2' + X + ' − 1 and the line <i>y</i> = ' + X + ' + 3 are drawn. For which values of ' + X + ' is the parabola above the line?',
        art: () => plane({ x0: -2.5, x1: 5.5, y0: -3, y1: 9, sx: 32, sy: 20, xt: 1, yt: 2, curves: [{ f: x => x * x - 2 * x - 1 }, { f: x => x + 3, color: '#ff6b5b', label: 'y = x + 3', at: 1, dy: -14 }], pts: [{ x: -1, y: 2, label: '(−1, 2)', d: 'w' }, { x: 4, y: 7, label: '(4, 7)', d: 'e' }], maxw: 320, label: 'Parabola y = x² − 2x − 1 and line y = x + 3 meeting at (−1, 2) and (4, 7)' }),
        try: { ask: 'Have a go first.', template: X + ' &lt; {0} or ' + X + ' &gt; {1}', blanks: [{ answer: -1, signed: true, label: 'left part' }, { answer: 4, label: 'right part' }], hint: 'Find where they meet. Then look at the picture: is the parabola above the line between or outside the meeting points?' },
        steps: [
          { why: 'Above the line means ' + X + '² − 2' + X + ' − 1 &gt; ' + X + ' + 3.', text: X + '² − 3' + X + ' − 4 &gt; 0, so (' + X + ' + 1)(' + X + ' − 4) &gt; 0.' },
          { why: 'The meeting points are at ' + X + ' = −1 and 4; outside them the parabola is higher.', text: '<b>' + X + ' &lt; −1 or ' + X + ' &gt; 4</b>.' },
        ],
        tip: '"Graph 1 above graph 2" is the inequality (graph 1) − (graph 2) &gt; 0. The meeting points split the <i>x</i>-axis into pieces; read off the right pieces from the picture.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'The parabola <i>y</i>₁ = −' + X + '² + 2' + X + ' + 3 and the line <i>y</i>₂ = ' + X + ' + 1 are drawn. For which values of ' + X + ' is <i>y</i>₁ ≥ <i>y</i>₂?', template: '{0}', blanks: [{ kind: 'ineq', answer: '-1<=x<=2' }],
          art: plane({ x0: -2.5, x1: 4, y0: -3, y1: 5, s: 30, curves: [{ f: x => -x * x + 2 * x + 3 }, { f: x => x + 1, color: '#ff6b5b' }], pts: [{ x: -1, y: 0, label: '(−1, 0)', d: 'nw' }, { x: 2, y: 3, label: '(2, 3)', d: 'ne' }], maxw: 280, label: 'A downward parabola and a line meeting at (−1, 0) and (2, 3)' }),
          hint: 'The graphs meet at ' + X + ' = −1 and ' + X + ' = 2. Is the parabola higher between or outside?', solution: ['−' + X + '² + 2' + X + ' + 3 ≥ ' + X + ' + 1 ⇔ ' + X + '² − ' + X + ' − 2 ≤ 0 ⇔ (' + X + ' + 1)(' + X + ' − 2) ≤ 0.', '<b>−1 ≤ ' + X + ' ≤ 2</b>.'] },
        { id: '3b', level: 3, type: 'blanks', prompt: 'The line <i>y</i> = ' + X + ' − 3 meets the parabola <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i> at A on the <i>x</i>-axis and B on the <i>y</i>-axis, as shown. Solve <i>ax</i>² + (<i>b</i> − 1)' + X + ' + <i>c</i> + 3 &lt; 0.', template: '{0}', blanks: [{ kind: 'ineq', answer: '0<x<3' }],
          art: plane({ x0: -2, x1: 4.5, y0: -4.5, y1: 3, s: 30, curves: [{ f: x => x * x - 2 * x - 3 }, { f: x => x - 3, color: '#ff6b5b' }], pts: [{ x: 3, y: 0, label: 'A', d: 'ne' }, { x: 0, y: -3, label: 'B', d: 'se' }], maxw: 280, label: 'A line meeting an upward parabola at A on the x-axis and B on the y-axis' }),
          hint: 'Rearrange: <i>ax</i>² + <i>bx</i> + <i>c</i> &lt; ' + X + ' − 3. Where is the parabola below the line? First find A and B from the line.', solution: ['A: ' + X + ' − 3 = 0 gives A(3, 0). B: ' + X + ' = 0 gives B(0, −3).', 'The inequality is <i>ax</i>² + <i>bx</i> + <i>c</i> &lt; ' + X + ' − 3: the parabola below the line, which happens between the meeting points.', '<b>0 &lt; ' + X + ' &lt; 3</b>.'] },
      ],
    },
    {
      title: 'Biggest and smallest on an interval', icon: '📏', idea: 'Where is the axis?',
      master: {
        prompt: 'For 0 ≤ ' + X + ' ≤ 3, the smallest value of <i>y</i> = ' + X + '² − 2' + Tt + X + ' + 3 is −1. Find ' + Tt + '.',
        try: { ask: 'Have a go first. Where is the lowest point of the parabola, and is it inside the interval?', template: Tt + ' = {0}', blanks: [{ answer: 2 }],
          nudge: v => { const t = num(v[0]); if (!isFinite(t)) return 'Try a value of t, such as 1.'; const xm = Math.min(3, Math.max(0, t)), mn = xm * xm - 2 * t * xm + 3; return `With t = ${r2(t)} the axis is x = ${r2(t)}, so on 0 ≤ x ≤ 3 the smallest value is at x = ${r2(xm)}: ${r2(mn)}. ` + (mn > -1 ? 'Too high: try a <b>bigger</b> t.' : mn < -1 ? 'Too low: try a <b>smaller</b> t.' : ''); } },
        steps: [
          { why: 'Complete the square: the axis is <i>x</i> = ' + Tt + '.', text: '<i>y</i> = (' + X + ' − ' + Tt + ')² + 3 − ' + Tt + '². The lowest point of the whole parabola is (' + Tt + ', 3 − ' + Tt + '²).' },
          { why: '<b>Case ' + Tt + ' &lt; 0:</b> the parabola rises across the interval; smallest at ' + X + ' = 0.', text: 'Smallest value 3 ≠ −1 ✗' },
          { why: '<b>Case 0 ≤ ' + Tt + ' ≤ 3:</b> the lowest point is inside.', text: '3 − ' + Tt + '² = −1 → ' + Tt + ' = 2 (−2 is outside this case) ✓' },
          { why: '<b>Case ' + Tt + ' &gt; 3:</b> the parabola falls across the interval; smallest at ' + X + ' = 3.', text: '12 − 6' + Tt + ' = −1 → ' + Tt + ' = [[f:13/6]], not &gt; 3 ✗. So <b>' + Tt + ' = 2</b>.' },
        ],
        tip: 'On an interval, the biggest and smallest values are at the vertex (if it lies inside) or at an end. When the axis moves with a letter, split into cases: axis left of, inside, or right of the interval.',
      },
      explorer: {
        title: 'Move the axis',
        intro: 'The shaded band is 0 ≤ <i>x</i> ≤ 3. Slide <i>t</i> and watch where the smallest value inside the band is.',
        slider: { min: -1, max: 4, step: 0.5, value: 0.5, label: 'Value of t', unit: '' },
        view: t => {
          const xm = Math.min(3, Math.max(0, t)), mn = xm * xm - 2 * t * xm + 3;
          return {
            svg: plane({ x0: -2, x1: 5, y0: -6, y1: 8, sx: 40, sy: 18, xt: 1, yt: 2, polys: [{ pts: [[0, -6], [3, -6], [3, 8], [0, 8]], fill: '#fff4d1' }], curves: [{ f: x => x * x - 2 * t * x + 3, color: '#4b4fc9' }], lines: [{ x: t, text: 'x = ' + sg(t) }, { y: -1, color: '#ff6b5b' }], pts: [{ x: xm, y: mn, color: '#ff6b5b', label: 'smallest ' + sg(mn), d: xm > 1.5 ? 'w' : 'e' }], maxw: 360, label: `Graph of y = x² − 2·${t}x + 3 with the band 0 ≤ x ≤ 3` }),
            readout: `Axis <i>x</i> = ${sg(t)} is ${t < 0 ? 'left of' : t > 3 ? 'right of' : 'inside'} the band, so the smallest value is at <i>x</i> = ${r2(xm)}: <b>${sg(mn)}</b>.`,
            note: t === 2 ? 'At t = 2 the lowest point (2, −1) is inside the band and reaches the red line y = −1.' : '',
          };
        },
      },
      practice: [
        { id: '4a', level: 2, type: 'blanks', prompt: 'For 0 ≤ ' + X + ' ≤ <i>a</i>, the biggest value of <i>y</i> = ' + X + '² − 4' + X + ' + 1 is 13. Find <i>a</i>.', template: '<i>a</i> = {0}', blanks: [{ answer: 6 }],
          hint: 'At ' + X + ' = 0, <i>y</i> = 1, which is less than 13. So the biggest value must come at the other end.', solution: ['The parabola opens upwards, so the biggest value is at an end.', '<i>y</i>(0) = 1, so <i>y</i>(<i>a</i>) = <i>a</i>² − 4<i>a</i> + 1 = 13 → <i>a</i>² − 4<i>a</i> − 12 = 0 → <i>a</i> = 6 or −2.', '<i>a</i> &gt; 0, so <b><i>a</i> = 6</b>.'] },
        { id: '4b', level: 3, type: 'blanks', prompt: 'For ' + M + ' ≤ ' + X + ' ≤ ' + M + ' + 1, the biggest value of <i>y</i> = −(' + X + ' − 2)² is −9. Find every possible value of ' + M + '.', template: M + ' = {0}', blanks: [{ kind: 'set', answer: [-2, 5] }],
          hint: 'If 2 were inside the interval, the biggest value would be 0. So the interval is entirely left or entirely right of 2.', solution: ['Left of 2 (' + M + ' + 1 &lt; 2): the biggest value is at ' + X + ' = ' + M + ' + 1: −(' + M + ' − 1)² = −9 → ' + M + ' = 4 or −2; only −2 fits.', 'Right of 2 (' + M + ' &gt; 2): the biggest value is at ' + X + ' = ' + M + ': −(' + M + ' − 2)² = −9 → ' + M + ' = 5 or −1; only 5 fits.', '<b>' + M + ' = −2 or 5</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'For which values of ' + X + ' is ' + X + '² − 4' + X + ' + 3 negative?', template: '{0}', blanks: [{ kind: 'ineq', answer: '1<x<3' }],
      hint: 'Factorise: (' + X + ' − 1)(' + X + ' − 3).', solution: ['Negative between the roots: <b>1 &lt; ' + X + ' &lt; 3</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many times does the graph of <i>y</i> = 2' + X + '² − 3' + X + ' + 2 meet the <i>x</i>-axis?', template: '{0}', blanks: [{ answer: 0 }],
      hint: 'Δ = 9 − 16.', solution: ['Δ = −7 &lt; 0: <b>0</b> times.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'The equation ' + X + '² − ' + X + ' − 2 − ' + K + ' = 0 has a solution with −1 &lt; ' + X + ' &lt; 3. Find the range of ' + K + '.', template: '{0}', blanks: [{ kind: 'ineq', answer: '-9/4<=k<4' }],
      hint: 'Rewrite as ' + K + ' = ' + X + '² − ' + X + ' − 2. Which heights does the graph of <i>y</i> = ' + X + '² − ' + X + ' − 2 reach for −1 &lt; ' + X + ' &lt; 3?', solution: ['The line <i>y</i> = ' + K + ' must meet <i>y</i> = ' + X + '² − ' + X + ' − 2 somewhere with −1 &lt; ' + X + ' &lt; 3.', 'Lowest point: ' + X + ' = [[f:1/2]], <i>y</i> = −[[f:9/4]]. Ends: <i>y</i>(−1) = 0 and <i>y</i>(3) = 4 (both ends not included).', 'Heights reached: from −[[f:9/4]] up to just below 4. So <b>−[[f:9/4]] ≤ ' + K + ' &lt; 4</b>.'] },
    { id: 'w1', level: 2, think: 'compare', type: 'mcq', prompt: 'To solve ' + X + '² − 5' + X + ' + 4 ≤ 0, Aisyah sketches the parabola. Wei Ming writes (' + X + ' − 1)(' + X + ' − 4) ≤ 0 and makes a sign table for the two brackets. Which statements are true?', options: ['Both methods give 1 ≤ ' + X + ' ≤ 4.', 'Wei Ming\'s method also works for (' + X + ' − 1)(' + X + ' − 4)(' + X + ' − 6) ≤ 0, where a sketch is harder.', 'Aisyah\'s method fails because she cannot draw the curve accurately.', 'Wei Ming must also find Δ.'], answer: [0, 1],
      hint: 'A sketch only needs the roots and the direction of opening.', solution: ['Both give <b>1 ≤ ' + X + ' ≤ 4</b>. A rough sketch is enough, because only the roots and the opening matter.', 'A sign table extends to any number of brackets, so it is handy for cubics. Δ is not needed once you have factorised. True: <b>the first two</b>.'] },
    { id: 'w2', level: 2, think: 'create', type: 'proof', prompt: 'Invent a quadratic inequality, with whole-number coefficients and ' + X + '² as its first term, whose solution is ' + X + ' ≤ −2 or ' + X + ' ≥ 5. Then check it with two test values.',
      hint: 'Start from the roots. Which sign gives "outside the roots"?', solution: ['Roots −2 and 5, solution outside them, so use (' + X + ' + 2)(' + X + ' − 5) ≥ 0.', 'Expanded: <b>' + X + '² − 3' + X + ' − 10 ≥ 0</b>.', 'Test ' + X + ' = 6: 36 − 18 − 10 = 8 ≥ 0 ✓ (6 should work). Test ' + X + ' = 0: −10 ≥ 0 ✗ (0 should not work). ✓', 'Any positive multiple, such as 2' + X + '² − 6' + X + ' − 20 ≥ 0, also works, but the question asked for ' + X + '² first.'],
      checklist: ['My roots are −2 and 5.', 'I used ≥ (outside the roots, ends included) with a positive ' + X + '² coefficient.', 'I tested one value that should work and one that should not.'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: 'The parabola <i>y</i> = ' + X + '² + <i>b</i>' + X + ' and the line <i>y</i> = 3 meet at A(−3, 3) and B(1, 3). Solve ' + X + '² + <i>b</i>' + X + ' &lt; 3.', template: '{0}', blanks: [{ kind: 'ineq', answer: '-3<x<1' }],
      hint: 'The parabola opens upwards and is below the line between the meeting points.', solution: ['(Check: through B, 1 + <i>b</i> = 3, so <i>b</i> = 2; through A, 9 − 6 = 3 ✓.)', 'Below the line between A and B: <b>−3 &lt; ' + X + ' &lt; 1</b>.'] },
    { id: 'e', level: 3, exam: true, type: 'blanks', prompt: 'For 0 ≤ ' + X + ' ≤ 3, the smallest value of <i>y</i> = ' + X + '² − 2' + Tt + X + ' + 3 (' + Tt + ' &gt; 0) is −2. Find ' + Tt + ' as an exact value.', template: Tt + ' = {0}', blanks: [{ kind: 'exact', answer: '√5' }],
      hint: 'Same method as the Type 4 example: is the axis inside 0 ≤ ' + X + ' ≤ 3, or to its right?', solution: ['If 0 &lt; ' + Tt + ' ≤ 3: 3 − ' + Tt + '² = −2 → ' + Tt + ' = √5 ≈ 2.24, which is ≤ 3 ✓.', 'If ' + Tt + ' &gt; 3: 12 − 6' + Tt + ' = −2 → ' + Tt + ' = [[f:7/3]] &lt; 3 ✗.', '<b>' + Tt + ' = √5</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics solves quadratic equations graphically (Sec 3) and reads maximum and minimum points. Solving quadratic inequalities, and conditions for a curve to meet the <i>x</i>-axis, are <b>Additional Mathematics</b> (Sec 3). The interval problems in Type 4 go beyond both and prepare for later work on functions.<br><b>Common mistakes.</b> Writing "−2 &lt; x &gt; 3" or "between" when the answer is "outside the roots"; forgetting to flip the inequality when multiplying by a negative number; ignoring the "straight line" case when the <i>x</i>² coefficient contains a letter; taking the vertex as the minimum when it lies outside the interval.<br><b>Tip.</b> Always sketch first: two roots and the direction of opening are enough. <b>21st Century Competencies.</b> Pupils compare a sketch with a sign table and see which extends further (adaptive thinking), and invent and test their own inequality with a given answer (inventive thinking). The opening story shows Aisyah checking with a teacher before flying a drone (responsibility).',
};

export default { s3t05 };
