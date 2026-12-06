// S3 Chapter 7 · Trigonometry — topic 19 (solving triangles that are not right-angled). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo, onCircle, foot } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r1 = v => Math.round(v * 10) / 10;
const rad = d => d * Math.PI / 180;

const s3t19 = {
  id: 's3t19',
  title: 'Solving Triangles',
  intro: 'Most triangles have no right angle. To use sine, cosine and tangent, draw a height to make right-angled triangles, choosing it so that what you know and what you want sit in those triangles. The area of any triangle is ½<i>ab</i> sin C, and an obtuse angle has the same sine as its supplement: sin(180° − θ) = sin θ.',
  skills: ['Drop a height to split a triangle', 'Quadrilaterals: build the right angle', 'Circles: borrow an equal angle'],
  hook: {
    kicker: 'Start here',
    title: 'How much compost for the garden plot?',
    story: 'The Green Club has a triangular corner of the school garden to plant. Two of its fences are <b>12 m</b> and <b>9 m</b> long and meet at an angle of <b>50°</b>. A bag of compost covers 5 m². Chloe needs the area before she orders.',
    talk: [
      { who: 'chloe', mood: 'think', text: 'Area is half base times height, but nobody measured a height.' },
      { who: 'arjun', mood: 'think', text: 'Take the 12 m fence as the base. The 9 m fence leans at 50°, so its top end is 9 sin 50° above the base.' },
      { who: 'aisyah', mood: 'happy', text: 'Then we don\'t even need the third side.' },
    ],
    try: { ask: 'What is the area of the plot, to 1 decimal place?', template: '{0} m²', blanks: [{ answer: 41.4 }],
      nudge: v => { const a = num(v[0]); if (!(a > 0)) return 'Type an area in square metres.'; if (Math.abs(a - 54) < 0.6) return 'That is ½ × 12 × 9, as if the angle were 90°. The height is only 9 sin 50°.'; return `The height is 9 sin 50° ≈ ${r1(9 * Math.sin(rad(50)))} m. Area = ½ × 12 × height.`; } },
    explorer: {
      title: 'Open and close the corner',
      intro: 'Keep the fences 12 m and 9 m, and change the angle between them. Watch the area.',
      slider: { min: 10, max: 170, step: 5, value: 50, label: 'Angle between the fences (°)', unit: '' },
      view: a => {
        const C = [0, 0], A = [12, 0], B = onCircle(C, 9, a), H = [B[0], 0], ar = 54 * Math.sin(rad(a));
        return {
          svg: geo({ P: { C, A, B, H }, segs: 'CA CB AB', dash: a === 90 ? '' : (a > 90 ? 'BH HC' : 'BH'), right: a === 90 ? ['ACB'] : ['BHA'], arcs: [{ at: 'C', from: 'A', to: 'B', text: `${a}°`, r: 22, tr: 40 }], lens: [['CA', '12 m', -16], ['CB', '9 m', 16]], hide: 'H', scale: 15, maxw: 340, label: `Two fences of 12 m and 9 m meeting at ${a}°, with the height of the triangle dashed` }),
          readout: `Height = 9 sin ${a}° = ${r1(9 * Math.sin(rad(a)))} m · area = ½ × 12 × 9 × sin ${a}° = <b>${r1(ar)} m²</b>`,
          note: a > 90 ? `The height falls outside the triangle, but the area equals the one at ${180 - a}°: sin ${a}° = sin ${180 - a}°.` : (a === 90 ? 'The biggest area: sin 90° = 1.' : 'Opening the corner towards 90° increases the area.'),
        };
      },
    },
    build: {
      head: 'Any two sides and the angle between them',
      intro: 'Two sides are <i>a</i> and <i>b</i> and the angle between them is C. Write <i>s</i> for sin C. Type the area.',
      rows: [{ label: 'area = ', answer: 'abs/2', show: 'abs/2' }],
      after: 'Area = ½<i>ab</i> sin C, for acute and obtuse C.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'A second plot has fences 10 m and 8 m meeting at 150°. What is its area?', template: '{0} m²', blanks: [{ answer: 20 }],
      hint: 'sin 150° = sin 30° = 0.5.', solution: ['½ × 10 × 8 × 0.5 = <b>20 m²</b>.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: '41.4 ÷ 5 is about 8.3, so nine bags. The nursery gave us a discount, so we bought one more for the kindergarten next door.' },
      { who: 'leo', mood: 'teach', text: 'No right angle? Drop a height and make one. Two sides and the angle between them give the area at once: ½<i>ab</i> sin C.' },
    ],
  },
  types: [
    {
      title: 'Drop a height', icon: '⊥', idea: 'Put what you know into right triangles',
      master: {
        prompt: 'In triangle ABC, AD is a median, tan B = [[f:1/2]], cos C = [[f:√2/2]] and AC = 2√2. Find sin ∠ADC.',
        art: () => geo({ P: { A: [4, 2], B: [0, 0], C: [6, 0], D: [3, 0], E: [4, 0] }, segs: 'AB BC CA AD', dash: 'AE', right: ['AEC'], lab: { E: 's', D: 's' }, scale: 48, label: 'Triangle ABC with median AD and height AE' }),
        try: { ask: 'Have a go first. Give the exact value.', template: 'sin ∠ADC = {0}', blanks: [{ kind: 'exact', answer: '2√5/5' }], hint: 'Draw the height AE. Angle C is 45°.' },
        steps: [
          { why: 'cos C = [[f:√2/2]], so ∠C = 45°. Draw AE ⊥ BC.', text: 'AE = EC = 2√2 × [[f:√2/2]] = 2.' },
          { why: 'tan B = [[f:AE/BE]] = [[f:1/2]]:', text: 'BE = 4, so BC = 6 and BD = 3. Then DE = 4 − 3 = 1.' },
          { why: 'In right-angled triangle ADE:', text: 'AD = √(4 + 1) = √5, so sin ∠ADC = [[f:AE/AD]] = [[f:2/√5]] = <b>[[f:2√5/5]]</b>.' },
        ],
        tip: 'Choose the height that keeps the given angles whole. Here AE keeps both B and C inside right-angled triangles.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'In triangle ABC, ∠A and ∠B are acute, AC = 6, BC = 3√3 and sin A = [[f:√3/3]]. Find the exact value of cos B.', template: '{0}', blanks: [{ kind: 'exact', answer: '√5/3' }],
          hint: 'Draw the height CH from C. It is AC sin A.', solution: ['CH = 6 × [[f:√3/3]] = 2√3.', 'sin B = [[f:CH/BC]] = [[f:2√3/3√3]] = [[f:2/3]].', 'B is acute, so cos B = √(1 − [[f:4/9]]) = <b>[[f:√5/3]]</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'In triangle ABC, tan A = [[f:3/4]], AB = 5 and BC = 4. Find every possible exact length of AC.', template: 'AC = {0}', blanks: [{ kind: 'set', answer: ['4+√7', '4-√7'] }],
          hint: 'Height BH from B: tan A = [[f:3/4]] in a 3–4–5 triangle. C can be on either side of H.', solution: ['BH = 3 and AH = 4.', 'HC = √(16 − 9) = √7, on either side of H.', 'AC = <b>4 + √7 or 4 − √7</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'In triangle ABC, ∠C = 150°, AC = 4 and tan B = [[f:1/8]]. Find the exact length of BC.', template: 'BC = {0}', blanks: [{ kind: 'exact', answer: '16-2√3' }],
          hint: 'The height from A lands outside the triangle, on BC extended beyond C.', solution: ['Draw AH ⊥ BC extended. ∠ACH = 30°, so AH = 2 and CH = 2√3.', 'tan B = [[f:AH/BH]] = [[f:1/8]], so BH = 16.', 'BC = BH − CH = <b>16 − 2√3</b>.'] },
        { id: '1d', level: 2, type: 'blanks', prompt: 'In triangle ABC, AB = √5, tan B = [[f:1/2]] and ∠C = 45°. Find the exact perimeter.', template: '{0}', blanks: [{ kind: 'exact', answer: '3+√5+√2' }],
          hint: 'Height AH: tan B = [[f:1/2]] in a 1–2–√5 triangle.', solution: ['AH = 1, BH = 2; ∠C = 45° gives HC = 1 and AC = √2.', 'Perimeter = √5 + 3 + √2 = <b>3 + √5 + √2</b>.'] },
        { id: '1e', level: 3, type: 'blanks', prompt: 'In triangle ABC, ∠ACB = 60°, ∠B = 45° and AB = √6. CE bisects ∠ACB and meets AB at E. Find CE.', template: 'CE = {0}', blanks: [{ answer: 2 }],
          hint: 'Find BC with the height from A. Then look at triangle CEB: its angles are 30°, 45° and 105°. Drop a height from E.', solution: ['Height AH: AH = BH = √6 × [[f:√2/2]] = √3, HC = 1, so BC = √3 + 1.', 'Drop EK ⊥ BC with EK = <i>h</i>: BK = <i>h</i> (45°) and CK = √3<i>h</i> (30°).', '<i>h</i>(1 + √3) = √3 + 1 → <i>h</i> = 1, so CE = 2<i>h</i> = <b>2</b>.'] },
      ],
    },
    {
      title: 'Quadrilaterals', icon: '◇', idea: 'Use the shape\'s own properties',
      master: {
        prompt: 'Rhombus ABCD has side 5 and tan ∠ABC = [[f:3/4]]. E is on AB with AE : EB = 2 : 3. Find sin ∠AED.',
        art: () => geo({ P: { B: [0, 0], C: [5, 0], A: [4, 3], D: [9, 3], E: [2.4, 1.8], F: [10, 3], G: [10, 0] }, segs: 'AB BC CD DA DE', hide: 'FG', lab: { E: 'nw' }, scale: 30, label: 'Rhombus ABCD with E on AB and DE drawn' }),
        try: { ask: 'Have a go first. Give the exact value.', template: '{0}', blanks: [{ kind: 'exact', answer: '√5/5' }], hint: 'Put B at the origin with BC along the axis: A(4, 3). Where are E and D?' },
        steps: [
          { why: 'tan ∠ABC = [[f:3/4]] with AB = 5 gives A(4, 3), C(5, 0), D(9, 3). AE : EB = 2 : 3:', text: 'AE = 2, so E = [[f:3/5]] of the way from B to A: E(2.4, 1.8).' },
          { why: 'Height from D to line AB: area of rhombus = 5 × 3 = 15 = AB × (height):', text: 'The height from D to AB is 3.' },
          { why: 'DE = √(6.6² + 1.2²) = √45 = 3√5.', text: 'sin ∠AED = [[f:3/3√5]] = <b>[[f:√5/5]]</b>.' },
        ],
        tip: 'Use a right angle if there is one; if not, draw one. In a rhombus, parallelogram or rectangle, equal sides and parallel lines give you the lengths you need.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Rectangle ABCD has AB = 8 and BC = 12 (B and C at the bottom). E and F divide BC into three equal parts, E nearer B. AF and DE meet at G. Find tan ∠GCF.', template: '{0}', blanks: [{ answer: '1/3' }],
          hint: 'By symmetry, G is above the middle of BC. AG : GF = AD : EF.', solution: ['Triangle GAD ∼ triangle GFE with AD : FE = 12 : 4 = 3 : 1, so G is [[f:1/4]] of the way up from BC: height 2.', 'G is above the midpoint of BC, 6 from C.', 'tan ∠GCF = [[f:2/6]] = <b>[[f:1/3]]</b>.'] },
        { id: '2b', level: 3, type: 'mcq', prompt: 'Quadrilateral ABCD has perpendicular diagonals, ∠ACD = 60° and ∠ABD = 45°. The distance from A to CD is 12 and the distance from D to AB is 8. Find its area.', options: ['32√6', '12√6', '24√6', '40√6'], answer: 0,
          hint: 'The distance from A to CD is AC sin 60°. The distance from D to AB is BD sin 45°.', solution: ['AC = [[f:12/sin 60°]] = 8√3 and BD = [[f:8/sin 45°]] = 8√2.', 'Area = [[f:1/2]] × AC × BD = [[f:1/2]] × 8√3 × 8√2 = <b>32√6</b>.'] },
      ],
    },
    {
      title: 'Circles', icon: '◯', idea: 'Move the angle to a better place',
      master: {
        prompt: 'AB is a diameter of a circle. Chord CD ⊥ AB at E, and F is a point on arc AC. If tan ∠AFD = 2, find [[f:CD/AB]].',
        art: () => { const O = [0, 0], A = [-5, 0], B = [5, 0], D = [3, -4], C = [3, 4], F = onCircle(O, 5, 140); return geo({ P: { O, A, B, C, D, E: [3, 0], F }, circles: [{ c: 'O', r: 5 }], segs: 'AB CD AF FD AD BD', dash: 'BD', right: ['BED'], lab: { E: 'ne', O: 's' }, scale: 26, label: 'Circle with diameter AB, chord CD perpendicular to AB at E, and F on the upper arc' }); },
        try: { ask: 'Have a go first.', template: '[[f:CD/AB]] = {0}', blanks: [{ answer: 0.8 }], hint: 'Join BD. ∠AFD = ∠ABD (same arc AD), and ∠ADB = 90°.' },
        steps: [
          { why: 'Join BD. ∠AFD = ∠ABD (same arc AD) and ∠ADB = 90° (semicircle).', text: 'tan ∠ABD = [[f:AD/BD]] = 2. Let BD = 1, AD = 2, so AB = √5.' },
          { why: 'DE is the height of right-angled triangle ADB:', text: 'DE = [[f:AD × BD/AB]] = [[f:2/√5]], and CD = 2DE = [[f:4/√5]] (the diameter bisects the chord).' },
          { why: 'Divide:', text: '[[f:CD/AB]] = [[f:4/5]] = <b>0.8</b>.' },
        ],
        tip: 'Three moves: angles on the same arc are equal; the angle in a semicircle is 90°; a radius to a tangent is 90°. Each one hands you a right-angled triangle.',
      },
      practice: [
        { id: '3a', level: 2, type: 'mcq', prompt: 'AB is the diameter of a semicircle. Chords AD and BC meet at P, ∠DPB = 60°, and D is the midpoint of arc BC. Find sin ∠ADC.', options: ['[[f:1/2]]', '[[f:1/3]]', '[[f:√3/3]]', '[[f:√2/2]]'], answer: 0,
          hint: '∠ADB = 90°, so ∠PBD = 30°. What does that tell you about the arcs CD and DB?', solution: ['∠CBD = 30°, so arc CD = 60°, and arc DB = 60° too (D is the midpoint).', 'Arc AC = 180° − 120° = 60°, so ∠ADC = 30°.', 'sin ∠ADC = <b>[[f:1/2]]</b>.'] },
        { id: '3b', level: 2, type: 'mcq', prompt: 'Rectangle ABCD has AB = 3 (upright) and BC = 2 (along the bottom). A semicircle on diameter BC is drawn inside it, and a tangent from A touches the semicircle at E. Find sin ∠CBE.', options: ['[[f:√10/10]]', '[[f:√6/3]]', '[[f:2/3]]', '[[f:1/3]]'], answer: 0,
          hint: 'AB is also a tangent (at B), so AE = AB = 3. Let O be the centre: OA bisects ∠BOE.', solution: ['∠ABO = 90°, so tan ∠AOB = [[f:3/1]] = 3, and ∠BOE = 2∠AOB.', '∠CBE = [[f:1/2]] ∠COE = [[f:1/2]](180° − 2∠AOB) = 90° − ∠AOB, so tan ∠CBE = [[f:1/3]].', 'sin ∠CBE = [[f:1/√10]] = <b>[[f:√10/10]]</b>.'] },
        { id: '3c', level: 3, type: 'blanks', prompt: 'B and C divide segment AD into three equal parts, and P is a point on the circle with diameter BC (not B or C). Find tan ∠APB × tan ∠CPD.', template: '{0}', blanks: [{ answer: '1/4' }],
          hint: '∠BPC = 90°. Through A, draw AM ∥ PC to meet PB extended at M.', solution: ['AB = BC and AM ∥ PC, so triangle ABM ≅ triangle CBP: AM = PC, BM = PB and ∠AMP = 90°.', 'tan ∠APB = [[f:AM/PM]] = [[f:PC/2PB]]. In the same way (DN ∥ PB meeting PC extended at N), tan ∠CPD = [[f:PB/2PC]].', 'Product = [[f:PC/2PB]] × [[f:PB/2PC]] = <b>[[f:1/4]]</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'Daniel\'s dad uses a scissor jack to change a flat tyre. Its frame is a rhombus ABCD with sides 20 cm; A is on the ground and C pushes up the car, so AC is upright. As he turns the handle, ∠ADC opens from 20° to 160°. By how many centimetres does C rise? Give your answer to the nearest cm.', template: '{0} cm', blanks: [{ answer: 32 }],
      hint: 'AC = 2 × 20 × sin([[f:∠ADC/2]]).', solution: ['At 20°: AC = 40 sin 10° ≈ 6.9 cm.', 'At 160°: AC = 40 sin 80° ≈ 39.4 cm.', 'Rise ≈ 39.4 − 6.9 ≈ <b>32 cm</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'In triangle ABC, ∠C = 120°. Arjun draws the height from A and puts its foot between B and C. What is wrong?', options: ['Because ∠C is obtuse, the height from A meets BC extended beyond C, outside the triangle.', 'Nothing is wrong.', 'Heights must be drawn from B.', 'The height should be drawn to AC instead.'], answer: 0,
      hint: 'Sketch a triangle with a wide angle at C, then drop the height from A.', solution: ['The height from A to line BC lands beyond C when ∠C is obtuse, so its foot is outside BC. Then ∠ACH = 180° − 120° = 60°. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'compare', type: 'mcq', prompt: 'The Green Club measures a triangular bed in three ways: ½ × 6 × 8 × sin 40°, ½ × 8 × 7.2 × sin C₂ and ½ × 6 × 7.2 × sin C₃, using their own measured angles. They get 15.4 m², 15.4 m² and 15.1 m². What is the best conclusion?', options: ['All three methods are correct; small differences come from measuring and rounding, so they should report about 15 m².', 'The third method is wrong.', 'The area formula only works for one pair of sides.', 'They should report 15.4 m² because two answers agree.'], answer: 0,
      hint: 'Do the formulas differ, or do the measurements?', solution: ['Any two sides and the angle between them give the same area in theory. The spread shows measurement error. <b>The first option</b>.'] },
    { id: 'b', level: 3, exam: true, type: 'blanks', prompt: 'In triangle ABC, AB = AC. A circle passes through A and B and touches line AC at A. D is the midpoint of BC, and AD meets the circle again at E. Given AD = 4 and cos C = [[f:√3/3]], find the radius of the circle.', template: '{0}', blanks: [{ kind: 'exact', answer: '3√3/2' }],
      hint: 'AD ⊥ BC. Use cos C to find AC and BD. Then the tangent–chord angle gives ∠ABE = ∠BAE, so AE = BE.', solution: ['AD ⊥ BC. tan C = √2 (from cos C = [[f:√3/3]]), so BD = DC = [[f:4/√2]] = 2√2 and AB = AC = √(16 + 8) = 2√6.', 'Tangent–chord angle: ∠ABE = ∠CAE = ∠BAE, so EA = EB = <i>t</i>. In triangle BDE: <i>t</i>² = (4 − <i>t</i>)² + 8 → <i>t</i> = 3.', 'E is the midpoint of arc AB, so the radius OE is the perpendicular bisector of AB, meeting it at M with AM = √6 and EM = √(9 − 6) = √3.', 'In triangle OAM: R² = 6 + (R − √3)² → 2√3 R = 9 → <b>R = [[f:3√3/2]]</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics (Sec 3–4): trigonometry in non-right-angled triangles, area = ½<i>ab</i> sin C, and sine of obtuse angles. Pupils here solve triangles by dropping heights; the sine and cosine rules follow in the investigation "The Secret in the Sine".<br><b>Common mistakes.</b> Putting the foot of a height inside the triangle when the angle is obtuse; forgetting the second triangle when two sides and a non-included angle are given; using a measured angle as exact.<br><b>Tip.</b> Before drawing a height, ask which given angles it keeps whole. <b>21st Century Competencies.</b> Pupils find a classmate\'s misplaced height (critical thinking) and interpret three slightly different measured areas (critical thinking, collaboration). In the story the club shares spare compost with the kindergarten next door (care).',
};

export default { s3t19 };
