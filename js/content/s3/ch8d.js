// S3 Chapter 8 · New-style questions — topic 24 (folding problems). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo, onCircle, meet, foot, arcPath } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;
const refl = (P, A, B) => { const F = foot(P, A, B); return [2 * F[0] - P[0], 2 * F[1] - P[1]]; };
// A card L by 12 folded along the diagonal BD.
function card(L) {
  const A = [0, 0], B = [L, 0], C = [L, 12], D = [0, 12], E = refl(C, B, D), x = (L * L + 144) / (2 * L), F = [L - x, 0];
  return { A, B, C, D, E, F, x };
}

const s3t24 = {
  id: 's3t24',
  title: 'Folding Problems',
  intro: 'Folding is reflection. The crease is the line of symmetry, so the folded part is congruent to the part it came from: matching sides are equal, matching angles are equal, and the crease is the perpendicular bisector of the segment joining a point to its image. Most folding questions then finish with Pythagoras, similar triangles or an equation in one unknown.',
  skills: ['Folding triangles', 'Folding rectangles', 'Folding an arc of a circle'],
  hook: {
    kicker: 'Start here',
    title: 'The Teachers\' Day card',
    story: 'For Teachers\' Day, Chloe makes a card from a rectangle of card 20 cm long and 12 cm wide. She folds it along a diagonal BD so that corner C flips over to E. The flap crosses the bottom edge AB at F, making a triangle BDF where the card is two layers thick. The class wants to write the message inside that triangle.',
    talk: [
      { who: 'chloe', mood: 'think', text: 'Folding keeps angles: ∠FBD = ∠CDB = ∠FDB… so triangle FBD is isosceles!' },
      { who: 'weiming', mood: 'think', text: 'Then FD = FB. Call it <i>x</i>. AF is 20 − <i>x</i> and AD is 12.' },
      { who: 'aisyah', mood: 'happy', text: 'Right-angled triangle ADF. Pythagoras!' },
    ],
    try: { ask: 'How long is FD?', template: '{0} cm', blanks: [{ answer: 13.6 }],
      nudge: v => { const x = num(v[0]); if (!(x > 0)) return 'Type a length in cm.'; return `Check: (20 − ${x})² + 12² = ${r2((20 - x) ** 2 + 144)}, but ${x}² = ${r2(x * x)}. They should be equal.`; } },
    explorer: {
      title: 'Change the length of the card',
      intro: 'The card is 12 cm wide. Change its length and watch the double-thick triangle.',
      slider: { min: 13, max: 30, step: 1, value: 20, label: 'Length of the card (cm)', unit: '' },
      view: L => {
        const { A, B, C, D, E, F, x } = card(L);
        return {
          svg: geo({ P: { A, B, C, D, E, F }, segs: 'AB AD BD BE DE', dash: 'DC CB', fills: [['DFB', 'b']], lab: { F: 's', E: 's' }, scale: Math.min(11, 300 / L), maxw: 340, label: 'A rectangular card folded along its diagonal BD; the overlap is triangle DFB' }),
          readout: `FD = FB = [[f:${L}² + 12²/2 × ${L}]] = <b>${r2(x)} cm</b> · area of the overlap = ${r2(x * 6)} cm²`,
          note: L === 12 ? 'A square: the flap lies exactly on the other half.' : 'A longer card gives a longer, thinner overlap.',
        };
      },
    },
    build: {
      head: 'Any card',
      intro: 'A card is <i>a</i> cm long and <i>b</i> cm wide (<i>a</i> &gt; <i>b</i>), folded along a diagonal. Type FD.',
      rows: [{ label: 'FD = ', answer: '(a^2+b^2)/(2a)', show: '(a^2 + b^2)/(2a)' }],
      after: 'From <i>x</i>² = (<i>a</i> − <i>x</i>)² + <i>b</i>²: the <i>x</i>² terms cancel, leaving 2<i>ax</i> = <i>a</i>² + <i>b</i>².',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'A sheet of paper 30 cm by 21 cm is folded along a diagonal in the same way. Find FD.', template: '{0} cm', blanks: [{ answer: 22.35 }],
      hint: 'FD = [[f:a² + b²/2a]].', solution: ['[[f:900 + 441/60]] = <b>22.35 cm</b>.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: 'Everyone signed inside the triangle, including Mr Lim\'s old students from last year, whom we tracked down through the school office.' },
      { who: 'leo', mood: 'teach', text: 'A fold gives you equal lengths and equal angles for free. Mark them all, then look for an isosceles or right-angled triangle.' },
    ],
  },
  types: [
    {
      title: 'Folding triangles', icon: '◺', idea: 'The crease is a line of symmetry',
      master: {
        prompt: 'In right-angled triangle ABC, ∠A = 90°, AB = 3 and AC = 4. First the paper is folded so that A lands at D on BC, with crease BE (E on AC); then it is unfolded. Next it is folded so that B lands on E, with crease MN (M on AB, N on BC). Find CN.',
        art: () => { const A = [0, 0], B = [0, 3], C = [4, 0], E = [1.5, 0], D = [2.4, 1.2], N = [1.5, 1.875], M = [0, 1.125]; return geo({ P: { A, B, C, D, E, N, M }, segs: 'AB BC CA BE DE', dash: 'MN', right: ['BAC'], lab: { E: 's', D: 'ne', N: 'ne', M: 'w' }, scale: 60, label: 'Right-angled triangle ABC with the creases BE and MN' }); },
        try: { ask: 'Have a go first.', template: 'CN = {0}', blanks: [{ answer: '25/8' }], hint: 'First find AE: BD = BA = 3, so DC = 2, and ED = EA with ED ⊥ BC.' },
        steps: [
          { why: 'First fold: BD = 3, DC = 2, ED = AE = <i>e</i>, ∠EDC = 90°.', text: '<i>e</i>² + 4 = (4 − <i>e</i>)² → <i>e</i> = 1.5.' },
          { why: 'Second fold: MN is the perpendicular bisector of BE, so NB = NE. Put A at (0, 0): B(0, 3), E(1.5, 0), N on BC.', text: 'N = (<i>x</i>, 3 − 0.75<i>x</i>): <i>x</i>² + (0.75<i>x</i>)² = (<i>x</i> − 1.5)² + (3 − 0.75<i>x</i>)² → <i>x</i> = 1.5.' },
          { why: 'So N(1.5, 1.875), and C is (4, 0):', text: 'CN = √(2.5² + 1.875²) = <b>[[f:25/8]]</b>.' },
        ],
        tip: 'After a fold, a point and its image are the same distance from every point on the crease.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'In triangle ABC, ∠BAC = 132°. The triangle is folded so that B and C both land on A, with creases meeting BC at D and E. Find ∠DAE.', template: '{0}°', blanks: [{ answer: 84 }],
          hint: '∠DAB = ∠B and ∠EAC = ∠C.', solution: ['∠B + ∠C = 48°.', '∠DAE = 132° − 48° = <b>84°</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'In triangle ABC, ∠C = 90°, AC = 6 and BC = 8. It is folded along DE (D on AB, E on BC) so that B lands on the midpoint of AC. Find BE.', template: 'BE = {0}', blanks: [{ answer: '73/16' }],
          hint: 'BE = B′E = <i>x</i>, CE = 8 − <i>x</i>, CB′ = 3.', solution: ['<i>x</i>² = 3² + (8 − <i>x</i>)² → 16<i>x</i> = 73.', 'BE = <b>[[f:73/16]]</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'In triangle ABC, ∠A = 22°, D is the midpoint of AB and E is on AC. Triangle ADE is folded along DE to A′DE, with A′ on the same side of AB as C, and then A′B = A′D. Find ∠A′EC.', template: '{0}°', blanks: [{ answer: 16 }],
          hint: 'A′D = AD = DB = A′B, so triangle A′DB is equilateral.', solution: ['∠A′DB = 60°, so ∠ADA′ = 120° and ∠ADE = 60°.', '∠AED = 180° − 22° − 60° = 98° = ∠A′ED, and ∠DEC = 82°.', '∠A′EC = 98° − 82° = <b>16°</b>.'] },
      ],
    },
    {
      title: 'Folding rectangles', icon: '▭', idea: 'Equal sides, then Pythagoras',
      master: {
        prompt: 'Rectangle ABCD has AB = 6 and AD = 8. E is on BC and F on CD with EF ⊥ AE. Triangle ECF is folded along EF to EC′F. For which lengths BE is triangle AEC′ isosceles with AE as one of the equal sides?',
        art: () => { const A = [0, 6], B = [0, 0], C = [8, 0], D = [8, 6], E = [1.75, 0], F = [8, (8 - 1.75) * 1.75 / 6], Cq = refl(C, E, F); return geo({ P: { A, B, C, D, E, F, 'C′': Cq }, segs: 'AB BC CD DA AE EF EC′ C′F', dash: 'AC′', right: ['AEF'], lab: { E: 's', 'C′': 'n' }, scale: 30, label: 'Rectangle with E on BC, F on CD, and C folded to C′' }); },
        try: { ask: 'Have a go first.', template: 'BE = {0}', blanks: [{ kind: 'set', answer: ['7/4', '8/3'] }], hint: 'EF bisects ∠CEC′, and ∠AEF = 90°. Show that ∠AEC′ = ∠AEB.' },
        steps: [
          { why: 'Let BE = <i>e</i>. ∠CEF = ∠C′EF and ∠AEB + ∠CEF = 90°:', text: 'So ∠AEC′ = 90° − ∠C′EF = ∠AEB, with cos ∠AEB = [[f:e/AE]]. Also EC′ = EC = 8 − <i>e</i>.' },
          { why: 'Case AE = EC′:', text: '36 + <i>e</i>² = (8 − <i>e</i>)² → <i>e</i> = [[f:7/4]].' },
          { why: 'Case AE = AC′: the base EC′ = 2 AE cos ∠AEC′ = 2<i>e</i>.', text: '8 − <i>e</i> = 2<i>e</i> → <i>e</i> = [[f:8/3]]. So <b>BE = [[f:7/4]] or [[f:8/3]]</b>.' },
        ],
        tip: 'Mark every pair of equal angles the fold creates; an angle chase often turns the question into a familiar triangle.',
      },
      practice: [
        { id: '2a', level: 2, type: 'mcq', prompt: 'Rectangle ABCD has AB = 10 and BC = 6. Triangle BCD is folded along the diagonal BD to BED, and DE meets AB at F. Find cos ∠ADF.', options: ['[[f:15/17]]', '[[f:8/17]]', '[[f:5/17]]', '[[f:8/15]]'], answer: 0,
          hint: 'FD = FB (isosceles), and AD = 6.', solution: ['FD = FB = <i>x</i>, AF = 10 − <i>x</i>: <i>x</i>² = 36 + (10 − <i>x</i>)² → <i>x</i> = 6.8.', 'cos ∠ADF = [[f:6/6.8]] = <b>[[f:15/17]]</b>.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'A rectangle ABCD has AD = 12 cm (along the top) and CD = 10 cm. It is folded in half so that AD meets BC, making a horizontal crease MN (N on CD), and unfolded. Then triangle ADN is folded along AN to AD′N, and AD′ meets MN at E. Find AE.', template: '{0} cm', blanks: [{ answer: '169/24' }],
          hint: 'MN ∥ AD, so ∠EAN = ∠DAN = ∠ANE: triangle AEN is isosceles with EA = EN.', solution: ['Let AE = EN = <i>x</i>. M is 5 below A, and ME = 12 − <i>x</i>.', '<i>x</i>² = 5² + (12 − <i>x</i>)² → 24<i>x</i> = 169.', 'AE = <b>[[f:169/24]] cm</b>.'] },
        { id: '2c', level: 3, type: 'mcq', prompt: 'Rectangle ABCD has AB = 6 and BC = 8. Triangle ABE is folded along BE (E on AD) and triangle DCF along DF (F on BC), so that A and C land at G and H on the diagonal BD. Which statement is NOT true?', options: ['GF ⊥ BC', 'BD = 10', 'HG = 2', 'EG ∥ FH'], answer: 0,
          hint: 'BG = BA = 6 and DH = DC = 6. Where is G, and where is F?', solution: ['BD = 10 and HG = 6 + 6 − 10 = 2. EG and FH are both ⊥ BD, so they are parallel.', 'G is 4.8 along BC from B, but F is 5 from B (FC = FH and FH ⊥ BD give FC = 3). So GF is not ⊥ BC. <b>The first option</b>.'] },
      ],
    },
    {
      title: 'Folding an arc', icon: '◠', idea: 'Equal circles, equal chords',
      master: {
        prompt: 'AB is a chord of a circle with centre O. The minor arc AB is folded over AB. AO extended meets the folded arc at C. If AB = 6√2 and BC = 3, find AC.',
        art: () => { const O = [0, 0], r = 4.5, A = [-4.5, 0], D = [4.5, 0], B = [3.5, -Math.sqrt(8)], C = [2.5, 0], Q = refl(O, A, B), an = P => Math.atan2(P[1] - Q[1], P[0] - Q[0]) * 180 / Math.PI; let a0 = an(A), a1 = an(B); if (a1 - a0 > 180) a1 -= 360; if (a0 - a1 > 180) a1 += 360; return geo({ P: { O, A, B, C, D }, circles: [{ c: 'O', r }], segs: 'AB BC AD', dash: 'BD', lab: { O: 'n', C: 'n', D: 'e' }, extra: px => arcPath(px, Q, r, a0, a1, { dash: true, stroke: '#d6453a' }), scale: 26, label: 'Circle with chord AB, its minor arc folded over AB (dashed), and the line AO meeting the folded arc at C' }); },
        try: { ask: 'Have a go first.', template: 'AC = {0}', blanks: [{ answer: 7 }], hint: 'Extend AO to meet the circle at D. Chords BC (of the folded circle) and BD (of the original) stand on the same angle at A.' },
        steps: [
          { why: 'The folded arc is part of a circle the same size as the original. BC and BD are chords of equal circles that subtend the same angle ∠BAD at A.', text: 'So BC = BD = 3.' },
          { why: 'AD is a diameter, so ∠ABD = 90°:', text: 'AD = √(72 + 9) = 9.' },
          { why: 'Drop BH ⊥ AD. Triangle BCD is isosceles, so H is the midpoint of CD:', text: 'AH = [[f:AB²/AD]] = 8, HD = 1, so CD = 2 and AC = 9 − 2 = <b>7</b>.' },
        ],
        tip: 'Folding an arc over its chord gives an equal circle. Equal circles plus equal angles at the circumference give equal chords.',
      },
      practice: [
        { id: '3a', level: 3, type: 'mcq', prompt: 'A, B and C are on a circle and ∠ABC = 30°. The minor arc BC is folded along CB and meets chord AB at D. If DB = 14 and AD = 8, find BC.', options: ['12√3', '10√3', '6√3', '5√3'], answer: 0,
          hint: 'CD and CA are chords of equal circles subtending the same angle at B, so CD = CA.', solution: ['CA = CD, so the foot H of the perpendicular from C to AB is the midpoint of AD: BH = 14 + 4 = 18.', 'BC = [[f:18/cos 30°]] = <b>12√3</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 2, think: 'explain', type: 'mcq', prompt: 'Why is triangle FBD in the Teachers\' Day card always isosceles, whatever the size of the card?', options: ['∠FDB = ∠CDB (the fold) and ∠CDB = ∠FBD (alternate angles, DC ∥ AB), so two angles of the triangle are equal.', 'Because the card is a rectangle.', 'Because BD is a diagonal.', 'It is only isosceles for some cards.'], answer: 0,
      hint: 'Look for one angle equality from the fold and one from parallel lines.', solution: ['Fold: ∠FDB = ∠CDB. Parallel lines: ∠CDB = ∠DBA. So ∠FDB = ∠FBD. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'create', type: 'mcq', prompt: 'Arjun wants to fold a square sheet to find a point exactly [[f:1/3]] of the way along one side, with no ruler. Which idea could work?', options: ['Fold to make the midpoint of the top edge, then fold one bottom corner to that midpoint; where the edges cross gives [[f:1/3]] or [[f:2/3]] (check with similar triangles).', 'Fold the square in half three times.', 'Fold along a diagonal.', 'It cannot be done by folding.'], answer: 0,
      hint: 'Folding a corner to a midpoint creates similar right-angled triangles with sides in the ratio 3 : 4 : 5.', solution: ['This is a known origami construction (Haga\'s theorem). <b>The first option</b>: try it and check with similar triangles.'] },
    { id: 'a', level: 3, exam: true, type: 'blanks', prompt: 'In parallelogram ABCD, E is on BC and triangle ABE is folded along AE so that B lands at B′ on AD. If AB = 5 and ∠ABC = 60°, find BB′.', template: 'BB′ = {0}', blanks: [{ kind: 'exact', answer: '5√3' }],
      hint: 'Show that ABEB′ is a rhombus with side 5. BB′ is its long diagonal.', solution: ['AB = AB′ and EB = EB′ (fold), and ∠B′AE = ∠AEB (AD ∥ BC) = ∠BAE, so AB = BE: all four sides are 5.', 'The diagonal BB′ bisects the 60° angle at B, so BB′ = 2 × 5 cos 30° = <b>5√3</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics: reflection symmetry, congruent and similar triangles, Pythagoras\' theorem and angle properties of circles, used in folding contexts. Folding arcs (Type 3) needs the fact that equal chords subtend equal angles in equal circles.<br><b>Common mistakes.</b> Forgetting that the crease is the perpendicular bisector of a point and its image; marking only one pair of equal angles; assuming a single case in "isosceles" questions.<br><b>Tip.</b> Draw the shape before and after folding in two colours. <b>21st Century Competencies.</b> Pupils explain why a fold always gives an isosceles triangle (communication) and invent a ruler-free fold (creative thinking). In the story the class includes past students of their teacher in the card (care, respect).',
};

export default { s3t24 };
