// S3 Chapter 5 · Circles — topic 13 (tangents, incircles, regular polygons). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo, plane, onCircle, arcPath } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r1 = v => Math.round(v * 10) / 10;
const SH = 'rgba(75,79,201,0.18)';
const hex = (O, s, a0 = 0) => [0, 1, 2, 3, 4, 5].map(i => onCircle(O, s, a0 + 60 * i));

const s3t13 = {
  id: 's3t13',
  title: 'Lines and Circles',
  beyond: 'Types 2–3 beyond O-level',
  intro: 'A tangent touches a circle at one point and is perpendicular to the radius there. The two tangents from an outside point are equal. Every triangle has an <b>incircle</b> touching all three sides, with its centre where the angle bisectors meet, and every regular polygon fits exactly inside a circle.',
  skills: ['Tangent ⊥ radius; equal tangents', 'The incircle of a triangle', 'Regular polygons and circles'],
  hook: {
    kicker: 'Start here',
    title: 'Can you see Indonesia from the Flyer?',
    story: 'On a class outing, Aisyah\'s group rides the Singapore Flyer. At the top they are about <b>165 m</b> above the sea. The Riau Islands are 20 to 40 km away. How far away is the horizon? The line of sight to the horizon just touches the Earth (radius about 6400 km).',
    talk: [
      { who: 'aisyah', mood: 'think', text: 'The line of sight touches the Earth at the horizon, so it is a tangent.' },
      { who: 'arjun', mood: 'happy', text: 'And a tangent is perpendicular to the radius. So it\'s a right-angled triangle with the Earth\'s centre!' },
      { who: 'chloe', mood: 'think', text: 'The hypotenuse is the Earth\'s radius plus 165 m. Careful with km and m.' },
    ],
    try: { ask: 'How far is the horizon from the top of the Flyer? Give your answer to the nearest km.', template: '{0} km', blanks: [{ answer: 46 }],
      nudge: v => { const d = num(v[0]); if (!(d > 0)) return 'Type a distance in km.'; return d < 10 ? 'That is about how far you see standing on a beach. 165 m up, you see much further: use (6400 + 0.165)² − 6400².' : 'Use <i>d</i>² = (6400 + 0.165)² − 6400², all in km.'; } },
    explorer: {
      title: 'Higher and further',
      intro: 'Slide your height above the sea (in metres). Y is you, H is the horizon and O is the Earth\'s centre. The picture is not to scale.',
      slider: { min: 2, max: 300, step: 1, value: 165, label: 'Height (m)', unit: '' },
      view: h => {
        const R = 6400, d = Math.sqrt((R + h / 1000) ** 2 - R * R), t = 0.35 + 0.5 * Math.sqrt(h / 300);
        const E = [0, 0], top = [0, 3 + t], T = onCircle(E, 3, 90 - 25 * Math.sqrt(h / 300) - 6);
        return {
          svg: geo({ P: { O: E, Y: top, H: T }, circles: [{ c: 'O', r: 3, fill: 'rgba(60,150,220,0.15)' }], segs: 'OY OH YH', right: ['OHY'], lab: { O: 's', Y: 'n', H: 'e' }, scale: 40, maxw: 300, label: 'The Earth, an observer above it and the line of sight touching the Earth at the horizon' }),
          readout: `<i>d</i> = √((6400 + ${h / 1000})² − 6400²) ≈ <b>${r1(d)} km</b>`,
          note: h >= 160 && h <= 170 ? 'From the top of the Flyer the horizon is about 46 km away, so the nearer islands are in view on a clear day.' : '',
        };
      },
    },
    build: {
      head: 'Now for any height',
      intro: 'The Earth has radius <i>R</i> and you are <i>h</i> above the surface. Type <i>d</i>², where <i>d</i> is the distance to the horizon.',
      rows: [{ label: '<i>d</i>² = ', answer: '2Rh+h^2', show: '2Rh + h²' }],
      after: '<i>d</i>² = (<i>R</i> + <i>h</i>)² − <i>R</i>² = 2<i>Rh</i> + <i>h</i>². Because <i>h</i> is tiny next to <i>R</i>, <i>d</i> ≈ √(2<i>Rh</i>): four times as high only sees twice as far.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'From the 280 m-high roof of one of Singapore\'s tallest buildings, how far is the horizon? Use <i>R</i> = 6400 km and give your answer to the nearest km.', template: '{0} km', blanks: [{ answer: 60 }],
      hint: '<i>d</i>² = 2 × 6400 × 0.28 + 0.28².', solution: ['<i>d</i>² ≈ 3584.1, so <i>d</i> ≈ <b>60 km</b>.'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: 'We waited our turn at the window so everyone in the capsule could look. I could see ships, and the islands faintly!' },
      { who: 'leo', mood: 'teach', text: 'Tangent meets radius at 90°. Whenever you see a tangent, join the radius to the point where it touches.' },
    ],
  },
  types: [
    {
      title: 'Tangents', icon: '⟂', idea: 'Join the radius',
      master: {
        prompt: 'In triangle ABC, ∠ACB = 90°, AC = 6 and BC = 8. D is on BC, and folding along AD takes C to a point C′ on AB. O is on AB, and the circle with centre O passes through A and D. Show that BC is a tangent to the circle, and find its radius.',
        art: () => geo({ P: { C: [0, 0], A: [0, 6], B: [8, 0], D: [3, 0], O: [3, 3.75], 'C′': [4.8, 2.4] }, segs: 'CA CB AB AD OD DC′', dash: 'DC′', circles: [{ c: 'O', r: 3.75, dash: true }], right: ['ACB'], lab: { C: 'sw', A: 'nw', B: 'se', D: 's', O: 'ne', 'C′': 'ne' }, scale: 26, label: 'Right triangle ACB with D on BC; AD folds C onto C′ on AB; a circle centred O on AB passes through A and D' }),
        try: { ask: 'Have a go first.', template: 'radius = {0}', blanks: [{ answer: 3.75 }], hint: 'Folding means AD bisects ∠CAB. Show OD ∥ AC, then use similar triangles OBD and ABC.' },
        steps: [
          { why: 'The fold makes ∠OAD = ∠CAD. OA = OD, so ∠ODA = ∠OAD.', text: '∠ODA = ∠CAD, so OD ∥ AC (alternate angles).' },
          { why: 'AC ⊥ BC, so OD ⊥ BC at D, a point on the circle.', text: '<b>BC is a tangent</b> at D.' },
          { why: 'AB = 10. With radius <i>r</i>, OB = 10 − <i>r</i>, and triangles OBD and ABC are similar.', text: '[[f:r/6]] = [[f:10 − r/10]] → 16<i>r</i> = 60 → <b><i>r</i> = 3.75</b>.' },
        ],
        tip: 'To prove a line is a tangent: if you know where it touches, join the radius there and show it is perpendicular. If you don\'t, drop a perpendicular from the centre and show it equals the radius.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'A set square with a 60° angle stands on a ruler, its 60° corner at A on the ruler. A round coaster touches the slanted edge of the set square and touches the ruler at B, outside the set square, with AB = 3 cm. Find the diameter of the coaster.', template: '{0} cm', blanks: [{ kind: 'exact', answer: '6√3' }],
          art: () => { const O = [3, 3 * Math.sqrt(3)]; return geo({ P: { A: [0, 0], B: [3, 0], O, S: [-3, 5.196], K: [-3, 0], L: [-6, 0], R: [9, 0] }, fills: [['ASK', '#e6e9f2']], segs: 'LR AS SK OB OA', dash: 'OA', circles: [{ c: 'O', r: 3 * Math.sqrt(3) }], right: ['ABO'], lab: { A: 's', B: 's', O: 'e' }, hide: 'SKLR', scale: 18, label: 'A set square edge rising from A at 120° to the ruler; a circle touching that edge and the ruler at B' }); },
          hint: 'The two tangents from A are equal, so AO bisects the 120° angle between the slanted edge and the ruler.', solution: ['The angle between the edge and the ruler on the coaster\'s side is 180° − 60° = 120°, and AO bisects it: ∠OAB = 60°.', 'OB ⊥ AB, so OB = 3 tan 60° = 3√3. Diameter <b>6√3 cm</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'ABCD has AD ∥ BC and AB ⊥ BC. A quarter circle with centre B and radius BA meets BC at F. AD and CD touch the arc at A and E. AB = 15 and BC = 17. Find AD.', template: 'AD = {0}', blanks: [{ answer: 9 }],
          art: () => geo({ P: { B: [0, 0], A: [0, 15], C: [17, 0], D: [9, 15], F: [15, 0], E: [9.88, 11.3] }, segs: 'AB BC CD DA BE', dash: 'BE', right: ['ABC'], lab: { B: 'sw', A: 'nw', C: 'se', D: 'ne', F: 's', E: 'e' }, extra: px => arcPath(px, [0, 0], 15, 0, 90), scale: 13, label: 'Right trapezoid ABCD with a quarter circle centred B touching AD at A and CD at E' }),
          hint: 'DA = DE (equal tangents) and CE = √(17² − 15²).', solution: ['CE = √(289 − 225) = 8, and DE = DA = <i>x</i>, so CD = <i>x</i> + 8.', 'The trapezoid has height 15: (<i>x</i> + 8)² = 15² + (17 − <i>x</i>)².', '16<i>x</i> + 64 = 514 − 34<i>x</i> → <b><i>x</i> = 9</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'PA and PB touch a circle at A and B, and ∠APB = 80°. C is any other point on the circle. Find all possible sizes of ∠ACB.', template: '∠ACB = {0}°', blanks: [{ kind: 'set', answer: [50, 130] }],
          hint: '∠AOB = 100°. C can be on either arc AB.', solution: ['∠OAP = ∠OBP = 90°, so ∠AOB = 360° − 180° − 80° = 100°.', 'On the major arc, ∠ACB = 50°; on the minor arc, 180° − 50° = 130°. <b>50° or 130°</b>.'] },
      ],
    },
    {
      title: 'The incircle', icon: '◎', idea: 'Equal tangents, angle bisectors',
      master: {
        prompt: 'Triangle ABC has ∠C = 90°, AC = 5 and BC = 12. Its incircle has centre O. Find the area of the sector of the incircle between OA and OB (the part facing AB).',
        art: () => { const O = [2, 2]; const a = Math.atan2(3, -2) * 180 / Math.PI, b = Math.atan2(-2, 10) * 180 / Math.PI; return geo({ P: { C: [0, 0], A: [0, 5], B: [12, 0], O }, segs: 'CA CB AB OA OB', circles: [{ c: 'O', r: 2 }], right: ['ACB'], lab: { C: 'sw', A: 'nw', B: 'se', O: 's' }, extra: px => arcPath(px, O, 2, b, a, { sector: true, fill: SH, stroke: 'none' }), scale: 26, label: 'Right triangle with its incircle; the sector between OA and OB is shaded' }); },
        try: { ask: 'Have a go first.', template: '{0}', blanks: [{ kind: 'exact', answer: '3π/2' }], hint: 'Find the radius <i>r</i> from the tangent lengths (or from area = [[f:1/2]]<i>r</i> × perimeter). Then find ∠AOB.' },
        steps: [
          { why: 'AB = 13. The tangent lengths from C are both <i>r</i>, so (5 − <i>r</i>) + (12 − <i>r</i>) = 13.', text: '<i>r</i> = 2.' },
          { why: 'OA and OB bisect ∠A and ∠B, which add up to 90°.', text: '∠AOB = 180° − [[f:1/2]] × 90° = 135°.' },
          { why: 'Sector area:', text: '[[f:135/360]] × π × 2² = <b>[[f:3π/2]]</b>.' },
        ],
        tip: 'Incircle facts: tangent lengths from each corner are equal; area = [[f:1/2]]<i>r</i> × perimeter; ∠BOC = 90° + [[f:1/2]]∠A. In a right-angled triangle, <i>r</i> = [[f:a + b − c/2]].',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'The incircle of triangle ABC has centre O and ∠A = 54°. Find ∠BOC.', template: '{0}°', blanks: [{ answer: 117 }],
          hint: '∠OBC + ∠OCB = [[f:1/2]](∠B + ∠C).', solution: ['∠B + ∠C = 126°, so ∠OBC + ∠OCB = 63°.', '∠BOC = 180° − 63° = <b>117°</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'AB is a diameter of the circle through A, B and C, and D is the centre of the incircle of triangle ABC. Find ∠ADB.', template: '{0}°', blanks: [{ answer: 135 }],
          hint: '∠ACB = 90°.', solution: ['∠ADB = 90° + [[f:1/2]] × 90° = <b>135°</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'The incircle of a right-angled triangle ABC (∠C = 90°) touches AB at D, with AD = 6 and BD = 4. Find the area of the triangle.', template: '{0}', blanks: [{ answer: 24 }],
          hint: 'Let the radius be <i>r</i>. The legs are 6 + <i>r</i> and 4 + <i>r</i>.', solution: ['(6 + <i>r</i>)² + (4 + <i>r</i>)² = 10² → <i>r</i>² + 10<i>r</i> − 24 = 0 → <i>r</i> = 2.', 'Legs 8 and 6, area <b>24</b>.'] },
        { id: '2d', level: 2, type: 'blanks', prompt: 'For a hanging mobile, Chloe cuts the incircle out of a triangular card ABC with perimeter 15 cm and AC = 4 cm. Her first cut is a straight line DE that touches the circle, with D on AB and E on BC, removing a small triangle BDE. Find the perimeter of triangle BDE.', template: '{0} cm', blanks: [{ answer: 7 }],
          hint: 'Use equal tangents for every corner. BDE\'s perimeter is twice the tangent length from B.', solution: ['The tangents from B to the circle have length [[f:1/2]](15) − AC = 7.5 − 4 = 3.5 cm.', 'DE splits into the two tangent pieces from D and E, so BD + DE + EB = 2 × 3.5 = <b>7 cm</b>.'] },
      ],
    },
    {
      title: 'Regular polygons and circles', icon: '⬡', idea: 'Centre angle 360° ÷ n',
      master: {
        prompt: 'A regular hexagon ABCDEF is inscribed in a circle, and M is a point on the minor arc AB. Find ∠CME.',
        art: () => { const P = {}; 'ABCDEF'.split('').forEach((k, i) => { P[k] = onCircle([0, 0], 3, 120 + 60 * i); }); P.M = onCircle([0, 0], 3, 150); P.O = [0, 0]; return geo({ P, segs: 'AB BC CD DE EF FA MC ME', circles: [{ c: 'O', r: 3 }], hide: 'O', dots: true, scale: 34, label: 'Regular hexagon ABCDEF in a circle, M on the arc AB, joined to C and E' }); },
        try: { ask: 'Have a go first.', template: '∠CME = {0}°', blanks: [{ answer: 60 }], hint: 'What angle does arc CE (through D) make at the centre?' },
        steps: [
          { why: 'Each side of a regular hexagon subtends 360° ÷ 6 = 60° at the centre.', text: 'Arc CDE subtends 120° at O.' },
          { why: 'M is on the other arc, so it sees CE at half the central angle.', text: '<b>∠CME = 60°</b>.' },
        ],
        tip: 'Regular <i>n</i>-gon: central angle [[f:360°/n]], exterior angle [[f:360°/n]], interior angle 180° − [[f:360°/n]]. Join the centre to the vertices to make <i>n</i> congruent isosceles triangles.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'A, B and C are consecutive vertices of a regular polygon and ∠BAC = 10°. How many sides does the polygon have?', template: '{0}', blanks: [{ answer: 18 }],
          hint: 'Triangle ABC is isosceles; its base angles are half an exterior angle.', solution: ['Exterior angle = 2 × 10° = 20°, so <i>n</i> = 360 ÷ 20 = <b>18</b>.'] },
        { id: '3b', level: 1, type: 'blanks', prompt: 'Regular pentagon ABCDE is inscribed in a circle. Find ∠ACD.', template: '{0}°', blanks: [{ answer: 72 }],
          hint: 'Interior angle 108°; ∠BCA = ∠BAC.', solution: ['∠BCA = (180° − 108°) ÷ 2 = 36°, so ∠ACD = 108° − 36° = <b>72°</b>.', 'Or: arc AED is 2 × 72° = 144°, so ∠ACD = 72°.'] },
        { id: '3c', level: 2, type: 'blanks', prompt: 'A Peranakan-style tile is a regular hexagon of side 2. Arcs of radius 2 are drawn with each vertex as centre, making a six-petal flower that meets at the centre. Find the total area of the petals.', template: '{0}', blanks: [{ kind: 'exact', answer: '8π-12√3' }],
          art: () => { const V = hex([0, 0], 2, 0); const P = {}; 'ABCDEF'.split('').forEach((k, i) => { P[k] = V[i]; }); return geo({ P, segs: 'AB BC CD DE EF FA', dots: false, extra: px => V.map((c, i) => arcPath(px, c, 2, 60 * i + 120, 60 * i + 240, { stroke: '#e0564a', fill: 'none', w: 1.6 })).join(''), scale: 50, label: 'Regular hexagon with six arcs centred at its vertices forming a flower' }); },
          hint: 'Each petal is two segments of a circle of radius 2, each cut off by a chord that subtends 60°.', solution: ['One segment = [[f:60/360]] × 4π − [[f:√3/4]] × 4 = [[f:2π/3]] − √3.', 'Each petal is two segments, and there are six petals: 12 × ([[f:2π/3]] − √3) = <b>8π − 12√3</b>.'] },
        { id: '3d', level: 2, type: 'blanks', prompt: 'Identical regular pentagons are placed edge to edge in a ring around a centre O, each sharing one edge with each neighbour. How many pentagons are needed to close the ring?', template: '{0}', blanks: [{ answer: 10 }],
          hint: 'At each inner vertex, two pentagon angles of 108° meet. What is left over is the angle of the inner polygon.', solution: ['Inner angle = 360° − 2 × 108° = 144°, the interior angle of a regular 10-gon.', 'So <b>10</b> pentagons.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'PA touches a circle with centre O at A. PO extended meets the circle again at C, and the chord AB is parallel to PC. ∠APO = 30°. Find ∠BCP.', options: ['30°', '45°', '60°', '75°'], answer: 2,
      hint: '∠AOP = 60°. Use AB ∥ PC.', solution: ['∠OAP = 90°, so ∠AOP = 60° and ∠AOC = 120°.', 'AB ∥ OC gives ∠OAB = 180° − 120° = 60°; OA = OB, so triangle OAB is equilateral and ∠BOC = 60°: triangle OBC is equilateral.', '<b>∠BCP = 60°</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'The light on a lighthouse is 32 m above the sea. A ship\'s lookout is 10 m above the sea. Taking <i>R</i> = 6400 km and <i>d</i> ≈ √(2<i>Rh</i>), what is the greatest distance at which the lookout can see the light? Give your answer to 1 decimal place.', template: '{0} km', blanks: [{ answer: 31.6 }],
      hint: 'The line of sight just grazes the sea between them: add the two horizon distances.', solution: ['√(2 × 6400 × 0.032) ≈ 20.24 km and √(2 × 6400 × 0.010) ≈ 11.31 km.', 'Total ≈ <b>31.6 km</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'To show that line PT is a tangent to a circle with centre O at T, Arjun writes: "PT meets the circle at T, and OT is a radius. So PT is a tangent." What is missing?', options: ['He must show OT ⊥ PT: many lines through T cut the circle at a second point.', 'Nothing is missing.', 'He must show PT = OT.', 'He must show P is on the circle.'], answer: 0,
      hint: 'Draw a line through T that is not a tangent. Does it still pass through T?', solution: ['Every line through T meets the circle at T. Only the one perpendicular to OT touches it there and nowhere else. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'explain', type: 'mcq', prompt: 'Why does the centre of a triangle\'s incircle lie on all three angle bisectors? Choose the best explanation.', options: ['The centre is the same distance (the radius) from all three sides, and points equally far from two sides of an angle lie on its bisector.', 'The angle bisectors always meet at the middle of the triangle.', 'The incircle passes through the three corners.', 'Because the triangle is equilateral.'], answer: 0,
      hint: 'What is the same about the distances from the centre to the three sides?', solution: ['The incircle touches all three sides, so its centre is <i>r</i> from each side. A point equally far from two lines that meet lies on a bisector of their angle. <b>The first option</b>.'] },
    { id: 'c', level: 2, exam: true, type: 'blanks', prompt: 'AB is a diameter of a circle with centre O, C is on the circle, and P is outside it with OP ∥ AC and ∠OBP = 90°. You can show PC is a tangent. If AO = 3 and OP = 5, find AC.', template: 'AC = {0}', blanks: [{ answer: 3.6 }],
      hint: 'Show triangles OCP and OBP are congruent. Then ∠BAC = ∠BOP.', solution: ['OP ∥ AC gives ∠POB = ∠CAO and ∠POC = ∠OCA = ∠OAC, so ∠POC = ∠POB. With OC = OB and OP shared, triangles POC and POB are congruent (SAS), so ∠OCP = ∠OBP = 90°: PC is a tangent.', 'cos ∠BAC = cos ∠BOP = [[f:3/5]]. ∠ACB = 90°, so AC = AB cos ∠BAC = 6 × [[f:3/5]] = <b>3.6</b>.'] },
    { id: 'd', level: 3, exam: true, type: 'blanks', prompt: 'ABCD is inscribed in a circle with diameter BD = 2√2, and CA bisects ∠BCD. AE ∥ BD meets CB extended at E, and ∠AEB = 60°. Find AC.', template: 'AC = {0}', blanks: [{ kind: 'exact', answer: '1+√3' }],
      hint: '∠BCA = 45°, so arc AB is a quarter circle: OA ⊥ BD, and AB = AD = 2. Then ∠ACB = 45° and ∠ABC = …', solution: ['∠BCD = 90° so ∠BCA = 45° and ∠AOB = 90°. With radius √2, AB = AD = 2. (So OA ⊥ AE: AE is a tangent.)', 'AE ∥ BD gives ∠BAE = ∠ABD = 45°, so in triangle ABE, ∠ABE = 180° − 60° − 45° = 75°. So ∠ABC = 105° and ∠BAC = 180° − 105° − 45° = 30°.', 'Sine rule in triangle ABC: [[f:AC/sin 105°]] = [[f:AB/sin 45°]] → AC = 2√2 × sin 105° = <b>1 + √3</b>.'] },
    { id: 'e', level: 3, exam: true, type: 'proof', prompt: 'AB is a diameter of a circle with centre O. C and D are on the circle with arc AD = arc DC = arc CB. DF ⊥ BC at F. Prove that DF is a tangent to the circle.',
      hint: 'Join OD. Each of the three arcs is 60°.', solution: ['Each arc is 180° ÷ 3 = 60°.', '∠DOB = 120° (arcs DC and CB), and OD = OB, so ∠ODB = ∠OBD = 30°.', '∠DBC = [[f:1/2]] × arc DC = 30° = ∠ODB, so OD ∥ BC (alternate angles).', 'DF ⊥ BC, so DF ⊥ OD at D: <b>DF is a tangent</b>.'],
      checklist: ['I used the 60° arcs to find ∠ODB and ∠DBC.', 'I showed OD ∥ BC with equal alternate angles.', 'I concluded DF ⊥ OD at a point on the circle.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics (Sec 3–4): tangent perpendicular to radius, and equal tangents from an external point. Types 2–3 (incircles, regular polygons in circles) go beyond the syllabus but use only angle facts pupils know.<br><b>Common mistakes.</b> Claiming tangency because a line "touches" in a sketch; forgetting the second possible angle when a point can be on either arc; mixing m and km.<br><b>Tip.</b> "Join the radius to the point of contact" opens almost every tangent problem. <b>21st Century Competencies.</b> Pupils spot a gap in a classmate\'s tangent argument (critical thinking), explain why the incentre lies on the bisectors (communication), and model a real line-of-sight problem (adaptive thinking). In the story, the group takes turns at the window so everyone can see (care, respect).',
};

export default { s3t13 };
