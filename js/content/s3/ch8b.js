// S3 Chapter 8 · New-style questions — topic 22 (newly defined operations, functions and figures). Original content.
import { parseNum } from '../../format.js';
import { geo, plane } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const F = n => n < 10 ? n * n : Math.abs(Number(String(n)[0]) ** 2 - (n % 10) ** 2);

const s3t22 = {
  id: 's3t22',
  title: 'New Definitions',
  intro: 'Some questions invent a new operation, function or kind of figure, explain it with an example, and then ask you to use it. Read the definition slowly, copy the example to check you understand it, and then turn the new idea into maths you already know: an equation, an inequality, a graph or a right angle.',
  skills: ['New operations on numbers', 'New kinds of function', 'New kinds of figure'],
  hook: {
    kicker: 'Start here',
    title: 'The Maths Society\'s number machine',
    story: 'For the Maths Society\'s puzzle board, Wei Ming invents a machine. Put in a whole number <i>n</i>. If <i>n</i> is less than 10, it gives out <i>n</i>². Otherwise it gives out the difference between the squares of the first and last digits, ignoring the sign. So 6 → 36, and 123 → |1² − 3²| = 8. Then the output goes back in, again and again.',
    talk: [
      { who: 'weiming', mood: 'happy', text: 'Start with 123: 8, then 64, then …' },
      { who: 'chloe', mood: 'think', text: 'Copy the rule exactly: for 64 it is |6² − 4²|, not 6² + 4².' },
      { who: 'arjun', mood: 'think', text: 'If it ever repeats a number, it must go round the same loop for ever.' },
    ],
    try: { ask: 'Start with 123. What is the 3rd output?', template: '{0}', blanks: [{ answer: 20 }],
      nudge: v => `123 → 8 → 64 → |6² − 4²| = 36 − 16. You typed ${v[0] || 'nothing'}.` },
    explorer: {
      title: 'Try any start',
      intro: 'Pick a starting number and watch the outputs. Do they always end up in a loop?',
      slider: { min: 1, max: 99, step: 1, value: 4, label: 'Starting number', unit: '' },
      view: n => {
        const seq = []; let x = n; for (let i = 0; i < 10; i++) { x = F(x); seq.push(x); }
        return {
          svg: '',
          readout: `${n} → ${seq.join(' → ')}`,
          note: seq.slice(-4).every((v, i, a) => v === a[i % 2]) ? `It settles into a loop: ${seq[8]} → ${seq[9]} → ${seq[8]} …` : 'Keep going: it does fall into a loop eventually.',
        };
      },
    },
    build: {
      head: 'Any number with two or more digits',
      intro: 'A number has first digit <i>p</i> and last digit <i>q</i>, with <i>p</i> &gt; <i>q</i>. Type the machine\'s output.',
      rows: [{ label: 'output = ', answer: 'p^2-q^2', show: 'p^2 - q^2' }],
      after: 'If <i>q</i> &gt; <i>p</i>, the output is <i>q</i>² − <i>p</i>² instead: the machine ignores the sign.',
    },
    decide: { id: 'hook', level: 2, type: 'blanks', prompt: 'Start with 4. What is the 2026th output?', template: '{0}', blanks: [{ answer: 35 }],
      hint: 'Write out the first few outputs and look for a loop.', solution: ['4 → 16 → 35 → 16 → 35 → …', 'Odd-numbered outputs are 16 and even-numbered outputs are 35, so the 2026th is <b>35</b>.'] },
    wrap: [
      { who: 'weiming', mood: 'happy', text: 'I checked my answers against Aisyah\'s before posting, and we found one mistake in mine. Fixed it before anyone saw!' },
      { who: 'leo', mood: 'teach', text: 'A new definition is just a set of instructions. Follow the example first, then look for a pattern or turn it into an equation.' },
    ],
  },
  types: [
    {
      title: 'New operations', icon: '⊛', idea: 'Translate, then solve',
      master: {
        prompt: 'For real numbers <i>a</i> and <i>b</i>, define <i>a</i> ◎ <i>b</i> = [[f:1/a − b²]]. For example, 1 ◎ 3 = [[f:1/1 − 9]] = −[[f:1/8]]. Solve <i>x</i> ◎ (−2) = [[f:2/x + 2]] − 1.',
        try: { ask: 'Have a go first.', template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: [1, 2] }], hint: '<i>x</i> ◎ (−2) = [[f:1/x − 4]].' },
        steps: [
          { why: 'Translate:', text: '[[f:1/x − 4]] = [[f:2/x + 2]] − 1.' },
          { why: 'Multiply by (<i>x</i> − 4)(<i>x</i> + 2):', text: '<i>x</i> + 2 = 2(<i>x</i> − 4) − (<i>x</i> − 4)(<i>x</i> + 2), which gives <i>x</i>² − 3<i>x</i> + 2 = 0.' },
          { why: 'Solve and check the denominators are not 0:', text: '<b><i>x</i> = 1 or 2</b>.' },
        ],
        tip: 'Always check the answers in the original equation: a value that makes a denominator 0 must be thrown away.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'If <i>a</i><sup><i>m</i></sup> = <i>b</i>, we write log<sub><i>a</i></sub> <i>b</i> = <i>m</i>. For example, 2³ = 8, so log<sub>2</sub> 8 = 3. Find log<sub>5</sub> 625 − log<sub>3</sub> 27.', template: '{0}', blanks: [{ answer: 1, signed: true }],
          hint: '5 to what power is 625?', solution: ['5⁴ = 625 and 3³ = 27, so 4 − 3 = <b>1</b>.'] },
        { id: '1b', level: 2, type: 'mcq', prompt: 'Define <i>a</i> ※ <i>b</i> = <i>a</i> if <i>a</i> ≥ <i>b</i>, and −<i>a</i> if <i>a</i> &lt; <i>b</i>. How many of these are true? (1) 8 ※ 2 = 8. (2) If <i>x</i> ※ 3 = 6, then <i>x</i> = 6. (3) <i>a</i> ※ <i>b</i> = (−<i>a</i>) ※ (−<i>b</i>) for all <i>a</i>, <i>b</i>. (4) If (2<i>x</i> − 4) ※ 2 &lt; 5<i>x</i>, then <i>x</i> &gt; [[f:4/7]].', options: ['2', '1', '3', '4'], answer: 0,
          hint: 'For (2), try <i>x</i> = −6. For (3), try <i>a</i> = <i>b</i> = 1.', solution: ['(1) True. (2) False: <i>x</i> = −6 also works, since −6 &lt; 3 gives −(−6) = 6. (3) False: 1 ※ 1 = 1 but (−1) ※ (−1) = −1.', '(4) If <i>x</i> ≥ 3: 2<i>x</i> − 4 &lt; 5<i>x</i>, true. If <i>x</i> &lt; 3: 4 − 2<i>x</i> &lt; 5<i>x</i> gives <i>x</i> &gt; [[f:4/7]]. Together <i>x</i> &gt; [[f:4/7]]: true.', 'So <b>2</b> statements are true.'] },
      ],
    },
    {
      title: 'New functions', icon: '📈', idea: 'Draw the graph first',
      master: {
        prompt: 'A function like <i>y</i> = |<i>x</i>² − 2<i>x</i> − 3| is called an "absolute-value function": the part of the parabola below the <i>x</i>-axis is reflected above it. For which values of <i>m</i> does the line <i>y</i> = −<i>x</i> + <i>m</i> meet this graph at exactly 3 points?',
        art: () => plane({ x0: -3, x1: 5, y0: -1, y1: 7, s: 30, curves: [{ f: x => Math.abs(x * x - 2 * x - 3), color: '#4b4fc9' }, { f: x => -x + 3, color: '#ff6b5b', dash: true }, { f: x => -x + 5.25, color: '#ff6b5b', dash: true }], maxw: 320, label: 'W-shaped graph of y = |x² − 2x − 3| with two dashed lines of gradient −1' }),
        try: { ask: 'Have a go first.', template: '<i>m</i> = {0}', blanks: [{ kind: 'set', answer: [3, '21/4'] }], hint: 'Slide a line of gradient −1 up from below. It meets the graph 3 times when it passes through a corner, or when it just touches the arch.' },
        steps: [
          { why: 'Through the corner (3, 0): <i>m</i> = 3.', text: 'It also meets the arch at <i>x</i> = 0 and the left branch at <i>x</i> = −2: 3 points.' },
          { why: 'Touching the arch <i>y</i> = −<i>x</i>² + 2<i>x</i> + 3:', text: '−<i>x</i>² + 2<i>x</i> + 3 = −<i>x</i> + <i>m</i> → <i>x</i>² − 3<i>x</i> + <i>m</i> − 3 = 0, with discriminant 9 − 4(<i>m</i> − 3) = 0, so <i>m</i> = [[f:21/4]]. It also crosses both outer branches: 3 points.' },
          { why: 'Through the other corner (−1, 0), <i>m</i> = −1, the line meets the graph only once.', text: 'So <b><i>m</i> = 3 or [[f:21/4]]</b>.' },
        ],
        tip: 'Counting intersections is easiest with a sketch: move the line and watch where the count changes.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'The "fixed point" of a line <i>y</i> = <i>kx</i> + <i>b</i> is where it meets <i>y</i> = <i>x</i>. Find the fixed point of <i>y</i> = 3<i>x</i> + 4.', template: '{0}', blanks: [{ kind: 'pair', answer: [-2, -2] }],
          hint: 'Solve 3<i>x</i> + 4 = <i>x</i>.', solution: ['<i>x</i> = −2, so the fixed point is <b>(−2, −2)</b>.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'A "unit-circle point" is a point at distance 1 from the origin. Which graph contains one? (1) <i>y</i> = <i>x</i> + 2 (2) <i>y</i> = [[f:1/x]] (3) <i>y</i> = <i>x</i>² + 1', options: ['(3) only', '(1) and (3)', '(2) only', 'none of them'], answer: 0,
          hint: 'Find the point of each graph closest to the origin.', solution: ['(1) is √2 from O at its closest. (2): <i>x</i>² + [[f:1/x²]] ≥ 2, so the distance is at least √2. (3) passes through (0, 1). <b>(3) only</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'The line <i>y</i> = [[f:1/2]]<i>x</i> + <i>m</i> contains a unit-circle point. What is the largest possible value of <i>m</i>?', template: '{0}', blanks: [{ kind: 'exact', answer: '√5/2' }],
          hint: 'The line must be at most 1 from the origin. Its distance from O is [[f:|m|/√(1 + 1/4)]].', solution: ['[[f:|m|/√5/2]] ≤ 1 gives |<i>m</i>| ≤ [[f:√5/2]].', 'Largest <i>m</i> = <b>[[f:√5/2]]</b>.'] },
      ],
    },
    {
      title: 'New figures', icon: '△', idea: 'Find the hidden right angle',
      master: {
        prompt: 'A triangle is called "perfect" if one of its medians is half the side it is drawn to. Rectangle ABCD has AB = 4 and BC = 3; E is on AD with DE = 2AE, and P moves along AB. For which lengths AP is triangle PEC perfect?',
        art: () => geo({ P: { A: [0, 0], B: [4, 0], C: [4, 3], D: [0, 3], E: [0, 1], P: [1, 0] }, segs: 'AB BC CD DA EC EP PC', lab: { E: 'w', P: 's' }, scale: 50, label: 'Rectangle ABCD with E on AD and P on AB, and triangle PEC' }),
        try: { ask: 'Have a go first.', template: 'AP = {0}', blanks: [{ kind: 'set', answer: ['1/2', 1, 3] }], hint: 'A median equal to half its side means the triangle has a right angle opposite that side (the angle in a semicircle). Try a right angle at P, at E and at C.' },
        steps: [
          { why: 'A median equal to half its side ⇔ a right angle at the opposite corner.', text: 'Put A at (0, 0): E(0, 1), C(4, 3), P(<i>p</i>, 0).' },
          { why: 'Right angle at P: PE · PC = 0.', text: '−<i>p</i>(4 − <i>p</i>) + 3 = 0 → <i>p</i>² − 4<i>p</i> + 3 = 0 → <i>p</i> = 1 or 3.' },
          { why: 'Right angle at E: 4<i>p</i> − 2 = 0 → <i>p</i> = [[f:1/2]]. Right angle at C gives <i>p</i> = 5.5, off the side.', text: '<b>AP = [[f:1/2]], 1 or 3</b>.' },
        ],
        tip: 'Turn the new word into a property you know, then check every possible case.',
      },
      practice: [
        { id: '3a', level: 3, type: 'blanks', prompt: 'A triangle is "anti-right" if two of its angles differ by 90°. In triangle ABC, AB = AC = 5 and BC = 8. P is on BC, between its midpoint H and C, and triangle APC is anti-right. Find every possible length BP.', template: 'BP = {0}', blanks: [{ kind: 'set', answer: [5.5, 6.25] }],
          hint: '∠C is acute, and ∠APC is the obtuse angle. Try ∠APC − ∠C = 90° and ∠APC − ∠PAC = 90°.', solution: ['Case ∠APC = 90° + ∠C: then ∠APB = 90° − ∠B, so ∠BAP = 90°. Triangles BAP and BHA are similar, so BP = [[f:AB²/BH]] = [[f:25/4]] = 6.25.', 'Case ∠APC = 90° + ∠PAC: the angle sum gives ∠PAC = [[f:1/2]](90° − ∠C) = [[f:1/2]]∠HAC, so AP bisects ∠HAC. Then [[f:HP/PC]] = [[f:AH/AC]] = [[f:3/5]], so HP = 1.5 and BP = 5.5.', '<b>BP = 5.5 or 6.25</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'Define <i>a</i> ▲ <i>b</i> = <i>a</i>² − 2<i>b</i>. Solve <i>x</i> ▲ 3 = <i>x</i>.', template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: [3, -2] }],
      hint: '<i>x</i>² − 6 = <i>x</i>.', solution: ['<i>x</i>² − <i>x</i> − 6 = 0 → (<i>x</i> − 3)(<i>x</i> + 2) = 0, so <b><i>x</i> = 3 or −2</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'With <i>a</i> ▲ <i>b</i> = <i>a</i>² − 2<i>b</i>, Wei Ming says (2 ▲ 1) ▲ 3 = 2 ▲ (1 ▲ 3), "because you can always regroup". Who is right?', options: ['He is wrong: (2 ▲ 1) ▲ 3 = 2 ▲ 3 = −2, but 1 ▲ 3 = −5 and 2 ▲ (−5) = 14.', 'He is right: all operations can be regrouped.', 'Both sides equal −2.', 'Both sides equal 14.'], answer: 0,
      hint: 'Work out both sides.', solution: ['A new operation need not follow the rules of + and ×. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'create', type: 'mcq', prompt: 'Aisyah wants to invent an operation for the puzzle board that IS the same whichever way round you put the numbers (<i>a</i> ⊕ <i>b</i> = <i>b</i> ⊕ <i>a</i>). Which one works?', options: ['<i>a</i> ⊕ <i>b</i> = <i>ab</i> + <i>a</i> + <i>b</i>', '<i>a</i> ⊕ <i>b</i> = <i>a</i>² − <i>b</i>', '<i>a</i> ⊕ <i>b</i> = 2<i>a</i> + <i>b</i>', '<i>a</i> ⊕ <i>b</i> = <i>a</i> − <i>b</i>'], answer: 0,
      hint: 'Swap <i>a</i> and <i>b</i> in each formula.', solution: ['<i>ab</i> + <i>a</i> + <i>b</i> stays the same when <i>a</i> and <i>b</i> swap. <b>The first option</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Uses O-level algebra (fractional equations, quadratic equations, inequalities), graphs of quadratic functions and right-angle geometry inside unfamiliar definitions. Logarithms (practice 1a) are an A-Math topic, used here only as a definition to follow.<br><b>Common mistakes.</b> Applying ordinary rules (like regrouping) to a new operation; missing a case; forgetting to reject values that make a denominator zero.<br><b>Tip.</b> Write out the given example in full before starting. <b>21st Century Competencies.</b> Pupils test a classmate\'s claim (critical thinking) and design an operation with a given property (creative thinking). In the story Daniel and Aisyah check each other\'s answers before posting (integrity, responsibility).',
};

export default { s3t22 };
