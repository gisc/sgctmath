// S3 Chapter 6 · Similarity — topic 15 (similar triangles). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo, plane, lerp } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;

const A = [2, 5], B = [0, 0], C = [7, 0];
const D = lerp(A, B, 2 / 3), E = lerp(A, C, 2 / 3), F = lerp(A, C, 1 / 3);

const s3t15 = {
  id: 's3t15',
  title: 'Similar Triangles',
  intro: 'Two triangles are similar when their angles match, or when all three pairs of sides are in the same ratio, or when two pairs of sides are in the same ratio with the angle between them equal. Similar triangles have all lengths in the ratio <i>k</i> and areas in the ratio <i>k</i>². An enlargement from a centre gives similar figures with matching points lined up through the centre.',
  skills: ['Parallel lines make similar triangles', 'Deciding which triangles are similar', 'Ratios of lengths and areas', 'Enlargement from a centre'],
  hook: {
    kicker: 'Start here',
    title: 'Where should the projector go?',
    story: 'The class is setting up for a movie night in the classroom. With the projector <b>2 m</b> from the wall, the picture is <b>1.2 m</b> wide. The pull-down screen is <b>3 m</b> wide. Wei Ming wants the picture to fill the screen exactly.',
    talk: [
      { who: 'weiming', mood: 'think', text: 'The screen is 1.8 m wider, so move back 1.8 m?' },
      { who: 'chloe', mood: 'think', text: 'The light spreads out from the lens in a triangle. Further back, a bigger triangle of the same shape.' },
      { who: 'arjun', mood: 'happy', text: 'Same shape means same ratio: width ÷ distance stays the same.' },
    ],
    try: { ask: 'How far from the wall should the projector be?', template: '{0} m', blanks: [{ answer: 5 }],
      nudge: v => { const d = num(v[0]); if (!(d > 0)) return 'Type a distance in metres.'; return `At ${d} m the picture would be ${r2(0.6 * d)} m wide (it is 0.6 m wide for every metre). You need 3 m.`; } },
    explorer: {
      title: 'Move the projector',
      intro: 'Slide the projector away from the wall.',
      slider: { min: 1, max: 7, step: 0.5, value: 2, label: 'Distance (m)', unit: '' },
      view: d => ({
        svg: plane({ x0: -0.5, x1: 7.5, y0: -2.4, y1: 2.4, s: 44, grid: false, labels: false, xName: '', yName: '', segs: [[0, -2.2, 0, 2.2, { w: 4 }], [0, -1.5, 0, 1.5, { color: '#3dbb6b', w: 6 }], [d, 0, 0, 0.3 * d, { color: '#f2a516' }], [d, 0, 0, -0.3 * d, { color: '#f2a516' }]], pts: [{ x: d, y: 0, label: 'lens', d: 'e' }], maxw: 360, label: 'A projector beam spreading to the wall; the green part of the wall is the 3 m screen' }),
        readout: `Distance ${d} m → picture <b>${r2(0.6 * d)} m</b> wide.`,
        note: d === 5 ? 'The picture fills the 3 m screen exactly.' : '',
      }),
    },
    build: {
      head: 'Any distance',
      intro: 'Type the width of the picture, <i>w</i> m, when the projector is <i>d</i> m from the wall.',
      rows: [{ label: '<i>w</i> = ', answer: '3d/5', show: '0.6d' }],
      after: 'The beam makes similar triangles, so [[f:w/d]] = [[f:1.2/2]] = 0.6 at every distance.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'In the school hall, the projector can be at most 6 m from the screen. How wide is the picture then?', template: '{0} m', blanks: [{ answer: 3.6 }],
      hint: '0.6 × 6.', solution: ['<i>w</i> = 0.6 × 6 = <b>3.6 m</b>.'] },
    wrap: [
      { who: 'weiming', mood: 'happy', text: 'Five metres, measured with the class tape. We taped a mark on the floor so the next class can set up quickly too.' },
      { who: 'leo', mood: 'teach', text: 'Similar triangles: same shape, every length times the same <i>k</i>. Find a pair, write the ratio, and solve.' },
    ],
  },
  types: [
    {
      title: 'Parallel lines and ratios', icon: '∥', idea: 'A parallel line makes a smaller copy',
      master: {
        prompt: 'In triangle ABC, D is on AB and E is on AC with DE ∥ BC and AD : DB = 2 : 1. F is on AC with AF : FC = 1 : 2, and BF meets DE at G. Find DG : GE.',
        art: () => geo({ P: { A, B, C, D, E, F, G: lerp(D, E, 0.25) }, segs: 'AB BC CA DE BF', lab: { A: 'n', B: 'sw', C: 'se', D: 'w', E: 'e', F: 'e', G: 'n' }, scale: 40, label: 'Triangle ABC with DE parallel to BC and BF crossing DE at G' }),
        try: { ask: 'Have a go first.', template: 'DG : GE = {0} : {1}', blanks: [{ answer: 1 }, { answer: 3 }], hint: 'Compare FE with FC, and use triangles FGE and FBC.' },
        steps: [
          { why: 'Let AC = 3. Then AE = 2 (DE ∥ BC), AF = 1, so FE = 1 and FC = 2.', text: 'Triangle FGE ∼ triangle FBC (GE ∥ BC): GE = [[f:1/2]]BC.' },
          { why: 'Triangle ADE ∼ triangle ABC with ratio [[f:2/3]].', text: 'DE = [[f:2/3]]BC, so DG = [[f:2/3]]BC − [[f:1/2]]BC = [[f:1/6]]BC.' },
          { why: 'Compare:', text: 'DG : GE = [[f:1/6]] : [[f:1/2]] = <b>1 : 3</b>.' },
        ],
        tip: 'A line parallel to one side cuts off a smaller similar triangle. When two lines cross, look for the pair of triangles that share the crossing point and have parallel sides.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'In trapezium ABCD, AD ∥ BC, AD = 4 and BC = 10. The diagonals meet at O, and the height of the trapezium is 7. How far is O from BC?', template: '{0}', blanks: [{ answer: 5 }],
          hint: 'Triangles AOD and COB are similar with ratio 4 : 10.', solution: ['The heights of the two triangles are in the ratio 4 : 10 and add up to 7.', 'Distance to BC = 7 × [[f:10/14]] = <b>5</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'In triangle ABC, BC = 6. D is on AB with AD : DB = 1 : 2, and E is the midpoint of AC. DE extended meets BC extended at F. Find CF.', template: 'CF = {0}', blanks: [{ answer: 6 }],
          hint: 'Draw the line through C parallel to AB, meeting DF at H. Then CH = AD.', solution: ['Through C draw CH ∥ AB, meeting DF at H. Triangles ADE and CHE are congruent (E is the midpoint), so CH = AD.', 'Triangle FCH ∼ triangle FBD: [[f:FC/FB]] = [[f:CH/BD]] = [[f:AD/BD]] = [[f:1/2]].', 'So FB = 2FC and BC = FC: <b>CF = 6</b>.'] },
      ],
    },
    {
      title: 'Which triangles are similar?', icon: '≈', idea: 'Check every way to match',
      master: {
        prompt: 'In triangle ABC, AB = 12 and AC = 8. D is on AB with AD = 4. E is a point on AC such that triangle ADE is similar to triangle ABC (in some order). Find all possible lengths of AE.',
        art: () => geo({ P: { A: [0, 6], B: [-5, -4], C: [5, -1.5], D: lerp([0, 6], [-5, -4], 1 / 3) }, segs: 'AB BC CA', lab: { A: 'n', B: 'sw', C: 'se', D: 'w' }, scale: 22, label: 'Triangle ABC with D on AB, one third of the way from A' }),
        try: { ask: 'Have a go first. Give every possible value.', template: 'AE = {0}', blanks: [{ kind: 'set', answer: ['8/3', 6] }], hint: 'The angle at A is shared. D can match B, or D can match C.' },
        steps: [
          { why: 'Case 1: D matches B (DE ∥ BC).', text: '[[f:AD/AB]] = [[f:AE/AC]] → AE = [[f:4 × 8/12]] = [[f:8/3]].' },
          { why: 'Case 2: D matches C (the "reversed" match, ∠ADE = ∠C).', text: '[[f:AD/AC]] = [[f:AE/AB]] → AE = [[f:4 × 12/8]] = 6. This is less than 8, so E is on AC.' },
          { why: 'Both work:', text: '<b>AE = [[f:8/3]] or 6</b>.' },
        ],
        tip: '"Similar" without the order fixed means checking every way the vertices can match. With a shared angle, there are two cases.',
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: 'Triangle T has corners (0, 0), (2, 0) and (0, 1). Which of these triangles are similar to T? Choose all that apply.', options: ['(0, 0), (4, 0), (0, 2)', '(0, 0), (2, 1), (1, 3)', '(0, 0), (3, 0), (0, 2)', '(1, 1), (2, 1), (2, 3)'], answer: [0, 3],
          hint: 'T is right-angled with legs 2 and 1. Look for right-angled triangles whose legs are in the ratio 2 : 1.', solution: ['The first has legs 4 and 2 ✓. The last has legs 1 and 2 ✓.', 'The second has sides √5, √5, √10 (legs equal), and the third has legs 3 and 2. <b>The first and last</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Triangle ABC has ∠B = 90°, and D is a point on AC (not the midpoint). A straight cut through D ends at a point E on AB or BC and cuts off a triangle similar to ABC. How many different cuts are there?', template: '{0}', blanks: [{ answer: 3 }],
          hint: 'The small triangle needs a right angle and one of the angles A or C.', solution: ['DE ∥ BC (E on AB), DE ∥ AB (E on BC), and DE ⊥ AC (meeting one of the legs).', '<b>3</b> cuts.'] },
      ],
    },
    {
      title: 'Lengths and areas', icon: '◺', idea: 'Lengths × k, areas × k²',
      master: {
        prompt: 'A right-angled paper triangle ABC has ∠C = 90°, AC = 3 and BC = 4. It is folded along a line EF (E on CB, F on AB) so that B lands on a point D of AC, and triangle CDE ∼ triangle CAB. Find CE.',
        art: () => geo({ P: { C: [0, 3], A: [0, 0], B: [4, 3], D: [0, 3 - 1.333], E: [1.78, 3], F: [2.8, 2.1] }, segs: 'CA CB AB DE DF EF', dash: 'EF', right: ['ACB'], lab: { C: 'nw', A: 'sw', B: 'ne', D: 'w', E: 'n', F: 'se' }, scale: 50, label: 'Right triangle folded along EF so that B lands on D on side AC' }),
        try: { ask: 'Have a go first.', template: 'CE = {0}', blanks: [{ answer: '16/9' }], hint: 'Folding gives ED = EB = 4 − CE. Match C → C, D → A, E → B.' },
        steps: [
          { why: 'Let CE = <i>x</i>. Folding: ED = EB = 4 − <i>x</i>. AB = 5.', text: '' },
          { why: 'Triangle CDE ∼ triangle CAB, so [[f:CE/CB]] = [[f:DE/AB]].', text: '[[f:x/4]] = [[f:4 − x/5]] → 9<i>x</i> = 16 → <b>CE = [[f:16/9]]</b>.' },
        ],
        tip: 'Write the similarity with the vertices in matching order (CDE ∼ CAB). Then the ratios write themselves: first-and-second, first-and-third, second-and-third letters.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'In triangle ABC, DE ∥ BC with D on AB, E on AC and AD : DB = 2 : 3. Triangle ADE has area 8. Find the area of the trapezium DBCE.', template: '{0}', blanks: [{ answer: 42 }],
          hint: 'AD : AB = 2 : 5, so the areas are in the ratio 4 : 25.', solution: ['Area ABC = 8 × [[f:25/4]] = 50.', 'Trapezium = 50 − 8 = <b>42</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'Joining the midpoints of the sides of a triangle gives its "midpoint triangle". Equilateral triangle ABC has side 2. Triangle 1 is the midpoint triangle of ABC. Triangle 2 is the midpoint triangle of the small top corner triangle left over, and so on, each time using the top corner triangle. Find the area of triangle 3.', template: '{0}', blanks: [{ kind: 'exact', answer: '√3/64' }],
          hint: 'Each step halves the side, so the area is multiplied by [[f:1/4]].', solution: ['Area ABC = √3. Triangle 1 = [[f:√3/4]]; the top corner triangle also has area [[f:√3/4]], so triangle 2 = [[f:√3/16]].', 'Triangle 3 = <b>[[f:√3/64]]</b>.'] },
        { id: '3c', level: 2, type: 'blanks', prompt: 'In triangle ABC, E is the midpoint of AB and D is on AC with ∠AED = ∠ACB. AB = 20 and AD : AE = 6 : 5. Find CD.', template: 'CD = {0}', blanks: [{ answer: '14/3' }],
          hint: 'Triangle ADE ∼ triangle ABC with E matching C, so [[f:AD/AB]] = [[f:AE/AC]].', solution: ['AE = 10, so AD = 12.', '[[f:12/20]] = [[f:10/AC]] → AC = [[f:50/3]].', 'CD = [[f:50/3]] − 12 = <b>[[f:14/3]]</b>.'] },
      ],
    },
    {
      title: 'Enlargement from a centre', icon: '⤢', idea: 'Lines through the centre',
      master: {
        prompt: 'Triangle ABC is enlarged with centre O, the origin, to triangle A′B′C′. A = (3, 7) moves to A′ = (−9, −21). Find the scale factor, and the area of A′B′C′ if ABC has area 5.',
        art: () => plane({ x0: -10, x1: 4, y0: -22, y1: 8, sx: 14, sy: 7, xt: 3, yt: 7, pts: [{ x: 3, y: 7, label: 'A', d: 'e' }, { x: -9, y: -21, label: 'A′', d: 'w' }], segs: [[3, 7, -9, -21, { color: '#7b61ff', dash: true }]], grid: false, maxw: 260, label: 'A at (3, 7) and A′ at (−9, −21) on a line through the origin' }),
        try: { ask: 'Have a go first.', template: 'scale factor {0}; area {1}', blanks: [{ answer: -3, signed: true }, { answer: 45 }], hint: 'A′ = <i>k</i> × A, coordinate by coordinate.' },
        steps: [
          { why: '(−9, −21) = −3 × (3, 7).', text: 'Scale factor <b>−3</b>: three times as big, on the other side of O.' },
          { why: 'Areas scale by <i>k</i>².', text: '5 × 9 = <b>45</b>.' },
        ],
        tip: 'With centre O at the origin, enlargement by <i>k</i> sends (<i>x</i>, <i>y</i>) to (<i>kx</i>, <i>ky</i>). A negative <i>k</i> turns the figure upside down through O.',
      },
      practice: [
        { id: '4a', level: 1, type: 'blanks', prompt: 'Triangle ABC has A(−3, −2), B(−1, −3) and C(−2, 0). It is enlarged with centre O(0, 0) and scale factor −2. Find A′.', template: 'A′ = {0}', blanks: [{ kind: 'pair', answer: [6, 4] }],
          hint: 'Multiply each coordinate by −2.', solution: ['A′ = (−2 × −3, −2 × −2) = <b>(6, 4)</b>.'] },
        { id: '4b', level: 2, type: 'blanks', prompt: 'An enlargement sends A(1, 2) to A′(3, 4) and B(2, 1) to B′(5, 2). Find the centre and the scale factor.', template: 'centre {0}; scale factor {1}', blanks: [{ kind: 'pair', answer: [-1, 0] }, { answer: 2 }],
          hint: 'The centre is where lines AA′ and BB′ meet. Or: A′B′ = <i>k</i> × AB as vectors.', solution: ['A′B′ = (2, −2) = 2 × AB = 2 × (1, −1), so <i>k</i> = 2.', 'A′ − P = 2(A − P) gives P = 2A − A′ = <b>(−1, 0)</b>. Check: 2B − B′ = (−1, 0) ✓.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Triangle ABC ∼ triangle DEF with AB : DE = 2 : 1, and DF = 2. Find AC.', template: 'AC = {0}', blanks: [{ answer: 4 }],
      hint: 'AC matches DF.', solution: ['AC = 2 × DF = <b>4</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'Square ABCD has side 4, and E is the midpoint of AD. CE meets the diagonal BD at P. Find the area of triangle DPE.', template: '{0}', blanks: [{ answer: '4/3' }],
      hint: 'Triangles PDE and PBC are similar with ratio 1 : 2.', solution: ['DE ∥ BC with DE : BC = 1 : 2, so P is [[f:1/3]] of the way from AD to BC: its distance from AD is [[f:4/3]].', 'Area = [[f:1/2]] × 2 × [[f:4/3]] = <b>[[f:4/3]]</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'Aisyah writes: "[[f:AB/DE]] = [[f:AC/DF]] and ∠B = ∠E, so triangles ABC and DEF are similar." What is the problem?', options: ['The equal angle must be the one between the two sides in proportion (∠A and ∠D). With ∠B and ∠E, the triangles might not be similar.', 'There is no problem.', 'She needs all three angles equal, not just one.', 'The ratio should be [[f:AB/DF]].'], answer: 0,
      hint: 'Compare with congruence: is "SSA" enough?', solution: ['The angle has to be the included angle. Like "SSA" for congruence, two sides and a non-included angle can give two different shapes. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'create', type: 'blanks', prompt: 'The Art Club\'s triangular logo has sides 6 cm, 8 cm and 10 cm. For a badge, Chloe wants a similar triangle with exactly half the area. What should the longest side be?', template: '{0} cm', blanks: [{ kind: 'exact', answer: '5√2' }],
      hint: 'Area × [[f:1/2]] means lengths × [[f:1/√2]].', solution: ['<i>k</i>² = [[f:1/2]], so <i>k</i> = [[f:1/√2]] = [[f:√2/2]].', 'Longest side = 10 × [[f:√2/2]] = <b>5√2 cm</b> (about 7.07 cm), and the others are 3√2 and 4√2.'] },
    { id: 'c', level: 2, exam: true, type: 'blanks', prompt: 'In parallelogram ABCD, E is on CD with DE : EC = 1 : 2. AE meets BD at F, and triangle DEF has area 2. Find the area of ABCD.', template: '{0}', blanks: [{ answer: 48 }],
      hint: 'Triangle DEF ∼ triangle BAF with ratio 1 : 3.', solution: ['DE : AB = 1 : 3, so area BAF = 9 × 2 = 18 and DF : FB = 1 : 3.', 'Triangle AFD shares a height with AFB: area AFD = [[f:18/3]] = 6. So area ABD = 24.', 'ABCD = 2 × 24 = <b>48</b>.'] },
    { id: 'd', level: 3, exam: true, type: 'proof', prompt: 'Three unit squares sit in a row. The top-left corner is A and the bottom corners are B, C, D, E from left to right. Prove that triangle ACD ∼ triangle ECA, and hence that ∠ADB + ∠AEB = 45°.',
      hint: 'AC = √2, CD = 1, CE = 2. Compare [[f:AC/CD]] with [[f:CE/CA]].', solution: ['AC = √2, CD = 1, CE = 2 and AD = √5, AE = √10.', '[[f:AC/EC]] = [[f:CD/CA]] = [[f:DA/AE]] = [[f:√2/2]], so triangle ACD ∼ triangle ECA (SSS).', 'So ∠CAD = ∠CEA = ∠AEB. Then ∠ADB + ∠AEB = ∠ADC + ∠CAD = ∠ACB (exterior angle of triangle ACD) = 45°.'],
      checklist: ['I found all the side lengths with Pythagoras.', 'I matched the vertices in the right order and showed three equal ratios.', 'I used the exterior angle of triangle ACD.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics: similar triangles (Sec 2), and the ratios of areas of similar figures and enlargement (Sec 3–4).<br><b>Common mistakes.</b> Matching vertices in the wrong order; using the length ratio for areas; checking two sides and a non-included angle.<br><b>Tip.</b> Write the similarity statement with matching vertices in the same positions before writing any ratio. <b>21st Century Competencies.</b> Pupils find a flawed similarity test (critical thinking) and design a half-area badge (inventive thinking). In the story the class leaves a floor mark so the next class can set up quickly (care, responsibility).',
};

export default { s3t15 };
