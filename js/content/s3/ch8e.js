// S3 Chapter 8 · New-style questions — topic 25 (shortest and longest: geometric maxima and minima). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r1 = v => Math.round(v * 10) / 10;

const s3t25 = {
  id: 's3t25',
  title: 'Shortest and Longest',
  beyond: 'Beyond O-level',
  intro: 'Many "find the minimum" questions are really about one fact: the shortest path between two points is a straight line, and the shortest path from a point to a line is the perpendicular. The trick is to change the problem until it becomes one of those. Reflect a point to straighten a bent path; turn <i>k</i> × PA into a distance to a line or to a new point; and find the hidden circle that a moving point must stay on.',
  skills: ['Weighted sums: PB + k·PA', 'The Apollonius circle', 'Hidden circles'],
  hook: {
    kicker: 'Start here',
    title: 'The shortest walk via the water cooler',
    story: 'Arjun walks from his classroom door A to the water cooler on a long straight wall to fill his bottle, then on to the CCA room door B. A is 3 m from the wall and B is 1 m from it, and the points on the wall opposite A and B are 8 m apart. Where along the wall should the cooler be so that his walk is as short as possible?',
    talk: [
      { who: 'arjun', mood: 'think', text: 'My path bends at the wall. Straight lines are shortest, but mine can\'t be straight.' },
      { who: 'aisyah', mood: 'think', text: 'Reflect A in the wall to A′. From any point P on the wall, PA = PA′.' },
      { who: 'chloe', mood: 'happy', text: 'So the shortest walk is the straight line from A′ to B, and P is where it crosses the wall.' },
    ],
    try: { ask: 'How far along the wall from the point opposite A should the cooler be?', template: '{0} m', blanks: [{ answer: 6 }],
      nudge: v => { const p = num(v[0]); if (!(p >= 0 && p <= 8)) return 'Type a distance between 0 and 8 m.'; return `At ${p} m the walk is ${r1(Math.hypot(p, 3) + Math.hypot(8 - p, 1))} m. Try the line from A′(0, −3) to B(8, 1): where does it cross the wall?`; } },
    explorer: {
      title: 'Slide the cooler',
      intro: 'Move the cooler along the wall and watch the length of Arjun\'s walk.',
      slider: { min: 0, max: 8, step: 0.5, value: 3, label: 'Distance of the cooler along the wall (m)', unit: '' },
      view: p => {
        const L = Math.hypot(p, 3) + Math.hypot(8 - p, 1);
        return {
          svg: geo({ P: { A: [0, 3], B: [8, 1], P: [p, 0], 'A′': [0, -3], W: [-0.5, 0], X: [8.5, 0] }, segs: 'WX AP PB', dash: 'A′P', hide: 'WX', lab: { P: 'n', 'A′': 'w' }, scale: 30, maxw: 320, label: 'A wall with points A and B on one side, the cooler P on the wall, and the reflection A′' }),
          readout: `Walk = AP + PB = ${r1(Math.hypot(p, 3))} + ${r1(Math.hypot(8 - p, 1))} = <b>${r1(L)} m</b>`,
          note: Math.abs(p - 6) < 1e-9 ? 'Shortest! A′, P and B are in a straight line.' : 'A′, P and B are not in line, so this walk is longer than it needs to be.',
        };
      },
    },
    build: {
      head: 'Any two doors',
      intro: 'A is <i>a</i> m from the wall, B is <i>b</i> m from it, and they are <i>d</i> m apart along the wall. Type the best distance of P along the wall from the point opposite A.',
      rows: [{ label: 'distance = ', answer: 'ad/(a+b)', show: 'ad/(a + b)' }],
      after: 'The line A′B crosses the wall where the similar triangles split <i>d</i> in the ratio <i>a</i> : <i>b</i>.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'How long is Arjun\'s shortest walk, to 1 decimal place?', template: '{0} m', blanks: [{ answer: 8.9 }],
      hint: 'It equals A′B, from (0, −3) to (8, 1).', solution: ['A′B = √(8² + 4²) = √80 ≈ <b>8.9 m</b>.'] },
    wrap: [
      { who: 'arjun', mood: 'happy', text: 'The cooler is already about 6 m along. Whoever planned the corridor did the maths!' },
      { who: 'leo', mood: 'teach', text: 'Bent path to a line? Reflect one end, and the shortest path becomes a straight line.' },
    ],
  },
  types: [
    {
      title: 'Weighted sums', icon: '⚖', idea: 'Turn k·PA into a distance to a line',
      master: {
        prompt: 'Rhombus ABCD has AB = 12 and ∠ADC = 120°. E is any point on the diagonal AC. Find the minimum value of BE + [[f:1/2]]CE.',
        art: () => { const s3 = Math.sqrt(3), A = [0, 0], B = [12, 0], D = [6, 6 * s3], C = [18, 6 * s3], K = [12, 6 * s3], E = [12, 4 * s3]; return geo({ P: { A, B, C, D, E, K }, segs: 'AB BC CD DA AC', dash: 'BK', right: ['BKC'], lab: { E: 'w', K: 'n' }, scale: 16, label: 'Rhombus ABCD with diagonal AC, and the perpendicular BK from B to CD crossing AC at E' }); },
        try: { ask: 'Have a go first.', template: '{0}', blanks: [{ kind: 'exact', answer: '6√3' }], hint: '∠ACD = 30°, so the distance from E to line CD is [[f:1/2]]CE.' },
        steps: [
          { why: '∠ADC = 120°, so ∠BCD = 60° and the diagonal makes ∠ACD = 30°.', text: 'The distance EH from E to line CD is CE sin 30° = [[f:1/2]]CE.' },
          { why: 'So BE + [[f:1/2]]CE = BE + EH.', text: 'This is a path from B to line CD through E; the shortest is the perpendicular from B to CD.' },
          { why: 'That perpendicular is the height of the rhombus:', text: '12 sin 60° = <b>6√3</b>.' },
        ],
        tip: 'If the weight is <i>k</i> = sin θ, draw a line through the end point making angle θ with the path. Then <i>k</i> × (distance) becomes a perpendicular distance.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'In isosceles triangle ABC, AB = AC = 20. BD is the height to AC, with CD = 8. P moves on BD. Find the minimum of [[f:3/5]]BP + CP.', options: ['16', '12', '8√5', '10√3'], answer: 0,
          hint: 'AD = 12, so sin ∠ABD = [[f:12/20]] = [[f:3/5]]: [[f:3/5]]BP is the distance from P to AB.', solution: ['[[f:3/5]]BP + CP = (distance from P to AB) + CP ≥ distance from C to AB.', 'By symmetry, that equals BD = √(20² − 12²) = <b>16</b>.'] },
        { id: '1b', level: 3, type: 'blanks', prompt: 'Rectangle ABCD has AB = 3 and BC = 3√3. P moves on the diagonal AC. Find the minimum of PA + 2PD.', template: '{0}', blanks: [{ answer: 9 }],
          hint: 'PA + 2PD = 2(PD + [[f:1/2]]PA). ∠CAD = 30°, so draw the line through A making 30° with AC on the other side.', solution: ['[[f:1/2]]PA is the distance from P to the line through A at 30° to AC (on the far side from D). That line makes 60° with AD.', 'Minimum of PD + [[f:1/2]]PA = distance from D to that line = 3√3 sin 60° = 4.5.', 'So the minimum of PA + 2PD is <b>9</b>.'] },
      ],
    },
    {
      title: 'The Apollonius circle', icon: '◎', idea: 'Swap k·PA for PK',
      master: {
        prompt: 'In triangle ABC, ∠ACB = 90°, CB = 3√2 and AC = 9. P moves on the circle with centre C and radius 3. Find the minimum of [[f:1/3]]AP + BP.',
        art: () => { const C = [0, 0], A = [0, 9], B = [3 * Math.SQRT2, 0], K = [0, 1], u = [B[0] - K[0], B[1] - K[1]], L = Math.hypot(...u), t = (() => { const a = 1, b = 2 * (K[1] * u[1] / L), c = 1 - 9; return (-b + Math.sqrt(b * b - 4 * a * c)) / 2; })(), P = [K[0] + u[0] / L * t, K[1] + u[1] / L * t]; return geo({ P: { A, B, C, K, P }, circles: [{ c: 'C', r: 3, dash: true }], segs: 'CA CB AP PB', dash: 'PK KB', right: ['ACB'], lab: { K: 'w', P: 'ne' }, scale: 30, label: 'Right-angled triangle ABC with a circle about C, P on it and K on CA' }); },
        try: { ask: 'Have a go first.', template: '{0}', blanks: [{ kind: 'exact', answer: '√19' }], hint: 'Take K on CA with CK = 1. Then CK : CP = CP : CA = 1 : 3.' },
        steps: [
          { why: 'CK = 1, CP = 3, CA = 9: [[f:CK/CP]] = [[f:CP/CA]] = [[f:1/3]] and the angle at C is shared.', text: 'So triangle CKP ∼ triangle CPA, and PK = [[f:1/3]]AP.' },
          { why: 'Then [[f:1/3]]AP + BP = PK + PB ≥ KB.', text: 'Equality when P is on segment KB.' },
          { why: 'KB = √(1² + (3√2)²):', text: 'Minimum = <b>√19</b>.' },
        ],
        tip: 'When P moves on a circle and you need <i>k</i> × PA (with A outside), find the point K on the line through A and the centre with CK = <i>k</i> × radius. Similar triangles do the rest.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Square ABCD has side 4, and P moves on the circle with centre B and radius 2. Find the minimum of PD + [[f:1/2]]PC.', template: '{0}', blanks: [{ answer: 5 }],
          hint: 'Take K on BC with BK = 1: BK : BP = BP : BC = 1 : 2.', solution: ['PK = [[f:1/2]]PC, so PD + [[f:1/2]]PC = PD + PK ≥ DK.', 'K is 3 from C, so DK = √(4² + 3²) = <b>5</b>.'] },
      ],
    },
    {
      title: 'Hidden circles', icon: '⭕', idea: 'Find the path of the moving point',
      master: {
        prompt: 'In triangle ABC, ∠ACB = 90°, AC = 12 and BC = 5. D moves on the circle with centre A and radius 3, and M is the midpoint of BD. Find the minimum length of CM.',
        art: () => { const C = [0, 0], A = [0, 12], B = [5, 0], N = [2.5, 6], k = 1.5 / 6.5, M = [N[0] - N[0] * k, N[1] - N[1] * k], D = [2 * M[0] - B[0], 2 * M[1] - B[1]]; return geo({ P: { A, B, C, D, M, N }, circles: [{ c: 'A', r: 3, dash: true }, { c: 'N', r: 1.5, dash: true }], segs: 'CA CB AB BD CM', right: ['ACB'], lab: { N: 'e', M: 'w', D: 'w' }, scale: 22, label: 'Right-angled triangle ABC with a circle about A; D on it, M the midpoint of BD, and the circle that M travels on' }); },
        try: { ask: 'Have a go first.', template: 'CM = {0}', blanks: [{ answer: 5 }], hint: 'Let N be the midpoint of AB. NM is a midline of triangle ABD, so NM = [[f:1/2]]AD = 1.5.' },
        steps: [
          { why: 'N is the midpoint of AB, M of BD:', text: 'NM = [[f:1/2]]AD = 1.5 always, so M moves on a circle with centre N and radius 1.5.' },
          { why: 'N is the midpoint of the hypotenuse:', text: 'CN = [[f:1/2]]AB = [[f:13/2]].' },
          { why: 'The closest point of a circle to C is on the line CN:', text: 'CM ≥ CN − 1.5 = <b>5</b>.' },
        ],
        tip: 'When a point is always a fixed distance from a fixed point, or sees a fixed segment at a fixed angle, it moves on a circle. Then "closest" means "on the line through the centre".',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'Rectangle ABCD has AB = 10 and BC = 12, and E is the midpoint of AB. P is on BC, and triangle PBE is folded along PE to PFE. When CF is as small as possible, find BP.', template: 'BP = {0}', blanks: [{ answer: '10/3' }],
          hint: 'EF = EB = 5 always, so F is on a circle with centre E. CF is smallest when F is on EC.', solution: ['EC = √(25 + 144) = 13, so the smallest CF = 8, with F on EC.', 'Then PF ⊥ EC and PF = PB = <i>x</i>, PC = 12 − <i>x</i>: <i>x</i>² + 8² = (12 − <i>x</i>)².', '24<i>x</i> = 80, so BP = <b>[[f:10/3]]</b>.'] },
        { id: '3b', level: 3, type: 'mcq', prompt: 'Rectangle ABCD has AB = 8 and BC = 6. P is inside it with ∠PBC = ∠PAB. Find the minimum of PC.', options: ['2√13 − 4', '6', '√73 − 3', '4√13 − 4'], answer: 0,
          hint: '∠PAB + ∠PBA = ∠PBC + ∠PBA = 90°, so ∠APB = 90°.', solution: ['P is on the circle with diameter AB: centre the midpoint O of AB, radius 4.', 'OC = √(4² + 6²) = 2√13.', 'Minimum PC = <b>2√13 − 4</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'For the water cooler, Daniel says: "The best place is always halfway between the points opposite A and B." When is he right?', options: ['Only when A and B are the same distance from the wall; otherwise the best point divides the gap in the ratio of their distances.', 'Always.', 'Never.', 'Only when the wall is short.'], answer: 0,
      hint: 'Use the formula [[f:ad/a + b]].', solution: ['[[f:ad/a + b]] = [[f:d/2]] only when <i>a</i> = <i>b</i>. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'world', type: 'mcq', prompt: 'The town council wants one new bus stop on a straight road to serve two blocks on the same side. Which is the most sensible way to use the reflection method?', options: ['Use it to find the point that makes the total walk from both blocks shortest, then check other needs such as safe crossings, shelter and space on the pavement.', 'Always build the stop where the maths says, whatever else is there.', 'Put the stop next to the bigger block.', 'The method cannot help with real decisions.'], answer: 0,
      hint: 'A model gives a starting point; real places have other constraints.', solution: ['Mathematics suggests a best point; planners then weigh it against safety and space. <b>The first option</b>.'] },
    { id: 'a', level: 3, exam: true, type: 'blanks', prompt: 'In triangle ABC, ∠BAC = 60°, and the height AD from A to BC is 4. Find the smallest possible area of triangle ABC.', template: '{0}', blanks: [{ kind: 'exact', answer: '16√3/3' }],
      hint: 'Let the circumcircle have centre O and radius R. Then BC = 2R sin 60° = √3R, and the distance from O to BC is R cos 60°. Also OA + (distance from O to BC) ≥ AD.', solution: ['R + [[f:R/2]] ≥ 4, so R ≥ [[f:8/3]] and BC = √3R ≥ [[f:8√3/3]].', 'Equality when O is on AD, that is, when AB = AC.', 'Smallest area = [[f:1/2]] × [[f:8√3/3]] × 4 = <b>[[f:16√3/3]]</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Beyond the O-level syllabus. These questions combine O-level facts (Pythagoras, trigonometry, similar triangles, circle properties, midpoint theorem) in competition-style optimisation. The reflection method in the opening is accessible to all pupils.<br><b>Common mistakes.</b> Guessing that the best point is a midpoint; forgetting to check that the equality case can actually happen inside the figure; using a weight <i>k</i> without making it a sine or a ratio of a similar triangle.<br><b>Tip.</b> Ask "what path does the moving point follow?" before anything else. <b>21st Century Competencies.</b> Pupils test a "halfway" claim (critical thinking) and weigh a mathematical answer against real constraints (civic literacy). In the story Arjun notices that a real corridor was planned well (curiosity, respect for others\' work).',
};

export default { s3t25 };
