// S3 Chapter 1 · Quadratic Equations — topic 1 (the discriminant). Original content, Singapore context.
import { frac, parseNum } from '../../format.js';
import { plane, geo, triSSS, table } from './draw.js';

const F = (a, b) => frac(a, b);
const X = '<i>x</i>', K = '<i>k</i>', M = '<i>m</i>', D = 'Δ';
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;
const sgn = v => (v < 0 ? '−' + r2(-v) : String(r2(v)));
const roots = (a, b, c) => { const d = b * b - 4 * a * c; if (d < 0) return []; if (d === 0) return [-b / (2 * a)]; return [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)].sort((p, q) => p - q); };

const s3t01 = {
  id: 's3t01',
  title: 'The Discriminant',
  beyond: 'A-Math topic',
  intro: 'Before you solve a quadratic equation, one number tells you what kind of answer to expect: two different roots, one repeated root, or no real roots at all. That number is the <b>discriminant</b>, Δ = <i>b</i>² − 4<i>ac</i>. Use it to find ranges of unknown constants, to settle geometry problems, and to test claims.',
  skills: ['Δ and the nature of the roots', 'Δ with triangles and rectangles', 'True or false? Prove or disprove'],
  hook: {
    kicker: 'Start here',
    title: 'Can the Green Club build a 30 m² bed?',
    story: 'The residents\' committee has asked the school\'s Green Club to build a rectangular vegetable bed for the community garden. The club has <b>20 m</b> of recycled timber edging and wants to use all of it. The committee\'s note says: "Please make the bed <b>30 m²</b> so that every block gets a row."',
    talk: [
      { who: 'arjun', mood: 'happy', text: 'Easy. Try 5 m by 6 m. That\'s 30 m².' },
      { who: 'chloe', mood: 'think', text: 'But 5 + 6 + 5 + 6 is 22 m. We only have 20 m of edging.' },
      { who: 'weiming', mood: 'think', text: 'Then make it long and thin? Or nearly square? One of them must reach 30.' },
    ],
    try: {
      ask: 'With 20 m of edging the length and width add up to 10 m. Find the width that gives the <b>largest</b> area, and that area. No method yet: test a few widths.',
      template: 'width {0} m, area {1} m²', blanks: [{ answer: 5, label: 'width' }, { answer: 25, label: 'area' }],
      nudge: v => {
        const w = num(v[0]);
        if (!(w > 0 && w < 10)) return 'Try a width between 0 m and 10 m, such as 2 m.';
        const a = w * (10 - w);
        const a2 = (w + 0.5) * (9.5 - w), a1 = (w - 0.5) * (10.5 - w);
        return `A ${r2(w)} m wide bed is ${r2(10 - w)} m long, so its area is ${r2(a)} m². ` + (a2 > a ? 'A slightly <b>wider</b> bed gives more.' : a1 > a ? 'A slightly <b>narrower</b> bed gives more.' : 'That is the widest point: now check your area box.');
      },
    },
    explorer: {
      title: 'Drag the target area',
      intro: 'The curve shows the area of the bed for each width <i>x</i>. The dashed line is the area the committee asks for. Where the line meets the curve, that width works.',
      slider: { min: 0, max: 30, step: 1, value: 30, label: 'Area asked for', unit: 'm²' },
      view: A => {
        const r = roots(1, -10, A), d = 100 - 4 * A;
        return {
          svg: plane({ x0: -1, x1: 11, y0: -2, y1: 32, sx: 30, sy: 9, xt: 1, yt: 5, curves: [{ f: x => x * (10 - x), from: 0, to: 10, color: '#3dbb6b', label: 'area = x(10 − x)', at: 7.6, dx: 8 }],
            lines: [{ y: A, color: '#ff6b5b', text: A + ' m²' }], pts: r.map(x => ({ x, y: A, color: '#ff6b5b' })), grid: false, maxw: 440, label: `Graph of the area x(10 − x) against the width x, with a horizontal line at ${A} square metres` }),
          readout: `<i>x</i>(10 − <i>x</i>) = ${A} becomes <i>x</i>² − 10<i>x</i> + ${A} = 0, with Δ = 100 − 4 × ${A} = <b>${sgn(d)}</b>.<br>` +
            (d > 0 ? `Two widths work: <b>${r.map(r2).join(' m and ')} m</b> (the same bed turned round).` : d === 0 ? 'Exactly one width works: <b>5 m</b>, a square.' : '<b>No width works.</b> The line misses the curve.'),
          note: A === 25 ? 'At 25 m² the line just touches the top of the curve: Δ = 0, one repeated root. That is the biggest bed 20 m of edging can make.' : A === 30 ? 'At 30 m² the line passes above the curve: Δ is negative and there is no real width.' : '',
        };
      },
    },
    build: {
      head: 'Now say it with the discriminant',
      intro: 'For <i>ax</i>² + <i>bx</i> + <i>c</i> = 0, the discriminant is Δ = <i>b</i>² − 4<i>ac</i>. Type each one as a number or expression; a tick appears when it matches.',
      rows: [{ label: 'Δ for <i>x</i>² − 10<i>x</i> + 30 = 0 is', answer: '-20', show: '(−10)² − 4 × 1 × 30' }, { label: 'Δ for an area of <i>A</i> m² is', answer: '100-4A', show: '100 − 4A' }],
      after: '<b>Δ = −20 &lt; 0</b>, so <i>x</i>² − 10<i>x</i> + 30 = 0 has <b>no real roots</b>: no bed with 20 m of edging has an area of 30 m².<br>A bed of <i>A</i> m² is possible only when 100 − 4<i>A</i> ≥ 0, that is <i>A</i> ≤ 25. The graph and Δ tell the same story.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'The committee agrees to a <b>24 m²</b> bed instead. Solve <i>x</i>(10 − <i>x</i>) = 24 to find the width and the length of the bed.', template: 'The sides are {0} m', blanks: [{ kind: 'set', answer: [4, 6], label: 'the two sides' }],
      hint: 'Rearrange to <i>x</i>² − 10<i>x</i> + 24 = 0 and factorise.', solution: ['<i>x</i>² − 10<i>x</i> + 24 = 0, so (<i>x</i> − 4)(<i>x</i> − 6) = 0.', 'The roots are 4 and 6: a bed <b>4 m by 6 m</b>. Check: 2(4 + 6) = 20 m of edging ✓'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: 'I\'ll write back to the committee and explain why 30 m² is impossible with our timber, instead of quietly making it smaller. And I\'ll offer 24 m², or 25 m² as a square.' },
      { who: 'leo', mood: 'teach', text: 'Arjun guessed and Wei Ming hoped. The discriminant settles it before anyone saws a plank. Below, <b>Type 1</b> uses Δ to find which values of a constant give real roots.' },
    ],
  },
  types: [
    {
      title: 'Δ and the range of an unknown constant', icon: '🎚️', idea: 'Δ &gt; 0, Δ = 0, Δ &lt; 0',
      master: {
        prompt: 'For which values of ' + K + ' does the quadratic equation ' + K + X + '² − 4' + X + ' + 2 = 0 have two different real roots?',
        try: { ask: 'Have a go first. Test a few values of ' + K + ' (work out Δ, or sketch), then give the range.', template: K + ' &lt; {0}, and ' + K + ' ≠ {1}', blanks: [{ answer: 2, label: 'upper limit' }, { answer: 0, label: 'excluded value' }],
          hint: 'Work out Δ = (−4)² − 4 × ' + K + ' × 2 for a few values of ' + K + '. And what happens to the equation when ' + K + ' = 0?' },
        steps: [
          { why: 'It must stay a <b>quadratic</b>, so the ' + X + '² term cannot vanish.', text: K + ' ≠ 0.' },
          { why: 'Two different real roots need Δ &gt; 0. Here <i>a</i> = ' + K + ', <i>b</i> = −4, <i>c</i> = 2.', text: D + ' = (−4)² − 4(' + K + ')(2) = 16 − 8' + K + ' &gt; 0, so ' + K + ' &lt; 2.' },
          { why: 'Put both conditions together.', text: '<b>' + K + ' &lt; 2 and ' + K + ' ≠ 0.</b> Check with ' + K + ' = 1: ' + X + '² − 4' + X + ' + 2 = 0 has Δ = 8 &gt; 0 ✓' },
        ],
        tip: 'Δ &gt; 0: two different real roots. Δ = 0: two equal (repeated) roots. Δ &lt; 0: no real roots. "Has real roots" means Δ ≥ 0. When the ' + X + '² coefficient contains a letter, ask whether it can be 0.',
      },
      explorer: {
        title: 'Slide ' + K + ' and count the crossings',
        intro: 'The roots of ' + K + X + '² − 4' + X + ' + 2 = 0 are where the graph of <i>y</i> = ' + K + X + '² − 4' + X + ' + 2 crosses the ' + X + '-axis.',
        slider: { min: -2, max: 4, step: 0.5, value: 1, label: 'Value of k', unit: '' },
        view: k => {
          const d = 16 - 8 * k, r = k === 0 ? [0.5] : roots(k, -4, 2);
          return {
            svg: plane({ x0: -3, x1: 6, y0: -5, y1: 7, s: 26, curves: [{ f: x => k * x * x - 4 * x + 2, color: '#4b4fc9' }], pts: r.map(x => ({ x, y: 0, color: '#ff6b5b' })), maxw: 360, label: `Graph of y = ${k}x² − 4x + 2` }),
            readout: k === 0 ? 'With <i>k</i> = 0 the equation is −4<i>x</i> + 2 = 0: a straight line, <b>not a quadratic</b>, with one root.' : `Δ = 16 − 8 × ${sgn(k)} = <b>${sgn(d)}</b>. ` + (d > 0 ? '<b>Two</b> crossings: two different real roots.' : d === 0 ? 'The curve just <b>touches</b> the axis: two equal roots.' : '<b>No</b> crossings: no real roots.'),
            note: k === 2 ? 'At <i>k</i> = 2 the curve touches the axis at <i>x</i> = 1. Any <i>k</i> above 2 lifts it clear of the axis.' : k === 0 ? 'This is why <i>k</i> = 0 is left out: the curve becomes a line.' : '',
          };
        },
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'The point <i>P</i>(<i>a</i>, <i>c</i>) lies in the second quadrant. What can you say about the roots of <i>ax</i>² + <i>bx</i> + <i>c</i> = 0?', options: ['Two different real roots', 'Two equal real roots', 'No real roots', 'It depends on <i>b</i>'], answer: 0,
          hint: 'In the second quadrant, <i>a</i> &lt; 0 and <i>c</i> &gt; 0. What is the sign of −4<i>ac</i>?', solution: ['<i>a</i> &lt; 0 and <i>c</i> &gt; 0, so <i>ac</i> &lt; 0 and −4<i>ac</i> &gt; 0.', 'Δ = <i>b</i>² − 4<i>ac</i> is a square (≥ 0) plus a positive number, so Δ &gt; 0: <b>two different real roots</b>, whatever <i>b</i> is.'] },
        { id: '1b', level: 2, type: 'mcq', prompt: 'The line <i>y</i> = 2' + X + ' + <i>n</i> does not pass through the fourth quadrant. How many real roots does the equation <i>n</i>' + X + '² − 3' + X + ' − 1 = 0 have?', options: ['0', '1', '2', '1 or 2'], answer: 3,
          hint: 'The line has a positive gradient. It avoids the fourth quadrant exactly when its <i>y</i>-intercept is not negative, so <i>n</i> ≥ 0. Now look at <i>n</i> = 0 and <i>n</i> &gt; 0 separately.', solution: ['The line avoids the fourth quadrant, so <i>n</i> ≥ 0.', 'If <i>n</i> = 0: −3' + X + ' − 1 = 0 has exactly one root.', 'If <i>n</i> &gt; 0: Δ = 9 + 4<i>n</i> &gt; 0, so two roots.', 'So the answer is <b>1 or 2</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'The quadratic equation in <i>y</i>, (<i>a</i> − 2)<i>y</i>² − 4<i>y</i> + 1 = 0, has real roots, and <i>a</i> is a positive whole number. Find the sum of all possible values of <i>a</i>.', template: '{0}', blanks: [{ answer: 19 }],
          hint: 'Two conditions: it is a quadratic, so <i>a</i> ≠ 2; and Δ = 16 − 4(<i>a</i> − 2) ≥ 0.', solution: ['Quadratic: <i>a</i> − 2 ≠ 0, so <i>a</i> ≠ 2.', 'Real roots: 16 − 4(<i>a</i> − 2) ≥ 0, so <i>a</i> ≤ 6.', 'Positive whole numbers up to 6, without 2: 1, 3, 4, 5, 6.', 'Sum: <b>19</b>.'] },
      ],
    },
    {
      title: 'Δ with triangles and rectangles', icon: '📐', idea: 'Equal sides ↔ equal roots',
      master: {
        prompt: 'Two sides AB and AC of an isosceles triangle ABC are the two roots of ' + X + '² − (' + M + ' + 4)' + X + ' + 4' + M + ' = 0. The third side BC is 5 cm. Find every possible value of ' + M + '.',
        art: () => geo({ P: triSSS(5, 4, 4), segs: 'AB BC CA', lens: [['BC', '5 cm', -16]], scale: 32, maxw: 220, label: 'Triangle ABC with BC = 5 cm; AB and AC are unknown' }),
        try: { ask: 'Have a go first. Factorise the equation if you can, then think about which two sides are equal.', template: M + ' = {0}', blanks: [{ kind: 'set', answer: [4, 5] }], hint: 'The roots are 4 and ' + M + '. Either AB = AC, or one of them equals BC.' },
        steps: [
          { why: 'Look at Δ first.', text: D + ' = (' + M + ' + 4)² − 16' + M + ' = (' + M + ' − 4)² ≥ 0, so there are always real roots. In fact ' + X + '² − (' + M + ' + 4)' + X + ' + 4' + M + ' = (' + X + ' − 4)(' + X + ' − ' + M + '), so the roots are 4 and ' + M + '.' },
          { why: '<b>Case 1:</b> AB = AC. The two roots are equal, so Δ = 0.', text: M + ' = 4: the sides are 4, 4 and 5. Triangle check: 4 + 4 &gt; 5 ✓' },
          { why: '<b>Case 2:</b> AB or AC equals BC = 5. Then 5 is a root.', text: M + ' = 5: the sides are 4, 5 and 5. Triangle check: 4 + 5 &gt; 5 ✓' },
          { why: 'Collect every case that survives the checks.', text: '<b>' + M + ' = 4 or ' + M + ' = 5.</b>' },
        ],
        tip: 'In an isosceles triangle, ask <i>which</i> two sides are equal. Equal roots means Δ = 0; a root equal to a known side means "substitute it in". Always finish with the triangle check: the two shorter sides must add up to more than the longest.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'For a Design &amp; Technology project, Chloe draws a parallelogram tile ABCD. The sides AB and AD are the two roots of ' + X + '² − ' + M + X + ' + 2' + M + ' − 4 = 0. For which value of ' + M + ' is the tile a rhombus, and how long is each side then?', template: M + ' = {0}, side {1} cm', blanks: [{ answer: 4, label: 'm' }, { answer: 2, label: 'side' }],
          hint: 'A rhombus has AB = AD, so the two roots are equal: Δ = 0.', solution: ['Δ = ' + M + '² − 4(2' + M + ' − 4) = ' + M + '² − 8' + M + ' + 16 = (' + M + ' − 4)².', 'Δ = 0 gives <b>' + M + ' = 4</b>. The equation is ' + X + '² − 4' + X + ' + 4 = 0, so ' + X + ' = 2: each side is <b>2 cm</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'One side of an isosceles triangle is 7 cm. The other two sides are the roots of ' + X + '² − (' + K + ' + 3)' + X + ' + 3' + K + ' = 0. Find the perimeter of the triangle.', template: '{0} cm', blanks: [{ answer: 17 }],
          hint: 'The roots are 3 and ' + K + '. Which two sides could be equal? Do the triangle check for each case.', solution: ['The roots are 3 and ' + K + ', so the sides are 7, 3 and ' + K + '.', 'If ' + K + ' = 3: sides 3, 3, 7, but 3 + 3 &lt; 7 ✗', 'If ' + K + ' = 7: sides 3, 7, 7, and 3 + 7 &gt; 7 ✓', 'Perimeter = 3 + 7 + 7 = <b>17 cm</b>.'] },
        { id: '2c', level: 3, type: 'mcq', prompt: '<i>a</i>, <i>b</i> and <i>c</i> are the sides of triangle ABC (opposite the angles A, B and C). The equation (<i>c</i> + <i>a</i>)' + X + '² − 2<i>b</i>' + X + ' + (<i>c</i> − <i>a</i>) = 0 has two equal roots. What kind of triangle is ABC?', options: ['Equilateral', 'Isosceles with <i>a</i> = <i>b</i>', 'Right-angled, with the right angle at C', 'Obtuse-angled'], answer: 2,
          hint: 'Set Δ = 0 and simplify. Does the result remind you of Pythagoras?', solution: ['Δ = 4<i>b</i>² − 4(<i>c</i> + <i>a</i>)(<i>c</i> − <i>a</i>) = 4(<i>b</i>² − <i>c</i>² + <i>a</i>²).', 'Δ = 0 gives <i>a</i>² + <i>b</i>² = <i>c</i>².', 'By the converse of Pythagoras\' theorem the triangle is <b>right-angled at C</b>.'] },
      ],
    },
    {
      title: 'True or false? Prove or disprove', icon: '⚖️', idea: 'One counterexample is enough to say false',
      master: {
        prompt: 'For the quadratic equation <i>ax</i>² + <i>bx</i> + <i>c</i> = 0 (<i>a</i> ≠ 0), which of these statements are always true?<br>① If <i>a</i> and <i>c</i> have opposite signs, the equation has two different real roots.<br>② If <i>a</i> + <i>b</i> + <i>c</i> = 0, the equation has real roots.<br>③ If <i>a</i> − <i>b</i> + <i>c</i> = 0, then ' + X + ' = 1 is a root.<br>④ If <i>ac</i> &gt; 0, the equation has no real roots.',
        try: { ask: 'Decide for each one: can you find an example where it fails? Type the numbers of the true statements.', template: 'True statements: {0}', blanks: [{ kind: 'set', answer: [1, 2] }], hint: 'Try ' + X + ' = 1 in ② and ' + X + ' = −1 in ③. For ④, test ' + X + '² + 3' + X + ' + 1 = 0.' },
        steps: [
          { why: '① Opposite signs make <i>ac</i> &lt; 0.', text: 'Δ = <i>b</i>² − 4<i>ac</i> &gt; 0 because −4<i>ac</i> &gt; 0. <b>True.</b>' },
          { why: '② Substitute ' + X + ' = 1.', text: '<i>a</i>(1)² + <i>b</i>(1) + <i>c</i> = <i>a</i> + <i>b</i> + <i>c</i> = 0, so 1 is a root and the roots are real. <b>True.</b>' },
          { why: '③ Substitute ' + X + ' = −1 instead.', text: '<i>a</i> − <i>b</i> + <i>c</i> = 0 makes <b>−1</b> a root, not 1. Counterexample: ' + X + '² + 3' + X + ' + 2 = 0 has 1 − 3 + 2 = 0, but its roots are −1 and −2. <b>False.</b>' },
          { why: '④ Find one example with <i>ac</i> &gt; 0 that still has roots.', text: X + '² + 3' + X + ' + 1 = 0 has <i>ac</i> = 1 &gt; 0 but Δ = 5 &gt; 0. <b>False.</b>' },
          { why: 'Collect the true ones.', text: '<b>① and ②.</b>' },
        ],
        tip: 'To show a statement is <b>false</b>, one counterexample is enough. To show it is <b>true</b>, you need a reason that works for every case, such as "Δ is a square plus a positive number".',
      },
      practice: [
        { id: '3a', level: 2, type: 'mcq', prompt: 'Swap the first and last coefficients of <i>ax</i>² + <i>bx</i> + <i>c</i> = 0 (<i>a</i>, <i>c</i> ≠ 0) to get its "swap equation" <i>cx</i>² + <i>bx</i> + <i>a</i> = 0. Which statements are always true?', options: ['Both equations have the same discriminant.', 'If <i>r</i> is a root of one, then [[f:1/r]] is a root of the other.', 'If the first has two equal roots, so does the swap equation.', 'The swap equation of ' + X + '² − 5' + X + ' + 6 = 0 has roots 2 and 3.'], answer: [0, 1, 2],
          hint: 'Write down both discriminants. For the second statement, divide <i>ar</i>² + <i>br</i> + <i>c</i> = 0 by <i>r</i>². Then test the last one.', solution: ['Both discriminants are <i>b</i>² − 4<i>ac</i>, so the first and third statements are true.', 'Dividing <i>ar</i>² + <i>br</i> + <i>c</i> = 0 by <i>r</i>² (<i>r</i> ≠ 0 because <i>c</i> ≠ 0) gives <i>c</i>(1/<i>r</i>)² + <i>b</i>(1/<i>r</i>) + <i>a</i> = 0. True.', '6' + X + '² − 5' + X + ' + 1 = 0 has roots [[f:1/2]] and [[f:1/3]], not 2 and 3. False.', 'So the <b>first three</b> are true.'] },
        { id: '3b', level: 3, type: 'mcq', prompt: 'For <i>x</i>² + <i>px</i> + <i>q</i> = 0, which statements are always true?', options: ['If <i>q</i> &lt; 0, the roots are real and have opposite signs.', 'If <i>p</i> &gt; 0 and <i>q</i> &gt; 0, the equation has two negative roots.', 'If the equation has two equal roots, then <i>q</i> ≥ 0.', 'If <i>p</i> = 0, the equation has real roots.'], answer: [0, 2],
          hint: 'For the second, try <i>p</i> = 1, <i>q</i> = 1. For the third, Δ = 0 means <i>p</i>² = 4<i>q</i>. For the last, try <i>q</i> = 1.', solution: ['<i>q</i> &lt; 0 gives Δ = <i>p</i>² − 4<i>q</i> &gt; 0, and the product of the roots is <i>q</i> &lt; 0, so the signs are opposite. True.', X + '² + ' + X + ' + 1 = 0 has Δ = −3: no real roots at all. False.', 'Δ = 0 gives 4<i>q</i> = <i>p</i>² ≥ 0. True.', X + '² + 1 = 0 has no real roots. False.', 'So the <b>first and third</b> are true.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Describe the roots of 2' + X + '² − 3' + X + ' + 5 = 0.', options: ['Two different real roots', 'Two equal real roots', 'No real roots', 'One positive and one negative root'], answer: 2,
      hint: 'Work out Δ = (−3)² − 4 × 2 × 5.', solution: ['Δ = 9 − 40 = −31 &lt; 0, so there are <b>no real roots</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: X + '² − 6' + X + ' + ' + K + ' = 0 has two equal roots. Find ' + K + ' and the root.', template: K + ' = {0}, root {1}', blanks: [{ answer: 9, label: 'k' }, { answer: 3, label: 'root' }],
      hint: 'Two equal roots: Δ = 36 − 4' + K + ' = 0.', solution: ['36 − 4' + K + ' = 0, so ' + K + ' = <b>9</b>.', X + '² − 6' + X + ' + 9 = (' + X + ' − 3)² = 0, so the root is <b>3</b>.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'The equation (' + K + ' − 1)' + X + '² + 2' + X + ' + 1 = 0 has <b>at least one</b> real root. What is the range of ' + K + '?', options: [K + ' ≤ 2', K + ' ≤ 2 and ' + K + ' ≠ 1', K + ' &lt; 2', K + ' &lt; 2 and ' + K + ' ≠ 1'], answer: 0,
      hint: 'The question does not say "quadratic". What happens when ' + K + ' = 1?', solution: ['If ' + K + ' = 1: 2' + X + ' + 1 = 0 has the root −[[f:1/2]], so ' + K + ' = 1 is allowed.', 'If ' + K + ' ≠ 1: Δ = 4 − 4(' + K + ' − 1) = 8 − 4' + K + ' ≥ 0, so ' + K + ' ≤ 2.', 'Together: <b>' + K + ' ≤ 2</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'Wei Ming finds the values of ' + M + ' for which ' + M + X + '² − 2' + X + ' + 1 = 0 has two different real roots:<br><i>"Δ = 4 − 4' + M + ' &gt; 0, so ' + M + ' &lt; 1."</i><br>What, if anything, is wrong?', options: ['Nothing: ' + M + ' &lt; 1 is the full answer.', 'He forgot that ' + M + ' ≠ 0, so the answer is ' + M + ' &lt; 1 and ' + M + ' ≠ 0.', 'Δ should be 4 + 4' + M + '.', 'He should use Δ ≥ 0.'], answer: 1,
      hint: 'Put ' + M + ' = 0 into the equation. How many roots are there?', solution: ['With ' + M + ' = 0 the equation is −2' + X + ' + 1 = 0, which has only <b>one</b> root.', 'So ' + M + ' = 0 must be left out: <b>' + M + ' &lt; 1 and ' + M + ' ≠ 0</b>. His Δ was right, and "&gt;" is right for "two different roots".'] },
    { id: 'w2', level: 2, think: 'check', type: 'mcq', prompt: 'The Robotics Club\'s logbook says their rectangular practice arena has a perimeter of 14 m and an area of 13 m². Arjun thinks someone copied a number wrongly. Can such a rectangle exist?', options: ['Yes: about 3.5 m by 3.7 m.', 'Yes: but only as a square.', 'No: ' + X + '(7 − ' + X + ') = 13 gives Δ = −3, so no real side works.', 'No: a perimeter must be bigger than the area.'], answer: 2,
      hint: 'Let one side be ' + X + ' m. Then the other is (7 − ' + X + ') m. Write the area equation and work out Δ.', solution: [X + '(7 − ' + X + ') = 13 → ' + X + '² − 7' + X + ' + 13 = 0.', 'Δ = 49 − 52 = −3 &lt; 0: no real width. The biggest area a 14 m perimeter allows is 3.5² = 12.25 m².', '<b>No such rectangle exists</b>, so a figure in the logbook must be wrong. Checking the arena again beats "rounding" the record to fit. (The last option is not a reason: for a large square the area is bigger than the perimeter.)'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The equation ' + X + '² + (2' + K + ' + 1)' + X + ' + ' + K + '² − 2 = 0 has two different real roots. Find the range of ' + K + '.', template: '{0}', blanks: [{ kind: 'ineq', answer: 'k>-9/4' }],
      hint: 'Δ = (2' + K + ' + 1)² − 4(' + K + '² − 2). Expand carefully.', solution: ['Δ = 4' + K + '² + 4' + K + ' + 1 − 4' + K + '² + 8 = 4' + K + ' + 9.', '4' + K + ' + 9 &gt; 0 gives <b>' + K + ' &gt; −[[f:9/4]]</b>.'] },
    { id: 'e', level: 3, think: 'explain', type: 'proof', prompt: 'Prove that, whatever the value of ' + M + ', the equation ' + X + '² + (' + M + ' − 2)' + X + ' − ' + M + ' = 0 has two different real roots.',
      hint: 'Work out Δ and write it as a square plus a positive number.', solution: ['Δ = (' + M + ' − 2)² − 4(1)(−' + M + ') = ' + M + '² − 4' + M + ' + 4 + 4' + M + ' = ' + M + '² + 4.', M + '² ≥ 0 for every real ' + M + ', so Δ = ' + M + '² + 4 ≥ 4 &gt; 0.', 'Therefore the equation always has two different real roots. ∎'],
      checklist: ['I wrote Δ = <i>b</i>² − 4<i>ac</i> with <i>b</i> = ' + M + ' − 2 and <i>c</i> = −' + M + '.', 'I simplified Δ to ' + M + '² + 4.', 'I explained why ' + M + '² + 4 is always positive, not just for a few values of ' + M + '.'] },
    { id: 'f', level: 2, exam: true, type: 'blanks', prompt: 'The sides AB and BC of rectangle ABCD are the roots of ' + X + '² − ' + M + X + ' + ' + M + ' − 1 = 0. For which value of ' + M + ' is ABCD a square, and what is the length of its side?', template: M + ' = {0}, side {1}', blanks: [{ answer: 2, label: 'm' }, { answer: 1, label: 'side' }],
      hint: 'A square has AB = BC: equal roots, Δ = 0.', solution: ['Δ = ' + M + '² − 4(' + M + ' − 1) = (' + M + ' − 2)² = 0, so <b>' + M + ' = 2</b>.', X + '² − 2' + X + ' + 1 = 0 gives ' + X + ' = 1: the side is <b>1</b>.'] },
    { id: 'g', level: 3, exam: true, type: 'blanks', prompt: X + '₁ and ' + X + '₂ are the real roots of ' + X + '² − 2(' + M + ' + 1)' + X + ' + ' + M + '² + 7 = 0. One side of isosceles triangle ABC is 8, and ' + X + '₁ and ' + X + '₂ are the other two sides. Find ' + M + ' and the perimeter.', template: M + ' = {0}, perimeter {1}', blanks: [{ answer: 5, label: 'm' }, { answer: 20, label: 'perimeter' }],
      hint: 'First, Δ ≥ 0 gives a range for ' + M + '. Then two cases: the roots are equal, or one root is 8.', solution: ['Δ = 4(' + M + ' + 1)² − 4(' + M + '² + 7) = 8' + M + ' − 24 ≥ 0, so ' + M + ' ≥ 3.', 'Equal roots: ' + M + ' = 3 gives ' + X + ' = 4, sides 4, 4, 8. But 4 + 4 = 8, so no triangle ✗', 'A root is 8: 64 − 16(' + M + ' + 1) + ' + M + '² + 7 = 0 → ' + M + '² − 16' + M + ' + 55 = 0 → ' + M + ' = 5 or 11.', M + ' = 11: roots 8 and 16, sides 8, 8, 16 ✗.  ' + M + ' = 5: roots 8 and 4, sides 8, 8, 4 ✓', '<b>' + M + ' = 5</b> and the perimeter is <b>20</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Not in O-level Mathematics: the discriminant (conditions for a quadratic equation to have two real roots, two equal roots or no real roots) is taught in <b>Additional Mathematics</b>, usually in Sec 3. O-level Mathematics pupils solve quadratic equations by factorising, the formula, completing the square and graphs (Sec 3), and the formula already shows Δ under the square root, so this page is a natural extension.<br><b>Common mistakes.</b> Forgetting that the coefficient of <i>x</i>² must not be 0 in a <i>quadratic</i> equation, or including that case when the question only says "equation" (compare question c). Using Δ &gt; 0 where the question says "real roots" (Δ ≥ 0). In triangle problems, forgetting the triangle check.<br><b>Tip.</b> Link Δ to the graph: the number of times <i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i> meets the <i>x</i>-axis. The opening puzzle and the Type 1 explorer show this. <b>21st Century Competencies.</b> Pupils spot a classmate\'s missing condition (critical thinking), test a club record for possibility instead of fudging it (critical thinking and integrity), and write their own proof that Δ is always positive (communication).',
};

export default { s3t01 };
