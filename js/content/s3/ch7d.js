// S3 Chapter 7 · Investigation: design a sunshade (Singapore sun angles). Original content.
import { geo, lerp, arcPath } from './draw.js';

const rad = d => d * Math.PI / 180;
const f2 = v => (Math.round(v * 100) / 100).toFixed(2);
const SUN = '#f2a516';
// A wall with a window AB (bottom A at the origin), a ledge from C out to D, and sun rays through D.
function shade({ h = 1.5, up = 0.4, w = 1.1, rays = [], arc = 0, label }) {
  const A = [0, 0], B = [0, h], C = [0, h + up], D = [w, h + up], G = [0, -0.25];
  const P = { A, B, C, D, G };
  let dash = '';
  rays.forEach(([to, a], i) => { const T = to === 'A' ? A : B, k = 1.4 / Math.hypot(D[0] - T[0], D[1] - T[1]); P['S' + 'ab'[i]] = [D[0] + Math.cos(rad(a)) * k * 1.0, D[1] + Math.sin(rad(a)) * k * 1.0]; dash += ` S${'ab'[i]}${to} `; });
  P.Xr = [Math.max(...rays.map((_, i) => P['S' + 'ab'[i]][0])) + 0.75, D[1]];
  return geo({ P, segs: arc ? 'GC' : 'GC CD', dash, right: arc ? [] : ['BCD'], hide: 'GSaSbXr' + (up < 0.01 ? 'C' : ''), lab: { A: 'w', B: 'w', C: 'w', D: 'e' }, scale: 90, maxw: 320,
    extra: px => (arc ? (() => { const r = (w * w / 4 + arc * arc) / (2 * arc), O = [w / 2, h + up + arc - r], a0 = Math.atan2(D[1] - O[1], D[0] - O[0]) * 180 / Math.PI; return arcPath(px, O, r, a0, 180 - a0, { w: 3 }); })() : '') +
      rays.map(([, a], i) => { const [x, y] = px(P['S' + 'ab'[i]]); return `<text x="${(x + 8).toFixed(1)}" y="${(y + 4).toFixed(1)}" font-size="13" fill="${SUN}">sun ${a}°</text>`; }).join(''), label });
}

