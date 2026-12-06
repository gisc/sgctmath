// S3 Chapter 8 · New-style questions — topic 23 (does a special figure exist?). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo, plane } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;
const pos = t => t <= 3 ? [0, 3 - t] : (t <= 8 ? [t - 3, 0] : [5, t - 8]);

const s3t23 = {
  id: 's3t23',
  title: 'Does Such a Figure Exist?',
  intro: 'An existence question asks: can a moving point make an isosceles triangle, a right-angled triangle, similar triangles or a parallelogram? Never guess one picture. List every case (which sides are equal, where the right angle is, which corners match), write an equation for each, solve it, and keep only the answers that fit the conditions.',
  skills: ['Isosceles triangles: three cases', 'Right-angled triangles: three cases', 'Similar triangles: match the corners', 'Parallelograms and other quadrilaterals'],
  hook: {
    kicker: 'Start here',
    title: 'When does the robot make an isosceles triangle?',
    story: 'In the Robotics CCA, Wei Ming\'s robot follows tape round a rectangle ABCD with AB = 3 m and AD = 5 m. It starts at A and moves along A → B → C → D at 1 m per second. Arjun stands at A and Chloe at D, holding a string between them. At which times <i>t</i> is triangle APD isosceles with AD as one of its two equal sides?',
    talk: [
      { who: 'arjun', mood: 'think', text: 'AD is a leg, so either AP = AD or DP = AD. Both have to be 5 m.' },
      { who: 'chloe', mood: 'think', text: 'P can only be 5 m from A or from D when it is on BC, the far side.' },
      { who: 'weiming', mood: 'happy', text: 'Each case could give a different time. Let\'s find them all.' },
    ],
    try: { ask: 'At which times is triangle APD isosceles with AD as a leg?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [4, 7] }],
      nudge: v => 'On BC, P is (<i>t</i> − 3) m from B. AP² = 3² + (<i>t</i> − 3)² and DP² = 3² + (8 − <i>t</i>)². Set each equal to 25.' },
    explorer: {
      title: 'Run the robot',
      intro: 'Move the time and watch the three sides of triangle APD.',
      slider: { min: 0, max: 11, step: 0.5, value: 4, label: 'Time <i>t</i> (s)', unit: '' },
      view: t => {
        const A = [0, 3], B = [0, 0], C = [5, 0], D = [5, 3], P = pos(t), ap = Math.hypot(P[0], P[1] - 3), dp = Math.hypot(P[0] - 5, P[1] - 3);
        const iso = Math.abs(ap - 5) < 1e-9 || Math.abs(dp - 5) < 1e-9;
        return {
          svg: geo({ P: { A, B, C, D, P }, segs: 'AB BC CD', dash: 'AP PD AD', lab: { P: P[1] === 0 ? 's' : 'e' }, scale: 50, maxw: 320, label: 'Rectangle ABCD with the robot at P and the triangle APD' }),
          readout: `AP = ${r2(ap)} m · DP = ${r2(dp)} m · AD = 5 m`,
          note: iso ? 'Isosceles with AD as a leg!' : 'Not yet: neither AP nor DP is 5 m.',
        };
      },
    },
    build: {
      head: 'Any rectangle',
      intro: 'Now AB = <i>a</i>. At time <i>t</i> the robot is on BC (so <i>t</i> &gt; <i>a</i>). Type AP².',
      rows: [{ label: 'AP² = ', answer: 'a^2+(t-a)^2', show: 'a^2 + (t - a)^2' }],
      after: 'Setting AP² = AD² = <i>d</i>² gives <i>t</i> = <i>a</i> + √(<i>d</i>² − <i>a</i>²).',
    },
    decide: { id: 'hook', level: 2, type: 'blanks', prompt: 'The track is changed to AB = 6 m and AD = 10 m (same speed and route). When is AP = AD?', template: '<i>t</i> = {0}', blanks: [{ answer: 14 }],
      hint: 'P is √(10² − 6²) along BC.', solution: ['√(100 − 36) = 8, so <i>t</i> = 6 + 8 = <b>14 s</b>.'] },
    wrap: [
      { who: 'weiming', mood: 'happy', text: 'The robot stopped for a photo at both times, 4 s and 7 s. We kept the track clear of bags so nobody tripped on the string.' },
      { who: 'leo', mood: 'teach', text: 'Existence questions are about cases. Name them all first, then solve each one and throw out the impossible answers.' },
    ],
  },
  types: [
    {
      title: 'Isosceles triangles', icon: '△', idea: 'Three choices for the equal sides',
      master: {
        prompt: 'The parabola <i>y</i> = −<i>x</i>² + 2<i>x</i> + 3 meets the <i>x</i>-axis at A and B (A on the left) and the <i>y</i>-axis at C. Q is on the axis of symmetry. How many points Q make triangle BCQ isosceles?',
        art: () => plane({ x0: -2, x1: 4, y0: -2, y1: 5, s: 32, curves: [{ f: x => -x * x + 2 * x + 3, color: '#4b4fc9' }], segs: [[3, 0, 0, 3], [1, -2, 1, 5, { dash: true, color: '#7b61ff' }]], pts: [{ x: -1, y: 0, label: 'A', d: 'nw' }, { x: 3, y: 0, label: 'B', d: 'ne' }, { x: 0, y: 3, label: 'C', d: 'ne' }], maxw: 300, label: 'Parabola y = −x² + 2x + 3 with B, C and the axis of symmetry x = 1' }),
        try: { ask: 'Have a go first.', template: '{0} points', blanks: [{ answer: 5 }], hint: 'B(3, 0), C(0, 3), Q(1, <i>q</i>). Try QB = QC, BQ = BC and CQ = CB.' },
        steps: [
          { why: 'QB = QC:', text: '4 + <i>q</i>² = 1 + (<i>q</i> − 3)² → <i>q</i> = 1: Q(1, 1).' },
          { why: 'BQ = BC = √18:', text: '4 + <i>q</i>² = 18 → <i>q</i> = ±√14.' },
          { why: 'CQ = CB = √18:', text: '1 + (<i>q</i> − 3)² = 18 → <i>q</i> = 3 ± √17.' },
          { why: 'None of these is on line BC (where <i>q</i> = 2), so all are real triangles.', text: '<b>5 points</b>.' },
        ],
        tip: 'Isosceles: three cases (which corner is the apex). Use squared distances so there are no square roots in the equations.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'O is on ray CB with OC = 6 cm, and ray OA makes ∠AOB = 60°. P starts at C and moves along ray CB at 2 cm/s; Q starts at O and moves along ray OA at 1 cm/s. When is triangle POQ isosceles?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [2, 6] }],
          hint: 'Before P reaches O, ∠POQ = 120°, so only OP = OQ works. After, ∠POQ = 60°.', solution: ['<i>t</i> &lt; 3: OP = 6 − 2<i>t</i> = OQ = <i>t</i> → <i>t</i> = 2.', '<i>t</i> &gt; 3: a 60° angle with two equal sides makes it equilateral: 2<i>t</i> − 6 = <i>t</i> → <i>t</i> = 6.', '<b><i>t</i> = 2 or 6</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'B(−4, 4) and C(−1, 0). P starts at O and moves up the <i>y</i>-axis at 1 unit per second. When is triangle BCP isosceles with BC as one of the equal sides?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [1, 7, '2√6'] }],
          hint: 'BC = 5. Either CP = 5 or BP = 5, with P(0, <i>t</i>).', solution: ['CP = 5: 1 + <i>t</i>² = 25 → <i>t</i> = 2√6.', 'BP = 5: 16 + (<i>t</i> − 4)² = 25 → <i>t</i> = 1 or 7.', '<b><i>t</i> = 1, 7 or 2√6</b>.'] },
      ],
    },
    {
      title: 'Right-angled triangles', icon: '⊾', idea: 'Three choices for the right angle',
      master: {
        prompt: 'A(4, 4) and B(6, 0). P moves along the <i>y</i>-axis. Find every P for which triangle PAB is right-angled.',
        try: { ask: 'Have a go first. Give the <i>y</i>-coordinates.', template: 'P = (0, <i>k</i>), <i>k</i> = {0}', blanks: [{ kind: 'set', answer: [2, -3] }], hint: 'Right angle at A, at B or at P. Use gradients that multiply to −1, or Pythagoras.' },
        steps: [
          { why: 'Right angle at A: AP ⊥ AB. Gradient of AB = −2, so AP has gradient [[f:1/2]]:', text: '[[f:k − 4/0 − 4]] = [[f:1/2]] → <i>k</i> = 2.' },
          { why: 'Right angle at B: BP has gradient [[f:1/2]]:', text: '[[f:k/−6]] = [[f:1/2]] → <i>k</i> = −3.' },
          { why: 'Right angle at P: PA · PB = 0:', text: '24 − 4<i>k</i> + <i>k</i>² = 0 has no real roots. So <b>P(0, 2) or P(0, −3)</b>.' },
        ],
        tip: 'A right angle at the moving point means it lies on the circle with the other two points as a diameter.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Equilateral triangle ABC has side 4 cm. M moves from C to A and N from A to B, starting together, both at 1 cm/s. When is triangle AMN right-angled?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: ['4/3', '8/3'] }],
          hint: 'AN = <i>t</i> and AM = 4 − <i>t</i>, with ∠A = 60°. In a 30°-60°-90° triangle, the hypotenuse is twice the side next to the 60° angle.', solution: ['Right angle at M: AN = 2AM → <i>t</i> = 2(4 − <i>t</i>) → <i>t</i> = [[f:8/3]].', 'Right angle at N: AM = 2AN → 4 − <i>t</i> = 2<i>t</i> → <i>t</i> = [[f:4/3]].', '<b><i>t</i> = [[f:4/3]] or [[f:8/3]]</b>.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'The parabola <i>y</i> = <i>x</i>² + 2<i>x</i> − 3 meets the <i>x</i>-axis at A (on the left) and passes through C(2, 5). P is on the <i>y</i>-axis, and triangle ACP has a right angle at A or at C. Find the <i>y</i>-coordinates of P.', template: '{0}', blanks: [{ kind: 'set', answer: [-3, 7] }],
          hint: 'A(−3, 0). AC has gradient 1, so the perpendicular lines have gradient −1.', solution: ['At A: <i>y</i> = −(<i>x</i> + 3) meets the <i>y</i>-axis at (0, −3).', 'At C: <i>y</i> − 5 = −(<i>x</i> − 2) meets it at (0, 7).', '<b>−3 or 7</b>.'] },
      ],
    },
    {
      title: 'Similar triangles', icon: '∼', idea: 'Two ways to match the corners',
      master: {
        prompt: 'In triangle ABC, ∠C = 90°, AC = 6 cm and BC = 8 cm. P moves from B towards C at 2 cm/s and Q moves from C towards A at 1 cm/s, starting together. When is triangle PCQ similar to triangle ABC?',
        art: () => geo({ P: { C: [0, 0], A: [0, 6], B: [8, 0], P: [3.2, 0], Q: [0, 2.4] }, segs: 'CA CB AB PQ', right: ['ACB'], lab: { P: 's', Q: 'w' }, scale: 30, label: 'Right-angled triangle ABC with P on CB and Q on CA' }),
        try: { ask: 'Have a go first.', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: ['12/5', '32/11'] }], hint: 'CP = 8 − 2<i>t</i> and CQ = <i>t</i>. The right angles match; CP can match CB or CA.' },
        steps: [
          { why: 'CP ↔ CB, CQ ↔ CA:', text: '[[f:8 − 2t/8]] = [[f:t/6]] → <i>t</i> = [[f:12/5]].' },
          { why: 'CP ↔ CA, CQ ↔ CB:', text: '[[f:8 − 2t/6]] = [[f:t/8]] → <i>t</i> = [[f:32/11]].' },
          { why: 'Both are less than 4, when P reaches C.', text: '<b><i>t</i> = [[f:12/5]] or [[f:32/11]]</b>.' },
        ],
        tip: 'When one pair of angles is already equal (here the right angles), there are two ways to match the remaining sides.',
      },
      practice: [
        { id: '3a', level: 3, type: 'blanks', prompt: 'The parabola through A(−2, 0), B(6, 0) and C(0, −3) is <i>y</i> = [[f:1/4]](<i>x</i> + 2)(<i>x</i> − 6). E is on it in the fourth quadrant, and F is the foot of the perpendicular from E to the <i>x</i>-axis. Triangle OEF is similar to triangle OBC. Find the possible <i>x</i>-coordinates of E.', template: '{0}', blanks: [{ kind: 'set', answer: [2, '1+√13'] }],
          hint: 'OB : OC = 2 : 1. Either OF = 2EF or EF = 2OF, with EF = −[[f:1/4]](<i>x</i>² − 4<i>x</i> − 12).', solution: ['OF = 2EF: <i>x</i> = −[[f:1/2]](<i>x</i>² − 4<i>x</i> − 12) → <i>x</i>² − 2<i>x</i> − 12 = 0 → <i>x</i> = 1 + √13.', 'EF = 2OF: −[[f:1/4]](<i>x</i>² − 4<i>x</i> − 12) = 2<i>x</i> → <i>x</i>² + 4<i>x</i> − 12 = 0 → <i>x</i> = 2.', '<b><i>x</i> = 2 or 1 + √13</b>.'] },
      ],
    },
    {
      title: 'Special quadrilaterals', icon: '▱', idea: 'Midpoints of diagonals match',
      master: {
        prompt: 'The parabola <i>y</i> = −<i>x</i>² + 4<i>x</i> + 5 passes through A(−1, 0) and C(0, 5). M is on its axis of symmetry and N is on the parabola. Find every N for which A, C, M, N are the corners of a parallelogram.',
        try: { ask: 'Have a go first. Give the <i>x</i>-coordinates of N.', template: '{0}', blanks: [{ kind: 'set', answer: [1, 3, -3] }], hint: 'The axis is <i>x</i> = 2. In a parallelogram the diagonals share a midpoint, so the two pairs of opposite corners have the same sum.' },
        steps: [
          { why: 'Opposite corners have equal sums. Pair AC with MN:', text: '<i>x</i><sub>N</sub> = −1 + 0 − 2 = −3, N(−3, −16).' },
          { why: 'Pair AM with CN:', text: '<i>x</i><sub>N</sub> = −1 + 2 − 0 = 1, N(1, 8).' },
          { why: 'Pair AN with CM:', text: '<i>x</i><sub>N</sub> = 0 + 2 + 1 = 3, N(3, 8). So <b>N(−3, −16), (1, 8) or (3, 8)</b>.' },
        ],
        tip: 'For any parallelogram PQRS, P + R = Q + S (add the coordinates). Try all three ways of pairing the four points.',
      },
      practice: [
        { id: '4a', level: 2, type: 'blanks', prompt: 'The line through A(1, 6) and B(6, 1) meets the <i>x</i>-axis at C. P is to the right of the <i>y</i>-axis and O, A, C, P are the corners of a parallelogram. Find the P in the first quadrant.', template: 'P = {0}', blanks: [{ kind: 'pair', answer: [8, 6] }],
          hint: 'C(7, 0). Try P = A + C − O, O + C − A and O + A − C.', solution: ['P = A + C − O = <b>(8, 6)</b>.', 'The other possibilities are (6, −6) (fourth quadrant) and (−6, 6), which is left of the <i>y</i>-axis.'] },
        { id: '4b', level: 3, type: 'blanks', prompt: 'C(1, 3) and E(3, 1); M moves along the <i>y</i>-axis. How many points N make C, E, M, N the corners of a rhombus?', template: '{0}', blanks: [{ answer: 3 }],
          hint: 'Either CE is a diagonal (M on its perpendicular bisector <i>y</i> = <i>x</i>), or CE is a side with CM = CE or EM = EC.', solution: ['CE a diagonal: M(0, 0), N(4, 4).', 'CM = CE = 2√2: 1 + (<i>m</i> − 3)² = 8 → <i>m</i> = 3 ± √7, N(2, 1 ± √7).', 'EM = EC: 9 + (<i>m</i> − 1)² = 8 has no solution. So <b>3</b> points.'] },
        { id: '4c', level: 3, type: 'mcq', prompt: 'The line <i>y</i> = −[[f:1/2]]<i>x</i> + 2 meets the axes at A(4, 0) and B(0, 2). M is on an axis and A, B, M, N form a rectangle. Which list gives every possible N?', options: ['(4, 2), (3, −2) and (−4, −6)', '(4, 2) only', '(3, −2) and (−4, −6)', '(4, 2) and (−4, 6)'], answer: 0,
          hint: 'Right angle at A, at B, or at M (then M is on the circle with diameter AB).', solution: ['At M: M = O, N = A + B − O = (4, 2).', 'At B: the perpendicular <i>y</i> = 2<i>x</i> + 2 meets the <i>x</i>-axis at M(−1, 0), N = A + M − B = (3, −2).', 'At A: <i>y</i> = 2(<i>x</i> − 4) meets the <i>y</i>-axis at M(0, −8), N = B + M − A = (−4, −6). <b>The first option</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 2, think: 'check', type: 'mcq', prompt: 'Chloe solves an isosceles moving-point problem and gets <i>t</i> = 2, 5 and 9, but the point stops at <i>t</i> = 6. What should she write?', options: ['<i>t</i> = 2 or 5, explaining that <i>t</i> = 9 is rejected because the point has stopped.', '<i>t</i> = 2, 5 or 9.', 'Only the smallest answer, <i>t</i> = 2.', 'There is no answer.'], answer: 0,
      hint: 'Every answer must fit the conditions of the question.', solution: ['Check each answer against the range of <i>t</i>. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'team', type: 'mcq', prompt: 'Four friends tackle "is there a point P making triangle ABP right-angled?" How should they split the work so nothing is missed?', options: ['One person each takes the right angle at A, at B and at P, the fourth checks each answer is a real triangle, then they compare.', 'Everyone does the whole question and they take the most common answer.', 'One person does it and the others copy.', 'They split the steps of a single case.'], answer: 0,
      hint: 'The cases are independent.', solution: ['Splitting by case covers everything, and a checker catches impossible answers. <b>The first option</b>.'] },
    { id: 'a', level: 3, exam: true, type: 'blanks', prompt: 'Rectangle OABC has O at the origin, A(8, 0) and C(0, 6) (so B is (8, 6)). P starts at O and moves along OA at 2 units/s; Q starts at A and moves up AB at 1 unit/s; both stop when P reaches A. At what time <i>t</i> &gt; 0 is ∠CPQ = 90°?', template: '<i>t</i> = {0}', blanks: [{ answer: 2.5 }],
      hint: 'P(2<i>t</i>, 0), Q(8, <i>t</i>). PC · PQ = 0.', solution: ['PC = (−2<i>t</i>, 6) and PQ = (8 − 2<i>t</i>, <i>t</i>).', '−2<i>t</i>(8 − 2<i>t</i>) + 6<i>t</i> = 0 → 4<i>t</i>² − 10<i>t</i> = 0 → <i>t</i> = 0 or 2.5. The question asks for <i>t</i> &gt; 0, after the points start moving.', '<b><i>t</i> = 2.5</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Uses O-level coordinate geometry (gradient, distance, midpoints), quadratic functions, Pythagoras\' theorem and similar triangles. Existence questions are a common new-style exam format; they test careful case analysis rather than new content.<br><b>Common mistakes.</b> Finding one case and stopping; forgetting to check that answers fit the range of a moving point; accepting three collinear points as a triangle.<br><b>Tip.</b> Write "Case 1, Case 2, Case 3" before solving anything. <b>21st Century Competencies.</b> Pupils check answers against conditions (critical thinking) and plan a fair split of cases in a team (collaboration). In the story the CCA keeps the track clear for safety (responsibility).',
};

export default { s3t23 };
