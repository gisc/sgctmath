// S2 Chapter 7 · Quadrilaterals — topics 18 (the midpoint theorem) and 19 (special quadrilaterals). Original content, Singapore context.
import { frac } from '../../format.js';
import { INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const box = (w, h, inner, label, maxw = 460) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${maxw}px;width:100%;height:auto;display:block">${inner}</svg>`;
const r2 = v => Math.round(v * 100) / 100;
const dot = (x, y, l, dx = 0, dy = -10, c = INK) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>` + T(x + dx, y + dy, l, { size: 14 });

// Hook (s2t18): pond between A and B; Chloe stands at C (x = cx), marks midpoints D, E of CA, CB.
function pond(cx) {
  const A = [70, 220], B = [450, 220], C = [cx, 40], D = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], E = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
  let g = `<ellipse cx="260" cy="226" rx="170" ry="26" fill="#9fd8f5" opacity="0.8"/>`;
  g += `<path d="M${A} L${C} L${B}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="6 5"/>`;
  g += `<path d="M${A} L${B}" stroke="#3a7bd5" stroke-width="3"/><path d="M${D} L${E}" stroke="#d6453a" stroke-width="4"/>`;
  g += dot(...A, 'A', -14, 4) + dot(...B, 'B', 14, 4) + dot(...C, 'C (Chloe)', 0, -10) + dot(...D, 'D', -14, 0, '#d6453a') + dot(...E, 'E', 14, 0, '#d6453a');
  return box(520, 260, g, 'A pond between A and B; from point C, the midpoints D and E of CA and CB are joined', 480);
}

// Hook (s2t19): a frame with sides 40 and 30 leaning at angle th.
function frame(th) {
  const r = th * Math.PI / 180, s = 5, a = 40 * s, b = 30 * s, x0 = 40, y0 = 190;
  const A = [x0, y0], B = [x0 + a, y0], D = [x0 + b * Math.cos(r), y0 - b * Math.sin(r)], C = [B[0] + b * Math.cos(r), y0 - b * Math.sin(r)];
  const f = p => p.map(v => v.toFixed(1)).join(',');
  let g = `<path d="M${f(A)} L${f(B)} L${f(C)} L${f(D)} Z" fill="#ffe2a8" stroke="#a0522d" stroke-width="6" stroke-linejoin="round"/>`;
  g += `<path d="M${f(A)} L${f(C)} M${f(B)} L${f(D)}" stroke="#3a7bd5" stroke-width="2" stroke-dasharray="6 4"/>`;
  return box(400, 210, g, `A frame with sides 40 and 30 at an angle of ${th} degrees, with its diagonals`, 380);
}

