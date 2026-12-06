// S3 Chapter 8 · New-style questions — topic 21 (constructions). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo, gridGeo, meet } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r1 = v => Math.round(v * 10) / 10;

// Circumcentre of A, B, C.
function cc(A, B, C) {
  const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
  const s = P => P[0] * P[0] + P[1] * P[1];
  return [(s(A) * (B[1] - C[1]) + s(B) * (C[1] - A[1]) + s(C) * (A[1] - B[1])) / d, (s(A) * (C[0] - B[0]) + s(B) * (A[0] - C[0]) + s(C) * (B[0] - A[0])) / d];
}

const s3t21 = {
  id: 's3t21',
  title: 'Constructions',
  intro: 'A construction uses only a straightedge (no measuring) and a pair of compasses. The two key tools are the perpendicular bisector of a segment (every point on it is the same distance from both ends) and the angle bisector (every point on it is the same distance from both arms). On squared paper, the grid itself gives you parallel lines, right angles and midpoints, so a straightedge alone can do a lot.',
  skills: ['Straightedge only, on a grid', 'Compass constructions and what they guarantee', 'Centres of a triangle'],
  hook: {
    kicker: 'Start here',
    title: 'Where should the first-aid tent go?',
    story: 'At the Sec 3 CCA camp, there are three activity stations: abseiling at A, kayaking at B and the obstacle course at C. On the camp map (in units of 10 m), A is (0, 0), B is (8, 0) and C is (2, 6). Aisyah, the camp first-aider, wants her tent to be the same distance from all three stations.',
    talk: [
      { who: 'aisyah', mood: 'think', text: 'Points the same distance from A and B lie on the perpendicular bisector of AB.' },
      { who: 'arjun', mood: 'think', text: 'And points the same distance from A and C lie on the perpendicular bisector of AC. The tent goes where they cross.' },
      { who: 'chloe', mood: 'happy', text: 'That point is the centre of the circle through all three stations.' },
    ],
    try: { ask: 'Where should the tent go?', template: '{0}', blanks: [{ kind: 'pair', answer: [4, 2] }],
      nudge: v => 'The perpendicular bisector of AB is the line <i>x</i> = 4. The perpendicular bisector of AC passes through (1, 3) at right angles to AC.' },
    explorer: {
      title: 'Move the obstacle course',
      intro: 'C moves along the line <i>y</i> = 6. Watch where the tent (the circumcentre O) goes.',
      slider: { min: -3, max: 11, step: 0.5, value: 2, label: '<i>x</i>-coordinate of C', unit: '' },
      view: c => {
        const A = [0, 0], B = [8, 0], C = [c, 6], O = cc(A, B, C), r = Math.hypot(O[0], O[1]);
        const obtuse = c < 0 || c > 8;
        return {
          svg: geo({ P: { A, B, C, O }, circles: [{ c: 'O', r, dash: true }], segs: 'AB BC CA', dash: 'OA OB OC', lab: { O: 'e' }, scale: Math.min(18, 150 / r), maxw: 320, label: 'Triangle ABC with its circumcentre O and circumcircle' }),
          readout: `O = (4, ${r1(O[1])}) · distance to each station = ${r1(r * 10)} m`,
          note: obtuse ? 'The triangle has an obtuse angle, so O lies outside it.' : (Math.abs(O[1]) < 0.05 ? 'A right angle at C puts O on AB.' : 'An acute triangle has O inside it.'),
        };
      },
    },
    build: {
      head: 'Any two stations on the axis',
      intro: 'Stations are at (0, 0) and (<i>b</i>, 0). Type the equation of their perpendicular bisector.',
      rows: [{ label: '<i>x</i> = ', answer: 'b/2', show: 'b/2' }],
      after: 'Every point on <i>x</i> = [[f:b/2]] is the same distance from both stations.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'At another camp the stations are at (0, 0), (6, 0) and (0, 8), in units of 10 m. How far is the tent from each station?', template: '{0} m', blanks: [{ answer: 50 }],
      hint: 'The angle at (0, 0) is 90°, so the centre is the midpoint of the hypotenuse.', solution: ['The centre is (3, 4), the midpoint of the hypotenuse.', 'Distance = √(3² + 4²) = 5 units = <b>50 m</b>.'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: 'From (4, 2), every station is about 45 m away. I asked the instructors to check that the spot is flat and shaded before we pitched the tent.' },
      { who: 'leo', mood: 'teach', text: 'Same distance from two points: perpendicular bisector. Same distance from two lines: angle bisector. Most constructions are one of these.' },
    ],
  },
  types: [
    {
      title: 'Straightedge on a grid', icon: '▦', idea: 'Let the squares do the measuring',
      master: {
        prompt: 'On a grid of unit squares, B(0, 2) and C(5, 1) are grid points. Using only a straightedge, find the midpoint D of BC. What are its coordinates?',
        art: () => gridGeo(5, 3, { P: { B: [0, 2], C: [5, 1], M: [0, 1], N: [5, 2], D: [2.5, 1.5] }, segs: 'BC', dash: 'BM MC CN NB MN', lab: { D: 's', M: 'w', N: 'e' }, scale: 52, label: 'B and C on a grid with the rectangle BMCN; its diagonals cross at D' }),
        try: { ask: 'Have a go first.', template: 'D = {0}', blanks: [{ kind: 'pair', answer: [2.5, 1.5] }], hint: 'Make a rectangle with BC as a diagonal. Its diagonals bisect each other.' },
        steps: [
          { why: 'Use the grid points M(0, 1) and N(5, 2).', text: 'BMCN is a rectangle with BC as one diagonal.' },
          { why: 'Draw the other diagonal MN.', text: 'The diagonals of a rectangle bisect each other, so they cross at the midpoint of BC.' },
          { why: 'Read it off:', text: 'D = <b>(2.5, 1.5)</b>.' },
        ],
        tip: 'On a grid, rectangles and parallelograms through grid points give midpoints; moving "2 across, 1 up" versus "1 across, 2 down" gives a right angle.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'A(1, 5), B(0, 2) and C(5, 1) are grid points. The centroid G is where the medians of triangle ABC meet, two-thirds of the way down each median. Find G.', template: 'G = {0}', blanks: [{ kind: 'pair', answer: ['2', '8/3'] }],
          hint: 'G is the average of the three corners.', solution: ['G = ([[f:1 + 0 + 5/3]], [[f:5 + 2 + 1/3]]) = <b>(2, [[f:8/3]])</b>.', 'With a straightedge: find two midpoints with rectangles, draw two medians, and they cross at G.'] },
        { id: '1b', level: 2, type: 'mcq', prompt: 'A(1, 0), B(3, 3) and C(4, 0) are grid points. To draw the height from C to AB, Daniel joins C to the grid point P(1, 2). Does CP meet AB at right angles?', options: ['Yes: CP goes 3 left and 2 up, AB goes 2 right and 3 up, so they are perpendicular.', 'No: CP and AB are parallel.', 'No: only a compass can make a right angle.', 'Only if P is the midpoint of AB.'], answer: 0,
          hint: 'Compare the steps along each line, or check the gradients: −[[f:2/3]] and [[f:3/2]].', solution: ['Gradients −[[f:2/3]] and [[f:3/2]] multiply to −1, so <b>yes</b>, CP ⊥ AB.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'B(0, 0), C(6, 0) and A(3, 4) are grid points. Point O inside triangle ABC is the same distance from all three sides. Find OA.', template: 'OA = {0}', blanks: [{ answer: 2.5 }],
          hint: 'O is the incentre. By symmetry it is on the line <i>x</i> = 3; its distance to BC is the inradius <i>r</i> = [[f:area/half the perimeter]].', solution: ['AB = AC = 5 and BC = 6, so the area is 12 and half the perimeter is 8: <i>r</i> = 1.5.', 'O = (3, 1.5), so OA = 4 − 1.5 = <b>2.5</b>.'] },
      ],
    },
    {
      title: 'What a construction guarantees', icon: '✏', idea: 'Read the marks as facts',
      master: {
        prompt: 'In triangle ABC, BC > AC > AB. An arc with centre A and radius AB meets BC at D. Then the perpendicular bisector of DC meets AC at E and BC at F. If BD = 6, DF = 4 and the perimeter of triangle ADE is 15, find the perimeter of triangle ABC.',
        art: () => { const B = [0, 0], C = [14, 0], A = [3, 5], D = [6, 0], F = [10, 0], E = meet(A, C, F, [10, 5]); return geo({ P: { A, B, C, D, E, F }, segs: 'AB BC CA AD DE', dash: 'EF', right: ['EFC'], lab: { E: 'ne', F: 's', D: 's' }, scale: 22, label: 'Triangle ABC with D on BC, E on AC and the perpendicular bisector EF of DC' }); },
        try: { ask: 'Have a go first.', template: '{0}', blanks: [{ answer: 29 }], hint: 'What does the arc tell you about AD? What does the perpendicular bisector tell you about ED?' },
        steps: [
          { why: 'The arc has radius AB, so AD = AB. E is on the perpendicular bisector of DC, so ED = EC.', text: 'Perimeter of ADE = AD + DE + EA = AB + EC + EA = AB + AC = 15.' },
          { why: 'F is the midpoint of DC:', text: 'DC = 2 × 4 = 8, so BC = 6 + 8 = 14.' },
          { why: 'Add:', text: 'Perimeter of ABC = 15 + 14 = <b>29</b>.' },
        ],
        tip: 'Every compass mark is a fact: equal radii mean equal lengths, and a perpendicular bisector means "same distance from both ends".',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: '∠MON = 100° and A is on OM. An arc with centre O and radius OA meets ON at B. Arcs with centres A and B and radius AB meet at C, on the far side of AB from O. Find ∠OAC.', template: '∠OAC = {0}°', blanks: [{ answer: 100 }],
          hint: 'Triangle OAB is isosceles and triangle ABC is equilateral.', solution: ['∠OAB = [[f:180° − 100°/2]] = 40°, and ∠BAC = 60°.', '∠OAC = 40° + 60° = <b>100°</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Chloe constructs quadrilateral ABCD with CD ∥ AB and CD = [[f:1/2]]AB. Its diagonals meet at O. Find the ratio of the area of triangle AOB to the area of triangle COD.', template: '{0} : 1', blanks: [{ answer: 4 }],
          hint: 'Triangles AOB and COD are similar. What is the scale factor?', solution: ['AB ∥ CD, so triangle AOB ∼ triangle COD with scale factor 2.', 'Area ratio = 2² : 1 = <b>4 : 1</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'A circle has centre O and radius 3, and P is outside it with PO = 7. A line through P meets the circle at M and N (M nearer P) with PM = MN. Find PM exactly.', template: 'PM = {0}', blanks: [{ kind: 'exact', answer: '2√5' }],
          hint: 'Draw the tangent PT: PT² = PO² − 3² = 40. Also PM × PN = PT² (both are similar-triangle results).', solution: ['PM × PN = PT² = 49 − 9 = 40.', 'PN = 2PM, so 2PM² = 40 and PM = √20 = <b>2√5</b>.', 'To construct it: M is the midpoint of PN, so N is on the circle and also on the circle that is the original one enlarged by 2 from P. That second circle has centre on PO, twice as far from P, and radius 6.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which point is the same distance from all three corners of a triangle?', options: ['Where the perpendicular bisectors of the sides meet (the circumcentre).', 'Where the angle bisectors meet.', 'Where the medians meet.', 'The midpoint of the longest side, always.'], answer: 0,
      hint: 'Same distance from two points means on their perpendicular bisector.', solution: ['<b>The circumcentre</b>. The angle bisectors meet at the point that is the same distance from the three <i>sides</i>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'Arjun bisects an angle: he draws an arc from the vertex, then draws arcs from the two crossing points, but he changes the compass width between those two arcs. What goes wrong?', options: ['The two arcs need the same radius; otherwise their crossing point is not the same distance from both arms, so the line is not the bisector.', 'Nothing: any radius works.', 'He should have used a ruler to measure the angle.', 'The first arc must be bigger than the others.'], answer: 0,
      hint: 'The construction works because of congruent triangles (SSS). Which sides must be equal?', solution: ['The two triangles are congruent only if the second arcs are equal. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'explain', type: 'mcq', prompt: 'Which explanation best shows why a point P on the perpendicular bisector of AB is the same distance from A and B?', options: ['If M is the midpoint of AB, triangles PMA and PMB are congruent (SAS: MA = MB, right angles, PM shared), so PA = PB.', 'Because the line looks symmetrical.', 'Because P is above the midpoint.', 'Because perpendicular lines are always equal.'], answer: 0,
      hint: 'An explanation should name the triangles and the reason they are congruent.', solution: ['<b>The first option</b> gives a complete reason.'] },
    { id: 'b', level: 3, exam: true, type: 'blanks', prompt: 'On a grid, A(1, 5), B(0, 2) and C(5, 1). A circle passes through A, B and C. Find the coordinates of its centre.', template: '{0}', blanks: [{ kind: 'pair', answer: ['11/4', '11/4'] }],
      hint: 'The centre is the same distance from all three points: solve two equations like (<i>x</i> − 1)² + (<i>y</i> − 5)² = <i>x</i>² + (<i>y</i> − 2)².', solution: ['From A and B: −2<i>x</i> + 1 − 10<i>y</i> + 25 = −4<i>y</i> + 4, so <i>x</i> + 3<i>y</i> = 11.', 'From B and C: −4<i>y</i> + 4 = −10<i>x</i> + 25 − 2<i>y</i> + 1, so 5<i>x</i> − <i>y</i> = 11.', 'Then <i>y</i> = 5<i>x</i> − 11, so 16<i>x</i> = 44: <b>([[f:11/4]], [[f:11/4]])</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics: geometrical constructions with ruler and compasses (perpendicular bisector, angle bisector), symmetry properties and congruent triangles. Grid "straightedge only" tasks are a common new-style exam format.<br><b>Common mistakes.</b> Changing the compass width mid-construction; rubbing out construction arcs; mixing up the circumcentre (equal distances to corners) and incentre (equal distances to sides).<br><b>Tip.</b> Before drawing, say what the construction guarantees ("equal distances from…"). <b>21st Century Competencies.</b> Pupils find the flaw in a construction (critical thinking) and explain why a construction works (communication). In the story Aisyah volunteers as first-aider and checks the site with the instructors (care, responsibility).',
};

export default { s3t21 };
