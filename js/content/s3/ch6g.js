// S3 Chapter 6 · Investigation: the remarkable quadrilateral (Ptolemy's theorem). Original content.
import { geo, onCircle, table, meet } from './draw.js';

const Q = (degs, r = 3) => degs.map(d => onCircle([0, 0], r, d));

const s3E3 = {
  id: 's3E3',
  title: 'Investigation: The Remarkable Quadrilateral',
  beyond: 'Beyond O-level',
  intro: 'About 1900 years ago, the astronomer Ptolemy of Alexandria needed chord lengths to track the planets. Along the way he found a surprising fact about any four points on a circle. Chloe and Aisyah set out to rediscover it with a pair of compasses, a ruler and a calculator, and then to prove it with similar triangles.',
  skills: ['Measure and spot a pattern', 'Prove it with two similar pairs', 'Use it as a shortcut', 'When the points are not on a circle'],
  practiceTitle: 'More to Explore',
  types: [
    {
      label: 'Task 1', title: 'Measure and discover', icon: '📏', idea: 'Two products and a sum',
      master: {
        prompt: 'Draw a circle and any four points A, B, C, D on it, in order, to make a quadrilateral. Measure the four sides and the two diagonals, and work out AB × CD, BC × DA and AC × BD. Here is an exact case to test your idea: an isosceles trapezium with parallel sides AB = 2 and CD = 8 and slanting sides BC = DA = 5 (it fits in a circle). Find a diagonal and compare.',
        art: () => geo({ P: { A: [-1, 4], B: [1, 4], C: [4, 0], D: [-4, 0] }, segs: 'AB BC CD DA AC BD', dash: 'AC BD', scale: 36, label: 'Isosceles trapezium ABCD with AB = 2 on top, CD = 8 at the bottom and slanting sides 5' }),
        try: { ask: 'Find the length of a diagonal.', template: 'AC = {0}', blanks: [{ kind: 'exact', answer: '√41' }], hint: 'The height is √(5² − 3²) = 4, and A is 5 across from C.' },
        steps: [
          { why: 'Height = 4, and A is 3 + 2 = 5 across from C.', text: 'AC = BD = √(5² + 4²) = √41.' },
          { why: 'Compare the products:', text: 'AB × CD + BC × DA = 16 + 25 = 41, and AC × BD = 41.' },
          { why: 'Try your own drawings too: the two sides of the equation agree up to measuring error.', text: '<b>AB × CD + BC × DA = AC × BD</b>.' },
        ],
        tip: 'For a rectangle, this is just Pythagoras: <i>a</i>² + <i>b</i>² = (diagonal)². Ptolemy\'s theorem is a big generalisation of it.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'A rectangle has sides 5 and 12. Use AB × CD + BC × DA = AC × BD to find a diagonal.', template: '{0}', blanks: [{ answer: 13 }],
          hint: 'The two diagonals are equal: <i>d</i>² = 5 × 5 + 12 × 12.', solution: ['<i>d</i>² = 25 + 144 = 169, so <i>d</i> = <b>13</b>, just as Pythagoras says.'] },
      ],
    },
    {
      label: 'Task 2', title: 'Prove it', icon: '✍', idea: 'Split a diagonal',
      master: {
        prompt: 'ABCD is a quadrilateral with its corners on a circle. Prove that AB × CD + AD × BC = AC × BD. (Hint from Ptolemy: choose E on BD with ∠BAE = ∠CAD.)',
        art: () => { const [A, D, C, B] = Q([100, 20, -60, 210]), an = (P, R) => Math.atan2(R[1] - P[1], R[0] - P[0]), t = an(A, B) + an(A, D) - an(A, C), E = meet(A, [A[0] + Math.cos(t), A[1] + Math.sin(t)], B, D); return geo({ P: { A, B, C, D, O: [0, 0], E }, circles: [{ c: 'O', r: 3 }], segs: 'AB BC CD DA AC BD AE', dash: 'AE', hide: 'O', dots: true, lab: { E: 'sw' }, scale: 34, label: 'Cyclic quadrilateral ABCD with diagonals; E on BD with AE drawn' }); },
        steps: [
          { why: '∠ABE = ∠ACD (same arc AD) and ∠BAE = ∠CAD.', text: 'Triangle ABE ∼ triangle ACD, so [[f:AB/AC]] = [[f:BE/CD]]: <b>AB × CD = AC × BE</b>.' },
          { why: 'Add ∠EAC to both: ∠BAC = ∠EAD. Also ∠ACB = ∠ADE (same arc AB).', text: 'Triangle ABC ∼ triangle AED, so [[f:AC/AD]] = [[f:BC/ED]]: <b>AD × BC = AC × ED</b>.' },
          { why: 'Add the two results:', text: 'AB × CD + AD × BC = AC × (BE + ED) = <b>AC × BD</b>.' },
        ],
        tip: 'To prove "product + product = product", split one length into two parts and find a similar pair for each part.',
      },
      practice: [
        { id: '2a', level: 2, type: 'mcq', prompt: 'P is on the arc BC (not containing A) of the circle through an equilateral triangle ABC. What does Ptolemy\'s theorem tell you?', options: ['PA = PB + PC', 'PA² = PB² + PC²', 'PA = PB × PC', 'PB = PC'], answer: 0,
          hint: 'Apply it to ABPC with all sides of the triangle equal to <i>s</i>.', solution: ['PA × <i>s</i> = PB × <i>s</i> + PC × <i>s</i>, so <b>PA = PB + PC</b>.'] },
      ],
    },
    {
      label: 'Task 3', title: 'A shortcut', icon: '⚡', idea: 'Four points on a circle? Use it',
      master: {
        prompt: 'Triangle ABC has ∠ACB = 90°, AC = 3 and BC = 4, and it is inscribed in a circle. The bisector of ∠ACB meets the circle again at D. Find CD.',
        art: () => { const O = [0, 0], A = [-2.5, 0], B = [2.5, 0], C = [-0.7, 2.4], D = [0, -2.5]; return geo({ P: { O, A, B, C, D }, circles: [{ c: 'O', r: 2.5 }], segs: 'AB AC BC CD AD BD', dash: 'AD BD', hide: 'O', scale: 40, label: 'Circle with diameter AB, C on the upper arc and D at the bottom of the circle' }); },
        try: { ask: 'Have a go first.', template: 'CD = {0}', blanks: [{ kind: 'exact', answer: '7√2/2' }], hint: 'AB = 5 is a diameter, and D is the midpoint of the arc AB, so AD = BD = [[f:5/√2]].' },
        steps: [
          { why: 'AB = 5 is a diameter. ∠ACD = ∠BCD, so arc AD = arc BD.', text: 'AD = BD = [[f:5/√2]].' },
          { why: 'Ptolemy on ACBD:', text: 'CD × AB = AC × BD + BC × AD → 5 CD = 7 × [[f:5/√2]].' },
          { why: 'So:', text: 'CD = [[f:7/√2]] = <b>[[f:7√2/2]]</b>.' },
        ],
        tip: 'Look for four points on one circle: a right angle on a diameter, equal angles on the same arc, or opposite angles adding to 180°.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'Square ABCD has side 8. E is on CD with CE = 2, and CF ⊥ BE at F. O is the centre of the square. Find OF.', template: 'OF = {0}', blanks: [{ kind: 'exact', answer: '12√34/17' }],
          hint: '∠BFC = ∠BOC = 90°, so B, C, F, O lie on the circle with diameter BC. Use Ptolemy on CFOB.', solution: ['BE = √68 = 2√17, and in the right triangle BCE: CF = [[f:8 × 2/2√17]] = [[f:8/√17]], BF = [[f:64/2√17]] = [[f:32/√17]]. OB = OC = 4√2.', 'Ptolemy (order C, F, O, B): CO × FB = CF × OB + FO × BC → 4√2 × [[f:32/√17]] = [[f:8/√17]] × 4√2 + 8 FO.', 'FO = [[f:√2/2]] × [[f:24/√17]] = <b>[[f:12√34/17]]</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'Square ABCD and a point E outside it, beyond side BC, have ∠AEB = 45° and AE ⊥ CE. CE = 2 and AE = 3. Find BE.', template: 'BE = {0}', blanks: [{ kind: 'exact', answer: '√2/2' }],
          hint: '∠AEC = ∠ABC = 90°, so A, B, E, C lie on a circle with diameter AC. Take care with the order of the points round the circle.', solution: ['AC = √13, so AB = BC = [[f:√13/√2]].', 'E is on the arc BC, so the order round the circle is A, B, E, C. Ptolemy: AE × BC = AB × EC + BE × AC.', '3 × [[f:√13/√2]] = 2 × [[f:√13/√2]] + BE × √13, so BE = [[f:1/√2]] = <b>[[f:√2/2]]</b>.'] },
      ],
    },
    {
      label: 'Task 4', title: 'Off the circle', icon: '⬭', idea: 'Then it is an inequality',
      master: {
        prompt: 'For four points not on a circle, Ptolemy\'s equation fails, but AB × CD + AD × BC ≥ AC × BD still holds. Use it: triangle ABC has AB = 4 and AC = 3, and a right-angled isosceles triangle BDC (∠BDC = 90°) is drawn on BC on the far side from A. Find the largest possible AD.',
        try: { ask: 'Have a go first.', template: 'largest AD = {0}', blanks: [{ kind: 'exact', answer: '7√2/2' }], hint: 'BD = DC = [[f:BC/√2]]. Apply the inequality to ABDC.' },
        steps: [
          { why: 'Ptolemy\'s inequality on ABDC:', text: 'AD × BC ≤ AB × DC + AC × BD = 7 × [[f:BC/√2]].' },
          { why: 'So AD ≤ [[f:7/√2]], with equality when A, B, D, C are on one circle (∠BAC = 90°).', text: 'Largest AD = <b>[[f:7√2/2]]</b>.' },
        ],
        tip: 'Equality happens exactly when the four points are on a circle, which tells you when a maximum is reached.',
      },
      practice: [
        { id: '4a', level: 2, type: 'blanks', prompt: 'Triangle ABC has AB = 6 and AC = 2. An equilateral triangle BDC is drawn on BC, on the far side from A. Find the largest possible AD.', template: 'largest AD = {0}', blanks: [{ answer: 8 }],
          hint: 'BD = DC = BC. Apply Ptolemy\'s inequality to ABDC.', solution: ['AD × BC ≤ AB × DC + AC × BD = (6 + 2) × BC.', 'So AD ≤ 8, with equality when ∠BAC = 120° (A on the circle through B, D, C). <b>Largest AD = 8</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 2, think: 'data', type: 'mcq', prompt: 'Aisyah measures her hand-drawn cyclic quadrilateral (in cm):' + table(['AB', 'BC', 'CD', 'DA', 'AC', 'BD'], [['4.1', '3.0', '5.2', '4.4', '6.0', '5.9']]) + 'Which statements are fair? Choose all that apply.', options: ['AB × CD + BC × DA ≈ 34.5 and AC × BD ≈ 35.4: close, within measuring error.', 'Her drawing proves Ptolemy\'s theorem.', 'If each length can be 0.05 cm out, a difference of about 1 in the products is not surprising.', 'Her measurements show the theorem is false.'], answer: [0, 2],
      hint: 'Work out both sides. How big an error could a 0.05 cm misreading make in a product of about 20?', solution: ['21.32 + 13.2 = 34.52 and 6.0 × 5.9 = 35.4.', 'Each product of two lengths of about 5 cm can be off by about 0.5, so a gap of 0.9 is within error. Measuring suggests, but cannot prove. <b>The first and third</b>.'] },
    { id: 'w2', level: 2, think: 'explain', type: 'mcq', prompt: 'Which explains best why Ptolemy\'s theorem includes Pythagoras\' theorem?', options: ['A rectangle has all four corners on a circle; for a rectangle with sides a and b and diagonal d, the theorem reads a × a + b × b = d × d.', 'Every quadrilateral is a rectangle.', 'Both theorems have squares in them.', 'Pythagoras is about triangles, so it cannot be included.'], answer: 0,
      hint: 'Apply the theorem to a rectangle.', solution: ['Opposite sides of a rectangle are equal and the diagonals are equal, so AB × CD + BC × DA = AC × BD becomes <i>a</i>² + <i>b</i>² = <i>d</i>². <b>The first option</b>.'] },
    { id: 'a', level: 2, type: 'mcq', prompt: 'AB is a diameter of a circle, ∠ABD = 45°, and C is on the arc AB not containing D. Which is true?', options: ['CA + CB = √2 CD', 'CA + CB = CD', 'CA × CB = CD²', 'CA − CB = CD'], answer: 0,
      hint: 'DA = DB = [[f:AB/√2]]. Ptolemy on ACBD.', solution: ['CD × AB = CA × DB + CB × DA = (CA + CB) × [[f:AB/√2]].', 'So <b>CA + CB = √2 CD</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Beyond O-level: Ptolemy\'s theorem is not in the syllabus, but the proof uses only angles in the same segment and similar triangles (Sec 2–3). Task 4\'s inequality is stated without proof.<br><b>History.</b> Ptolemy used the theorem in the <i>Almagest</i> (about 150 CE) to build a table of chords, an early form of a sine table.<br><b>21st Century Competencies.</b> Pupils judge whether measured data supports a conjecture (information literacy) and explain how one theorem contains another (communication).',
};

export default { s3E3 };
