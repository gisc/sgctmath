// S3 Chapter 6 · Method: shared angles, three equal angles, angle bisectors. Original content.
import { geo } from './draw.js';

const s3M5 = {
  id: 's3M5',
  title: 'Method: Shared Angles and Three Equal Angles',
  beyond: 'Model 3 beyond O-level',
  intro: 'Three more shapes that hide similar triangles: a small triangle tucked inside a big one sharing an angle (a "mother and child"), three equal angles standing on one straight line, and an angle bisector that splits the opposite side in the ratio of the other two sides.',
  skills: ['Mother and child: AB² = AD × AC', 'Three equal angles on a line', 'The angle bisector ratio'],
  practiceTitle: 'Targeted Practice',
  lead: {
    text: '<b>Mother and child.</b> D on AC with ∠ABD = ∠C: triangle ABD ∼ triangle ACB, so AB² = AD × AC. In a right-angled triangle with the altitude CD to the hypotenuse: CD² = AD × DB, AC² = AD × AB and BC² = BD × BA. <b>Three equal angles on a line.</b> P is on segment AB, C and D are on the same side, and ∠A = ∠CPD = ∠B. Then triangle ACP ∼ triangle BPD, so AC × BD = AP × BP. <b>Angle bisector.</b> If AD bisects ∠A of triangle ABC, then [[f:BD/DC]] = [[f:AB/AC]].',
  },
  types: [
    {
      label: 'Model 1', title: 'Mother and child', icon: '◿', idea: 'A shared angle',
      master: {
        prompt: 'In rectangle ABCD, DE ⊥ AC at E, and DE extended meets AB at F. AE = 1 and DE = 2. Find BF.',
        art: () => geo({ P: { A: [0, 0], B: [4.47, 0], C: [4.47, 2.24], D: [0, 2.24], E: [0.89, 0.45], F: [1.12, 0] }, segs: 'AB BC CD DA AC DF', right: ['DEC'], lab: { A: 'sw', B: 'se', C: 'ne', D: 'nw', E: 'n', F: 's' }, scale: 60, label: 'Rectangle ABCD with diagonal AC; DE is perpendicular to AC and meets AB at F' }),
        try: { ask: 'Have a go first.', template: 'BF = {0}', blanks: [{ kind: 'exact', answer: '3√5/2' }], hint: 'In right triangle ADC with altitude DE: DE² = AE × EC.' },
        steps: [
          { why: 'DE² = AE × EC:', text: 'EC = 4, so AC = 5.' },
          { why: 'AD² = AE × AC and DC² = CE × CA:', text: 'AD = √5 and AB = DC = 2√5.' },
          { why: 'Triangles DAF and DEA are right-angled and share ∠ADF, so [[f:AF/AD]] = [[f:AE/DE]] = [[f:1/2]]:', text: 'AF = [[f:√5/2]], so BF = 2√5 − [[f:√5/2]] = <b>[[f:3√5/2]]</b>.' },
        ],
        tip: 'The altitude to the hypotenuse splits a right-angled triangle into two smaller copies of itself. That gives three "square = product" facts at once.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'ABEF is a parallelogram. D is on AB and C is on BE extended beyond E, with ∠ACD = ∠F. AC = 6 and BD = 5. Find EF.', template: 'EF = {0}', blanks: [{ answer: 9 }],
          hint: '∠F = ∠B, so triangle ACD ∼ triangle ABC and AC² = AD × AB.', solution: ['36 = AD(AD + 5) → AD = 4, AB = 9.', 'EF = AB = <b>9</b>.'] },
        { id: '1b', level: 3, type: 'blanks', prompt: 'In triangle ABC, ∠ACB = 90° and ∠ABC = 30°. E is the midpoint of BC, CD ⊥ AE at D, and BD extended meets AC at F. CF = 6. Find AF.', template: 'AF = {0}', blanks: [{ answer: 4 }],
          hint: 'EC² = ED × EA, and EB = EC, so EB² = ED × EA: triangle EBD ∼ triangle EAB. Or use coordinates with AC = 1.', solution: ['Take C(0, 0), A(0, 1), B(√3, 0), E([[f:√3/2]], 0).', 'The foot of the perpendicular from C to AE is D([[f:2√3/7]], [[f:3/7]]). Line BD meets AC at F(0, [[f:3/5]]).', 'So CF : FA = [[f:3/5]] : [[f:2/5]] = 3 : 2, and AF = [[f:2/3]] × 6 = <b>4</b>.'] },
      ],
    },
    {
      label: 'Model 2', title: 'Three equal angles on a line', icon: '∠∠∠', idea: 'The outer triangles match',
      master: {
        prompt: 'In triangle ABC, ∠ACB = 90°, AC = BC and AB = 4. E is on AB (not at A or B), and F is on BC with ∠CEF = 45°. When triangle CEF is isosceles, find every possible BE.',
        art: () => geo({ P: { C: [2, 2], A: [0, 0], B: [4, 0], E: [2, 0], F: [3, 1] }, segs: 'CA CB AB CE EF', right: ['ACB'], lab: { C: 'n', A: 'sw', B: 'se', E: 's', F: 'e' }, scale: 60, label: 'Right isosceles triangle ACB with E on AB, F on CB and angle CEF of 45 degrees' }),
        try: { ask: 'Have a go first. Give every value.', template: 'BE = {0}', blanks: [{ kind: 'set', answer: [2, '2√2'] }], hint: '∠A = ∠CEF = ∠B = 45°, three equal angles on line AB, so triangle ACE ∼ triangle BEF. Then try each pair of equal sides.' },
        steps: [
          { why: 'AC = BC = 2√2. Three equal angles on AB:', text: 'triangle ACE ∼ triangle BEF.' },
          { why: 'CE = EF: the similar triangles are congruent.', text: 'BE = AC = 2√2.' },
          { why: 'FC = FE: then ∠ECF = 45°, so CE bisects the right angle and E is the midpoint.', text: 'BE = 2.' },
          { why: 'CE = CF would need ∠ECF = 90°, putting E at A: not allowed.', text: '<b>BE = 2 or 2√2</b>.' },
        ],
        tip: 'Spot three equal angles standing on one line (at the two ends and in the middle). The two triangles on either side of the middle angle are similar.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Equilateral triangle ABC has side 3. D is on BC with CD = 2BD, and E is on AC with ∠ADE = 60°. Find CE.', template: 'CE = {0}', blanks: [{ answer: '2/3' }],
          hint: '∠B = ∠ADE = ∠C = 60°: triangle ABD ∼ triangle DCE.', solution: ['BD = 1, CD = 2. [[f:CE/BD]] = [[f:CD/AB]] → CE = [[f:1 × 2/3]] = <b>[[f:2/3]]</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'In triangle ABC, ∠A = 90° and AB = AC = 12. P is the midpoint of BC, D is on AB and E is on AC with ∠DPE = 45°. CE = 9. Find DE.', template: 'DE = {0}', blanks: [{ answer: 5 }],
          hint: '∠B = ∠DPE = ∠C = 45°: BD × CE = BP × CP.', solution: ['BP = CP = 6√2, so BD × 9 = 72 → BD = 8.', 'AD = 4 and AE = 3, so DE = <b>5</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'In rectangle ABCD, E is on AB. Triangle ADE is folded along DE so that A lands on F on BC. AF meets DE at G. BF × AD = 8. Find AF.', template: 'AF = {0}', blanks: [{ answer: 4 }],
          hint: 'AF ⊥ DE and G is the midpoint of AF. Triangle ABF ∼ triangle DGA.', solution: ['∠BAF = 90° − ∠FAD = ∠ADG, and ∠ABF = ∠DGA = 90°, so triangle ABF ∼ triangle DGA.', '[[f:BF/AG]] = [[f:AF/AD]] → AG × AF = BF × AD = 8 → [[f:AF²/2]] = 8.', '<b>AF = 4</b>.'] },
      ],
    },
    {
      label: 'Model 3', title: 'The angle bisector ratio', icon: '⟋', idea: 'BD : DC = AB : AC',
      master: {
        prompt: 'In triangle ABC, AB = 11 and AC = 9. AD bisects ∠BAC (D on BC), E is the midpoint of BC, and EF ∥ AD meets AB at F. Find FB.',
        art: () => geo({ P: { A: [4, 6], B: [12, 0], C: [0, 0], D: [5.4, 0], E: [6, 0], F: [4.67, 5.5] }, segs: 'AB BC CA AD EF', lab: { A: 'n', B: 'se', C: 'sw', D: 's', E: 's', F: 'ne' }, scale: 26, label: 'Triangle ABC with bisector AD; EF parallel to AD from the midpoint E of BC' }),
        try: { ask: 'Have a go first.', template: 'FB = {0}', blanks: [{ answer: 10 }], hint: 'BD : DC = 11 : 9. Write BC = 20<i>u</i>.' },
        steps: [
          { why: 'Bisector ratio:', text: 'BD = 11<i>u</i>, DC = 9<i>u</i>, so BE = 10<i>u</i>.' },
          { why: 'A shape: triangle BEF ∼ triangle BDA.', text: 'FB = 11 × [[f:10u/11u]] = <b>10</b>.' },
        ],
        tip: 'Why it works: from D, the distances to AB and AC are equal, so the areas of ABD and ACD are in the ratio AB : AC, and they share a height from A, so BD : DC is the same ratio. The outside bisector gives the same ratio, measured outside BC.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'Triangle ABC has ∠ACB = 90°, AC = 4 and BC = 3. CD bisects ∠ACB, with D on AB. Find AD.', template: 'AD = {0}', blanks: [{ answer: '20/7' }],
          hint: 'AB = 5 and AD : DB = 4 : 3.', solution: ['AD = 5 × [[f:4/7]] = <b>[[f:20/7]]</b>.'] },
        { id: '3b', level: 3, type: 'blanks', prompt: 'Triangle ABC has AB = 3, AC = 2 and BC = 4. AD bisects ∠BAC, AF bisects the exterior angle at A and meets BC extended at F, and M is the midpoint of DF. Find AM.', template: 'AM = {0}', blanks: [{ answer: '24/5' }],
          hint: 'The two bisectors are at 90°, so M is the centre of a circle through A, D and F.', solution: ['BD = [[f:12/5]], DC = [[f:8/5]]. Outside: [[f:4 + CF/CF]] = [[f:3/2]] → CF = 8.', 'DF = [[f:8/5]] + 8 = [[f:48/5]]. ∠DAF = 90°, so AM = [[f:1/2]]DF = <b>[[f:24/5]]</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'In triangle ABC, AB = 6, AC = 4 and BC = 5. AD bisects ∠BAC. The perpendicular bisector of AD meets BC extended (beyond C) at F. Find CF.', template: 'CF = {0}', blanks: [{ answer: 4 }],
      hint: 'FA = FD, and ∠FAC = ∠B, so triangle FAC ∼ triangle FBA: FA² = FC × FB.', solution: ['BD = 3, DC = 2. Let CF = <i>x</i>: FA = FD = <i>x</i> + 2, FB = <i>x</i> + 5.', '(<i>x</i> + 2)² = <i>x</i>(<i>x</i> + 5) → <i>x</i> = 4. <b>CF = 4</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'In quadrilateral ABCD, ∠ADC = 90°, AC ⊥ BC and ∠ABC = 45°. AC and BD meet at E. AB = 2√10 and CD = 2. Find [[f:DE/EB]].', template: '{0}', blanks: [{ answer: '2/5' }],
      hint: 'AC = BC = 2√5 and AD = 4. Compare the distances of D and B from line AC.', solution: ['The distance from D to AC is [[f:AD × CD/AC]] = [[f:4/√5]]; from B it is BC = 2√5.', '[[f:DE/EB]] = [[f:4/√5]] ÷ 2√5 = <b>[[f:2/5]]</b>.'] },
    { id: 'c', level: 3, type: 'proof', prompt: 'ABCD is a rhombus. E is on BC, and AE extended meets DC extended at G. Prove that AD² = BE × GD.',
      hint: 'Find two similar triangles, one containing BE and one containing GD.', solution: ['AB ∥ DG, so ∠BAE = ∠DGA (alternate angles).', '∠ABE = ∠ADG (opposite angles of a rhombus are equal).', 'So triangle ABE ∼ triangle GDA, giving [[f:AB/GD]] = [[f:BE/DA]], so AB × DA = BE × GD.', 'AB = AD, so <b>AD² = BE × GD</b>.'],
      checklist: ['I found a pair of equal angles from parallel sides.', 'I used the equal opposite angles of the rhombus.', 'I wrote the ratio with the vertices in matching order and used AB = AD.'] },
  ],
  adult: '<b>Syllabus link.</b> Models 1 and 2 use O-level similarity (Sec 2). The angle bisector theorem (Model 3) is beyond the O-level syllabus; its area proof uses only O-level ideas.<br><b>Tip.</b> Mark equal angles in colour first; the similar pair is usually the two triangles that each contain one of the marks.',
};

export default { s3M5 };
