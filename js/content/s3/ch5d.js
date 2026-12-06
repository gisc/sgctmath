// S3 Chapter 5 · Circles — topic 14 (two circles). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;

function relation(d, R, r) {
  if (d > R + r) return 'apart (outside each other)';
  if (Math.abs(d - (R + r)) < 1e-9) return 'touching on the outside';
  if (d > R - r) return 'crossing at two points';
  if (Math.abs(d - (R - r)) < 1e-9) return 'touching on the inside';
  return 'one inside the other';
}

const s3t14 = {
  id: 's3t14',
  title: 'Two Circles',
  beyond: 'Beyond O-level',
  intro: 'Two circles with radii <i>R</i> ≥ <i>r</i> and centres <i>d</i> apart are apart if <i>d</i> > <i>R</i> + <i>r</i>, touch on the outside if <i>d</i> = <i>R</i> + <i>r</i>, cross if <i>R</i> − <i>r</i> < <i>d</i> < <i>R</i> + <i>r</i>, touch on the inside if <i>d</i> = <i>R</i> − <i>r</i>, and one is inside the other if <i>d</i> < <i>R</i> − <i>r</i>. When they cross, the line of centres is the perpendicular bisector of the common chord.',
  skills: ['Comparing d with R + r and R − r', 'Common chords', 'Moving circles'],
  hook: {
    kicker: 'Start here',
    title: 'Designing a CCA badge',
    story: 'The Robotics Club is designing a new badge: two overlapping rings, one of radius <b>5 cm</b> and one of radius <b>3 cm</b>. Wei Ming wants the line where the rings cross to be exactly as long as the small ring is wide: a common chord of <b>6 cm</b>. How far apart must the centres be?',
    talk: [
      { who: 'weiming', mood: 'think', text: 'If the chord is 6 cm, that\'s the whole diameter of the small ring.' },
      { who: 'chloe', mood: 'happy', text: 'So the small centre sits right on the chord. Then it\'s just the big ring\'s distance to its chord.' },
      { who: 'aisyah', mood: 'think', text: 'The line of centres cuts the chord in half at right angles, like in Topic 11.' },
    ],
    try: { ask: 'How far apart are the centres?', template: '{0} cm', blanks: [{ answer: 4 }],
      nudge: v => { const d = num(v[0]); if (!(d >= 0)) return 'Type a distance in cm.'; return `Half the chord is 3 cm. In the big ring, the chord is √(5² − 3²) from the centre. In the small ring it is √(3² − 3²) = 0 from the centre.`; } },
    explorer: {
      title: 'Slide the rings',
      intro: 'Change the distance <i>d</i> between the centres of the 5 cm and 3 cm rings.',
      slider: { min: 0, max: 10, step: 0.5, value: 4, label: 'd (cm)', unit: '' },
      view: d => {
        const R = 5, r = 3, x = d === 0 ? 0 : (d * d + R * R - r * r) / (2 * d), h2 = R * R - x * x, h = h2 > 0 && d > R - r && d < R + r ? Math.sqrt(h2) : 0;
        const P = { O: [0, 0], Q: [d, 0] };
        if (h > 0) { P.A = [x, h]; P.B = [x, -h]; }
        return {
          svg: geo({ P, circles: [{ c: 'O', r: R }, { c: 'Q', r }], segs: h > 0 ? 'OQ AB' : 'OQ', dash: 'OQ', lab: { O: 'w', Q: 'e' }, scale: 20, maxw: 340, label: `Two circles of radii 5 and 3 with centres ${d} apart` }),
          readout: `<i>d</i> = ${d}: R + r = 8, R − r = 2. The rings are <b>${relation(d, R, r)}</b>${h > 0 ? `; common chord ${r2(2 * h)} cm` : ''}.`,
          note: d === 4 ? 'Here the chord is 6 cm, the full width of the small ring.' : '',
        };
      },
    },
    build: {
      head: 'When do they just touch?',
      intro: 'Two circles have radii <i>R</i> and <i>r</i> (<i>R</i> > <i>r</i>). Type the distance between the centres when they touch.',
      rows: [
        { label: 'touching on the outside: <i>d</i> = ', answer: 'R+r', show: 'R + r' },
        { label: 'touching on the inside: <i>d</i> = ', answer: 'R-r', show: 'R − r' },
      ],
      after: 'Between these two values the circles cross. Outside them, the circles do not meet at all: either apart or one inside the other.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'For a second badge, two rings of radius 5 cm have centres 6 cm apart. How long is their common chord?', template: '{0} cm', blanks: [{ answer: 8 }],
      hint: 'By symmetry the chord is 3 cm from each centre.', solution: ['Half the chord = √(5² − 3²) = 4, so the chord is <b>8 cm</b>.'] },
    wrap: [
      { who: 'weiming', mood: 'happy', text: 'We showed both designs to the club and let everyone vote. The 4 cm one won.' },
      { who: 'leo', mood: 'teach', text: 'Two circles: compare <i>d</i> with <i>R</i> + <i>r</i> and <i>R</i> − <i>r</i>. And the common chord is always cut in half by the line of centres.' },
    ],
  },
  types: [
    {
      title: 'How two circles sit', icon: '⚭', idea: 'Compare d with R ± r',
      master: {
        prompt: 'Rectangle ABCD has AB = 6 and BC = 8. Circles with centres A and C touch each other. D is inside the circle with centre C, and B is outside it. Find the possible values of the radius <i>r</i> of the circle with centre A.',
        art: () => geo({ P: { A: [0, 6], B: [0, 0], C: [8, 0], D: [8, 6] }, segs: 'AB BC CD DA AC', dash: 'AC', lab: { A: 'nw', B: 'sw', C: 'se', D: 'ne' }, scale: 26, label: 'Rectangle ABCD with diagonal AC' }),
        try: { ask: 'Have a go first.', template: '{0} < <i>r</i> < {1} or {2} < <i>r</i> < {3}', blanks: [{ answer: 2 }, { answer: 4 }, { answer: 16 }, { answer: 18 }], hint: 'AC = 10, CD = 6 and CB = 8. First find the range of the radius <i>R</i> of circle C. Then try touching on the outside and on the inside.' },
        steps: [
          { why: 'D inside and B outside circle C:', text: '6 < <i>R</i> < 8.' },
          { why: 'Touching on the outside: <i>r</i> + <i>R</i> = AC = 10.', text: '<i>r</i> = 10 − <i>R</i>, so 2 < <i>r</i> < 4.' },
          { why: 'Touching on the inside: the difference of the radii is 10. <i>R</i> < 8, so circle A must be the big one: <i>r</i> − <i>R</i> = 10.', text: '16 < <i>r</i> < 18.' },
          { why: 'Both cases are possible.', text: '<b>2 < <i>r</i> < 4 or 16 < <i>r</i> < 18</b>.' },
        ],
        tip: '"Touching" has two cases (outside and inside), and for "inside" either circle could be the bigger one. Check every case.',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'Two circles have diameters 6 cm and 8 cm, and their centres are 7 cm apart. How do they sit?', options: ['Apart', 'Touching on the outside', 'Crossing', 'Touching on the inside'], answer: 1,
          hint: 'Use the radii, not the diameters.', solution: ['3 + 4 = 7 = <i>d</i>: <b>touching on the outside</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Two circles with the same centre O have radii 10 and 6. A chord AB of the big circle meets the small circle. Find the range of lengths of AB.', template: '{0} ≤ AB ≤ {1}', blanks: [{ answer: 16 }, { answer: 20 }],
          hint: 'AB meets the small circle when its distance from O is at most 6.', solution: ['At distance 6 (just touching), AB = 2√(100 − 36) = 16. Through O, AB = 20.', '<b>16 ≤ AB ≤ 20</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'A pattern has a large semicircle of radius 60, two small semicircles of radius 30 side by side on the same diameter inside it, and a circle that touches all three. Find the diameter of that circle.', template: '{0}', blanks: [{ answer: 40 }],
          art: () => geo({ P: { O: [0, 0], L: [-30, 0], R: [30, 0], X: [0, 40], Y: [-60, 0], Z: [60, 0] }, segs: 'YZ', circles: [{ c: 'X', r: 20 }], hide: 'OLRYZ', dots: false, extra: px => { const s = (c, r) => { const a = px([c - r, 0]), b = px([c + r, 0]), k = (b[0] - a[0]) / 2; return `<path d="M ${a[0]} ${a[1]} A ${k} ${k} 0 0 1 ${b[0]} ${b[1]}" fill="none" stroke="#1f2a44" stroke-width="2"/>`; }; return s(0, 60) + s(-30, 30) + s(30, 30); }, lab: { X: 'e' }, scale: 2.6, label: 'A large semicircle with two small semicircles inside it and a circle touching all three' }),
          hint: 'Let its radius be <i>x</i>. Its centre is 60 − <i>x</i> above the big centre and 30 + <i>x</i> from a small centre.', solution: ['30² + (60 − <i>x</i>)² = (30 + <i>x</i>)² → 3600 − 120<i>x</i> = 60<i>x</i> → <i>x</i> = 20.', 'Diameter <b>40</b>.'] },
      ],
    },
    {
      title: 'Moving circles', icon: '↔', idea: 'Track d over time',
      master: {
        prompt: 'A and B are 11 cm apart on a line. A circle of radius 1 cm has centre A and a circle of radius 2 cm has centre B. Circle A moves towards B, and on past it, at 2 cm/s. At what times do the circles touch?',
        art: () => geo({ P: { A: [0, 0], B: [11, 0], M: [-3, 0], N: [15, 0] }, segs: 'MN', circles: [{ c: 'A', r: 1 }, { c: 'B', r: 2 }], hide: 'MN', lab: { A: 's', B: 's' }, scale: 18, label: 'A small circle at A and a larger circle at B on a line, 11 cm apart' }),
        try: { ask: 'Have a go first. List all the times.', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [4, 5, 6, 7] }], hint: 'The distance between the centres is |11 − 2<i>t</i>|. They touch when it is 3 or 1.' },
        steps: [
          { why: 'Touching on the outside: <i>d</i> = 3.', text: '11 − 2<i>t</i> = 3 → <i>t</i> = 4, and after passing B, 2<i>t</i> − 11 = 3 → <i>t</i> = 7.' },
          { why: 'Touching on the inside: <i>d</i> = 1.', text: '<i>t</i> = 5 and <i>t</i> = 6.' },
          { why: 'In order:', text: '<b><i>t</i> = 4, 5, 6, 7</b>: apart, touch, cross, touch, inside, touch, cross, touch, apart.' },
        ],
        tip: 'Write the distance between the centres as a function of time, then solve <i>d</i> = <i>R</i> + <i>r</i> and <i>d</i> = <i>R</i> − <i>r</i>, on both sides of the meeting point.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: '∠POQ = 30°. A and B are on ray OQ, with A between O and B. A circle of radius 4 with centre A touches line OP, and a circle of radius 6 with centre B crosses it. Find the range of OB.', template: '{0} < OB < {1}', blanks: [{ answer: 10 }, { answer: 18 }],
          hint: 'OA = 4 ÷ sin 30°. The circles cross when 2 < AB < 10.', solution: ['OA = 8. Crossing needs 6 − 4 < AB < 6 + 4, and B is beyond A.', '<b>10 < OB < 18</b>.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'A and B are 48 cm apart on a line, and the circles with centres A and B both start with radius 1 cm. Circle B moves towards A, and on past it, at 3 cm/s, while circle A grows: its radius is 1 + 2<i>t</i> cm after <i>t</i> s. At what times do the circles touch?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [9.2, 9.6, 48, 50] }],
          hint: '<i>d</i> = |48 − 3<i>t</i>|. Solve <i>d</i> = (1 + 2<i>t</i>) + 1 and <i>d</i> = (1 + 2<i>t</i>) − 1, before and after B passes A.', solution: ['Before B passes A: 48 − 3<i>t</i> = 2 + 2<i>t</i> → <i>t</i> = 9.2; 48 − 3<i>t</i> = 2<i>t</i> → <i>t</i> = 9.6.', 'After: 3<i>t</i> − 48 = 2<i>t</i> → <i>t</i> = 48; 3<i>t</i> − 48 = 2 + 2<i>t</i> → <i>t</i> = 50.', '<b><i>t</i> = 9.2, 9.6, 48, 50</b>.'] },
        { id: '2c', level: 3, type: 'mcq', prompt: 'Triangle ABC has AC = 3, BC = 4 and AB = 5, and P is inside it. Circles with centres A, B and P have radii 1, 2 and 3. Circle A touches circle P on the inside. How do circles P and B sit?', options: ['One inside the other', 'Crossing', 'Touching on the outside', 'Apart'], answer: 1,
          hint: 'PA = 3 − 1 = 2. How big can PB be with P inside the triangle?', solution: ['PA = 2, so PB > AB − PA = 3. The farthest P can get from B is along AC: PB² = 2² + 5² − 2 × 2 × 5 × [[f:3/5]] = 17, so PB < √17 < 5.', 'So 1 < 3 < PB < 5 = 3 + 2: <b>crossing</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Circles A and B have radii 6 and 8, and AB = 2. How do they sit?', options: ['Crossing', 'Touching on the inside', 'Touching on the outside', 'One inside the other'], answer: 1,
      hint: 'Compare 2 with 8 − 6.', solution: ['8 − 6 = 2 = <i>d</i>: <b>touching on the inside</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Circle 1 has radius 3, and the centres are 5 apart. The circles cross. Which could be the radius of circle 2?', options: ['10', '8', '7', '2'], answer: 2,
      hint: 'Crossing needs |<i>r</i> − 3| < 5 < <i>r</i> + 3.', solution: ['2 < <i>r</i> < 8, so only <b>7</b> works.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Two equal circles fit in a square of side 3. Each touches two neighbouring sides, they sit in opposite corners, and they touch each other. Find the distance between their centres.', template: '{0}', blanks: [{ kind: 'exact', answer: '6-3√2' }],
      hint: 'With radius <i>x</i>, the centres are at (<i>x</i>, <i>x</i>) and (3 − <i>x</i>, 3 − <i>x</i>).', solution: ['√2(3 − 2<i>x</i>) = 2<i>x</i> → 2<i>x</i> = [[f:3√2/1 + √2]] = 3√2(√2 − 1).', 'Distance 2<i>x</i> = <b>6 − 3√2</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Triangle ABC has ∠C = 90°, AC = 4 and AB = 5. A circle on diameter AC has centre O. A circle with centre B touches it on the outside. Find the radius of circle B.', template: '{0}', blanks: [{ kind: 'exact', answer: '√13-2' }],
      hint: 'BC = 3 and OC = 2.', solution: ['OB = √(3² + 2²) = √13, so the radius is <b>√13 − 2</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'Two circles have radii 8 and 2, with centres 3 apart. Chloe says: "3 < 8 + 2, so they cross." What is wrong?', options: ['She also needs <i>d</i> > <i>R</i> − <i>r</i> = 6. Here 3 < 6, so the small circle is inside the big one.', 'Nothing: they cross.', 'They touch, because 3 = 8 − 2 − 3.', 'She should compare 3 with 8 × 2.'], answer: 0,
      hint: 'Draw it: a circle of radius 2 whose centre is 3 from the centre of a circle of radius 8.', solution: ['The small circle reaches at most 3 + 2 = 5 from the big centre, well inside radius 8. Crossing needs <i>R</i> − <i>r</i> < <i>d</i> < <i>R</i> + <i>r</i>. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'In the Robotics Club, two gears of radius 3 cm and 5 cm must just touch (mesh). Their axles go into a pegboard; the second axle is 6 cm higher than the first. How far to the side must it be?', template: '{0} cm', blanks: [{ kind: 'exact', answer: '2√7' }],
      hint: 'The centres must be 3 + 5 = 8 cm apart.', solution: ['√(8² − 6²) = √28 = <b>2√7 cm</b> (about 5.3 cm). On a 1 cm grid of holes, the club would need to adjust the design, for example raising the axle by a different amount.'] },
    { id: 'e', level: 2, exam: true, type: 'blanks', prompt: 'In triangle ABC, AB = AC = 10 and BC = 12. P moves along BC. The circle with centre P and radius BP crosses the circle on diameter AC. Find the range of BP.', template: '{0} < BP < {1}', blanks: [{ answer: '18/7' }, { answer: 9 }],
      hint: 'Use coordinates: B(−6, 0), C(6, 0), A(0, 8). The circle on AC has centre (3, 4) and radius 5.', solution: ['With BP = <i>x</i>, P = (<i>x</i> − 6, 0) and OP² = (<i>x</i> − 9)² + 16.', 'Crossing needs |<i>x</i> − 5| < OP < <i>x</i> + 5. Squaring: <i>x</i> > [[f:18/7]] and <i>x</i> < 9.', '<b>[[f:18/7]] < BP < 9</b>.'] },
    { id: 'f', level: 3, exam: true, type: 'blanks', prompt: 'Two equal circles with centres O₁ and O₂ cross at A and B, and each passes through the other\'s centre. AC is a diameter of circle O₂. O₂B is extended to D with DB = O₂B. Find ∠ABO₂. Then, given DC = 3√3, find the length of the minor arc AB of circle O₂.', template: '∠ABO₂ = {0}°; arc AB = {1}', blanks: [{ answer: 30, label: 'angle' }, { kind: 'exact', answer: '2π', label: 'arc' }],
      hint: 'Triangle AO₁O₂ is equilateral. For the arc, show triangle O₂CD has a right angle at C.', solution: ['O₁A = O₁O₂ = O₂A, so ∠AO₂O₁ = 60° and ∠AO₂B = 120°: ∠ABO₂ = <b>30°</b>.', '∠BO₂C = 60° and O₂B = O₂C, so triangle BO₂C is equilateral and BC = BD = BO₂: ∠O₂CD = 90° (DC is a tangent).', 'DC = √3 × O₂C, so the radius is 3. Arc AB = [[f:120/360]] × 6π = <b>2π</b>.'] },
    { id: 'g', level: 3, exam: true, type: 'blanks', prompt: 'Two equal circles of radius 3√2 have centres O₁ and O₂ that are 10 apart, and M is the midpoint of O₁O₂. A line through M meets circle O₁ at A and B and circle O₂ at C and D (in the order A, B, C, D). AD = 14. Find BC.', template: 'BC = {0}', blanks: [{ answer: 2 }],
      hint: 'By symmetry about M, AB = CD. Let half of each chord be <i>c</i>, and let <i>p</i> be the distance between the feet of the perpendiculars from O₁ and O₂.', solution: ['AD = <i>p</i> + 2<i>c</i> and BC = <i>p</i> − 2<i>c</i>. Each centre is <i>h</i> from the line, on opposite sides: <i>p</i>² = 100 − 4<i>h</i>² and <i>c</i>² = 18 − <i>h</i>².', 'So <i>p</i>² = 28 + 4<i>c</i>², and (14 − 2<i>c</i>)² = 28 + 4<i>c</i>² gives <i>c</i> = 3, <i>p</i> = 8.', 'BC = 8 − 6 = <b>2</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Beyond O-level: the positions of two circles are not in the syllabus. The page uses distances, Pythagoras\' theorem and the chord facts from Topic 11.<br><b>Common mistakes.</b> Checking only <i>d</i> < <i>R</i> + <i>r</i>; forgetting the "touching on the inside" case; missing the times after a moving circle has passed the other.<br><b>Tip.</b> Sketch the circles at the critical moments in order: apart, touch, cross, touch, inside. <b>21st Century Competencies.</b> Pupils correct a half-checked condition (critical thinking) and fit a mathematical answer to a real pegboard (adaptive thinking). In the story Wei Ming lets the whole club vote on the design (respect, harmony).',
};

export default { s3t14 };
