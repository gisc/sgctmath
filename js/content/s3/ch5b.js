// S3 Chapter 5 · Circles — topic 12 (arcs, sectors and cones). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo, onCircle, arcPath } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;
const SH = 'rgba(75,79,201,0.18)';

// Half a running track: lane n's bend is a semicircle of radius 36.5 + 1.22(n − 1).
function track(n) {
  const W = 360, H = 236, cx = 140, cy = 118;
  let g = '';
  for (let i = 1; i <= 8; i++) {
    const r = 46 + 9 * (i - 1), hot = i === n || i === 1, col = i === n ? '#e0564a' : i === 1 ? '#4b4fc9' : '#c9cfd9';
    g += `<path d="M ${cx + 200} ${cy - r} L ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} L ${cx + 200} ${cy + r}" fill="none" stroke="${col}" stroke-width="${hot ? 3 : 1.5}"/>`;
  }
  g += `<text x="${cx + 8}" y="${cy + 5}" font-size="13" fill="#1f2a44">one bend = half a circle</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Half of a running track with eight lanes; lane 1 and lane ${n} are highlighted" style="max-width:${W}px;width:100%;height:auto">${g}</svg>`;
}

const s3t12 = {
  id: 's3t12',
  title: 'Arcs, Sectors and Cones',
  intro: 'An arc is a fraction of the whole circumference, and a sector is the same fraction of the whole disc: for an angle of <i>n</i>°, arc length = [[f:n/360]] × 2π<i>r</i> and sector area = [[f:n/360]] × π<i>r</i>². In radians, these become <i>s</i> = <i>rθ</i> and <i>A</i> = [[f:1/2]]<i>r</i>²<i>θ</i>. Rolling a sector into a cone turns the arc into the base circumference and the radius into the slant height.',
  skills: ['Arc length in degrees and radians', 'Sector and segment areas', 'Cones from sectors'],
  hook: {
    kicker: 'Start here',
    title: 'Why do outer lanes start ahead?',
    story: 'It is Sports Day and Arjun is helping Mr Tan mark the start lines for the 200 m. The race runs round one bend (a semicircle) and then down the straight. Each lane is <b>1.22 m</b> wide, so the bend in lane 2 has a radius 1.22 m bigger than the bend in lane 1.',
    talk: [
      { who: 'arjun', mood: 'think', text: 'Lane 2 is 1.22 m further out, so it should start 1.22 m ahead?' },
      { who: 'chloe', mood: 'think', text: 'But the extra width is added all the way round the bend.' },
      { who: 'weiming', mood: 'happy', text: 'And we don\'t even know the radius of lane 1. Does it matter?' },
    ],
    try: { ask: 'How far ahead of lane 1 should lane 2 start? Give your answer to 2 decimal places.', template: '{0} m', blanks: [{ answer: 3.83 }],
      nudge: v => { const x = num(v[0]); if (!(x > 0)) return 'Type a distance in metres.'; if (Math.abs(x - 1.22) < 0.01) return 'That is the extra width, but the runner goes half way round a circle that is bigger all round. Compare the two half-circumferences.'; return `Half the circumference of a circle is π<i>r</i>. Work out π(<i>r</i> + 1.22) − π<i>r</i>.`; } },
    explorer: {
      title: 'Lane by lane',
      intro: 'Pick a lane. Lane 1\'s bend has radius 36.5 m (a standard track).',
      slider: { min: 1, max: 8, step: 1, value: 2, label: 'Lane', unit: '' },
      view: n => {
        const r = 36.5 + 1.22 * (n - 1), bend = Math.PI * r, ahead = Math.PI * 1.22 * (n - 1);
        return {
          svg: track(n),
          readout: `Lane ${n}: radius ${r2(r)} m, bend π × ${r2(r)} = ${r2(bend)} m. Start <b>${r2(ahead)} m</b> ahead of lane 1.`,
          note: n === 2 ? 'Each lane further out adds π × 1.22 ≈ 3.83 m, whatever the radius of lane 1.' : '',
        };
      },
    },
    build: {
      head: 'Now for any lane',
      intro: 'Each lane is <i>w</i> m wide. Fill in how far ahead of lane 1 the runner in lane <i>n</i> starts, as a multiple of π.',
      rows: [
        { label: '200 m (one bend): π × ', answer: '(n-1)w', show: '(n − 1)w' },
        { label: '400 m (two bends): π × ', answer: '2(n-1)w', show: '2(n − 1)w' },
      ],
      after: 'π(<i>r</i> + <i>d</i>) − π<i>r</i> = π<i>d</i>: the radius of lane 1 cancels out. The start lines only depend on how far out the lane is.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'In the 400 m, how far ahead of lane 1 does the runner in lane 8 start? Take the lane width as 1.22 m and give your answer to 1 decimal place.', template: '{0} m', blanks: [{ answer: 53.7 }],
      hint: '2 × (8 − 1) × 1.22 × π.', solution: ['2 × 7 × 1.22 × π = 17.08π ≈ <b>53.7 m</b>.'] },
    wrap: [
      { who: 'arjun', mood: 'happy', text: 'Mr Tan\'s old chart says 53.7 m for lane 8. We checked it ourselves before painting, so nobody gets an unfair start.' },
      { who: 'leo', mood: 'teach', text: 'An arc is a fraction of the circumference. Find the angle and the radius, and the rest is one line.' },
    ],
  },
  types: [
    {
      title: 'Arc length', icon: '◠', idea: 'Angle and radius first',
      master: {
        prompt: 'On a grid of unit squares, C = (0, 0), B = (1, 3) and A = (4, 2). A circle passes through A, B and C, and D is a point on arc AB with ∠BCD = 30°. Find the length of the minor arc AD.',
        art: () => { const O = [2, 1], R = Math.sqrt(5), D = [2 + R * Math.cos(Math.atan2(1, 2) + Math.PI / 6), 1 + R * Math.sin(Math.atan2(1, 2) + Math.PI / 6)]; return geo({ P: { C: [0, 0], B: [1, 3], A: [4, 2], D, O }, segs: 'CB BA CA CD', dash: 'CA', circles: [{ c: 'O', r: R }], right: ['CBA'], lab: { C: 'sw', B: 'n', A: 'e', D: 'ne', O: 's' }, extra: px => { let g = ''; for (let i = -1; i <= 5; i++) { const a = px([i, -1]), b = px([i, 4]), c = px([-1, i]), d = px([5, i]); g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#e3e7ee"/><line x1="${c[0]}" y1="${c[1]}" x2="${d[0]}" y2="${d[1]}" stroke="#e3e7ee"/>`; } return g; }, scale: 40, label: 'Grid with C at the origin, B at (1, 3) and A at (4, 2); the circle through A, B and C has diameter CA; D is on arc AB' }); },
        try: { ask: 'Have a go first. Leave π and any surds in your answer.', template: '{0}', blanks: [{ kind: 'exact', answer: '√5π/6' }], hint: 'Show ∠CBA = 90°, so CA is a diameter. Then find ∠ACB.' },
        steps: [
          { why: 'CB has gradient 3 and BA has gradient −[[f:1/3]], so ∠CBA = 90° and CA is a diameter.', text: 'CA = √(4² + 2²) = 2√5, so the radius is √5.' },
          { why: 'CB = √10 and BA = √10, so triangle CBA is isosceles and right-angled.', text: '∠ACB = 45°, so ∠ACD = 45° − 30° = 15°.' },
          { why: 'The arc AD subtends twice this at the centre.', text: 'Arc AD = [[f:30/360]] × 2π × √5 = <b>[[f:√5π/6]]</b>.' },
        ],
        tip: 'Arc length = [[f:n/360]] × 2π<i>r</i>. The work is in finding <i>n</i> (often through an angle on the circle) and <i>r</i>.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'In a circle, a central angle of 45° stands on an arc of length 2π cm. Find the radius.', template: '{0} cm', blanks: [{ answer: 8 }],
          hint: '[[f:45/360]] × 2π<i>r</i> = 2π.', solution: ['[[f:1/8]] × 2π<i>r</i> = 2π, so <b><i>r</i> = 8 cm</b>.'] },
        { id: '1b', level: 1, type: 'blanks', prompt: 'At the Science Centre, a weight is lifted by a rope over a pulley of radius 12 cm. The rope does not slip. The pulley turns through 36°. How far does the weight rise?', template: '{0} cm', blanks: [{ kind: 'exact', answer: '12π/5' }],
          art: () => geo({ P: { O: [0, 0], P: onCircle([0, 0], 1.2, 126), L: [-1.2, -2.4], R: [1.2, -2.4], U: [-1.2, 0], V: [1.2, 0] }, circles: [{ c: 'O', r: 1.2 }], segs: 'OP UL VR', hide: 'LRUV', dots: false, extra: px => { const a = px([0.85, -2.4]), b = px([1.55, -3.1]); return `<rect x="${a[0]}" y="${a[1]}" width="${b[0] - a[0]}" height="${b[1] - a[1]}" fill="#c9cfd9" stroke="#1f2a44"/>`; }, scale: 50, label: 'A pulley with a rope over it; one end hangs down to a weight' }),
          hint: 'The weight rises by the length of rope that passes over the wheel: the arc for 36°.', solution: ['[[f:36/360]] × 2π × 12 = [[f:12π/5]] = <b>2.4π cm</b> (about 7.5 cm).'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'An arc of a circle of radius 6 cm has length 15 cm. Find the angle it subtends at the centre, in radians and in degrees (to 1 decimal place).', template: '{0} rad = {1}°', blanks: [{ answer: 2.5, label: 'radians' }, { answer: 143.2, label: 'degrees' }],
          hint: '<i>s</i> = <i>rθ</i>, and π rad = 180°.', solution: ['<i>θ</i> = 15 ÷ 6 = 2.5 rad.', '2.5 × [[f:180/π]] ≈ <b>143.2°</b>.'] },
        { id: '1d', level: 2, type: 'blanks', prompt: 'Lines <i>a</i> ∥ <i>b</i>, and a line <i>m</i> meets them at A and B. With centre A and radius AB = 6, an arc is drawn meeting <i>b</i> at C and <i>a</i> at D, on the same side of <i>m</i>. ∠ADB = 25°. Find the length of arc CB.', template: '{0}', blanks: [{ kind: 'exact', answer: '8π/3' }],
          hint: 'AD = AB, so ∠ABD = 25° and ∠DAB = 130°. Then use the parallel lines in triangle ABC.', solution: ['∠DAB = 180° − 2 × 25° = 130°, so ∠ABC = 180° − 130° = 50° (co-interior angles).', 'AB = AC, so ∠ACB = 50° and ∠BAC = 80°.', 'Arc CB = [[f:80/360]] × 2π × 6 = <b>[[f:8π/3]]</b>.'] },
      ],
    },
    {
      title: 'Sector and segment areas', icon: '◔', idea: 'Sector minus triangle',
      master: {
        prompt: 'A, B, C and D are on a circle with centre O and radius 3. Arc AB = arc CD and ∠DBC = 25°. Find the area of sector OAB.',
        art: () => geo({ P: { O: [0, 0], A: [-3, 0], D: [3, 0], B: onCircle([0, 0], 3, 230), C: onCircle([0, 0], 3, 310) }, circles: [{ c: 'O', r: 3 }], segs: 'AD OA OB BD BC', lab: { O: 'n' }, extra: px => arcPath(px, [0, 0], 3, 180, 230, { sector: true, fill: SH, stroke: 'none' }), scale: 32, label: 'Circle with A and D at the ends of a diameter; B and C on the lower arc; sector OAB shaded' }),
        try: { ask: 'Have a go first.', template: '{0}', blanks: [{ kind: 'exact', answer: '5π/4' }], hint: 'The angle at the centre on arc CD is 2 × 25°.' },
        steps: [
          { why: '∠DOC = 2∠DBC.', text: '∠DOC = 50°, and equal arcs have equal central angles, so ∠AOB = 50°.' },
          { why: 'Sector area = [[f:n/360]] × π<i>r</i>².', text: '[[f:50/360]] × 9π = <b>[[f:5π/4]]</b>.' },
        ],
        tip: 'A <b>segment</b> (between a chord and its arc) is a sector minus a triangle: [[f:1/2]]<i>r</i>²<i>θ</i> − [[f:1/2]]<i>r</i>² sin <i>θ</i>, with <i>θ</i> in radians.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'A paper sector OAB has radius 4. It is folded along AB and O lands exactly on a point C of the arc AB. Find the area between the arc and the two chords AC and CB.', template: '{0}', blanks: [{ kind: 'exact', answer: '16π/3-8√3' }],
          art: () => geo({ P: { O: [0, 0], A: onCircle([0, 0], 4, 150), B: onCircle([0, 0], 4, 30), C: [0, 4] }, segs: 'OA OB AB AC CB', dash: 'AB', extra: px => arcPath(px, [0, 0], 4, 30, 150), scale: 34, label: 'Sector OAB folded so that O lands on C on the arc; OACB is a rhombus' }),
          hint: 'OA = AC = OC = 4, so triangle OAC is equilateral and ∠AOB = 120°.', solution: ['OACB is a rhombus made of two equilateral triangles of side 4, so ∠AOB = 120°.', 'Sector = [[f:120/360]] × 16π = [[f:16π/3]]; rhombus = 2 × [[f:√3/4]] × 16 = 8√3.', 'Area = <b>[[f:16π/3]] − 8√3</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'A round study table has radius 50 cm. One side folds down along a straight hinge, a chord that subtends 2 radians at the centre. Find the area of the fold-down flap, to the nearest cm².', template: '{0} cm²', blanks: [{ answer: 1363 }],
          hint: 'Segment = [[f:1/2]]<i>r</i>²(<i>θ</i> − sin <i>θ</i>), with <i>θ</i> in radians.', solution: ['[[f:1/2]] × 2500 × (2 − sin 2) = 1250 × (2 − 0.9093) ≈ <b>1363 cm²</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'Triangle ABC has ∠A = 90° and AB = AC = 8 cm. An arc with centre C and radius CA meets CB at D. Find the length of arc AD, leaving π in your answer.', template: '{0} cm', blanks: [{ kind: 'exact', answer: '2π' }],
          hint: '∠C = 45°.', solution: ['[[f:45/360]] × 2π × 8 = <b>2π cm</b>.'] },
      ],
    },
    {
      title: 'Cones from sectors', icon: '🔺', idea: 'Arc becomes the base',
      master: {
        prompt: 'A sector of radius 6 cm and angle 120° is rolled up to form the curved surface of a cone. Find the area of the cone\'s base.',
        art: () => geo({ P: { O: [0, 0], A: onCircle([0, 0], 6, 30), B: onCircle([0, 0], 6, 150), T: [0, 6] }, segs: 'OA OB', hide: 'T', dots: false, lens: [['OA', '6 cm', -14]], arcs: [{ at: 'O', from: 'A', to: 'B', text: '120°', r: 26 }], extra: px => arcPath(px, [0, 0], 6, 30, 150), lab: { O: 's' }, scale: 22, label: 'A sector with radius 6 cm and angle 120°' }),
        try: { ask: 'Have a go first.', template: '{0} cm²', blanks: [{ kind: 'exact', answer: '4π' }], hint: 'The arc becomes the circumference of the base.' },
        steps: [
          { why: 'Arc length:', text: '[[f:120/360]] × 2π × 6 = 4π cm.' },
          { why: 'This is the base circumference 2π<i>r</i>.', text: '<i>r</i> = 2, so the base area is π × 2² = <b>4π cm²</b>.' },
        ],
        tip: 'Sector radius = slant height <i>l</i>; arc length = 2π<i>r</i>. The curved surface area is π<i>rl</i>, and the sector angle is [[f:r/l]] × 360°.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'The net of a cone\'s curved surface is a sector of angle 90°, and the slant height is 40 cm. Find the base radius.', template: '{0} cm', blanks: [{ answer: 10 }],
          hint: '[[f:r/l]] × 360° = 90°.', solution: ['<i>r</i> = 40 × [[f:90/360]] = <b>10 cm</b>.'] },
        { id: '3b', level: 1, type: 'blanks', prompt: 'A cone has base radius 3 and slant height 12. Find the angle of the sector that forms its curved surface.', template: '{0}°', blanks: [{ answer: 90 }],
          hint: '[[f:3/12]] × 360°.', solution: ['[[f:3/12]] × 360° = <b>90°</b>.'] },
        { id: '3c', level: 2, type: 'blanks', prompt: 'At a heritage craft workshop, Aisyah weaves a cone-shaped sun hat from bamboo strips. It is 15 cm high and its rim has circumference 40π cm. Find the curved surface area of the hat.', template: '{0} cm²', blanks: [{ kind: 'exact', answer: '500π' }],
          hint: 'Base radius 20 cm. Use Pythagoras for the slant height.', solution: ['<i>r</i> = 20, <i>l</i> = √(20² + 15²) = 25.', 'Area = π × 20 × 25 = <b>500π cm²</b> (about 1571 cm²).'] },
        { id: '3d', level: 3, type: 'blanks', prompt: 'A cone has slant height SB = 6 and base diameter AB = 4. C is the midpoint of SB. An ant crawls on the curved surface from A to C. Find the shortest distance it can crawl.', template: '{0}', blanks: [{ kind: 'exact', answer: '3√3' }],
          art: () => geo({ P: { S: [0, 5.66], A: [-2, 0], B: [2, 0], C: [1, 2.83] }, segs: 'SA SB AB', dash: 'AB', extra: px => { const a = px([-2, 0]), b = px([2, 0]), r = (b[0] - a[0]) / 2; return `<ellipse cx="${(a[0] + b[0]) / 2}" cy="${a[1]}" rx="${r}" ry="${r / 4}" fill="none" stroke="#1f2a44" stroke-width="2"/>`; }, lab: { S: 'n', A: 'w', B: 'e', C: 'e' }, scale: 30, label: 'A cone with apex S, base diameter AB and C halfway up SB' }),
          hint: 'Unroll the cone. A and B are half way round the base, so in the net ∠ASB is half the sector angle.', solution: ['Sector angle = [[f:2/6]] × 360° = 120°, so in the net ∠ASC = 60°.', 'AC² = 6² + 3² − 2 × 6 × 3 × cos 60° = 27.', 'Shortest distance <b>3√3</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Singapore is about 1° north of the equator. Taking the Earth as a sphere of radius 6400 km, how far is Singapore from the equator, measured along the Earth\'s surface? Give your answer to the nearest km.', template: '{0} km', blanks: [{ answer: 112 }],
      hint: 'An arc of 1° on a circle of radius 6400 km.', solution: ['[[f:1/360]] × 2π × 6400 ≈ <b>112 km</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A cone has base radius 5 cm and height 12 cm. Find its curved surface area.', template: '{0} cm²', blanks: [{ kind: 'exact', answer: '65π' }],
      hint: 'Slant height √(5² + 12²).', solution: ['<i>l</i> = 13, area = π × 5 × 13 = <b>65π cm²</b>.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'A square wire frame ABCD of side 4 has area <i>S</i>₁. It is bent into a sector with centre B and radius BC (so the arc uses the wire from C round through D to A). The sector has area <i>S</i>₂. Which is true?', options: ['<i>S</i>₁ > <i>S</i>₂', '<i>S</i>₁ = <i>S</i>₂', '<i>S</i>₁ < <i>S</i>₂', 'It cannot be decided'], answer: 1,
      hint: 'The arc has length 8. Sector area = [[f:1/2]] × arc × radius.', solution: ['Arc = CD + DA = 8, so <i>S</i>₂ = [[f:1/2]] × 8 × 4 = 16 = <i>S</i>₁. <b><i>S</i>₁ = <i>S</i>₂</b>.'] },
    { id: 'd', level: 1, type: 'blanks', prompt: 'A curved bench in the school garden follows an arc of radius 2 m with a central angle of 100°. How long is the bench along its curve? Leave π in your answer.', template: '{0} m', blanks: [{ kind: 'exact', answer: '10π/9' }],
      hint: '[[f:100/360]] × 2π × 2.', solution: ['[[f:100/360]] × 4π = <b>[[f:10π/9]] m</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'Wei Ming finds the arc length for an angle of 60° in a circle of radius 6 cm: "<i>s</i> = <i>rθ</i> = 6 × 60 = 360 cm." What went wrong?', options: ['<i>s</i> = <i>rθ</i> needs <i>θ</i> in radians: 60° = [[f:π/3]], so <i>s</i> = 2π cm.', 'He should have used <i>s</i> = π<i>r</i>²<i>θ</i>.', 'Nothing: 360 cm is right.', 'He should divide by 360: <i>s</i> = 1 cm.'], answer: 0,
      hint: 'Check against the whole circumference: is 360 cm sensible for a circle of radius 6 cm?', solution: ['The whole circumference is only 12π ≈ 38 cm, so 360 cm cannot be right. In <i>s</i> = <i>rθ</i>, <i>θ</i> must be in radians: 6 × [[f:π/3]] = <b>2π cm</b>.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'The Sports Club wants to paint a 200 m track (measured round lane 1) on the school field, with two straights of 50 m and two semicircular bends. Find the radius of lane 1\'s bends, to 1 decimal place. Then: with 6 lanes of 1.22 m, how wide is the track across the outside of the bends, to 1 decimal place?', template: 'radius {0} m; width {1} m', blanks: [{ answer: 15.9, label: 'radius' }, { answer: 46.5, label: 'width' }],
      hint: '2 × 50 + 2π<i>r</i> = 200. The width across the bends is 2 × (<i>r</i> + 6 × 1.22).', solution: ['2π<i>r</i> = 100, so <i>r</i> = [[f:50/π]] ≈ <b>15.9 m</b>.', 'The outside edge of lane 6 is 6 × 1.22 = 7.32 m further out, so the width is 2 × ([[f:50/π]] + 7.32) ≈ <b>46.5 m</b>. The field needs room for run-off beyond that too.'] },
    { id: 'e', level: 2, exam: true, type: 'blanks', prompt: 'A circle with centre D passes through the origin O and meets the <i>x</i>-axis at A and the <i>y</i>-axis at B = (0, 2√3). C is a point on the circle on the far side of AB from O, with ∠OCA = 30°. Find the total area of the two segments cut off by the chords OA and OB.', template: '{0}', blanks: [{ kind: 'exact', answer: '2π-2√3' }],
      art: () => geo({ P: { O: [0, 0], A: [2, 0], B: [0, 3.464], D: [1, 1.732], C: onCircle([1, 1.732], 2, 20) }, segs: 'OA OB AB OC CA', dash: 'AB', circles: [{ c: 'D', r: 2 }], lab: { O: 'sw', A: 'se', B: 'nw', D: 'w', C: 'e' }, scale: 40, label: 'A circle through the origin meeting the axes at A and B; C on the circle beyond AB' }),
      hint: '∠OBA = ∠OCA = 30°, and AB is a diameter because ∠AOB = 90°.', solution: ['∠AOB = 90°, so AB is a diameter. ∠OBA = ∠OCA = 30°, so OA = 2√3 × tan 30° = 2, AB = 4 and the radius is 2.', 'Chord OB subtends 2 × 60° = 120° at D: segment = [[f:4π/3]] − [[f:1/2]] × 4 × sin 120° = [[f:4π/3]] − √3.', 'Chord OA subtends 60° at D: segment = [[f:2π/3]] − √3.', 'Total = <b>2π − 2√3</b>.'] },
    { id: 'f', level: 3, exam: true, type: 'blanks', prompt: 'In triangle ABC, AC = BC. A circle on diameter AB (centre O) meets AC at D, and OC meets the circle at E. Find ∠ADE. If also D is the midpoint of AC and AC = 6, find the length of arc DE (the minor arc).', template: '∠ADE = {0}°; arc DE = {1}', blanks: [{ answer: 135, label: '∠ADE' }, { kind: 'exact', answer: 'π/2', label: 'arc DE' }],
      hint: 'OC ⊥ AB, so arc AE is a quarter circle. For the second part, BD ⊥ AC and bisects it.', solution: ['CA = CB and O is the midpoint of AB, so OC ⊥ AB and ∠AOE = 90°: ∠ABE = 45°.', 'ADEB is a cyclic quadrilateral, so ∠ADE = 180° − 45° = <b>135°</b>.', 'If D is the midpoint of AC, BD (with ∠ADB = 90°) is the perpendicular bisector of AC, so AB = BC = AC = 6: radius 3 and ∠A = 60°.', 'Triangle AOD is equilateral, so ∠AOD = 60° and ∠DOE = 90° − 60° = 30°. Arc DE = [[f:30/360]] × 6π = <b>[[f:π/2]]</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics (Sec 3–4): arc length, sector area and area of a segment, including radian measure (<i>s</i> = <i>rθ</i>, <i>A</i> = [[f:1/2]]<i>r</i>²<i>θ</i>); surface area of a cone (Sec 2 mensuration, revisited with nets).<br><b>Common mistakes.</b> Using degrees in <i>s</i> = <i>rθ</i>; confusing the height of a cone with its slant height; taking the sector radius as the base radius.<br><b>Tip.</b> Always check an answer against the whole circle: an arc can never be longer than the circumference. <b>21st Century Competencies.</b> Pupils find the unit error in a classmate\'s working (critical thinking) and plan a running track that must fit a real field (adaptive thinking). In the opening story Arjun checks the start lines before painting so the race is fair (integrity).',
};

export default { s3t12 };
