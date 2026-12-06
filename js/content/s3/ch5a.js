// S3 Chapter 5 · Circles — topic 11 (chords and angles in circles). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo, plane, onCircle } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;
const on = (deg, r = 3) => onCircle([0, 0], r, deg);

const s3t11 = {
  id: 's3t11',
  title: 'Chords and Angles in Circles',
  intro: 'A line from the centre perpendicular to a chord cuts it in half, so the radius, half the chord and the distance to the centre make a right-angled triangle. Angles drawn from the same arc are equal, the angle at the centre is twice the angle on the circle, and opposite angles of a cyclic quadrilateral add up to 180°.',
  skills: ['Perpendicular from the centre to a chord', 'Angles at the centre and on the circle', 'Cyclic quadrilaterals'],
  hook: {
    kicker: 'Start here',
    title: 'How big is the round gate?',
    story: 'For Arts Fest, the Art Club is building a round "moon gate" for the stage. Its bottom is cut off by the stage floor. Chloe measures the opening along the floor: <b>1.6 m</b> wide. The top of the gate is <b>2.0 m</b> above the floor. To cut the plywood, she needs the radius.',
    talk: [
      { who: 'chloe', mood: 'think', text: 'The centre must be straight above the middle of the opening. But how high?' },
      { who: 'arjun', mood: 'happy', text: 'Halfway up, at 1 m? Then the radius is 1 m.' },
      { who: 'weiming', mood: 'think', text: 'Then the gate would be a full circle sitting on the floor, and the opening would be 0 m wide.' },
    ],
    try: { ask: 'Find the radius of the gate, in metres.', template: '{0} m', blanks: [{ answer: 1.16 }],
      nudge: v => { const R = num(v[0]); if (!(R > 0)) return 'Type a radius in metres.'; const d = 2 - R; return `With radius ${r2(R)} m, the centre is ${r2(d)} m above the floor, and half the opening would be √(${r2(R)}² − ${r2(d)}²) = ${R > Math.abs(d) ? r2(Math.sqrt(R * R - d * d)) : 'impossible'} m. It should be 0.8 m.`; } },
    explorer: {
      title: 'Find the centre',
      intro: 'Slide the radius. The top stays 2 m above the floor. Watch half the opening.',
      slider: { min: 1, max: 1.6, step: 0.04, value: 1.4, label: 'Radius (m)', unit: '' },
      view: R => {
        const d = 2 - R, half = Math.sqrt(Math.max(0, R * R - d * d));
        return {
          svg: plane({ x0: -2, x1: 2, y0: -0.4, y1: 2.6, s: 90, xt: 0.5, yt: 0.5, xName: '', yName: '', curves: [{ f: x => d + Math.sqrt(R * R - x * x), from: -R, to: R, color: '#4b4fc9' }, { f: x => d - Math.sqrt(R * R - x * x), from: -R, to: R, color: '#4b4fc9', dash: true }], segs: [[0, d, half, 0, { color: '#e0564a' }], [0, d, 0, 0, { color: '#e0564a', dash: true }], [-2, 0, 2, 0, { w: 3 }]], labels: false, pts: [{ x: 0, y: d, label: 'O', d: 'e' }, { x: half, y: 0, label: '', d: 'se', color: Math.abs(half - 0.8) < 0.02 ? '#3dbb6b' : '#ff6b5b' }], grid: false, maxw: 380, label: 'A round gate with its top 2 m above the floor; the radius, the height of the centre and half the opening form a right-angled triangle' }),
          readout: `Centre ${r2(d)} m above the floor; half the opening = √(${r2(R)}² − ${r2(d)}²) = <b>${r2(half)} m</b>.`,
          note: Math.abs(R - 1.16) < 0.01 ? 'Half the opening is 0.8 m: this is the gate.' : '',
        };
      },
    },
    build: {
      head: 'Now do it for any gate',
      intro: 'The opening is <i>a</i> m wide and the top is <i>b</i> m above the floor. Type the radius <i>R</i> in terms of <i>a</i> and <i>b</i>.',
      rows: [{ label: '<i>R</i> = ', answer: '(4b^2+a^2)/(8b)', show: '(4b² + a²)/(8b)' }],
      after: 'The centre is (<i>b</i> − <i>R</i>) above the floor, so <i>R</i>² = (<i>b</i> − <i>R</i>)² + ([[f:a/2]])². The <i>R</i>² cancels: 2<i>bR</i> = <i>b</i>² + [[f:a²/4]]. For Chloe\'s gate: <i>R</i> = [[f:16 + 2.56/16]] = <b>1.16 m</b>.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'A bigger gate for the school\'s front garden has an opening of 2 m along the ground and its top 2.5 m above the ground. Find its radius.', template: '{0} m', blanks: [{ answer: 1.45 }],
      hint: 'Use <i>R</i> = [[f:4b² + a²/8b]] with <i>a</i> = 2, <i>b</i> = 2.5.', solution: ['<i>R</i> = [[f:25 + 4/20]] = <b>1.45 m</b>.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: 'Cut and fitted. And I\'ve written our method on the back of the plywood so next year\'s club can reuse it.' },
      { who: 'leo', mood: 'teach', text: 'Radius, half-chord and distance from the centre: one right-angled triangle. <b>Type 1</b> uses it again and again.' },
    ],
  },
  types: [
    {
      title: 'Perpendicular from the centre to a chord', icon: '⊥', idea: 'Radius, half-chord, distance',
      master: {
        prompt: 'CD is a diameter of a circle with centre O, and chord AB ⊥ CD at E. DE = 25 and AB = 10. Find the radius.',
        art: () => geo({ P: { O: [0, 0], C: [-13, 0], D: [13, 0], E: [-12, 0], A: [-12, 5], B: [-12, -5] }, circles: [{ c: 'O', r: 13 }], segs: 'CD AB OA', right: ['AEO'], lab: { E: 'se', C: 'w', D: 'e', O: 's' }, scale: 9, label: 'Circle with diameter CD and a short chord AB perpendicular to it at E, near C' }),
        try: { ask: 'Have a go first.', template: 'radius = {0}', blanks: [{ answer: 13 }], hint: 'Let the radius be <i>r</i>. Then OE = 25 − <i>r</i> and AE = 5.' },
        steps: [
          { why: 'A diameter perpendicular to a chord bisects it.', text: 'AE = 5.' },
          { why: 'Let the radius be <i>r</i>: OA = <i>r</i>, OE = DE − OD = 25 − <i>r</i>.', text: '<i>r</i>² = (25 − <i>r</i>)² + 5² → 0 = 625 − 50<i>r</i> + 25 → <b><i>r</i> = 13</b>.' },
        ],
        tip: 'Whenever a chord and the centre appear together, draw the perpendicular from O to the chord and the radius to one end of the chord: <i>r</i>² = <i>d</i>² + ([[f:chord/2]])².',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'A circle has radius 10 cm. AB is a diameter, and chord CD ⊥ AB at E, with CD = 12 cm and E nearer B than A. Find AE.', template: '{0} cm', blanks: [{ answer: 18 }],
          hint: 'OE = √(10² − 6²).', solution: ['OE = √(100 − 36) = 8, so AE = AO + OE = 10 + 8 = <b>18 cm</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'A circle has radius 13 and chord AB = 24. P moves along AB. Find the shortest and longest possible OP.', template: '{0} ≤ OP ≤ {1}', blanks: [{ answer: 5, label: 'shortest' }, { answer: 13, label: 'longest' }],
          hint: 'OP is shortest at the midpoint of AB and longest at A or B.', solution: ['At the midpoint: OP = √(13² − 12²) = 5. At A or B: OP = 13.', '<b>5 ≤ OP ≤ 13</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'To measure a roll of washi tape, Aisyah stands it on the table between two erasers, each 2 cm tall. The roll touches the table, and the gap between the erasers (where they touch the roll) is 8 cm. Find the radius of the roll.', template: '{0} cm', blanks: [{ answer: 5 }],
          art: geo({ P: { O: [0, 5], T: [0, 0], A: [-4, 2], B: [4, 2], L: [-7, 0], R: [7, 0] }, circles: [{ c: 'O', r: 5 }], segs: 'LR AB OA OT', hide: 'LR', lab: { T: 's', O: 'e' }, extra: px => { const r = (x0, x1) => { const a = px([x0, 2]), b = px([x1, 0]); return `<rect x="${a[0]}" y="${a[1]}" width="${b[0] - a[0]}" height="${b[1] - a[1]}" fill="#c9cfd9" stroke="#1f2a44"/>`; }; return r(-7, -4) + r(4, 7); }, scale: 16, label: 'A circle standing on a table between two blocks 2 cm tall; the blocks touch the circle 8 cm apart' }),
          hint: 'The chord AB is 2 cm above the table, so it is (<i>r</i> − 2) cm from the centre.', solution: ['<i>r</i>² = 4² + (<i>r</i> − 2)² → 0 = 16 − 4<i>r</i> + 4 → <b><i>r</i> = 5 cm</b>.'] },
      ],
    },
    {
      title: 'Angles at the centre and on the circle', icon: '∠', idea: 'Same arc, same angle',
      master: {
        prompt: 'AB is a diameter of a circle, C is on the circle with ∠ABC = 30°, and D is a point on the circle on the same side of CB as A. Find ∠CDB.',
        art: () => geo({ P: { O: [0, 0], A: [-3, 0], B: [3, 0], C: on(120), D: on(215) }, circles: [{ c: 'O', r: 3 }], segs: 'AB CA CB CD DB', right: ['ACB'], scale: 32, label: 'Circle with diameter AB, C on the upper arc, D on the lower arc near A' }),
        try: { ask: 'Have a go first.', template: '∠CDB = {0}°', blanks: [{ answer: 60 }], hint: 'The angle in a semicircle is 90°. Which angle stands on the same arc CB as ∠CDB?' },
        steps: [
          { why: 'The angle in a semicircle is a right angle.', text: '∠ACB = 90°, so ∠CAB = 180° − 90° − 30° = 60°.' },
          { why: '∠CDB and ∠CAB stand on the same arc CB, from the same side.', text: '<b>∠CDB = 60°</b>.' },
        ],
        tip: 'Angles on the circle standing on the same arc (from the same side) are equal; the angle at the centre is twice any of them; and the angle in a semicircle is 90°. From the <b>other</b> side of the chord, the angle is 180° minus this.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'In the example, D is now on the minor arc CB instead. Find ∠CDB.', template: '∠CDB = {0}°', blanks: [{ answer: 120 }],
          hint: 'ACDB is now a cyclic quadrilateral.', solution: ['Opposite angles: ∠CDB = 180° − ∠CAB = <b>120°</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'AB is a diameter and CD is a chord. ∠DCB = 45° and AD = 1. Find AB.', template: 'AB = {0}', blanks: [{ kind: 'exact', answer: '√2' }],
          hint: '∠DAB stands on the same arc as ∠DCB, and ∠ADB is in a semicircle.', solution: ['∠DAB = ∠DCB = 45° and ∠ADB = 90°, so triangle ADB is right isosceles.', 'AB = √2 × AD = <b>√2</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'A circle passes through A, B and C, and AD is a diameter. ∠ABC = 20°. Find ∠CAD.', template: '∠CAD = {0}°', blanks: [{ answer: 70 }],
          hint: 'Join CD. ∠ADC = ∠ABC, and ∠ACD = 90°.', solution: ['∠ADC = ∠ABC = 20° (same arc AC) and ∠ACD = 90°.', '∠CAD = 180° − 90° − 20° = <b>70°</b>.'] },
        { id: '2d', level: 3, type: 'blanks', prompt: 'AB is a diameter of a circle, C is on the circle with ∠ABC = 30° and AC = 2, and D is the midpoint of the semicircle on the other side of AB. Find CD.', template: 'CD = {0}', blanks: [{ kind: 'exact', answer: '√6+√2' }],
          hint: 'AB = 4, so the radius is 2. Find ∠COD, then use the cosine rule (or coordinates).', solution: ['AB = 2AC = 4, radius 2. ∠AOC = 2∠ABC = 60° and ∠AOD = 90°, so ∠COD = 150°.', 'CD² = 4 + 4 − 8 cos 150° = 8 + 4√3 = (√6 + √2)².', '<b>CD = √6 + √2</b>.'] },
      ],
    },
    {
      title: 'Cyclic quadrilaterals', icon: '⬠', idea: 'Opposite angles add to 180°',
      master: {
        prompt: 'ABCD is a cyclic quadrilateral with AB a diameter, and E is a point on the circle on the other side of AB. ∠ADC = 115°. Find ∠BEC.',
        art: () => geo({ P: { O: [0, 0], A: [-3, 0], B: [3, 0], D: on(140), C: on(50), E: on(-60) }, circles: [{ c: 'O', r: 3 }], segs: 'AB BC CD DA CE BE AC', dash: 'AC', scale: 32, label: 'Cyclic quadrilateral ABCD on diameter AB, with E on the lower arc joined to C and B' }),
        try: { ask: 'Have a go first.', template: '∠BEC = {0}°', blanks: [{ answer: 25 }], hint: 'Opposite angles of ABCD add to 180°. Then use the right angle ∠ACB.' },
        steps: [
          { why: 'Opposite angles of a cyclic quadrilateral add up to 180°.', text: '∠ABC = 180° − 115° = 65°.' },
          { why: 'Join AC: ∠ACB = 90° (semicircle).', text: '∠BAC = 90° − 65° = 25°.' },
          { why: '∠BEC and ∠BAC stand on the same arc BC.', text: '<b>∠BEC = 25°</b>.' },
        ],
        tip: 'Look for the key words: <b>same arc</b> (equal angles), <b>diameter</b> (90°), <b>cyclic quadrilateral</b> (opposite angles add to 180°, and an exterior angle equals the interior opposite angle).',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'ABCD is a cyclic quadrilateral with centre O and ∠BCD = 105°. ∠BOC = 2∠COD (both on the side of C). Find ∠BDC.', template: '∠BDC = {0}°', blanks: [{ answer: 50 }],
          hint: '∠BAD = 75°, so the central angle on arc BCD is 150°.', solution: ['∠BAD = 180° − 105° = 75°, so ∠BOD (through C) = 150°.', '∠BOC = 100° and ∠COD = 50°.', '∠BDC = [[f:1/2]]∠BOC = <b>50°</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'ABCD is a cyclic quadrilateral, AB = AC and ∠BAC = 42°. CD is extended beyond D to E. Find ∠ADE.', template: '∠ADE = {0}°', blanks: [{ answer: 69 }],
          hint: 'An exterior angle of a cyclic quadrilateral equals the interior opposite angle.', solution: ['∠ABC = (180° − 42°) ÷ 2 = 69°.', '∠ADE = ∠ABC = <b>69°</b>.'] },
        { id: '3c', level: 3, type: 'blanks', prompt: 'CD is a chord of a circle. The minor arc is folded over along CD, and A is a point on the folded arc with ∠CAD = 105°. B is a point on the major arc. Find ∠CBD.', template: '∠CBD = {0}°', blanks: [{ answer: 75 }],
          hint: 'Folding is a reflection: unfold A to A′ on the minor arc, with the same angle 105°.', solution: ['Unfolding A gives A′ on the minor arc with ∠CA′D = 105°. A′ and B are on the circle on opposite sides of CD, so A′CBD is a cyclic quadrilateral.', '∠CBD = 180° − 105° = <b>75°</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A chord of length 8 is in a circle of radius 5. How far is it from the centre?', template: '{0}', blanks: [{ answer: 3 }],
      hint: '5² = <i>d</i>² + 4².', solution: ['<i>d</i> = √(25 − 16) = <b>3</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A, B and C are on a circle with centre O. B is on the minor arc AC, and this minor arc subtends ∠AOC = 140° at O. AB is extended to D. Find ∠CBD.', template: '∠CBD = {0}°', blanks: [{ answer: 70 }],
      hint: 'An angle on the major arc AC is 70°, so ∠ABC = 110°.', solution: ['A point on the major arc sees AC at [[f:1/2]] × 140° = 70°, so ∠ABC = 180° − 70° = 110°.', '∠CBD = 180° − 110° = <b>70°</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'AB is a diameter, OD ⊥ chord AC at D, and DO is extended to meet the circle at E. AC = 4√2 and BC = 2. Find DE.', template: 'DE = {0}', blanks: [{ answer: 4 }],
      hint: '∠ACB = 90°, so AB = 6. And OD is half of BC (midpoints).', solution: ['AB = √(32 + 4) = 6, radius 3.', 'D and O are midpoints of AC and AB, so OD = [[f:1/2]]BC = 1.', 'DE = DO + OE = 1 + 3 = <b>4</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'Wei Ming writes: "C and D are both on the circle, so ∠ACB = ∠ADB." His figure has C on the major arc AB and D on the minor arc. What is wrong?', options: ['The angles are only equal when C and D are on the same side of AB. Here ∠ACB + ∠ADB = 180°.', 'Nothing: angles on the same circle are always equal.', 'He should have used the angle at the centre.', '∠ACB is always 90°.'], answer: 0,
      hint: 'Draw it. What shape is ACBD?', solution: ['ACBD is a cyclic quadrilateral, so the two angles are opposite angles adding to 180°. They are equal only if both are 90° (AB a diameter). <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'world', type: 'mcq', prompt: 'Aisyah wants to find the radius of the round gate at a park without climbing. Which sets of measurements would be enough? Choose all that apply.', options: ['The width of the opening along the ground and the height of the top above the ground.', 'Any chord she can reach and the height of the arc above its midpoint.', 'The width of the opening only.', 'The distance around the gate with a measuring tape along the edge, if the gate is a full circle.'], answer: [0, 1, 3],
      hint: 'You need a chord and how far the arc rises above it, or the circumference.', solution: ['A chord and its "height" give <i>R</i> = [[f:4b² + a²/8b]] (options 1 and 2). The circumference gives <i>R</i> = [[f:C/2π]] (option 4).', 'The width alone is not enough: many circles have the same chord. <b>Options 1, 2 and 4</b>.'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: 'ABCD is a cyclic quadrilateral and BD is a diameter. AB = AC and ∠ACB = 70°. Find ∠CBD.', template: '∠CBD = {0}°', blanks: [{ answer: 50 }],
      hint: '∠BAC = 40°, and ∠BDC = ∠BAC.', solution: ['∠ABC = ∠ACB = 70°, so ∠BAC = 40°.', '∠BDC = ∠BAC = 40° (same arc) and ∠BCD = 90°, so ∠CBD = <b>50°</b>.'] },
    { id: 'e', level: 3, exam: true, type: 'proof', prompt: 'ABCD is a cyclic quadrilateral with AB = BC and ∠ADC = 120°. Prove that AD + CD = BD.',
      hint: 'Show triangle ABC is equilateral. Then extend DA to E with AE = DC, and show triangle BDE is equilateral.', solution: ['∠ABC = 180° − 120° = 60° and AB = BC, so triangle ABC is equilateral.', 'Extend DA beyond A to E with AE = CD. ∠BAE = 180° − ∠BAD = ∠BCD (cyclic quadrilateral), and AB = CB, so triangles BAE and BCD are congruent (SAS).', 'So BE = BD and ∠ABE = ∠CBD, giving ∠EBD = ∠ABC = 60°: triangle BDE is equilateral.', 'BD = DE = DA + AE = <b>AD + CD</b>.'],
      checklist: ['I showed triangle ABC is equilateral.', 'I built a congruent triangle using the exterior angle of the cyclic quadrilateral.', 'I showed triangle BDE is equilateral and finished the sum.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics (Sec 3–4): symmetry properties of circles (the perpendicular bisector of a chord passes through the centre; equal chords are equidistant from the centre) and angle properties (angle at the centre, angles in the same segment, angle in a semicircle, angles in opposite segments).<br><b>Common mistakes.</b> Using "same arc" when the two angles are on opposite sides of the chord; forgetting that the centre may be outside the triangle; taking the reflex central angle by mistake.<br><b>Tip.</b> Name the arc each angle stands on before writing an equation. <b>21st Century Competencies.</b> Pupils diagnose a classmate\'s misuse of "same arc" (critical thinking) and decide which real measurements are enough to find a radius (adaptive thinking). The opening story has Chloe leaving notes so next year\'s club can reuse the method (responsibility).',
};

export default { s3t11 };
