// S2 Chapter 7 · Quadrilaterals — topic 20 (folding quadrilaterals) and two method pages (square models; shortest paths by reflection). Original content, Singapore context.
import { frac } from '../../format.js';
import { INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const box = (w, h, inner, label, maxw = 460) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${maxw}px;width:100%;height:auto;display:block">${inner}</svg>`;
const r2 = v => Math.round(v * 100) / 100;
const dot = (x, y, l, dx = 0, dy = -10, c = INK) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>` + T(x + dx, y + dy, l, { size: 14 });

// Hook (s2t20): 12 cm origami square, corner A (bottom-left) folded onto E on the top edge, DE = e. Crease PQ is the perpendicular bisector of AE.
function origami(e) {
  const k = 18, o = 30, X = x => o + x * k, Y = y => o + (12 - y) * k;
  const yP = 6 + e * e / 24, yQ = 6 - e + e * e / 24;
  let g = `<rect x="${X(0)}" y="${Y(12)}" width="${12 * k}" height="${12 * k}" fill="#ffd6d1" stroke="${INK}" stroke-width="2"/>`;
  g += `<path d="M${X(0)} ${Y(0)} L${X(e)} ${Y(12)}" stroke="#56627a" stroke-width="2" stroke-dasharray="5 4"/>`;
  g += `<path d="M${X(0)} ${Y(yP)} L${X(12)} ${Y(yQ)}" stroke="#d6453a" stroke-width="3.5"/>`;
  g += dot(X(0), Y(0), 'A', -12, 14) + dot(X(0), Y(12), 'D', -12, -4) + dot(X(12), Y(12), 'C', 12, -4) + dot(X(12), Y(0), 'B', 12, 14) + dot(X(e), Y(12), 'E', 0, -10, '#3a7bd5') + dot(X(0), Y(yP), 'P', -14, 4, '#d6453a') + dot(X(12), Y(yQ), 'Q', 14, 4, '#d6453a');
  return box(12 * k + 2 * o, 12 * k + 2 * o, g, `Square of side 12 with corner A folded onto E, ${e} from D; crease PQ`, 300);
}

// s2M7 explorer: A(0,3) and B(8,5) above a riverbank y = 0; P = (p, 0).
function river(p) {
  const k = 34, o = 24, X = x => o + x * k, Y = y => o + (6 - y) * k;
  let g = `<rect x="0" y="${Y(0)}" width="${10 * k + 2 * o}" height="${3 * k + o + 12}" fill="#d9f0fb"/><path d="M0 ${Y(0)} H${10 * k + 2 * o}" stroke="#3a7bd5" stroke-width="2"/>`;
  g += `<path d="M${X(0)} ${Y(3)} L${X(p)} ${Y(0)} L${X(8)} ${Y(5)}" fill="none" stroke="#d6453a" stroke-width="3"/>`;
  g += `<path d="M${X(0)} ${Y(-3)} L${X(p)} ${Y(0)}" stroke="#d6453a" stroke-width="2" stroke-dasharray="5 4" opacity="0.6"/>`;
  g += dot(X(0), Y(3), 'A', -12, 0) + dot(X(8), Y(5), 'B', 12, 0) + dot(X(p), Y(0), 'P', 14, 20, '#3dbb6b') + dot(X(0), Y(-3), "A′", -14, 4, '#9aa3b5');
  return box(10 * k + 2 * o, 9 * k + 2 * o + 12, g, `A at height 3 and B at height 5 above a riverbank, joined through P at ${p}`, 420);
}

const s2t20 = {
  id: 's2t20',
  title: 'Folding Quadrilaterals',
  beyond: 'Sec 2 enrichment',
  intro: 'When you fold paper, the part that moves is congruent to where it came from: lengths and angles stay the same. The crease is the perpendicular bisector of the segment joining any point to its image. With a rectangle or square, folding often creates an isosceles triangle or a right triangle, and then Pythagoras finishes the job.',
  skills: ['A corner onto an edge', 'The overlap is isosceles', 'Fold onto a midline'],
  hook: {
    kicker: 'Start here',
    title: 'The origami crease',
    story: 'For a Japanese Cultural Day workshop, Aisyah folds a 12 cm square of origami paper so that corner A lands exactly on point E on the opposite edge, 5 cm from corner D. She wants to know how long the crease will be before she cuts the next batch of paper.',
    talk: [
      { who: 'aisyah', mood: 'think', text: 'The crease goes right across the square, but it\'s slanted. Is it just 12 cm?' },
      { who: 'arjun', mood: 'think', text: 'It must be longer than 12, because it\'s slanted.' },
      { who: 'chloe', mood: 'happy', text: 'The crease is perpendicular to AE. Maybe it has the same length as AE?' },
    ],
    try: {
      ask: 'How long is the crease PQ?',
      template: '{0} cm', blanks: [{ answer: 13 }],
      nudge: () => 'Chloe is right: in a square, two perpendicular segments that each cross from side to side are equal. AE is the hypotenuse of a triangle with legs 12 and 5.',
    },
    explorer: {
      title: 'Choose where the corner lands',
      intro: 'Slide E along the top edge. The red crease is always perpendicular to the dashed segment AE.',
      slider: { min: 0, max: 12, step: 1, value: 5, label: 'DE', unit: 'cm' },
      view: e => ({ svg: origami(e), readout: `AE = √(12² + ${e}²) = <b>${r2(Math.hypot(12, e))} cm</b> = crease PQ`, note: e === 12 ? 'With E at C, the crease is the diagonal BD: 12√2 ≈ 16.97 cm.' : '' }),
    },
    after: 'The crease is the perpendicular bisector of AE. Draw a segment from P parallel to AB: it makes a triangle congruent to △ADE, so PQ = AE = √(12<sup>2</sup> + 5<sup>2</sup>) = <b>13 cm</b>.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'When paper is folded so that A lands on E, what is the crease?', options: ['The perpendicular bisector of AE', 'A line parallel to AE', 'The segment AE itself', 'A diagonal of the square'], answer: 0,
      hint: 'Every point on the crease stays still and is the same distance from A and from E.', solution: ['Points on the crease are equally far from A and E, so the crease is the <b>perpendicular bisector of AE</b>.'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: '13 cm, and I didn\'t have to unfold a single sheet to find it.' },
      { who: 'chloe', mood: 'happy', text: 'Perpendicular "crossings" in a square are equal. I\'ll remember that.' },
      { who: 'leo', mood: 'teach', text: 'Folding keeps lengths. Mark every pair of equal lengths first; the equation usually appears by itself.' },
    ],
  },
  types: [
    {
      title: 'A corner onto an edge', icon: '📐', idea: 'Equal lengths, then Pythagoras',
      master: {
        prompt: 'Rectangle ABCD has AB = 8 and BC = 10. It is folded along AE (E on CD) so that D lands at F on BC. Find CE.',
        try: { template: 'CE = {0}', blanks: [{ answer: 3 }], hint: 'AF = AD = 10, so BF = √(10<sup>2</sup> − 8<sup>2</sup>).' },
        steps: [
          { why: 'Folding keeps AF = AD = 10.', text: 'BF = √(100 − 64) = 6, so FC = 4.' },
          { why: 'Let CE = <i>x</i>. Then EF = DE = 8 − <i>x</i>.', text: 'In △ECF: <i>x</i><sup>2</sup> + 4<sup>2</sup> = (8 − <i>x</i>)<sup>2</sup>.' },
          { why: 'Solve.', text: '16<i>x</i> = 48, so <b>CE = 3</b>.' },
        ],
        tip: 'Mark the equal pairs that folding creates. One gives a side you can find at once; the other gives a right triangle with one unknown.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'Square ABCD has side 6. E is the midpoint of BC. △ABE is folded along AE so B lands at F inside the square. EF extended meets CD at G. Find DG.', template: 'DG = {0}', blanks: [{ answer: 2 }],
          hint: 'AF = AD and ∠AFG = ∠D = 90°, so △AFG ≅ △ADG and GF = GD.', solution: ['Let DG = GF = <i>g</i>. EG = 3 + <i>g</i>, EC = 3 and GC = 6 − <i>g</i>.', '(3 + <i>g</i>)<sup>2</sup> = 9 + (6 − <i>g</i>)<sup>2</sup> gives 18<i>g</i> = 36, so <b>DG = 2</b>.'] },
        { id: '1b', level: 3, type: 'blanks', prompt: 'Rectangle ABCD has AB = 3 and AD = 9. It is folded so that B lands on D; the crease EF meets AD at E and BC at F. Find the length of the crease EF.', template: 'EF = {0}', blanks: [{ kind: 'exact', answer: 'sqrt10' }],
          hint: 'First find AE from AE<sup>2</sup> + 9 = (9 − AE)<sup>2</sup>. BEDF is a rhombus.', solution: ['AE = 4, so the rhombus BEDF has side 5. BD = √(9 + 81) = 3√10.', 'The diagonals of a rhombus bisect at right angles: (' + F('EF', 2) + ')<sup>2</sup> = 25 − (' + F('3√10', 2) + ')<sup>2</sup> = 2.5.', 'EF = 2√2.5 = <b>√10</b>.'] },
      ],
    },
    {
      title: 'The overlap is isosceles', icon: '🔺', idea: 'Parallel sides + folded angles',
      master: {
        prompt: 'Rectangle ABCD has AB = 6 and BC = 8. It is folded along the diagonal BD; C lands at E, and BE crosses AD at F. Find the area of the overlap △BDF.',
        try: { template: '{0}', blanks: [{ answer: '75/4' }], hint: '∠FBD = ∠CBD (folding) = ∠FDB (AD ∥ BC). So FB = FD.' },
        steps: [
          { why: 'FB = FD. Let FD = <i>x</i>; AF = 8 − <i>x</i>.', text: 'In △ABF: <i>x</i><sup>2</sup> = 36 + (8 − <i>x</i>)<sup>2</sup>, so 16<i>x</i> = 100 and <i>x</i> = ' + F(25, 4) + '.' },
          { why: 'Base FD, height AB.', text: 'Area = ' + F(1, 2) + ' × ' + F(25, 4) + ' × 6 = <b>' + F(75, 4) + '</b>.' },
        ],
        tip: 'Folding along a line that meets a pair of parallel sides almost always makes an isosceles triangle: a folded angle equals an alternate angle.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'In the worked example, DG is drawn parallel to BF, meeting BC at G. Find the perimeter of BFDG.', template: '{0}', blanks: [{ answer: 25 }],
          hint: 'BFDG is a parallelogram with FB = FD.', solution: ['A parallelogram with two equal adjacent sides is a rhombus, of side ' + F(25, 4) + '.', 'Perimeter = 4 × ' + F(25, 4) + ' = <b>25</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'A rectangular strip of paper 4 cm wide is folded so that the fold makes an angle of 30° with the edge. What is the length of the crease?', template: '{0} cm', blanks: [{ answer: 8 }],
          hint: 'The crease crosses the 4 cm strip at 30° to the edge.', solution: ['The crease is the hypotenuse of a right triangle with the 4 cm width opposite the 30° angle.', 'Crease = 4 ÷ ' + F(1, 2) + ' = <b>8 cm</b>.'] },
      ],
    },
    {
      title: 'Fold onto a midline', icon: '➗', idea: 'Half the hypotenuse means 30°',
      master: {
        prompt: 'Rectangle ABCD has AB = 6. E and F are the midpoints of AB and CD, so EF is parallel to AD. The rectangle is folded along BG (G on AD) so that A lands at A′ on EF. Find the area of quadrilateral ABA′G.',
        try: { template: '{0}', blanks: [{ kind: 'exact', answer: '12sqrt3' }], hint: 'BA′ = BA = 6 and BE = 3. What angle has the opposite side half the hypotenuse?' },
        steps: [
          { why: 'In right △BEA′, BE = 3 = ' + F(1, 2) + 'BA′.', text: '∠BA′E = 30°, so ∠EBA′ = 60°, and the fold bisects ∠ABA′: ∠ABG = 30°.' },
          { why: 'In right △ABG with ∠ABG = 30°: BG = 2AG and AB = 6.', text: '(2AG)<sup>2</sup> − AG<sup>2</sup> = 36, so AG = 2√3.' },
          { why: 'ABA′G is two copies of △ABG.', text: 'Area = 2 × ' + F(1, 2) + ' × 6 × 2√3 = <b>12√3</b>.' },
        ],
        tip: 'In a right triangle, if one leg is half the hypotenuse, the angle opposite it is 30°. Folding onto a midline often creates exactly this.',
      },
      practice: [
        { id: '3a', level: 3, type: 'blanks', prompt: 'Square ABCD has side 4, and EF joins the midpoints of AB and CD. It is folded along BG (G on AD) so that A lands on EF. Find AG.', template: 'AG = {0}', blanks: [{ kind: 'exact', answer: '4sqrt3/3' }],
          hint: 'As in the worked example, ∠ABG = 30°.', solution: ['BG = 2AG and AB = 4: 3AG<sup>2</sup> = 16.', 'AG = ' + F(4, '√3') + ' = <b>' + F('4√3', 3) + '</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, exam: true, type: 'blanks', prompt: 'Rectangle ABCD has AB = 4 and BC = 16. First △ABE (E on BC) is folded along AE so B lands at B′, and EB′ meets AD at F. Then the paper is folded along EG (G on AD) so that C lands on B′ too. Find the area of △FGE.', template: '{0}', blanks: [{ answer: 10 }],
      hint: 'EB′ = EB and EB′ = EC, so E is the midpoint of BC. Then use the isosceles triangles from AD ∥ BC.', solution: ['EB′ = EB and EB′ = EC, so E is the midpoint of BC: EB = 8 and AE<sup>2</sup> = 80.', '∠FAE = ∠AEB (AD ∥ BC) = ∠AEF (fold), so FA = FE. In right △AB′F: FE<sup>2</sup> = 4<sup>2</sup> + (8 − FE)<sup>2</sup>, so FE = 5.', 'In the same way ∠FGE = ∠GEC = ∠GEF, so FG = FE = 5.', 'Area = ' + F(1, 2) + ' × FG × AB = ' + F(1, 2) + ' × 5 × 4 = <b>10</b>.'] },
    { id: 'w1', level: 1, think: 'check', type: 'blanks', prompt: 'In the worked example for "a corner onto an edge", CE = 3. Check the answer: find EF and make sure △ECF really is a right triangle with sides 3, 4 and EF.', template: 'EF = {0}', blanks: [{ answer: 5 }],
      hint: 'EF = DE = 8 − 3.', solution: ['EF = 5, and 3<sup>2</sup> + 4<sup>2</sup> = 25 = 5<sup>2</sup> ✓. A quick check like this catches most slips.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'Fold an A4 sheet (21 cm × 29.7 cm) so that a short edge lies exactly along a long edge, making a square of side 21 cm. How long is the crease, to 1 decimal place? What do you notice?', template: '{0} cm', blanks: [{ answer: 29.7 }],
      hint: 'The crease is the diagonal of the 21 cm square.', solution: ['21√2 ≈ <b>29.7 cm</b>: the same as the long side of A4! A-series paper is designed with sides in the ratio 1 : √2.'] },
  ],
  adult: '<b>Syllabus link.</b> Folding problems combine congruence, special quadrilaterals and Pythagoras; they are multi-step and so tagged Sec 2 enrichment.<br><b>Common mistakes.</b> Forgetting that the folded part keeps its lengths; missing the isosceles triangle created by a fold across parallel sides.<br><b>How this page works.</b> The opening puzzle (an origami crease) is tried first, then explored by moving the point where the corner lands. First attempts are not scored.<br><b>21st Century Competencies.</b> Checking an answer, and a cultural link (origami) plus the design of A-series paper.',
};

const s2M6 = {
  id: 's2M6',
  title: 'Method: Square Models',
  beyond: 'Sec 2 enrichment',
  intro: 'Three patterns appear again and again in square problems. Learn to spot them: the <b>cross</b> (two perpendicular segments across a square are equal), the <b>half-angle</b> (a 45° angle at a corner of a square), and the <b>supplementary opposite angles</b> (two right angles facing each other, with equal sides at one of them).',
  skills: ['The cross', 'The half-angle', 'Opposite right angles'],
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>Three models.</b> (1) <b>Cross:</b> in a square, if AF ⊥ BE then AF = BE (the two right triangles are congruent). (2) <b>Half-angle:</b> if E, F are on BC, CD of square ABCD and ∠EAF = 45°, rotate △ADF about A onto AB: then EF = BE + DF. (3) <b>Opposite right angles:</b> if ∠BAD = ∠BCD = 90° and AB = AD, rotate △ADC about A: △ACC′ is an isosceles right triangle, so the area of ABCD is ' + F(1, 2) + 'AC<sup>2</sup>.' },
  types: [
    {
      label: 'Model 1', title: 'The cross', icon: '✚', idea: 'Perpendicular crossings are equal',
      master: {
        prompt: 'Square ABCD has side 3. E is on BC with CE = 2BE. F is on AB, and FG ⊥ AE with G on CD. Find the area of quadrilateral AFEG.',
        try: { template: '{0}', blanks: [{ answer: 5 }], hint: 'By the cross model FG = AE. A quadrilateral with perpendicular diagonals has area ' + F(1, 2) + ' × product of diagonals.' },
        steps: [
          { why: 'BE = 1, so AE = √(9 + 1) = √10.', text: 'Cross model: FG = AE = √10.' },
          { why: 'The diagonals AE and FG of AFEG are perpendicular.', text: 'Area = ' + F(1, 2) + ' × √10 × √10 = <b>5</b>.' },
        ],
        tip: 'Why the cross works: draw a segment through G parallel to AD. The two right triangles have equal legs (the side of the square) and equal angles, so they are congruent.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'A 12 cm square of paper is folded so that corner A lands on E on the opposite side DC, with DE = 5. How long is the crease PQ?', template: '{0} cm', blanks: [{ answer: 13 }],
          hint: 'The crease is perpendicular to AE.', solution: ['PQ = AE = √(144 + 25) = <b>13 cm</b>.'] },
        { id: '1b', level: 3, type: 'mcq', prompt: 'Square ABCD has side 5. E and F move on BC and CD with BE = CF. What is the smallest possible value of BF + DE?', options: ['5√5', '4√2', '4√3', '4√5'], answer: 0,
          hint: '△ABE ≅ △BCF, so BF = AE. Then minimise AE + DE with E on BC: reflect A in BC.', solution: ['BF + DE = AE + ED. Reflect A in line BC to A′; the shortest is A′D = √(10<sup>2</sup> + 5<sup>2</sup>) = <b>5√5</b>.'] },
      ],
    },
    {
      label: 'Model 2', title: 'The half-angle', icon: '📐', idea: 'Rotate to make EF = BE + DF',
      master: {
        prompt: 'Square ABCD has side 6. E and F are on BC and CD with ∠EAF = 45°, and BE = 2. Find DF.',
        try: { template: 'DF = {0}', blanks: [{ answer: 3 }], hint: 'EF = BE + DF. Let DF = <i>x</i> and use Pythagoras in △ECF.' },
        steps: [
          { why: 'Rotate △ADF 90° about A so AD lands on AB.', text: 'The image F′ is on CB extended, and △AEF ≅ △AEF′, so EF = BE + DF = 2 + <i>x</i>.' },
          { why: 'EC = 4 and FC = 6 − <i>x</i>.', text: '(2 + <i>x</i>)<sup>2</sup> = 16 + (6 − <i>x</i>)<sup>2</sup>, so 16<i>x</i> = 48 and <b>DF = 3</b>.' },
        ],
        tip: 'A 45° angle inside a 90° corner: rotate one side triangle into the gap. The two triangles on either side of AE become congruent.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Square ABCD has side 4. E is on AB with AE = 1, and P is on BC with ∠EDP = 45°. Find CP.', template: 'CP = {0}', blanks: [{ answer: 2.4 }],
          hint: 'Here EP = AE + CP.', solution: ['Let CP = <i>x</i>: EB = 3, BP = 4 − <i>x</i>, EP = 1 + <i>x</i>.', '(1 + <i>x</i>)<sup>2</sup> = 9 + (4 − <i>x</i>)<sup>2</sup> gives 10<i>x</i> = 24, so <b>CP = 2.4</b>.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'In quadrilateral ABCD, AB = AD, ∠B = ∠D = 90° and ∠BAD = 120°. E, F are on BC, CD with ∠EAF = 60°. Which is true?', options: ['EF = BE + DF', 'EF = BE − DF', 'EF = 2BE', 'EF<sup>2</sup> = BE<sup>2</sup> + DF<sup>2</sup>'], answer: 0,
          hint: 'Same idea: ∠EAF is half of ∠BAD. Rotate △ADF about A.', solution: ['Rotating △ADF onto AB gives a triangle congruent to △AEF, so <b>EF = BE + DF</b>. The model works whenever the inner angle is half the corner angle and the opposite angles add to 180°.'] },
      ],
    },
    {
      label: 'Model 3', title: 'Opposite right angles', icon: '🔄', idea: 'Rotate to make an isosceles right triangle',
      master: {
        prompt: 'In quadrilateral ABCD, AB = AD and ∠BAD = ∠BCD = 90°. AC = 8. Find the area of ABCD.',
        try: { template: '{0}', blanks: [{ answer: 32 }], hint: 'Rotate △ADC 90° about A so AD lands on AB.' },
        steps: [
          { why: '∠ABC + ∠ADC = 180°, so the image of C lands on CB extended.', text: '△ACC′ is right-angled at A with AC = AC′ = 8.' },
          { why: 'The area of ABCD equals the area of △ACC′.', text: F(1, 2) + ' × 8 × 8 = <b>32</b>.' },
        ],
        tip: 'Opposite angles adding to 180° and a pair of equal sides at one corner: rotate one triangle about that corner to "close the gap".',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: '∠AOB = 90° and OP bisects it. A right angle ∠CPD has its arms meeting OA at D and OB at C. OD = 1 and OC = 3. Find OP.', template: 'OP = {0}', blanks: [{ kind: 'exact', answer: '2sqrt2' }],
          hint: 'In this model OD + OC = √2 × OP.', solution: ['Drop PE ⊥ OA and PF ⊥ OB: OEPF is a square with side <i>s</i>, and △PED ≅ △PFC gives OD + OC = 2<i>s</i> = √2 × OP.', 'OP = ' + F(4, '√2') + ' = <b>2√2</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 2, think: 'explain', type: 'proof', prompt: 'Explain why, in square ABCD with E on AD and F on CD, AF ⊥ BE implies AF = BE.',
      hint: 'Compare △ABE and △DAF.', solution: ['AB = DA (sides of the square) and ∠BAE = ∠ADF = 90°.', '∠ABE = 90° − ∠BAF (from △ABO where O is the crossing point) = ∠DAF.', 'So △ABE ≅ △DAF (ASA), and BE = AF.'],
      checklist: ['I named the two triangles.', 'I gave a pair of equal sides and two pairs of equal angles.', 'I concluded with the congruence and the equal lengths.'] },
    { id: 'w2', level: 1, think: 'check', type: 'blanks', prompt: 'Predict, then test with paper: fold a 15 cm origami square so that corner A lands on the opposite side, 8 cm from the corner D. How long is the crease?', template: '{0} cm', blanks: [{ answer: 17 }],
      hint: 'Cross model: crease = AE.', solution: ['√(15<sup>2</sup> + 8<sup>2</sup>) = <b>17 cm</b>. Measure your fold: a ruler check confirms the model.'] },
  ],
  adult: '<b>Syllabus link.</b> These are problem-solving models built from congruence and Pythagoras; they go beyond routine Sec 2 work and are tagged Sec 2 enrichment.<br><b>Common mistakes.</b> Using EF = BE + DF when the inner angle is not half the corner angle; forgetting that the cross model needs both segments to go from side to side.<br><b>21st Century Competencies.</b> Explaining a proof clearly, and checking a prediction with a physical fold.',
};

const s2M7 = {
  id: 's2M7',
  title: 'Method: Shortest Paths by Reflection',
  beyond: 'Sec 2 enrichment',
  intro: 'To go from A to a line and then to B by the shortest route, reflect one point in the line and join straight across. The same trick, used once or twice, solves many "smallest sum" and "smallest perimeter" problems.',
  skills: ['One moving point', 'Two moving points', 'A fixed gap'],
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>Reflect, then join.</b> If A and B are on the <b>same</b> side of line <i>l</i>, the smallest PA + PB (P on <i>l</i>) is A′B, where A′ is the reflection of A in <i>l</i>. If they are on <b>opposite</b> sides, just join AB. For the largest |PA − PB| it is the other way round. With two moving points, reflect the fixed point in both lines. With a fixed gap (EF = 1 along a line), slide one point by the gap first, then reflect.' },
  types: [
    {
      label: 'Model 1', title: 'One moving point', icon: '🪞', idea: 'Reflect one point, join straight',
      master: {
        prompt: 'Parallelogram ABCD has AB = 3, AD = 4 and ∠ABC = 30°. M moves along the line BC. Find the smallest value of MA + MD.',
        try: { template: '{0}', blanks: [{ answer: 5 }], hint: 'A and D are 1.5 above BC (3 × sin 30°). Reflect A in BC.' },
        steps: [
          { why: 'Height of AD above BC: AB × ' + F(1, 2) + ' = 1.5.', text: 'Reflect A in BC: A′ is 1.5 below BC, directly below A.' },
          { why: 'A′D has across distance 4 and up distance 3.', text: 'A′D = √(16 + 9) = <b>5</b>.' },
        ],
        tip: 'Any path A → M → D equals A′ → M → D, and the straight line A′D is shortest. M is where A′D crosses the line.',
      },
      explorer: {
        title: 'Walk to the river',
        intro: 'A and B are 3 and 5 units from a riverbank, 8 units apart along it. Slide P along the bank.',
        slider: { min: 0, max: 8, step: 0.5, value: 1, label: 'P' },
        view: p => ({ svg: river(p), readout: `PA + PB = ${r2(Math.hypot(p, 3))} + ${r2(Math.hypot(8 - p, 5))} = <b>${r2(Math.hypot(p, 3) + Math.hypot(8 - p, 5))}</b>`, note: p === 3 ? 'At P = 3 the path is straight through A′: PA + PB = √(8² + 8²) = 8√2 ≈ 11.31, the minimum.' : '' }),
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'Square ABCD has area 16. △ABE is equilateral with E inside the square. P moves on the diagonal AC. What is the smallest PD + PE?', options: ['3', '4', '5', '6'], answer: 1,
          hint: 'D is the reflection of B in AC.', solution: ['PD = PB, so PD + PE = PB + PE ≥ BE = AB = <b>4</b>.'] },
        { id: '1b', level: 2, type: 'mcq', prompt: 'Rhombus ABCD has side 8 and ∠DAB = 60°. E is the midpoint of BC and P moves on BD. What is the smallest perimeter of △PCE?', options: ['4√7 + 4', '2√7 + 2', '4√3 + 4', '4√7 + 2'], answer: 0,
          hint: 'C reflects to A in BD, and CE = 4.', solution: ['PC + PE = PA + PE ≥ AE. In △ABE: AB = 8, BE = 4, ∠ABE = 120°, so AE = √(64 + 16 + 32) = 4√7.', 'Smallest perimeter = <b>4√7 + 4</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'Rectangle ABCD has AB = 4 and AD = 3. P is inside with area of △PAB = ' + F(1, 3) + ' of the rectangle. Find the smallest PA + PB.', template: '{0}', blanks: [{ kind: 'exact', answer: '4sqrt2' }],
          hint: '△PAB has area 4, so P is on the line 2 units from AB. Reflect A in that line.', solution: ['P lies on a line parallel to AB at distance 2. A′ is 4 from AB, directly above A.', 'A′B = √(4<sup>2</sup> + 4<sup>2</sup>) = <b>4√2</b>.'] },
      ],
    },
    {
      label: 'Model 2', title: 'Two moving points', icon: '🔁', idea: 'Reflect the fixed point twice',
      master: {
        prompt: 'In quadrilateral ABCD, ∠BAD = 130° and ∠B = ∠D = 90°. E and F move on BC and DC. When the perimeter of △AEF is smallest, what is ∠EAF?',
        try: { template: '{0}°', blanks: [{ answer: 80 }], hint: 'Reflect A in BC (to A₁) and in DC (to A₂). The best E, F lie on A₁A₂.' },
        steps: [
          { why: 'Perimeter = A₁E + EF + FA₂ ≥ A₁A₂.', text: 'At the minimum, ∠AEF = 2∠A₁ and ∠AFE = 2∠A₂ (exterior angles of isosceles triangles).' },
          { why: 'In △AA₁A₂, ∠A₁ + ∠A₂ = 180° − 130° = 50°.', text: '∠AEF + ∠AFE = 100°.' },
          { why: 'So:', text: '∠EAF = 180° − 100° = <b>80°</b>.' },
        ],
        tip: 'A fixed point and two moving points on two lines: reflect the fixed point in each line, and join the two images.',
      },
      practice: [
        { id: '2a', level: 2, type: 'mcq', prompt: 'P is inside ∠AOB with OP = 6. C and D move on rays OA and OB. The smallest perimeter of △PCD is 6. What is ∠AOB?', options: ['40°', '35°', '30°', '25°'], answer: 2,
          hint: 'Reflect P in OA and OB to P₁, P₂. OP₁ = OP₂ = 6 and ∠P₁OP₂ = 2∠AOB.', solution: ['The smallest perimeter is P₁P₂ = 6, so △OP₁P₂ is equilateral and 2∠AOB = 60°.', '∠AOB = <b>30°</b>.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'Rhombus ABCD has perimeter 8 and ∠ABC = 60°. P and Q move on BC and BD. What is the smallest CQ + PQ?', options: ['√3', '3', '2√3', '6'], answer: 0,
          hint: 'C reflects to A in BD. Then the shortest is the distance from A to BC.', solution: ['CQ + PQ = AQ + QP ≥ the distance from A to BC = 2 × sin 60° = <b>√3</b>.'] },
        { id: '2c', level: 3, type: 'mcq', prompt: 'Rectangle ABCD has AB = 6 and BC = 3. M is on AC and N is on AB. What is the smallest BM + MN?', options: ['5', '3√3', F(24, 5), F(26, 5)], answer: 2,
          hint: 'Reflect B in AC to B′. Then the shortest is the distance from B′ to AB.', solution: ['B′ is ' + F(24, 5) + ' from AB (a coordinate check: B(6, 0) reflects in y = ' + F('x', 2) + ' to (' + F(18, 5) + ', ' + F(24, 5) + ')).', 'Smallest BM + MN = <b>' + F(24, 5) + '</b>.'] },
      ],
    },
    {
      label: 'Model 3', title: 'A fixed gap', icon: '↔️', idea: 'Slide by the gap, then reflect',
      master: {
        prompt: 'CD = 8, AC ⊥ CD and BD ⊥ CD, with AC = 4 and BD = 3 (A and B on the same side). E and F move on CD with F to the right of E and EF = 1. Find the smallest AE + EF + FB.',
        try: { template: '{0}', blanks: [{ kind: 'exact', answer: '1+7sqrt2' }], hint: 'Slide A right by 1 to A₁: AE = A₁F. Then reflect B in CD.' },
        steps: [
          { why: 'A₁ is 1 to the right of A, so A₁F = AE.', text: 'AE + FB = A₁F + FB′, where B′ is B reflected in CD.' },
          { why: 'A₁ is at across 1, height 4; B′ is at across 8, depth 3.', text: 'A₁B′ = √(7<sup>2</sup> + 7<sup>2</sup>) = 7√2.' },
          { why: 'Add the fixed gap.', text: '<b>1 + 7√2</b>.' },
        ],
        tip: 'A fixed length in the path never changes, so set it aside, translate one point by that length, and reduce to Model 1.',
      },
      practice: [
        { id: '3a', level: 3, type: 'blanks', prompt: 'Rhombus ABCD has side 6 and ∠ABC = 60°. E and F move on diagonal BD with EF = 2 (E nearer B). Find the smallest AE + CF.', template: '{0}', blanks: [{ kind: 'exact', answer: '2sqrt10' }],
          hint: 'A and C are on opposite sides of BD, each 3 from it. Slide A along BD by 2.', solution: ['After sliding, A₁ and C are 6 apart across BD and 2 apart along it.', 'Smallest = √(6<sup>2</sup> + 2<sup>2</sup>) = <b>2√10</b>.'] },
        { id: '3b', level: 2, type: 'mcq', prompt: 'A(−6, 2) and B(−2, 4) are fixed; C(0, <i>a</i>) and D(<i>b</i>, 0) move on the axes. What is the smallest perimeter of quadrilateral ABCD?', options: ['10 + 2√5', '10 − 2√5', '2√13 + 2√5', '2√13 − 2√5'], answer: 0,
          hint: 'Reflect B in the <i>y</i>-axis and A in the <i>x</i>-axis.', solution: ['AB = √(16 + 4) = 2√5. BC + CD + DA ≥ distance from (2, 4) to (−6, −2) = 10.', 'Smallest perimeter = <b>10 + 2√5</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 1, think: 'explain', type: 'mcq', prompt: 'Why does reflecting A in the line give the shortest route A → P → B?', options: ['PA = PA′ for every P on the line, and a straight line A′B is the shortest path', 'Reflections make every path shorter', 'A′ is always closer to B than A is', 'Because P must be the midpoint of AB'], answer: 0,
      hint: 'What stays the same when you reflect?', solution: ['Every point P on the mirror line is equally far from A and A′. So PA + PB = PA′ + PB, which is shortest when A′, P, B are in a straight line.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'At a beach clean-up, Chloe is 3 km from the straight shoreline. She must walk to the shore to drop off a litter bag, then to the first-aid tent, which is 5 km from the shore and 6 km further along it. What is her shortest total walk?', template: '{0} km', blanks: [{ answer: 10 }],
      hint: 'Reflect Chloe\'s position in the shoreline.', solution: ['Across 6 km, and 3 + 5 = 8 km from her reflection to the tent.', '√(36 + 64) = <b>10 km</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Reflection arguments for shortest paths are not in the Sec 2 syllabus but use only reflection, congruence and Pythagoras; they are Sec 2 enrichment.<br><b>Common mistakes.</b> Reflecting when the points are already on opposite sides; forgetting to add back a fixed length.<br><b>21st Century Competencies.</b> Explaining why a method works, and planning a route for a beach clean-up.',
};

export default { s2t20, s2M6, s2M7 };
