// S3 Chapter 1 · Quadratic Equations — topic 2 (sum and product of roots). Original content, Singapore context.
import { frac, parseNum } from '../../format.js';
import { plane, geo } from './draw.js';

const F = (a, b) => frac(a, b);
const X = '<i>x</i>', K = '<i>k</i>', M = '<i>m</i>', al = 'α', be = 'β';
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;

const s3t02 = {
  id: 's3t02',
  title: 'Sum and Product of Roots',
  beyond: 'A-Math topic',
  intro: 'If α and β are the roots of <i>ax</i>² + <i>bx</i> + <i>c</i> = 0, then α + β = −[[f:b/a]] and αβ = [[f:c/a]]. With these two facts you can work out things like α² + β² <b>without solving</b>, build an equation from its roots, and pin down unknown constants.',
  skills: ['Sum and product without solving', 'Equations from their roots', 'Conditions on the roots'],
  hook: {
    kicker: 'Start here',
    title: 'Crack the two-dial lock',
    story: 'For the school Open House, the Infocomm Club is running an escape room. Chloe is testing the last clue before the visitors arrive. A box has two number dials, and the card beside it says: <b>"My two numbers add up to 13 and multiply to make 40."</b>',
    talk: [
      { who: 'weiming', mood: 'think', text: '13 and 0 add up to 13... but the product is 0. Way off.' },
      { who: 'arjun', mood: 'happy', text: 'Try the middle: 6.5 and 6.5. That gives 42.25. Close!' },
      { who: 'chloe', mood: 'think', text: 'So the two numbers must be a bit further apart than that.' },
    ],
    try: {
      ask: 'Find the two numbers. Guess one number; the other is 13 minus it. Type a single guess to test it, or both numbers when you think you have them.',
      template: 'The two numbers are {0}', blanks: [{ kind: 'set', answer: [5, 8], label: 'the two numbers' }],
      nudge: v => {
        const ns = (String(v[0]).replace(/[−–]/g, '-').match(/-?\d*\.?\d+/g) || []).map(Number);
        if (!ns.length) return 'Type a guess, such as 3 (the other number is then 10).';
        const a = ns[0], b = ns.length > 1 ? ns[1] : 13 - a, p = a * b;
        if (ns.length > 1 && Math.abs(a + b - 13) > 1e-9) return `${r2(a)} and ${r2(b)} add up to ${r2(a + b)}, not 13.`;
        return `${r2(a)} and ${r2(b)} add up to 13 and multiply to ${r2(p)}. ` + (p > 40 ? 'That product is too big: move the numbers <b>further apart</b>.' : p < 40 ? 'That product is too small: move the numbers <b>closer together</b>.' : 'That works! Type both numbers, like <code>' + r2(a) + ' and ' + r2(b) + '</code>.');
      },
    },
    explorer: {
      title: 'Slide the first number',
      intro: 'The two numbers always add up to 13. The curve shows their product. Where does it reach 40?',
      slider: { min: 0, max: 13, step: 0.5, value: 6.5, label: 'First number', unit: '' },
      view: a => {
        const b = 13 - a, p = a * b;
        return {
          svg: plane({ x0: -0.5, x1: 13.5, y0: -4, y1: 48, sx: 28, sy: 5.2, xt: 1, yt: 10, curves: [{ f: x => x * (13 - x), from: 0, to: 13, color: '#4b4fc9', label: 'product = n(13 − n)', at: 9.2 }], lines: [{ y: 40, color: '#ff6b5b', text: 'product 40' }],
            pts: [{ x: a, y: p, color: '#7b61ff', label: r2(p), d: a > 9 ? 'w' : 'e' }], xName: 'n', yName: '', grid: false, drag: { min: 0, max: 13 }, maxw: 460, label: 'Graph of the product n(13 − n) of two numbers that add up to 13' }),
          readout: `${r2(a)} + ${r2(b)} = 13 and ${r2(a)} × ${r2(b)} = <b>${r2(p)}</b>.`,
          note: a === 5 || a === 8 ? 'Product 40! The two numbers are 5 and 8, whichever dial you call "first".' : a === 6.5 ? 'Equal numbers give the biggest product, 42.25. To get 40 the numbers must move apart.' : '',
        };
      },
    },
    build: {
      head: 'Now say it with an equation',
      intro: 'Call the first number <i>n</i>, so the second is 13 − <i>n</i>. Type the left-hand side of the equation <i>n</i>² − (sum)<i>n</i> + (product) = 0 that both numbers satisfy.',
      rows: [{ label: 'Equation: ', answer: 'n^2-13n+40', show: 'n² − 13n + 40' }],
      after: '<b><i>n</i>² − 13<i>n</i> + 40 = 0</b> factorises as (<i>n</i> − 5)(<i>n</i> − 8) = 0. Look at the coefficients: <b>13 is the sum</b> of the roots and <b>40 is their product</b>. Every quadratic <i>x</i>² − (sum)<i>x</i> + (product) = 0 works like this, and that is what this page is about.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'Chloe writes a clue for the second box: "My two numbers add up to 20 and multiply to make 91." Which two numbers open it?', template: '{0}', blanks: [{ kind: 'set', answer: [7, 13], label: 'the two numbers' }],
      hint: 'Solve <i>n</i>² − 20<i>n</i> + 91 = 0. Which two numbers multiply to 91?', solution: ['The numbers are the roots of <i>n</i>² − 20<i>n</i> + 91 = 0.', '(<i>n</i> − 7)(<i>n</i> − 13) = 0, so the numbers are <b>7 and 13</b>. Check: 7 + 13 = 20 and 7 × 13 = 91 ✓'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: 'I checked that each clue has only one pair of numbers, so nobody gets stuck on a clue with two answers. I\'ll leave a hint card at the door for the younger visitors too.' },
      { who: 'leo', mood: 'teach', text: 'Sum and product were hiding in the equation all along. Below, <b>Type 1</b> uses them to work out new expressions without ever finding the roots.' },
    ],
  },
  types: [
    {
      title: 'Sum and product without solving', icon: '➕', idea: 'α + β = −b/a, αβ = c/a',
      master: {
        prompt: al + ' and ' + be + ' are the roots of ' + X + '² − 3' + X + ' − 5 = 0. Without solving the equation, find ' + al + '² + ' + be + '² and [[f:1/α]] + [[f:1/β]].',
        try: { ask: 'Have a go first. Write down α + β and αβ, then look for a way to build each expression from them.', template: al + '² + ' + be + '² = {0}, &nbsp; [[f:1/α]] + [[f:1/β]] = {1}', blanks: [{ answer: 19, label: 'α² + β²' }, { answer: -0.6, label: '1/α + 1/β', signed: true }],
          hint: 'Expand (α + β)². What is left over besides α² + β²? For the second, use a common denominator.' },
        steps: [
          { why: 'Check that there are real roots, then read off the sum and product.', text: 'Δ = 9 + 20 = 29 &gt; 0. ' + al + ' + ' + be + ' = 3 and ' + al + be + ' = −5.' },
          { why: '(α + β)² = α² + 2αβ + β², so take away 2αβ.', text: al + '² + ' + be + '² = (' + al + ' + ' + be + ')² − 2' + al + be + ' = 9 + 10 = <b>19</b>.' },
          { why: 'Add the fractions over the common denominator αβ.', text: '[[f:1/α]] + [[f:1/β]] = [[f:α + β/αβ]] = [[f:3/−5]] = <b>−[[f:3/5]]</b>.' },
        ],
        tip: 'Useful rearrangements: α² + β² = (α + β)² − 2αβ, &nbsp;(α − β)² = (α + β)² − 4αβ, &nbsp;[[f:1/α]] + [[f:1/β]] = [[f:α + β/αβ]]. Check Δ ≥ 0 first: if there are no real roots, there is nothing to work with.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: X + '₁ and ' + X + '₂ are the roots of 2' + X + '² − 5' + X + ' − 3 = 0. Find ' + X + '₁² + ' + X + '₂².', template: '{0}', blanks: [{ answer: 9.25 }],
          hint: 'Sum = [[f:5/2]], product = −[[f:3/2]].', solution: ['(' + X + '₁ + ' + X + '₂)² − 2' + X + '₁' + X + '₂ = [[f:25/4]] + 3 = <b>[[f:37/4]]</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'The roots of ' + X + '² + 4' + X + ' − 2 = 0 are ' + al + ' and ' + be + ', with ' + al + ' &gt; ' + be + '. Find ' + al + ' − ' + be + ' as an exact value.', template: '{0}', blanks: [{ kind: 'exact', answer: '2√6' }],
          hint: '(α − β)² = (α + β)² − 4αβ. Then take the positive square root, because α &gt; β.', solution: ['(' + al + ' − ' + be + ')² = 16 − 4(−2) = 24.', al + ' − ' + be + ' = √24 = <b>2√6</b> (positive, because ' + al + ' &gt; ' + be + ').'] },
        { id: '1c', level: 2, type: 'blanks', prompt: '<i>a</i> and <i>b</i> are the roots of ' + X + '² + 2' + X + ' − 5 = 0. Find <i>a</i>² + 3<i>a</i> + <i>b</i> − <i>ab</i>.', template: '{0}', blanks: [{ answer: 8, signed: true }],
          hint: '<i>a</i> is a root, so <i>a</i>² + 2<i>a</i> = 5. Split <i>a</i>² + 3<i>a</i> into (<i>a</i>² + 2<i>a</i>) + <i>a</i>.', solution: ['<i>a</i>² + 2<i>a</i> = 5, so <i>a</i>² + 3<i>a</i> + <i>b</i> = 5 + (<i>a</i> + <i>b</i>) = 5 + (−2) = 3.', '<i>ab</i> = −5, so the expression is 3 − (−5) = <b>8</b>.'] },
      ],
    },
    {
      title: 'Equations from their roots', icon: '🔁', idea: 'x² − (sum)x + (product) = 0',
      master: {
        prompt: '<i>a</i> and <i>b</i> are different numbers with <i>a</i>² − 7<i>a</i> + 3 = 0 and <i>b</i>² − 7<i>b</i> + 3 = 0. Find [[f:a/b]] + [[f:b/a]].',
        try: { ask: 'Have a go first. What do <i>a</i> and <i>b</i> have in common?', template: '{0}', blanks: [{ answer: 43 / 3 }], hint: 'Both satisfy the same quadratic, and they are different. So they are its two roots.' },
        steps: [
          { why: '<i>a</i> and <i>b</i> both satisfy ' + X + '² − 7' + X + ' + 3 = 0, and <i>a</i> ≠ <i>b</i>, so they are its <b>two roots</b>.', text: '<i>a</i> + <i>b</i> = 7, <i>ab</i> = 3.' },
          { why: 'Put the fractions over <i>ab</i>.', text: '[[f:a/b]] + [[f:b/a]] = [[f:a² + b²/ab]] = [[f:(a + b)² − 2ab/ab]].' },
          { why: 'Substitute.', text: '= [[f:49 − 6/3]] = <b>[[f:43/3]]</b>.' },
        ],
        tip: 'Two different numbers that satisfy the same quadratic are its two roots. Going the other way: the quadratic with roots <i>p</i> and <i>q</i> is ' + X + '² − (<i>p</i> + <i>q</i>)' + X + ' + <i>pq</i> = 0.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'Write down a quadratic equation ' + X + '² + <i>p</i>' + X + ' + <i>q</i> = 0 whose roots are 3 + √2 and 3 − √2. Type the left-hand side.', template: '{0} = 0', blanks: [{ kind: 'expr', answer: 'x^2-6x+7', simplified: true }],
          hint: 'Sum = 6. Product = (3 + √2)(3 − √2) = 9 − 2.', solution: ['Sum = 6, product = 9 − 2 = 7.', 'The equation is <b>' + X + '² − 6' + X + ' + 7 = 0</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'One root of ' + X + '² − 4' + X + ' + ' + M + ' = 0 is 2 + √3. Find the other root and ' + M + '.', template: 'other root {0}, ' + M + ' = {1}', blanks: [{ kind: 'exact', answer: '2-√3', label: 'other root' }, { answer: 1, label: 'm' }],
          hint: 'The roots add up to 4.', solution: ['Other root = 4 − (2 + √3) = <b>2 − √3</b>.', M + ' = product = (2 + √3)(2 − √3) = 4 − 3 = <b>1</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: M + ' and <i>n</i> satisfy 2' + M + '² + 9' + M + ' + 5 = 0 and 5<i>n</i>² + 9<i>n</i> + 2 = 0, with ' + M + '<i>n</i> ≠ 1. Find [[f:m/n]].', template: '{0}', blanks: [{ answer: 2.5 }],
          hint: 'Divide the second equation by <i>n</i>². Which equation does [[f:1/n]] satisfy?', solution: ['<i>n</i> ≠ 0 (else 2 = 0). Dividing by <i>n</i>²: 2([[f:1/n]])² + 9([[f:1/n]]) + 5 = 0.', 'So ' + M + ' and [[f:1/n]] both satisfy 2' + X + '² + 9' + X + ' + 5 = 0, and they are different because ' + M + '<i>n</i> ≠ 1.', 'They are its two roots: ' + M + ' × [[f:1/n]] = [[f:5/2]], so [[f:m/n]] = <b>[[f:5/2]]</b>.'] },
      ],
    },
    {
      title: 'Conditions on the roots', icon: '🎯', idea: 'Use the condition, then check Δ',
      master: {
        prompt: 'The Sailing Club is making a right-angled triangular pennant. Its two shorter sides, in decimetres, are the roots of ' + X + '² − (2' + K + ' + 7)' + X + ' + ' + K + '(' + K + ' + 7) = 0, and its longest side is 13 dm. Find ' + K + '.',
        art: () => geo({ P: { A: [0, 5], B: [0, 0], C: [12, 0] }, segs: 'AB BC CA', right: ['ABC'], lens: [['CA', '13 dm', 16]], scale: 18, maxw: 280, label: 'Right-angled triangle with hypotenuse 13 dm' }),
        try: { ask: 'Have a go first. Use Pythagoras with the sum and product.', template: K + ' = {0}', blanks: [{ answer: 5 }],
          nudge: v => { const k = num(v[0]); if (!isFinite(k)) return 'Try a value of k, such as 1.'; const a = k, b = k + 7; if (a <= 0) return `With k = ${r2(k)} one root is ${r2(a)}, which is not a length. Try a positive k.`; const c = Math.sqrt(a * a + b * b); return `With k = ${r2(k)} the sides are ${r2(a)} and ${r2(b)}, so the longest side would be ${r2(c)} dm. ` + (c < 13 ? 'Try a <b>bigger</b> k.' : 'Try a <b>smaller</b> k.'); } },
        steps: [
          { why: 'Let the roots be <i>p</i> and <i>q</i>. Pythagoras: <i>p</i>² + <i>q</i>² = 13².', text: '<i>p</i> + <i>q</i> = 2' + K + ' + 7 and <i>pq</i> = ' + K + '(' + K + ' + 7).' },
          { why: '<i>p</i>² + <i>q</i>² = (<i>p</i> + <i>q</i>)² − 2<i>pq</i>.', text: '(2' + K + ' + 7)² − 2' + K + '(' + K + ' + 7) = 2' + K + '² + 14' + K + ' + 49 = 169.' },
          { why: 'Solve.', text: K + '² + 7' + K + ' − 60 = 0, so (' + K + ' − 5)(' + K + ' + 12) = 0 and ' + K + ' = 5 or −12.' },
          { why: 'Lengths must be positive: the roots are ' + K + ' and ' + K + ' + 7.', text: K + ' = −12 gives −12 and −5 ✗. So <b>' + K + ' = 5</b>: sides 5 dm and 12 dm ✓' },
        ],
        tip: 'Turn the condition into an equation in sum and product, solve it, then <b>check</b> every answer: Δ ≥ 0, and in a real context the roots must make sense (positive lengths, whole numbers of people).',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'One root of ' + X + '² − (' + K + ' + 3)' + X + ' + 3' + K + ' = 0 is 4 times the other. Find all possible values of ' + K + '.', template: K + ' = {0}', blanks: [{ kind: 'set', answer: [12, 0.75] }],
          hint: 'Factorise: the roots are 3 and ' + K + '. Either ' + K + ' = 4 × 3 or 3 = 4' + K + '.', solution: ['The equation is (' + X + ' − 3)(' + X + ' − ' + K + ') = 0, so the roots are 3 and ' + K + '.', K + ' = 12, or 4' + K + ' = 3 so ' + K + ' = [[f:3/4]].', 'Answer: <b>' + K + ' = 12 or [[f:3/4]]</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: X + '₁ and ' + X + '₂ are the real roots of ' + X + '² − 2(' + M + ' − 1)' + X + ' + ' + M + '² − 3 = 0, and ' + X + '₁² + ' + X + '₂² = 10. Find ' + M + '.', template: M + ' = {0}', blanks: [{ answer: 0 }],
          hint: 'Use (sum)² − 2(product) = 10, then check which answers give real roots.', solution: ['4(' + M + ' − 1)² − 2(' + M + '² − 3) = 2' + M + '² − 8' + M + ' + 10 = 10, so ' + M + '(' + M + ' − 4) = 0 and ' + M + ' = 0 or 4.', 'Δ = 4(' + M + ' − 1)² − 4(' + M + '² − 3) = 16 − 8' + M + ' ≥ 0 needs ' + M + ' ≤ 2.', 'So ' + M + ' = 4 is rejected: <b>' + M + ' = 0</b>.'] },
        { id: '3c', level: 3, type: 'blanks', prompt: 'The roots ' + X + '₁ and ' + X + '₂ of ' + X + '² − 4' + X + ' − ' + M + ' = 0 are more than 6 apart: |' + X + '₁ − ' + X + '₂| &gt; 6. Find the range of ' + M + '.', template: '{0}', blanks: [{ kind: 'ineq', answer: 'm>5' }],
          hint: '(' + X + '₁ − ' + X + '₂)² = (sum)² − 4(product) must be more than 36.', solution: ['(' + X + '₁ − ' + X + '₂)² = 16 + 4' + M + ' &gt; 36, so ' + M + ' &gt; 5.', 'Then Δ = 16 + 4' + M + ' &gt; 0 as well. Answer: <b>' + M + ' &gt; 5</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: '<i>a</i> ≠ <i>b</i>, <i>a</i>² + 4<i>a</i> = 1 and <i>b</i>² + 4<i>b</i> = 1. What is <i>a</i> + <i>b</i>?', options: ['−4', '4', '1', '−1'], answer: 0,
      hint: '<i>a</i> and <i>b</i> are the two roots of ' + X + '² + 4' + X + ' − 1 = 0.', solution: ['Both are roots of ' + X + '² + 4' + X + ' − 1 = 0 and they are different, so <i>a</i> + <i>b</i> = <b>−4</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: M + ' and <i>n</i> are the roots of ' + X + '² + 3' + X + ' − 6 = 0. Find ' + M + '² + 4' + M + ' + <i>n</i>.', template: '{0}', blanks: [{ answer: 3 }],
      hint: M + '² + 3' + M + ' = 6.', solution: [M + '² + 4' + M + ' + <i>n</i> = (' + M + '² + 3' + M + ') + (' + M + ' + <i>n</i>) = 6 + (−3) = <b>3</b>.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'In <i>ax</i>² + <i>bx</i> + <i>c</i> = 0, the coefficients satisfy <i>a</i> &gt; 0, <i>b</i> &gt; 0 and <i>c</i> &lt; 0. What can you say about the roots?', options: ['Two positive roots', 'No real roots', 'One positive and one negative root; the positive one is further from 0', 'One positive and one negative root; the negative one is further from 0'], answer: 3,
      hint: 'Look at the signs of αβ = [[f:c/a]] and α + β = −[[f:b/a]].', solution: ['Δ = <i>b</i>² − 4<i>ac</i> &gt; 0 because <i>ac</i> &lt; 0.', 'αβ = [[f:c/a]] &lt; 0: the roots have opposite signs.', 'α + β = −[[f:b/a]] &lt; 0: the negative root wins, so it is <b>further from 0</b>.'] },
    { id: 'w1', level: 2, think: 'compare', type: 'mcq', prompt: 'To find α² + β² for the roots of ' + X + '² − 4' + X + ' + 1 = 0, Arjun uses the formula to get 2 ± √3 and squares each root. Aisyah writes (α + β)² − 2αβ. Which statements are true?', options: ['Both methods give 14.', 'Aisyah\'s method avoids surds altogether.', 'Arjun\'s method is wrong because 2 + √3 is not a root.', 'Aisyah\'s method only works when the roots are whole numbers.'], answer: [0, 1],
      hint: 'Do both. (2 + √3)² = 7 + 4√3.', solution: ['Arjun: (7 + 4√3) + (7 − 4√3) = 14. Aisyah: 4² − 2(1) = 14. Both give 14.', 'Aisyah never meets a surd, and her method works for any roots, which is why it is quicker here.', 'So the <b>first two</b> statements are true.'] },
    { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'Three friends each know one fact about the equation ' + X + '² + <i>p</i>' + X + ' + <i>q</i> = 0.<br>Chloe: "One root is 2."<br>Wei Ming: "The product of the roots is −6."<br>Aisyah: "The coefficient of ' + X + '² is 1, so the sum of the roots is −<i>p</i>."<br>Put their facts together to find <i>p</i> and <i>q</i>.', template: '<i>p</i> = {0}, <i>q</i> = {1}', blanks: [{ answer: 1, label: 'p', signed: true }, { answer: -6, label: 'q', signed: true }],
      hint: 'Wei Ming\'s fact gives <i>q</i> and, with Chloe\'s, the other root. Then use Aisyah\'s.', solution: ['<i>q</i> = product = −6, so the other root is −6 ÷ 2 = −3.', 'Sum = 2 + (−3) = −1 = −<i>p</i>, so <b><i>p</i> = 1</b> and <b><i>q</i> = −6</b>. Check: ' + X + '² + ' + X + ' − 6 = (' + X + ' − 2)(' + X + ' + 3) ✓'] },
    { id: 'd', level: 3, type: 'blanks', prompt: 'For each whole number ' + M + ' ≥ 1, the roots of ' + X + '² + 3' + X + ' − ' + M + '(' + M + ' + 1) = 0 are αₘ and βₘ. Find [[f:1/α₁]] + [[f:1/β₁]] + [[f:1/α₂]] + [[f:1/β₂]] + … + [[f:1/α₉]] + [[f:1/β₉]].', template: '{0}', blanks: [{ answer: 2.7 }],
      hint: '[[f:1/α]] + [[f:1/β]] = [[f:α + β/αβ]]. Then use [[f:1/m(m + 1)]] = [[f:1/m]] − [[f:1/m + 1]].', solution: ['[[f:1/αₘ]] + [[f:1/βₘ]] = [[f:−3/−m(m + 1)]] = 3([[f:1/m]] − [[f:1/m + 1]]).', 'Adding from ' + M + ' = 1 to 9, the middle terms cancel: 3(1 − [[f:1/10]]) = <b>[[f:27/10]]</b>.'] },
    { id: 'e', level: 3, think: 'explain', type: 'proof', prompt: 'The roots of (' + X + ' − 2)(' + X + ' − 4) = ' + M + '² are ' + X + '₁ and ' + X + '₂, with ' + X + '₁ ≤ ' + X + '₂. Prove that ' + X + '₁ ≤ 2 and ' + X + '₂ ≥ 4, whatever the value of ' + M + '.',
      hint: 'Expand to ' + X + '² − 6' + X + ' + 8 − ' + M + '² = 0. Work out (' + X + '₁ − 2)(' + X + '₂ − 2) and (' + X + '₁ − 4)(' + X + '₂ − 4) using the sum and product.', solution: ['The equation is ' + X + '² − 6' + X + ' + 8 − ' + M + '² = 0, with Δ = 36 − 4(8 − ' + M + '²) = 4 + 4' + M + '² &gt; 0, so real roots exist. ' + X + '₁ + ' + X + '₂ = 6 and ' + X + '₁' + X + '₂ = 8 − ' + M + '².', '(' + X + '₁ − 2)(' + X + '₂ − 2) = ' + X + '₁' + X + '₂ − 2(' + X + '₁ + ' + X + '₂) + 4 = 8 − ' + M + '² − 12 + 4 = −' + M + '² ≤ 0, so one root is ≤ 2 and the other is ≥ 2.', '(' + X + '₁ − 4)(' + X + '₂ − 4) = 8 − ' + M + '² − 24 + 16 = −' + M + '² ≤ 0, so one root is ≤ 4 and the other is ≥ 4.', 'The smaller root ' + X + '₁ is ≤ 2 and the larger root ' + X + '₂ is ≥ 4. ∎ (A sketch helps: the parabola <i>y</i> = (' + X + ' − 2)(' + X + ' − 4) dips below the line <i>y</i> = ' + M + '² only between 2 and 4.)'],
      checklist: ['I showed the roots are real (Δ &gt; 0).', 'I used the sum 6 and product 8 − ' + M + '² to work out both products without solving.', 'I explained why a product ≤ 0 means one root is on each side of the number.'] },
    { id: 'f', level: 2, exam: true, type: 'blanks', prompt: X + '₁ and ' + X + '₂ (' + X + '₁ ≠ ' + X + '₂) are the roots of ' + K + X + '² + 4' + K + X + ' + 2 = 0 (' + K + ' ≠ 0), and [[f:1/x₁]] + [[f:1/x₂]] = 3. Find ' + K + '.', template: K + ' = {0}', blanks: [{ answer: -1.5, signed: true }],
      hint: 'Sum = −4, product = [[f:2/k]].', solution: ['[[f:1/x₁]] + [[f:1/x₂]] = [[f:−4/(2/k)]] = −2' + K + ' = 3, so ' + K + ' = −[[f:3/2]].', 'Check: Δ = 16' + K + '² − 8' + K + ' = 36 + 12 = 48 &gt; 0 ✓. <b>' + K + ' = −[[f:3/2]]</b>.'] },
    { id: 'g', level: 3, exam: true, type: 'blanks', prompt: 'The roots of ' + X + '² − 2026' + X + ' − 2027 = 0 are ' + M + ' and <i>n</i>. Find (' + M + '² − 2025' + M + ' − 2028)(<i>n</i>² − 2025<i>n</i> − 2028).', template: '{0}', blanks: [{ answer: -4052, signed: true }],
      hint: M + '² = 2026' + M + ' + 2027, so the first bracket simplifies a lot.', solution: [M + '² − 2025' + M + ' − 2028 = (2026' + M + ' + 2027) − 2025' + M + ' − 2028 = ' + M + ' − 1. Likewise the second bracket is <i>n</i> − 1.', '(' + M + ' − 1)(<i>n</i> − 1) = ' + M + '<i>n</i> − (' + M + ' + <i>n</i>) + 1 = −2027 − 2026 + 1 = <b>−4052</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Not in O-level Mathematics: the sum and product of the roots of a quadratic equation are part of <b>Additional Mathematics</b> (quadratic equations and inequalities, usually Sec 3). The opening puzzle needs only factorising, which O-level pupils know from Sec 2.<br><b>Common mistakes.</b> Sign slips in α + β = −<i>b</i>/<i>a</i>; using the sum and product when Δ &lt; 0; forgetting to reject answers that make Δ negative or lengths negative (questions 3.2 and the Type 3 example).<br><b>Tip.</b> Encourage the habit "replace α² by what the equation says" (questions 1.3, b and g): it is the same idea as substituting a whole expression in Sec 1. <b>21st Century Competencies.</b> Pupils compare a formula-and-surds method with a sum-and-product method and say which is quicker (adaptive thinking), pool three partial facts into one equation (collaboration), and write a proof about where the roots must lie (communication).',
};

export default { s3t02 };