const s2t18 = {
  id: 's2t18',
  title: 'The Midpoint Theorem',
  beyond: 'Beyond Sec 2',
  intro: 'The segment joining the midpoints of two sides of a triangle is called a <b>midline</b>. The <b>midpoint theorem</b> says it is parallel to the third side and half as long. A midline is often hidden: when you see one midpoint, look for (or make) a second.',
  skills: ['Use the midline', 'Make a midline'],
  hook: {
    kicker: 'Start here',
    title: 'Across the pond',
    story: 'The eco-club wants to know how wide the pond in the school garden is, from post A to post B, to order a footbridge. Nobody can walk across it. Chloe stands at a point C away from the pond, marks D halfway along CA and E halfway along CB, and measures DE = 9.5 m.',
    talk: [
      { who: 'chloe', mood: 'happy', text: 'DE is 9.5 m. I think AB is double that.' },
      { who: 'arjun', mood: 'think', text: 'Does it matter where you stand? What if you stood further to the left?' },
      { who: 'aisyah', mood: 'think', text: 'And why exactly double? Why not some other number?' },
    ],
    try: {
      ask: 'How wide is the pond, AB?',
      template: '{0} m', blanks: [{ answer: 19 }],
      nudge: () => 'CD : CA = CE : CB = 1 : 2, so triangle CDE is triangle CAB shrunk to half size.',
    },
    explorer: {
      title: 'Move Chloe',
      intro: 'Slide Chloe\'s position C. The red midline DE keeps the same length and stays parallel to AB.',
      slider: { min: 60, max: 460, step: 20, value: 160, label: 'Position of C' },
      view: cx => ({ svg: pond(cx), readout: 'DE = ' + F(1, 2) + ' AB, and DE ∥ AB, wherever C is.', note: cx >= 440 ? 'Even with C almost above B, the midline is still half of AB.' : '' }),
    },
    after: '△CDE and △CAB have the same angle at C, and CD : CA = CE : CB = 1 : 2, so they are similar with ratio 1 : 2. Hence DE ∥ AB and DE = ' + F(1, 2) + 'AB. The pond is <b>19 m</b> wide.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'D and E are the midpoints of AB and AC in △ABC, and BC = 14 cm. Which is true?', options: ['DE ∥ BC and DE = 7 cm', 'DE ⊥ BC and DE = 7 cm', 'DE ∥ BC and DE = 14 cm', 'DE = 7 cm, but it need not be parallel to BC'], answer: 0,
      hint: 'The midpoint theorem gives two facts.', solution: ['The midline is <b>parallel</b> to the third side and <b>half</b> its length: DE ∥ BC and DE = 7 cm.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: '19 m. The footbridge order can go in today.' },
      { who: 'arjun', mood: 'happy', text: 'And I can stand anywhere. Nice.' },
      { who: 'leo', mood: 'teach', text: 'Remember: midpoints come in pairs. If a problem gives one midpoint, hunt for a second to make a midline.' },
    ],
  },
  types: [
    {
      title: 'Use the midline', icon: '📏', idea: 'Two midpoints: half and parallel',
      master: {
        prompt: 'In △ABC, G is the midpoint of BC. AF bisects ∠BAC, BF ⊥ AF at F, and BF extended meets AC at D. AB = 6, BC = 9 and FG = 2. Find the perimeter of △ABC.',
        try: { template: '{0}', blanks: [{ answer: 25 }], hint: 'In △ABD, AF is both an angle bisector and a height, so △ABD is isosceles.' },
        steps: [
          { why: 'AF bisects ∠BAD and AF ⊥ BD.', text: '△ABF ≅ △ADF (ASA), so AD = AB = 6 and F is the midpoint of BD.' },
          { why: 'F and G are midpoints of BD and BC: FG is a midline of △BCD.', text: 'CD = 2FG = 4.' },
          { why: 'Add up.', text: 'AC = 6 + 4 = 10, so the perimeter is 6 + 9 + 10 = <b>25</b>.' },
        ],
        tip: 'An angle bisector that is also a perpendicular makes an isosceles triangle, and gives you a midpoint for free.',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'In △ABC, D and E are the midpoints of AB and AC, and BC = 16. What is DE?', options: ['4', '8', '16', '32'], answer: 1,
          hint: 'Half the third side.', solution: ['DE = ' + F(1, 2) + ' × 16 = <b>8</b>.'] },
        { id: '1b', level: 2, type: 'mcq', prompt: 'In △ABC, D and E are the midpoints of BC and AC. BF bisects ∠ABC and meets DE at F. BC = 6 and BA = 8. What is EF?', options: ['3', '4', '1', '1.5'], answer: 2,
          hint: 'DE ∥ AB, so ∠DFB = ∠FBA = ∠FBD.', solution: ['△DBF is isosceles: DF = DB = 3.', 'DE = ' + F(1, 2) + 'AB = 4, so EF = 4 − 3 = <b>1</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'In △ABC, D and E are the midpoints of AB and AC. F is on DE with AF ⊥ BF. AB = 12 and BC = 18. Find EF.', template: 'EF = {0}', blanks: [{ answer: 3 }],
          hint: 'In right △AFB, D is the midpoint of the hypotenuse, so DF = DA = DB.', solution: ['DF = ' + F(1, 2) + 'AB = 6 and DE = ' + F(1, 2) + 'BC = 9.', 'EF = 9 − 6 = <b>3</b>.'] },
        { id: '1d', level: 2, type: 'mcq', prompt: 'The eco-garden has a plot shaped like an isosceles trapezium with diagonals of 10 m. A fence joins the midpoints of its four sides. How long is the fence?', options: ['40 m', '30 m', '20 m', '10 m'], answer: 2,
          hint: 'Each side of the inner quadrilateral is a midline: half of a diagonal.', solution: ['Two sides are half of one diagonal, two are half of the other: 4 × 5 = <b>20 m</b>.'] },
      ],
    },
    {
      title: 'Make a midline', icon: '🛠️', idea: 'Extend to make an isosceles triangle',
      master: {
        prompt: 'In △ABC, AD is a median, AE bisects ∠BAC, and CF ⊥ AE at F. AB = 10 and AC = 4. Find DF.',
        try: { template: 'DF = {0}', blanks: [{ answer: 3 }], hint: 'Extend CF to meet AB at G.' },
        steps: [
          { why: 'AF bisects ∠GAC and AF ⊥ CG.', text: '△AGF ≅ △ACF, so AG = AC = 4 and F is the midpoint of CG.' },
          { why: 'D and F are midpoints of CB and CG: DF is a midline of △CBG.', text: 'DF = ' + F(1, 2) + 'BG = ' + F(1, 2) + '(10 − 4) = <b>3</b>.' },
        ],
        tip: 'A perpendicular to an angle bisector: extend it to meet the other arm. You get an isosceles triangle, a new midpoint, and a midline.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'In △ABC, BD bisects ∠ABC and CD ⊥ BD at D (D lies outside the triangle, beyond AC). E is the midpoint of AC, DE = 2 and BC = 10. Find AB.', template: 'AB = {0}', blanks: [{ answer: 6 }],
          hint: 'Extend CD to meet BA extended at G. Then BG = BC.', solution: ['BG = BC = 10 and D is the midpoint of CG.', 'DE is a midline of △CAG: AG = 2DE = 4.', 'AB = BG − AG = <b>6</b>.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'In △ABC, ∠BAD = ∠CAD, BE = CE (E on BC) and AD ⊥ BD. DE = ' + F(3, 2) + ' and AB = 4. What is AC?', options: ['10', '11', '12', '7'], answer: 3,
          hint: 'Extend BD to meet AC at G.', solution: ['AG = AB = 4 and D is the midpoint of BG.', 'DE is a midline of △BCG: GC = 3. So AC = 4 + 3 = <b>7</b>.'] },
        { id: '2c', level: 3, type: 'mcq', prompt: 'In △ABC, BD and CE are angle bisectors. AM ⊥ BD at M and AN ⊥ CE at N. AB = 10, AC = 12 and BC = 16. What is MN?', options: ['15', '9', '6', '3'], answer: 3,
          hint: 'Extend AM and AN to meet BC at P and Q.', solution: ['BP = BA = 10 with M the midpoint of AP; CQ = CA = 12 with N the midpoint of AQ.', 'PQ = 10 + 12 − 16 = 6, and MN = ' + F(1, 2) + 'PQ = <b>3</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'D, E, F are the midpoints of the sides CB, AB, CA of △ABC, and ∠A = 70°. What is ∠EDF?', options: ['20°', '40°', '70°', '110°'], answer: 2,
      hint: 'AEDF is a parallelogram.', solution: ['DE ∥ CA and DF ∥ AB, so AEDF is a parallelogram and ∠EDF = ∠A = <b>70°</b>.'] },
    { id: 'b', level: 2, type: 'mcq', prompt: 'In △ABC, D and E are the midpoints of AB and AC. BF bisects ∠ABC and meets DE at F. AB = 10 and EF = 1. What is BC?', options: ['10', '11', '12', '14'], answer: 2,
      hint: 'DF = DB, as in 1b.', solution: ['DF = DB = 5, so DE = 6 and BC = 2DE = <b>12</b>.'] },
    { id: 'c', level: 3, type: 'blanks', prompt: '△ABC is equilateral with side 4. D is the midpoint of BC. E is on CA extended beyond A, with AE = CD. ED meets AB at F. Find DF.', template: 'DF = {0}', blanks: [{ kind: 'exact', answer: 'sqrt7' }],
      hint: 'Through D draw DG ∥ AB, meeting AC at its midpoint G. Then AF is a midline of △EDG.', solution: ['DG ∥ AB with G the midpoint of AC, so AG = 2 = AE: A is the midpoint of EG, and F is the midpoint of ED.', 'In △EDC: EC = 6, DC = 2, ∠C = 60°. ED<sup>2</sup> = 36 + 4 − 2 × 6 × 2 × ' + F(1, 2) + ' = 28 (drop a perpendicular from D if you have not met the cosine rule).', 'DF = ' + F(1, 2) + '√28 = <b>√7</b>.'] },
    { id: 'w1', level: 1, think: 'error', type: 'blanks', prompt: 'In △ABC, AB = 8, BC = 12 and AC = 10. D and E are the midpoints of AB and AC. Wei Ming says DE = 4, "half of AB". Find DE correctly.', template: 'DE = {0}', blanks: [{ answer: 6 }],
      hint: 'Which side does DE not touch?', solution: ['DE joins midpoints of AB and AC, so it is half the <b>third</b> side, BC: DE = <b>6</b>.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'A playground A-frame swing has two legs meeting at the top. A crossbar joins the midpoints of the two legs and is 0.9 m long. How far apart are the feet of the legs?', template: '{0} m', blanks: [{ answer: 1.8 }],
      hint: 'The crossbar is a midline.', solution: ['Feet apart = 2 × 0.9 = <b>1.8 m</b>. Builders use this to check that a frame is symmetric and level.'] },
    { id: 'd', level: 2, exam: true, type: 'mcq', prompt: 'In quadrilateral ABCD, P is the midpoint of diagonal BD, and E, F are the midpoints of AB and CD. AD = BC and ∠EPF = 120°. What is ∠PEF?', options: ['30°', '40°', '50°', '60°'], answer: 0,
      hint: 'PE and PF are midlines of △ABD and △BCD.', solution: ['PE = ' + F(1, 2) + 'AD and PF = ' + F(1, 2) + 'BC, so PE = PF.', '∠PEF = (180° − 120°) ÷ 2 = <b>30°</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> The midpoint theorem is not in the O-level syllabus (it follows from similar triangles, which Sec 2 does meet), so this page is tagged Beyond Sec 2.<br><b>Common mistakes.</b> Halving the wrong side; missing the isosceles triangle hidden by an angle bisector and a perpendicular.<br><b>How this page works.</b> The opening puzzle (measuring a pond nobody can cross) is tried first, then explored by moving the observer. First attempts are not scored.<br><b>21st Century Competencies.</b> Real-world problem solving for the school garden, and critical thinking (spotting which side a midline halves).',
};

const s2t19 = {
  id: 's2t19',
  title: 'Special Quadrilaterals',
  beyond: 'Sec 2 enrichment',
  intro: 'Parallelograms, rectangles, rhombuses and squares each have <b>properties</b> (what is true once you know the shape) and <b>tests</b> (what you need to check to prove the shape). For example, a rectangle has equal diagonals; and a parallelogram with equal diagonals must be a rectangle. Diagonals are often the quickest test.',
  skills: ['Use the properties', 'Test the shape', 'Squares and midpoints'],
  hook: {
    kicker: 'Start here',
    title: 'Is the frame square-cornered?',
    story: 'For the class photo board, Arjun nails four strips of wood into a frame: two 40 cm strips opposite each other and two 30 cm strips opposite each other. The frame wobbles. He needs it to have right-angled corners before he glues it.',
    talk: [
      { who: 'arjun', mood: 'think', text: 'Opposite sides are equal, so it\'s a parallelogram. But it can still lean.' },
      { who: 'weiming', mood: 'think', text: 'My protractor is too small to measure the corners accurately.' },
      { who: 'chloe', mood: 'happy', text: 'Use a measuring tape on the diagonals?' },
    ],
    try: {
      ask: 'What should each diagonal measure when the corners are right angles?',
      template: '{0} cm', blanks: [{ answer: 50 }],
      nudge: () => 'At a right-angled corner, the diagonal is the hypotenuse of a 30-by-40 right triangle.',
    },
    explorer: {
      title: 'Lean the frame',
      intro: 'Slide the corner angle. Watch the two diagonals.',
      slider: { min: 50, max: 130, step: 5, value: 70, label: 'Corner angle', unit: '°' },
      view: th => { const c = Math.cos(th * Math.PI / 180), d1 = Math.sqrt(1600 + 900 + 2400 * c), d2 = Math.sqrt(1600 + 900 - 2400 * c); return { svg: frame(th), readout: `Diagonals: <b>${r2(d1)} cm</b> and <b>${r2(d2)} cm</b>`, note: th === 90 ? 'Only at 90° are the diagonals equal: both 50 cm.' : '' }; },
    },
    after: 'In a parallelogram, the diagonals are equal exactly when it is a rectangle. Arjun adjusts the frame until both diagonals read <b>50 cm</b>, then glues it.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Which fact proves that a parallelogram is a rectangle?', options: ['Its diagonals are equal', 'Its diagonals bisect each other', 'Its opposite sides are equal', 'Its opposite angles are equal'], answer: 0,
      hint: 'The other three are true for every parallelogram.', solution: ['Every parallelogram has the other three properties. Only <b>equal diagonals</b> picks out the rectangles.'] },
    wrap: [
      { who: 'arjun', mood: 'happy', text: 'Both diagonals at 50 cm. Glued and square.' },
      { who: 'weiming', mood: 'happy', text: 'Carpenters must do this all the time.' },
      { who: 'leo', mood: 'teach', text: 'They do. A test must pick out exactly the shape you want: equal diagonals turn a parallelogram into a rectangle; perpendicular diagonals turn it into a rhombus.' },
    ],
  },
  types: [
    {
      title: 'Use the properties', icon: '🔷', idea: 'Know what each shape guarantees',
      master: {
        prompt: 'The diagonals of rhombus ABCD meet at O. Through C, CE is drawn parallel to BD with CE = ' + F(1, 2) + 'BD, and DE is joined. (1) Why is DOCE a rectangle? (2) The rhombus has area 48. Find the area of DOCE.',
        try: { template: 'Area = {0}', blanks: [{ answer: 24 }], hint: 'OD = ' + F(1, 2) + 'BD = CE and OD ∥ CE. What angle do a rhombus\'s diagonals make?' },
        steps: [
          { why: '(1) CE ∥ OD and CE = OD.', text: 'So DOCE is a parallelogram; and ∠DOC = 90° (rhombus diagonals are perpendicular), so it is a rectangle.' },
          { why: '(2) Rhombus area = ' + F(1, 2) + ' × AC × BD = 48.', text: 'So AC × BD = 96.' },
          { why: 'Rectangle area = OC × OD = ' + F('AC', 2) + ' × ' + F('BD', 2) + '.', text: F(96, 4) + ' = <b>24</b>.' },
        ],
        tip: 'Properties of the diagonals: parallelogram, they bisect each other; rectangle, also equal; rhombus, also perpendicular; square, all of these.',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'Which is NOT always true for a rhombus?', options: ['Its diagonals are equal', 'Its diagonals are perpendicular', 'All four sides are equal', 'Its diagonals bisect its angles'], answer: 0,
          hint: 'Picture a long, thin rhombus.', solution: ['A thin rhombus has one long and one short diagonal: <b>equal diagonals</b> is not always true.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'The diagonals of a rectangle are 10 cm long and meet at an angle of 60°. How long is the shorter side?', template: '{0} cm', blanks: [{ answer: 5 }],
          hint: 'The half-diagonals are 5 cm. Two of them and the shorter side form a triangle with a 60° angle between equal sides.', solution: ['That triangle is isosceles with a 60° angle, so it is equilateral: the shorter side is <b>5 cm</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'A rhombus has side 5 and one diagonal 6. Find its area.', template: '{0}', blanks: [{ answer: 24 }],
          hint: 'Half-diagonals and a side make a right triangle.', solution: ['Half of the other diagonal = √(25 − 9) = 4, so it is 8.', 'Area = ' + F(1, 2) + ' × 6 × 8 = <b>24</b>.'] },
      ],
    },
    {
      title: 'Test the shape', icon: '🔍', idea: 'Diagonals tell you the shape',
      master: {
        prompt: 'A quadrilateral\'s diagonals bisect each other, are equal, and are perpendicular. What shape is it?',
        try: { template: '{0}', blanks: [{ kind: 'text', answer: ['square', 'a square'] }], hint: 'Bisect each other: parallelogram. Then add each extra fact.' },
        steps: [
          { why: 'Diagonals bisect each other.', text: 'Parallelogram.' },
          { why: 'Equal diagonals.', text: 'Rectangle.' },
          { why: 'Perpendicular diagonals.', text: 'Rhombus. Both: a <b>square</b>.' },
        ],
        tip: 'Tests in order: first prove a parallelogram (opposite sides parallel or equal, or diagonals bisect each other). Then one right angle or equal diagonals gives a rectangle; equal adjacent sides or perpendicular diagonals gives a rhombus.',
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: 'A quadrilateral\'s diagonals bisect each other at right angles. What must it be?', options: ['A rhombus', 'A rectangle', 'A kite that is not a rhombus', 'A trapezium'], answer: 0,
          hint: 'Bisect each other gives a parallelogram first.', solution: ['A parallelogram with perpendicular diagonals is a <b>rhombus</b>.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'P, Q, R, S are the midpoints of the sides of a rectangle. What shape is PQRS?', options: ['A rhombus', 'A rectangle', 'A square', 'A trapezium'], answer: 0,
          hint: 'Each side of PQRS is half a diagonal of the rectangle.', solution: ['The rectangle\'s diagonals are equal, so all four sides of PQRS are equal: a <b>rhombus</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'A quadrilateral whose diagonals are perpendicular and equal is called "magic". Of the parallelogram, rectangle, rhombus and square, how many are always magic?', template: '{0}', blanks: [{ answer: 1 }],
          hint: 'Which have equal diagonals? Which have perpendicular ones?', solution: ['Rectangles have equal diagonals and rhombuses have perpendicular ones; only the <b>square</b> always has both: <b>1</b>.'] },
      ],
    },
    {
      title: 'Squares and midpoints', icon: '⬛', idea: 'Extend a median to double it',
      master: {
        prompt: 'Squares ABCD (side 6) and BEFG (side 2) sit side by side, with A, B, E on one line and G on BC. P is the midpoint of DF. Find the angle GPC, and the ratio PG : PC.',
        try: { template: '∠GPC = {0}°, PG : PC = {1} : 1', blanks: [{ answer: 90 }, { answer: 1 }], hint: 'Extend GP to meet DC at H. △PGF ≅ △PHD.' },
        steps: [
          { why: 'GF ∥ DC, so with P the midpoint of DF:', text: '△PGF ≅ △PHD, giving HD = GF = 2 and P the midpoint of GH.' },
          { why: 'CH = 6 − 2 = 4 = CG.', text: '△HCG is an isosceles right triangle.' },
          { why: 'CP is the median to its hypotenuse.', text: 'CP ⊥ GH and CP = PG: <b>∠GPC = 90°</b> and <b>PG : PC = 1 : 1</b>.' },
        ],
        tip: 'A midpoint on a segment between two parallel lines: extend through the midpoint to make congruent triangles. This "doubles the median".',
      },
      practice: [
        { id: '3a', level: 2, type: 'mcq', prompt: 'E moves along side AD of rectangle ABCD (not at A or D). Parallelogram BECF is drawn. How does the area of BECF compare with the rectangle?', options: ['Equal', 'Half', 'Double', 'It depends on where E is'], answer: 0,
          hint: '△BEC has base BC and height AB.', solution: ['Area BECF = 2 × △BEC = 2 × ' + F(1, 2) + ' × BC × AB = area of the rectangle: <b>equal</b>.'] },
        { id: '3b', level: 2, type: 'mcq', prompt: 'In the same setting, E is the midpoint of AD. What kind of parallelogram is BECF?', options: ['A rhombus', 'A rectangle', 'A square', 'None of these'], answer: 0,
          hint: 'Compare EB and EC.', solution: ['△ABE ≅ △DCE (SAS), so EB = EC: adjacent sides equal, a <b>rhombus</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A square has diagonal 6 cm. Find its area.', template: '{0} cm²', blanks: [{ answer: 18 }],
      hint: 'A square is a rhombus: area = ' + F(1, 2) + ' × product of diagonals.', solution: [F(1, 2) + ' × 6 × 6 = <b>18 cm²</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'Rectangle ABCD has AB = 6 and BC = 8. Find the distance from A to the diagonal BD.', template: '{0}', blanks: [{ answer: 4.8 }],
      hint: 'Area of △ABD two ways.', solution: ['BD = 10. ' + F(1, 2) + ' × 6 × 8 = ' + F(1, 2) + ' × 10 × <i>h</i>, so <i>h</i> = <b>4.8</b>.'] },
    { id: 'w1', level: 1, think: 'error', type: 'mcq', prompt: 'Aisyah says: "A quadrilateral with one pair of parallel sides and the other pair of sides equal must be a parallelogram." Which shape shows she is wrong?', options: ['An isosceles trapezium', 'A rhombus', 'A rectangle', 'A square'], answer: 0,
      hint: 'Look for a shape with one pair of parallel sides whose other two sides are equal but not parallel.', solution: ['An <b>isosceles trapezium</b> has one pair of parallel sides and equal legs, but its legs are not parallel. A single counter-example disproves a claim.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'In the D&T room, Wei Ming checks a door frame. Opposite sides are 200 cm and 90 cm, and both diagonals measure 219.3 cm. Should the corners be right angles? Type yes or no.', template: '{0}', blanks: [{ kind: 'text', answer: ['yes', 'y'] }],
      hint: 'Opposite sides equal gives a parallelogram. What should a rectangle\'s diagonal be?', solution: ['√(200<sup>2</sup> + 90<sup>2</sup>) = √48 100 ≈ 219.3 cm, and the diagonals are equal: <b>yes</b>, it is a rectangle.'] },
    { id: 'c', level: 3, exam: true, type: 'blanks', prompt: 'Rhombus ABCD has ∠ABC = 60° and side 4. Find the length of the longer diagonal.', template: '{0}', blanks: [{ kind: 'exact', answer: '4sqrt3' }],
      hint: 'The shorter diagonal makes two equilateral triangles.', solution: ['AC = 4 (△ABC is equilateral). Half of BD = √(16 − 4) = 2√3.', 'BD = <b>4√3</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Properties of special quadrilaterals are in the Sec 1–2 syllabus. Proving that a shape is a rectangle or rhombus from its diagonals, and the "doubling the median" construction, are Sec 2 enrichment.<br><b>Common mistakes.</b> Using a property as a test (e.g. "diagonals bisect each other, so it is a rectangle"); assuming a rhombus has equal diagonals.<br><b>How this page works.</b> The opening puzzle (getting a wobbly frame square) is tried first, then explored by leaning the frame. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (a counter-example to Aisyah\'s claim) and real D&T checks on frames.',
};

export default { s2t18, s2t19 };
