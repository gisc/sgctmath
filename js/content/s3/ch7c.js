// S3 Chapter 7 · Trigonometry — topic 20 (elevation, gradient, bearings, closest approach). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo, onCircle, foot } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r1 = v => Math.round(v * 10) / 10;
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
// A point at distance d on a three-figure bearing b from P (north = +y).
const go = (P, b, d) => [P[0] + d * Math.sin(rad(b)), P[1] + d * Math.cos(rad(b))];
// A short north arrow drawn at a point, for geo's extra.
const north = (px, P, L = 1.6) => { const [x1, y1] = px(P), [x2, y2] = px([P[0], P[1] + L]); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#7b61ff" stroke-width="1.8" stroke-dasharray="5 4"/><path d="M${x2.toFixed(1)} ${(y2 - 2).toFixed(1)} l-4 8 h8z" fill="#7b61ff"/><text x="${(x2 + 7).toFixed(1)}" y="${(y2 + 6).toFixed(1)}" font-size="12" fill="#7b61ff">N</text>`; };

const H = 32.74; // block height used in the hook

const s3t20 = {
  id: 's3t20',
  title: 'Heights, Slopes and Bearings',
  intro: 'The angle of elevation is measured up from the horizontal; the angle of depression is measured down from the horizontal. A gradient of 1 : <i>n</i> means a rise of 1 for every <i>n</i> along the horizontal, so tan θ = [[f:1/n]]. A bearing is an angle measured clockwise from north, written with three figures, such as 060°. In every case, draw the horizontal or the north line first, then find a right-angled triangle.',
  skills: ['Angles of elevation and depression', 'Gradients and slopes', 'Bearings', 'Closest approach'],
  hook: {
    kicker: 'Start here',
    title: 'How tall is our HDB block?',
    story: 'For a project on the neighbourhood, Arjun wants the height of the block across the field. He stands <b>50 m</b> from its foot and points a free clinometer app on his phone at the roof. It reads <b>32°</b>. His eyes are <b>1.5 m</b> above the ground.',
    talk: [
      { who: 'arjun', mood: 'think', text: 'The 32° is measured from my eye level, not from the ground.' },
      { who: 'aisyah', mood: 'think', text: 'So tan 32° = (height above your eyes) ÷ 50.' },
      { who: 'weiming', mood: 'happy', text: 'And then we add your 1.5 m back on.' },
    ],
    try: { ask: 'How tall is the block, to 1 decimal place?', template: '{0} m', blanks: [{ answer: 32.7 }],
      nudge: v => { const h = num(v[0]); if (!(h > 0)) return 'Type a height in metres.'; if (Math.abs(h - 31.2) < 0.2) return 'That is the height above Arjun\'s eyes. Add his eye height.'; return `The part above his eyes is 50 × tan 32° ≈ ${r1(50 * Math.tan(rad(32)))} m.`; } },
    explorer: {
      title: 'Walk closer',
      intro: 'Change how far Arjun stands from the block. The angle changes, but the height he works out does not.',
      slider: { min: 15, max: 100, step: 5, value: 50, label: 'Distance from the block (m)', unit: '' },
      view: d => {
        const a = deg(Math.atan((H - 1.5) / d));
        return {
          svg: geo({ P: { G: [0, 0], E: [0, 1.5], F: [d, 0], T: [d, H], K: [d, 1.5] }, segs: 'GE GF FT', dash: 'EK ET', arcs: [{ at: 'E', from: 'K', to: 'T', text: `${r1(a)}°`, r: 24, tr: 46 }], right: ['EKT'], hide: 'GEFTK', scale: Math.min(6, 300 / d), maxw: 340, label: 'Arjun at the left looking up at the top of a block; his eye line is dashed' }),
          readout: `Angle of elevation ${r1(a)}° · height = ${d} × tan ${r1(a)}° + 1.5 = <b>${r1(d * Math.tan(rad(a)) + 1.5)} m</b>`,
          note: d < 30 ? 'Very close, the angle is steep: a small error in the reading makes a big error in the height.' : 'Further away, the angle is smaller and the reading is easier to make accurately.',
        };
      },
    },
    build: {
      head: 'Any distance, any reading',
      intro: 'You stand <i>d</i> m from a building, with your eyes <i>e</i> m up. Write <i>t</i> for the tangent of the angle of elevation. Type the height.',
      rows: [{ label: 'height = ', answer: 'dt+e', show: 'dt + e' }],
      after: 'height = <i>d</i> tan θ + <i>e</i>. The horizontal through your eye is the base of the right-angled triangle.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'Aisyah stands 40 m from another block, with her eyes 1.5 m up. The angle of elevation of its roof is 35°. How tall is it, to 1 decimal place?', template: '{0} m', blanks: [{ answer: 29.5 }],
      hint: '40 × tan 35° + 1.5.', solution: ['40 tan 35° ≈ 28.0, so the height ≈ <b>29.5 m</b>.'] },
    wrap: [
      { who: 'arjun', mood: 'happy', text: 'The town council\'s leaflet says 33 m. We were less than 1 m out!' },
      { who: 'aisyah', mood: 'happy', text: 'We stayed off the grass patch the gardeners had just re-turfed and measured from the footpath instead.' },
      { who: 'leo', mood: 'teach', text: 'Draw the horizontal first. Elevation goes up from it, depression goes down from it, and the right angle is where your vertical meets it.' },
    ],
  },
  types: [
    {
      title: 'Elevation and depression', icon: '🏢', idea: 'Measure from the horizontal',
      master: {
        prompt: 'Two blocks AB and CD stand 60 m apart (AC = 60 m). A clinometer MN, 1.5 m tall, stands between them with M on the ground 40 m from A. From N, the angle of elevation of the top B is 37° and that of the top D is 68.2°. Find the distance BD between the tops, to 1 decimal place.',
        art: () => geo({ P: { A: [0, 0], B: [0, 31.6], M: [40, 0], N: [40, 1.5], C: [60, 0], D: [60, 51.5], K: [0, 1.5], L: [60, 1.5] }, segs: 'AC AB CD MN', dash: 'NB ND KL BD', hide: 'KL', arcs: [{ at: 'N', from: 'K', to: 'B', text: '37°', r: 20, tr: 38 }, { at: 'N', from: 'L', to: 'D', text: '68.2°', r: 16, tr: 34 }], lab: { N: 'n', M: 's' }, scale: 4.6, label: 'Blocks AB and CD with a clinometer MN between them and sight lines to B and D' }),
        try: { ask: 'Have a go first.', template: 'BD ≈ {0} m', blanks: [{ answer: 63.2 }], hint: 'Find the heights of B and D first. Each is (distance) × tan(angle) + 1.5.' },
        steps: [
          { why: 'B: 40 m away horizontally.', text: 'AB = 40 tan 37° + 1.5 ≈ 30.1 + 1.5 = 31.6 m.' },
          { why: 'D: 20 m away horizontally.', text: 'CD = 20 tan 68.2° + 1.5 ≈ 50.0 + 1.5 = 51.5 m.' },
          { why: 'BD is the hypotenuse of a right-angled triangle with sides 60 and 51.5 − 31.6:', text: 'BD = √(60² + 19.9²) ≈ <b>63.2 m</b>.' },
        ],
        tip: 'Keep full calculator values until the end. Round only the final answer.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'A security camera is mounted 2.5 m above the ground at A, with O directly below it. The angle of depression of a point B on the ground is 45°, and of a point C further away is 30°. Find BC, to 1 decimal place.', template: '{0} m', blanks: [{ answer: 1.8 }],
          hint: 'The angle of depression from A equals the angle of elevation from the ground point (alternate angles).', solution: ['OB = 2.5 m (45°) and OC = [[f:2.5/tan 30°]] = 2.5√3 ≈ 4.33 m.', 'BC ≈ 4.33 − 2.5 ≈ <b>1.8 m</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'A drone D hovers above a straight park connector. Daniel, at the start B of a 100 m bridge BC, sees the drone at an angle of elevation of 45°. From the drone, the angle of depression of the far end C of the bridge is 30°, and the angle of depression of a cyclist A on the other side is 60°. Find the distance from the cyclist to B, to the nearest metre.', template: '{0} m', blanks: [{ answer: 215 }],
          hint: 'Let the drone\'s height be <i>h</i> and F the point below it. Then BF = <i>h</i> and FC = <i>h</i> + 100.', solution: ['tan 30° = [[f:h/h + 100]] → <i>h</i> = 50(√3 + 1) ≈ 136.6 m.', 'AF = [[f:h/tan 60°]] ≈ 78.9 m.', 'AB = AF + FB ≈ 78.9 + 136.6 ≈ <b>215 m</b>.'] },
      ],
    },
    {
      title: 'Gradients and slopes', icon: '⛰', idea: '1 : n means tan θ = 1/n',
      master: {
        prompt: 'The cross-section of an earth bank beside a canal is trapezium ABCD, with top AD = 2 m and height 4 m. The water side CD slopes at 30° to the horizontal, and the land side AB has a gradient of 1 : 1. (a) Find the width BC of its base. (b) It is made stronger: same height, top widened by 1 m, and the land side changed to 1 : 1.5. Find the new cross-sectional area. Leave both answers in surd form.',
        art: () => geo({ P: { B: [0, 0], A: [4, 4], D: [6, 4], C: [6 + 4 * Math.sqrt(3), 0], E: [4, 0], F: [6, 0] }, segs: 'BC CD DA AB', dash: 'AE DF', right: ['AEB'], arcs: [{ at: 'C', from: 'B', to: 'D', text: '30°', r: 26, tr: 44 }], lab: { E: 's', F: 's' }, scale: 26, label: 'Trapezium cross-section ABCD of an earth bank with heights AE and DF' }),
        try: { ask: 'Have a go at part (a) first.', template: 'BC = {0} m', blanks: [{ kind: 'exact', answer: '6+4√3' }], hint: 'BE = 4 (gradient 1 : 1). FC = [[f:4/tan 30°]].' },
        steps: [
          { why: '(a) Land side 1 : 1: BE = 4. Water side 30°:', text: 'FC = [[f:4/tan 30°]] = 4√3. BC = 4 + 2 + 4√3 = <b>6 + 4√3 m</b>.' },
          { why: '(b) New land side 1 : 1.5: the horizontal part is 1.5 × 4 = 6. New top 3 m.', text: 'New base = 6 + 3 + 4√3 = 9 + 4√3.' },
          { why: 'Area of a trapezium:', text: '[[f:1/2]] × (3 + 9 + 4√3) × 4 = <b>24 + 8√3 m²</b>.' },
        ],
        tip: 'A gradient is rise ÷ run (vertical ÷ horizontal), not rise ÷ slope length.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'A ramp up to an overhead bridge on a park connector has a gradient of 1 : 8 and rises 5 m. How long is the ramp along the slope, to 1 decimal place?', template: '{0} m', blanks: [{ answer: 40.3 }],
          hint: 'The horizontal run is 8 × 5 = 40 m.', solution: ['Length = √(40² + 5²) ≈ <b>40.3 m</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'A water ride has a lift AB going straight up, and two slides. The easier slide BC has gradient 1 : 2 and length 12√5 m. The faster slide AD makes 36° with the ground and starts 8 m further out, so CD = 8 m (C and D are on the ground, with C nearer the lift). How tall is the lift AB, to 1 decimal place?', template: '{0} m', blanks: [{ answer: 11.2 }],
          hint: 'Extend AB down to E on the ground. Slide BC: BE = <i>k</i>, CE = 2<i>k</i>, and <i>k</i>√5 = 12√5.', solution: ['BE = 12 and CE = 24, so DE = 32.', 'AE = 32 tan 36° ≈ 23.2.', 'AB = AE − BE ≈ <b>11.2 m</b>.'] },
      ],
    },
    {
      title: 'Bearings', icon: '🧭', idea: 'Clockwise from north',
      master: {
        prompt: 'A coast guard boat at A is heading for its base C, which is on a bearing of 060° from A. It gets a call from a broken-down boat B on a bearing of 030°, 30 nautical miles away. It goes to B, then sails on a bearing of 110° to C. How far is it from B to C, to 1 decimal place?',
        art: () => { const A = [0, 0], B = go(A, 30, 30), C = go(A, 60, 41.1); return geo({ P: { A, B, C, E: foot(B, A, C), Qa: [A[0], A[1] + 8], Qb: [B[0], B[1] + 8] }, segs: 'AB BC AC', dash: 'BE', right: ['BEA'], hide: 'QaQb', lab: { E: 'se', A: 'sw', B: 'w' }, extra: px => north(px, A, 7) + north(px, B, 7), scale: 6.5, label: 'Triangle of journeys from A to B to C, with north lines at A and B' }); },
        try: { ask: 'Have a go first.', template: 'BC ≈ {0} nautical miles', blanks: [{ answer: 19.6 }], hint: 'Find the three angles of triangle ABC. Then draw BE ⊥ AC.' },
        steps: [
          { why: 'At A: 060° − 030° = 30°. At B: the bearing back to A is 210°, and B to C is 110°.', text: '∠ABC = 210° − 110° = 100°, so ∠ACB = 180° − 30° − 100° = 50°.' },
          { why: 'Draw BE ⊥ AC:', text: 'BE = 30 sin 30° = 15.' },
          { why: 'In triangle BEC:', text: 'BC = [[f:15/sin 50°]] ≈ <b>19.6 nautical miles</b>.' },
        ],
        tip: 'Draw a north line at every point. The back bearing differs by 180°, and angles between bearings at one point are just differences.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'From a ship at A, a lighthouse C is on a bearing of 295°. The ship sails on a bearing of 235° at 25 knots for 2 hours to a pier B. From B, the lighthouse is on a bearing of 340°. Find BC in nautical miles, in surd form.', template: '{0}', blanks: [{ kind: 'exact', answer: '25√6' }],
          hint: 'AB = 50. Find ∠CAB, ∠ABC and ∠ACB, then draw the height from B to AC.', solution: ['∠CAB = 295° − 235° = 60°. At B, the bearing back to A is 055°, so ∠ABC = 360° − 340° + 55° = 75°, and ∠ACB = 45°.', 'Height from B to AC: 50 sin 60° = 25√3.', 'BC = [[f:25√3/sin 45°]] = <b>25√6</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'In an orienteering course A → B → C → A, checkpoint B is 3√2 km from A on a bearing of 155°, and C is on a bearing of 080° from A. ∠ABC = 45°. Find BC in surd form.', template: '{0} km', blanks: [{ kind: 'exact', answer: '3+√3' }],
          hint: '∠BAC = 75°, so ∠ACB = 60°. Draw AH ⊥ BC.', solution: ['AH = BH = 3√2 sin 45° = 3.', 'In triangle AHC, ∠ACH = 60°, so HC = [[f:3/tan 60°]] = √3.', 'BC = <b>3 + √3 km</b>.'] },
      ],
    },
    {
      title: 'Closest approach', icon: '⛈', idea: 'Shortest distance to a path',
      master: {
        prompt: 'A sailing team trains near island A. A thunderstorm centre B is on a bearing of 135° from A, 24√3 km away, moving in a straight line on a bearing of 285°. Later it reaches C, on a bearing of 165° from A. (a) Find BC. (b) Within 20 km of the storm centre there is lightning. If the storm keeps its course, will the island get lightning? Use √3 ≈ 1.732.',
        art: () => { const A = [0, 0], B = go(A, 135, 41.57), C = go(B, 285, 24); const E = foot(A, B, go(B, 285, 60)); return geo({ P: { A, B, C, E, Qa: [A[0], A[1] + 8] }, segs: 'AB AC BC', dash: 'AE CE', right: ['AEB'], hide: 'Qa', lab: { E: 'w', A: 'e' }, extra: px => north(px, A, 7), scale: 6, label: 'Storm path from B through C, with the island A and its closest point E' }); },
        try: { ask: 'Have a go at part (a) first.', template: 'BC = {0} km', blanks: [{ answer: 24 }], hint: 'Find ∠BAC and ∠ABC first.' },
        steps: [
          { why: '∠BAC = 165° − 135° = 30°. The bearing from B back to A is 315°, so ∠ABC = 315° − 285° = 30°.', text: 'Triangle ABC is isosceles with CA = CB.' },
          { why: 'The height from C bisects AB:', text: 'BC = [[f:12√3/cos 30°]] = <b>24 km</b>.' },
          { why: '(b) Closest distance AE, with AE ⊥ the path:', text: 'AE = 24√3 × sin 30° = 12√3 ≈ 20.8 km > 20 km. <b>No lightning on the island</b>, but only just.' },
        ],
        tip: 'The closest point of a straight path is at the foot of the perpendicular. Compare that distance with the danger radius.',
      },
      practice: [
        { id: '4a', level: 2, type: 'blanks', prompt: 'A straight MRT line and a straight road cross at O at an angle of 30°. A block of flats A is on the road, 200 m from O. Everything within 200 m of a train hears it clearly. A train runs along the line at 20 m/s. For how many seconds does the block hear it? Give your answer to 1 decimal place.', template: '{0} s', blanks: [{ answer: 17.3 }],
          hint: 'Distance from A to the line = 200 sin 30° = 100 m. The train is within 200 m along a chord.', solution: ['The train is within 200 m for a stretch of 2√(200² − 100²) = 200√3 ≈ 346.4 m.', 'Time = [[f:346.4/20]] ≈ <b>17.3 s</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, exam: true, type: 'mcq', prompt: 'At Monday\'s flag-raising, a pupil whose eyes are 1.6 m up stands 12 m from a 13.6 m flagpole. What is the largest angle of elevation of the pupil\'s eyes while watching the flag rise?', options: ['45°', '30°', '60°', '90°'], answer: 0,
      hint: 'The top of the pole is 13.6 − 1.6 = 12 m above eye level.', solution: ['tan θ = [[f:12/12]] = 1, so θ = <b>45°</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'The drone club flies a drone over the field. Chloe, on a corridor of the school block with her eyes 15 m above the ground, sees it at an angle of elevation of 10°. At the same moment Wei Ming, on the field 30 m from the foot of the block and with his eyes 1.5 m up, sees it at 30°. The drone is beyond Wei Ming, and the block, Wei Ming and the drone are in one vertical plane. How high is the drone, to the nearest metre?', template: '{0} m', blanks: [{ answer: 29 }],
      hint: 'Let the drone be <i>x</i> m horizontally beyond Wei Ming. Its height is 1.5 + <i>x</i> tan 30° and also 15 + (<i>x</i> + 30) tan 10°.', solution: ['1.5 + <i>x</i> tan 30° = 15 + (<i>x</i> + 30) tan 10°.', '<i>x</i>(tan 30° − tan 10°) = 13.5 + 30 tan 10° ≈ 18.79, so <i>x</i> ≈ 18.79 ÷ 0.401 ≈ 46.9.', 'Height ≈ 1.5 + 46.9 × tan 30° ≈ <b>29 m</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'Daniel writes: "B is on a bearing of 050° from A, so A is on a bearing of 050° from B." What should he write instead?', options: ['A is on a bearing of 230° from B: the back bearing differs by 180°.', 'A is on a bearing of 310° from B.', 'A is on a bearing of 130° from B.', 'His statement is correct.'], answer: 0,
      hint: 'Stand at B and face north. Which way must you turn to face A?', solution: ['Going back reverses the direction, which adds 180°: 050° + 180° = <b>230°</b>.'] },
    { id: 'w2', level: 2, think: 'world', type: 'mcq', prompt: 'Drones must not be flown within 5 km of an airport without a permit. A drone flies in a straight line whose closest point is 4 km from the centre of the airport. What should the pilot conclude?', options: ['The path enters the 5 km zone, so it needs a permit or a new route.', 'It is fine because the start and end points are more than 5 km away.', 'It is fine because 4 km is close to 5 km.', 'Only the closest point matters, and it is outside the zone.'], answer: 0,
      hint: 'If the closest distance is less than the radius, the path crosses the circle.', solution: ['Closest distance 4 km < 5 km, so part of the path is inside the zone. <b>The first option</b>: plan a new route or get a permit.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics (Sec 3–4): angles of elevation and depression, bearings, and trigonometry in two dimensions. Gradient as tan θ links to coordinate geometry.<br><b>Common mistakes.</b> Measuring an angle of depression from the vertical; forgetting the eye height; using slope length instead of horizontal run for a gradient; reading a bearing anticlockwise or forgetting the back bearing.<br><b>Tip.</b> Draw the horizontal (or the north line) at every point before marking any angle. <b>21st Century Competencies.</b> Pupils fix a back-bearing error (critical thinking) and apply a real no-fly rule to a flight path (civic literacy, adaptive thinking). In the story the group keeps off newly laid turf and measures from the footpath (respect, responsibility).',
};

export default { s3t20 };