const s3E4 = {
  id: 's3E4',
  title: 'Investigation: Design a Sunshade',
  intro: 'Singapore is about 1.3° north of the equator, so the midday sun is always high: never lower than about 65° above the horizon. It is a little to the north of overhead from late March to mid-September, and a little to the south for the rest of the year. Morning and late-afternoon sun is low and comes from the east or west. A good sunshade keeps the hot sun off a window but still lets light in. Chloe and Daniel use tangents to design one for their classroom.',
  skills: ['Shade a window from the midday sun', 'Let low sun in, keep high sun out', 'A curved shade that sheds rain', 'Shading east and west windows'],
  practiceTitle: 'More to Explore',
  types: [
    {
      label: 'Task 1', title: 'Shade from the midday sun', icon: '☀', idea: 'Width = height ÷ tan(sun angle)',
      master: {
        prompt: 'A window is 1.5 m tall, with a flat ledge sticking straight out from the wall just above its top edge. In December the midday sun is 65° above the horizon, on the window\'s side of the block. How wide must the ledge be so that no midday sun reaches the window? Give your answer to 2 decimal places.',
        art: () => shade({ up: 0.001, w: 0.7, rays: [['A', 65]], label: 'A window AB with a ledge CD above it, and a 65° sun ray through D reaching the bottom of the window' }),
        try: { ask: 'Have a go first.', template: '{0} m', blanks: [{ answer: 0.7 }], hint: 'The ray through the tip D just reaches the bottom A of the window: tan 65° = [[f:1.5/width]].' },
        steps: [
          { why: 'The last ray to miss the ledge passes the tip D and should land at the bottom A of the window.', text: 'tan 65° = [[f:AB/CD]] = [[f:1.5/CD]].' },
          { why: 'Rearrange:', text: 'CD = [[f:1.5/tan 65°]] ≈ <b>0.70 m</b>.' },
          { why: 'A higher sun is steeper, so the same ledge shades it too.', text: 'Because the midday sun in Singapore is never lower than about 65°, this ledge shades the window at midday all year.' },
        ],
        tip: 'The ray that just grazes the edge of the shade decides everything. Draw it first.',
      },
      explorer: {
        title: 'Move the sun',
        intro: 'The ledge is 0.70 m wide, just above a 1.5 m window. Change the height of the sun above the horizon (measured in the vertical plane at right angles to the wall).',
        slider: { min: 10, max: 90, step: 5, value: 65, label: 'Sun angle (°)', unit: '' },
        view: a => {
          const t = Math.tan(rad(Math.min(a, 89.9))), drop = 0.7 * t, lit = Math.max(0, 1.5 - drop);
          const A = [0, 0], B = [0, 1.5], D = [0.7, 1.5], X = drop < 1.5 ? [0, 1.5 - drop] : [0.7 - 1.5 / t, 0], S = [0.7 + Math.cos(rad(a)) * 0.9, 1.5 + Math.sin(rad(a)) * 0.9];
          return {
            svg: geo({ P: { A, B, D, X, S, G: [0, -0.2], R: [-0.2, 0] }, segs: 'GB BD', dash: 'SX', hide: 'XSGR', lab: { A: 'w', B: 'w', D: 'e' }, scale: 100, maxw: 300,
              extra: px => { if (lit <= 0) return ''; const [x1, y1] = px([0, 0]), [, y2] = px([0, lit]); return `<line x1="${(x1 + 3).toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x1 + 3).toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${SUN}" stroke-width="7" opacity="0.8"/>`; }, label: 'A window under a 0.7 m ledge, with the sunlit part of the window in yellow' }),
            readout: `The ledge shades 0.7 × tan ${a}° = ${f2(Math.min(drop, 99))} m down the wall · sunlit part of the window: <b>${f2(lit)} m</b> of 1.5 m`,
            note: a >= 65 ? 'Fully shaded: this is every midday in Singapore.' : (a <= 30 ? 'Low morning or evening sun gets under the ledge. East and west windows need a different idea.' : 'Part of the window is in the sun.'),
          };
        },
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'In June the midday sun is about 68° above the horizon, on the north side. A north-facing window 1.2 m tall has a ledge just above it. How wide must the ledge be to keep that sun off the whole window? Give your answer to 2 decimal places.', template: '{0} m', blanks: [{ answer: 0.48 }],
          hint: 'width = [[f:1.2/tan 68°]].', solution: ['1.2 ÷ tan 68° ≈ 1.2 ÷ 2.475 ≈ <b>0.48 m</b>.'] },
      ],
    },
    {
      label: 'Task 2', title: 'Low sun in, high sun out', icon: '🌤', idea: 'Two rays, two equations',
      master: {
        prompt: 'Their classroom faces east. Chloe wants the gentle early sun, when it is 20° above the horizon, to light the whole 1.5 m window AB, but no sun at all to reach the window once it is 60° high. The shade CD sticks straight out from the wall at C, some way above the top B of the window. Find the width CD and the gap BC, to 2 decimal places.',
        art: () => shade({ up: 0.4, w: 1.1, rays: [['A', 60], ['B', 20]], label: 'Window AB, shade CD above it, a 60° ray through D to A and a 20° ray through D to B' }),
        try: { ask: 'Have a go at the width first.', template: 'CD = {0} m', blanks: [{ answer: 1.1 }], hint: 'Let CD = <i>w</i> and BC = <i>g</i>. The 60° ray through D reaches A: <i>g</i> + 1.5 = <i>w</i> tan 60°. The 20° ray through D reaches B: <i>g</i> = <i>w</i> tan 20°.' },
        steps: [
          { why: 'High sun (60°) must just miss the bottom A:', text: 'BC + 1.5 = CD × tan 60°.' },
          { why: 'Low sun (20°) must just reach the top B:', text: 'BC = CD × tan 20°.' },
          { why: 'Subtract:', text: '1.5 = CD(tan 60° − tan 20°), so CD = [[f:1.5/tan 60° − tan 20°]] ≈ <b>1.10 m</b>.' },
          { why: 'Then:', text: 'BC = CD × tan 20° ≈ <b>0.40 m</b>. In general CD = [[f:h/tan β − tan α]] and BC = [[f:h tan α/tan β − tan α]].' },
        ],
        tip: 'Each condition is one ray through the tip of the shade. Two conditions give two equations for the two unknowns.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'A shop sells a right-angled shade for a 2 m window. Its catalogue says it keeps out sun higher than 73.5° and lets in all sun lower than 24.6°. How wide is the shade, to 1 decimal place?', template: '{0} m', blanks: [{ answer: 0.7 }],
          hint: 'CD = [[f:2/tan 73.5° − tan 24.6°]].', solution: ['tan 73.5° ≈ 3.376 and tan 24.6° ≈ 0.458.', 'CD ≈ [[f:2/2.918]] ≈ <b>0.7 m</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'A curved shade QM has its ends Q (on the wall) and M at the same height, with QM at right angles to the wall. A ray through M at an angle α with tan α = [[f:1/4]] just reaches the top B of a 1.5 m window, and a ray through M at 45° just reaches the bottom A. Find the span QM.', template: '{0} m', blanks: [{ answer: 2 }],
          hint: 'QB = QM tan α and QA = QM tan 45°.', solution: ['QA − QB = QM(1 − [[f:1/4]]) = 1.5.', 'QM = <b>2 m</b>.'] },
      ],
    },
    {
      label: 'Task 3', title: 'A curved shade that sheds rain', icon: '🌧', idea: 'Chord, rise and arc length',
      master: {
        prompt: 'Rain collects on a flat shade, so Daniel suggests a curved one. Its edge is an arc of a circle from C to D, where CD = 1.10 m is the flat width found in Task 2, and the arc rises 0.25 m above the middle of CD. (a) Find the radius of the circle. (b) Find the length of the arc, which is the length of sheet they must buy, to 2 decimal places.',
        art: () => shade({ up: 0.4, w: 1.1, arc: 0.25, rays: [['A', 60], ['B', 20]], label: 'The same window with a curved shade from C to D bulging upwards' }),
        try: { ask: 'Have a go at the radius first.', template: 'r = {0} m', blanks: [{ answer: 0.73 }], hint: 'Half the chord is 0.55. The centre is <i>r</i> − 0.25 below the middle of CD: <i>r</i>² = 0.55² + (<i>r</i> − 0.25)².' },
        steps: [
          { why: 'The centre O is below the middle M of CD, with OM = <i>r</i> − 0.25:', text: '<i>r</i>² = 0.55² + (<i>r</i> − 0.25)² → 0.5<i>r</i> = 0.3025 + 0.0625 → <b><i>r</i> = 0.73 m</b>.' },
          { why: 'Half the angle at the centre: sin θ = [[f:0.55/0.73]], so θ ≈ 48.9°.', text: 'The arc subtends about 97.8° at O.' },
          { why: 'Arc length = [[f:97.8/360]] × 2π × 0.73:', text: 'Arc ≈ <b>1.25 m</b>.' },
          { why: 'Does the curve change the shading?', text: 'No: the arc is above the chord, and the rays that decide the shading still pass through the tip D.' },
        ],
        tip: 'This is the moon-gate formula from Chapter 5 again: for a chord 2<i>a</i> and a rise <i>b</i>, <i>r</i> = [[f:a² + b²/2b]].',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'A curved shade has a flat width of 0.8 m and a rise of 0.2 m. Find the radius of its arc.', template: '{0} m', blanks: [{ answer: 0.5 }],
          hint: '<i>r</i> = [[f:a² + b²/2b]] with <i>a</i> = 0.4 and <i>b</i> = 0.2.', solution: ['[[f:0.16 + 0.04/0.4]] = <b>0.5 m</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'A shop front has an awning AB, 2 m long, fixed to the wall at A, 3 m above the pavement, and sloping down so that ∠BAM = 60° (M is the foot of the wall below A). A 0.5 m flap BC hangs straight down from B. When the sun\'s rays make 60° with the ground, coming from in front of the shop, the shadow of C falls at D on the pavement. How far is D from the wall? Give the exact value.', template: 'MD = {0} m', blanks: [{ kind: 'exact', answer: '√3/2' }],
      hint: 'B is 2 sin 60° = √3 m from the wall and 2 cos 60° = 1 m below A. C is 0.5 m below B.', solution: ['C is √3 m out from the wall and 3 − 1 − 0.5 = 1.5 m above the pavement.', 'The ray from C drops 1.5 m while moving [[f:1.5/tan 60°]] = [[f:√3/2]] m towards the wall.', 'MD = √3 − [[f:√3/2]] = <b>[[f:√3/2]] m</b>.'] },
    { id: 'w1', level: 2, think: 'world', type: 'mcq', prompt: 'At 5.30 pm the sun is only about 15° above the horizon, in the west. A ledge over a 1.5 m west-facing window would need to be 1.5 ÷ tan 15° ≈ 5.6 m wide to shade it. What does this suggest?', options: ['Ledges cannot shade west-facing windows from low sun; designers use vertical fins, trees or blinds, and try not to put large windows on east and west walls.', 'Build 5.6 m ledges on every west-facing window.', 'West-facing windows never get hot.', 'The calculation must be wrong, because ledges work for the midday sun.'], answer: 0,
      hint: 'Is a 5.6 m ledge practical?', solution: ['Low sun gets under any sensible ledge. That is why many blocks in Singapore have their long sides facing north and south. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'create', type: 'mcq', prompt: 'The class wants to recommend one design to the school for the east-facing classroom. Which plan is the best way to decide?', options: ['Compare the flat and curved shades on cost, rain, light in the morning and shade later on, check the angles with a model, and show the trade-offs in a short proposal.', 'Choose whichever is cheaper.', 'Choose the curved one because it looks nicer.', 'Make the shade as wide as possible to be safe.'], answer: 0,
      hint: 'A good design meets several needs at once.', solution: ['A recommendation should weigh every requirement and show the evidence. <b>The first option</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics (Sec 3–4): tangent ratio in right-angled triangles, arc length, and the perpendicular bisector of a chord. Simultaneous linear equations (Sec 2) appear in Task 2.<br><b>About the sun angles.</b> The angles here are "profile" angles: the sun\'s height measured in the vertical plane at right angles to the wall. At midday they equal the sun\'s altitude, which in Singapore ranges from about 65° (late December, to the south) to 90°.<br><b>Tip.</b> Every design condition is one grazing ray through the tip of the shade. <b>21st Century Competencies.</b> Pupils turn a design brief into equations (creative and adaptive thinking), see why east and west windows need a different solution (civic literacy), and plan a fair proposal (communication). The story has the pair designing for their whole class (responsibility).',
};

export default { s3E4 };
