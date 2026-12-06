// S3 Chapter 3 · Inverse Proportion Graphs — topic 9 (what k tells you: areas). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { plane } from './draw.js';

const X = '<i>x</i>', K = '<i>k</i>';
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;

const s3t09 = {
  id: 's3t09',
  title: 'What k Tells You',
  beyond: 'Beyond O-level',
  intro: 'Pick any point P on <i>y</i> = [[f:k/x]] and drop lines to the axes. The rectangle you get always has area |<i>k</i>|, and the triangle with O always has area [[f:1/2]]|<i>k</i>|. Many area puzzles about hyperbolas come down to this one fact.',
  skills: ['Rectangles and triangles from one point', 'Midpoints and fractions'],
  hook: {
    kicker: 'Start here',
    title: 'Every plot has the same area',
    story: 'The Green Club is marking out rectangular planting plots, each <b>12 m²</b>, with one corner at the tap at O and the edges along two straight garden paths. Chloe plots the far corner of each plot on a grid.',
    talk: [
      { who: 'chloe', mood: 'think', text: 'A plot 2 m wide is 6 m long; 3 m wide, 4 m long. The far corners make a curve.' },
      { who: 'arjun', mood: 'happy', text: 'That\'s <i>xy</i> = 12. The hyperbola from last lesson!' },
      { who: 'aisyah', mood: 'think', text: 'So if a point is on the curve, its rectangle has area 12, whichever point it is.' },
    ],
    try: { ask: 'The far corner of a plot is on the curve at <i>x</i> = 5. How long is the plot?', template: '{0} m', blanks: [{ answer: 2.4 }],
      nudge: v => { const l = num(v[0]); if (!(l > 0)) return 'Type a length in metres.'; return `5 × ${r2(l)} = ${r2(5 * l)} m². ` + (Math.abs(5 * l - 12) < 1e-9 ? '' : 'The area must be 12.'); } },
    explorer: {
      title: 'Slide the corner',
      intro: 'Drag the corner P along <i>y</i> = [[f:12/x]]. The rectangle and the triangle OAP change shape, but watch their areas.',
      slider: { min: 1.5, max: 8, step: 0.5, value: 3, label: 'x at P', unit: '' },
      view: p => {
        const q = 12 / p;
        return {
          svg: plane({ x0: -1, x1: 9.5, y0: -1, y1: 9.5, s: 30, xt: 1, yt: 1, polys: [{ pts: [[0, 0], [p, 0], [p, q], [0, q]], fill: '#d7f5df' }, { pts: [[0, 0], [p, 0], [p, q]], fill: '#ffd9cf' }], curves: [{ f: x => 12 / x, from: 1.2, to: 9.5, color: '#4b4fc9' }], pts: [{ x: p, y: q, label: 'P', d: 'ne' }, { x: p, y: 0, label: 'A', d: 'ne' }], grid: false, drag: { min: 1.5, max: 8 }, maxw: 340, label: 'Rectangle and triangle under a point P on y = 12/x' }),
          readout: `P(${r2(p)}, ${r2(q)}): rectangle ${r2(p)} × ${r2(q)} = <b>12</b>; triangle OAP = <b>6</b>.`,
          note: p === 8 ? 'Long and thin, but still 12.' : '',
        };
      },
    },
    build: {
      head: 'Now say it for any k',
      intro: 'P(<i>a</i>, <i>b</i>) is on <i>y</i> = [[f:k/x]] with <i>a</i>, <i>b</i> &gt; 0. Type the area of the rectangle under P.',
      rows: [{ label: 'Area = ', answer: 'k', show: 'k' }],
      after: '<i>b</i> = [[f:k/a]], so the area is <i>ab</i> = <i>k</i>. For a negative <i>k</i>, the lengths are |<i>a</i>| and |<i>b</i>|, so the area is |<i>k</i>|. The triangle OAP is half the rectangle: [[f:1/2]]|<i>k</i>|.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'P is on <i>y</i> = −[[f:10/x]] and A is the foot of the perpendicular from P to the <i>x</i>-axis. What is the area of triangle OAP?', template: '{0}', blanks: [{ answer: 5 }],
      hint: 'Half of |<i>k</i>|.', solution: ['[[f:1/2]] × |−10| = <b>5</b>, wherever P is.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: 'Every plot gets the same 12 m², so no group gets more than another. Fair for everyone.' },
      { who: 'leo', mood: 'teach', text: 'One point, one rectangle, area |<i>k</i>|. <b>Type 1</b> builds bigger shapes from this.' },
    ],
  },
  types: [
    {
      title: 'Rectangles and triangles from one point', icon: '▭', idea: 'Area |k| and |k|/2',
      master: {
        prompt: 'A is any point on <i>y</i> = [[f:2/x]] (' + X + ' &gt; 0). A line through A parallel to the <i>x</i>-axis meets <i>y</i> = −[[f:6/x]] (' + X + ' &lt; 0) at B. C is any point on the negative <i>x</i>-axis. Find the area of triangle ABC.',
        art: () => plane({ x0: -6, x1: 4, y0: -0.8, y1: 4, s: 30, xt: 1, yt: 1, curves: [{ f: x => 2 / x, from: 0.4, to: 4, color: '#4b4fc9' }, { f: x => -6 / x, from: -6, to: -1.3, color: '#0f9d94' }], polys: [{ pts: [[-3, 2], [1, 2], [-4.5, 0]], fill: '#ffe7c2', stroke: '#e0564a' }], pts: [{ x: 1, y: 2, label: 'A', d: 'ne' }, { x: -3, y: 2, label: 'B', d: 'nw' }, { x: -4.5, y: 0, label: 'C', d: 's' }], maxw: 320, label: 'Triangle ABC with A on y = 2/x, B on y = −6/x level with A, and C on the negative x-axis' }),
        try: { ask: 'Have a go first. Try a particular A, such as (1, 2).', template: '{0}', blanks: [{ answer: 4 }], hint: 'The height of the triangle over AB is the height of A. Split AB at the <i>y</i>-axis.' },
        steps: [
          { why: 'Let AB meet the <i>y</i>-axis at D, and let A have height <i>h</i>. Then AD · <i>h</i> = 2 and BD · <i>h</i> = 6.', text: 'AB · <i>h</i> = 2 + 6 = 8.' },
          { why: 'C is on the <i>x</i>-axis, so its distance from AB is <i>h</i>.', text: 'Area = [[f:1/2]] × AB × <i>h</i> = <b>4</b>, wherever A and C are.' },
        ],
        tip: 'A rectangle from a point on <i>y</i> = [[f:k/x]] to the axes has area |<i>k</i>|; a triangle from O (or from any point on the far axis) to the point and its foot has area [[f:1/2]]|<i>k</i>|. When two curves share a horizontal or vertical line, add or subtract their |<i>k</i>|.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'A is on <i>y</i> = [[f:k₁/x]] in quadrant I. A vertical line through A meets the <i>x</i>-axis at C and <i>y</i> = [[f:k₂/x]] at B in quadrant IV. If AC = 3BC, what is [[f:k₁/k₂]]?', options: ['3', '[[f:1/3]]', '−3', '−[[f:1/3]]'], answer: 2,
          hint: 'A and B share the same ' + X + '. Compare their heights.', solution: ['With the same ' + X + ', <i>k</i>₁ = ' + X + ' · AC and <i>k</i>₂ = −' + X + ' · BC (B is below the axis).', '[[f:k₁/k₂]] = −[[f:AC/BC]] = <b>−3</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'A is on <i>y</i> = [[f:16/x]] (' + X + ' &gt; 0), and C is the midpoint of OA. A horizontal line through C meets the <i>y</i>-axis at D and the curve at B. Find the area of triangle ABD.', template: '{0}', blanks: [{ answer: 8 }],
          art: plane({ x0: -0.8, x1: 9, y0: -0.8, y1: 9, s: 26, xt: 2, yt: 2, labels: false, curves: [{ f: x => 16 / x, from: 1.8, to: 9, color: '#4b4fc9' }], segs: [[0, 0, 2, 8], [0, 4, 4, 4, { color: '#e0564a' }], [2, 8, 4, 4, { color: '#e0564a' }], [0, 4, 2, 8, { color: '#e0564a' }]], pts: [{ x: 2, y: 8, label: 'A', d: 'ne' }, { x: 1, y: 4, label: 'C', d: 'nw' }, { x: 0, y: 4, label: 'D', d: 'w' }, { x: 4, y: 4, label: 'B', d: 'ne' }], maxw: 260, label: 'Triangle ABD under the curve y = 16/x' }),
          hint: 'Let A = (<i>a</i>, [[f:16/a]]). Find C, then B.', solution: ['C = ([[f:a/2]], [[f:8/a]]). B is on the curve at height [[f:8/a]], so B = (2<i>a</i>, [[f:8/a]]).', 'DB = 2<i>a</i>; the height of A above DB is [[f:16/a]] − [[f:8/a]] = [[f:8/a]].', 'Area = [[f:1/2]] × 2<i>a</i> × [[f:8/a]] = <b>8</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'A horizontal line meets <i>y</i> = [[f:k₁/x]] at A and <i>y</i> = [[f:k₂/x]] at B, both in quadrant I, with 0 &lt; <i>k</i>₁ &lt; <i>k</i>₂. The area of triangle AOB is 3. Find <i>k</i>₂ − <i>k</i>₁.', template: '{0}', blanks: [{ answer: 6 }],
          hint: 'Triangle AOB = (triangle from O to B and the <i>y</i>-axis) − (triangle from O to A and the <i>y</i>-axis).', solution: ['These triangles have areas [[f:k₂/2]] and [[f:k₁/2]].', '[[f:k₂ − k₁/2]] = 3, so <b><i>k</i>₂ − <i>k</i>₁ = 6</b>.'] },
      ],
    },
    {
      title: 'Midpoints and fractions', icon: '½', idea: 'Name a point, then use xy = k',
      master: {
        prompt: 'Rectangle OABC has A on the positive <i>y</i>-axis and C on the positive <i>x</i>-axis. D is on AB with AD = [[f:1/4]]AB. The curve <i>y</i> = [[f:k/x]] passes through D and through the centre M of the rectangle. The area of triangle ODM is 3. Find ' + K + '.',
        art: () => plane({ x0: -0.6, x1: 9, y0: -0.6, y1: 5, s: 32, xt: 1, yt: 1, labels: false, polys: [{ pts: [[0, 0], [8, 0], [8, 4], [0, 4]], fill: '#eef1ff', stroke: '#1f2a44' }, { pts: [[0, 0], [2, 4], [4, 2]], fill: '#ffd9cf', stroke: '#e0564a' }], curves: [{ f: x => 8 / x, from: 1.6, to: 9, color: '#4b4fc9' }], pts: [{ x: 0, y: 4, label: 'A', d: 'w' }, { x: 8, y: 4, label: 'B', d: 'ne' }, { x: 8, y: 0, label: 'C', d: 'se' }, { x: 2, y: 4, label: 'D', d: 'n' }, { x: 4, y: 2, label: 'M', d: 'se' }], maxw: 320, label: 'Rectangle OABC with D on AB and the centre M on the curve; triangle ODM shaded' }),
        try: { ask: 'Have a go first.', template: K + ' = {0}', blanks: [{ answer: 4 }],
          nudge: v => { const k = num(v[0]); if (!isFinite(k)) return 'Type a number.'; return `If k = ${r2(k)}, the triangle's area would be ¾k = ${r2(0.75 * k)}. ` + (0.75 * k > 3 ? 'Too big.' : 0.75 * k < 3 ? 'Too small.' : ''); } },
        steps: [
          { why: 'Name the corner B(4<i>a</i>, <i>b</i>). Then D = (<i>a</i>, <i>b</i>) and M = (2<i>a</i>, [[f:b/2]]).', text: 'Both are on the curve: <i>ab</i> = 2<i>a</i> · [[f:b/2]] = ' + K + ' ✓ (the two conditions agree).' },
          { why: 'Area of triangle ODM from coordinates: [[f:1/2]]|' + X + '<sub>D</sub><i>y</i><sub>M</sub> − ' + X + '<sub>M</sub><i>y</i><sub>D</sub>|.', text: '[[f:1/2]]|<i>a</i> · [[f:b/2]] − 2<i>a</i> · <i>b</i>| = [[f:3/4]]<i>ab</i> = [[f:3/4]]' + K + '.' },
          { why: 'Set it equal to 3.', text: '<b>' + K + ' = 4</b>.' },
        ],
        tip: 'Name one point with letters (here B), write the others in terms of it, and use "<i>x</i> × <i>y</i> = <i>k</i>" for every point on the curve. Areas of triangles with a vertex at O are easy from coordinates: [[f:1/2]]|<i>x</i>₁<i>y</i>₂ − <i>x</i>₂<i>y</i>₁|.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'A and B are on <i>y</i> = [[f:12/x]] (' + X + ' &gt; 0). A horizontal line through B meets the <i>y</i>-axis at D and OA at E, and E is the midpoint of OA. Find the area of triangle AEB.', template: '{0}', blanks: [{ answer: 4.5 }],
          hint: 'Let A = (<i>a</i>, [[f:12/a]]). Then E = ([[f:a/2]], [[f:6/a]]) and B is level with E.', solution: ['B is on the curve at height [[f:6/a]], so B = (2<i>a</i>, [[f:6/a]]).', 'EB = 2<i>a</i> − [[f:a/2]] = [[f:3a/2]]; A is [[f:6/a]] above EB.', 'Area = [[f:1/2]] × [[f:3a/2]] × [[f:6/a]] = <b>4.5</b>.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'Triangle OAB has B on the positive <i>x</i>-axis, and C is the midpoint of AB. The curve <i>y</i> = [[f:k/x]] (' + K + ' &gt; 0, ' + X + ' &gt; 0) passes through A and C. The area of triangle OAB is 9. Find ' + K + '.', template: K + ' = {0}', blanks: [{ answer: 6 }],
          hint: 'Let A = (<i>a</i>, [[f:k/a]]) and B = (<i>b</i>, 0). C is halfway, so its height is [[f:k/2a]].', solution: ['C = ([[f:a + b/2]], [[f:k/2a]]) is on the curve: [[f:a + b/2]] · [[f:k/2a]] = ' + K + ', so <i>a</i> + <i>b</i> = 4<i>a</i> and <i>b</i> = 3<i>a</i>.', 'Area OAB = [[f:1/2]] × 3<i>a</i> × [[f:k/a]] = [[f:3k/2]] = 9, so <b>' + K + ' = 6</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'P is on <i>y</i> = −[[f:6/x]] and PA is perpendicular to the <i>x</i>-axis at A. Find the area of triangle OPA.', template: '{0}', blanks: [{ answer: 3 }],
      hint: '[[f:1/2]]|' + K + '|.', solution: ['[[f:1/2]] × 6 = <b>3</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A and B are on <i>y</i> = [[f:4/x]] and are symmetric about O. AC is vertical and BC is horizontal. Find the area of triangle ABC.', template: '{0}', blanks: [{ answer: 8 }],
      hint: 'Let A = (<i>a</i>, [[f:4/a]]), so B = (−<i>a</i>, −[[f:4/a]]) and C = (<i>a</i>, −[[f:4/a]]).', solution: ['BC = 2<i>a</i>, AC = [[f:8/a]].', 'Area = [[f:1/2]] × 2<i>a</i> × [[f:8/a]] = <b>8</b> (that is 2|' + K + '|).'] },
    { id: 'w1', level: 2, think: 'explain', type: 'mcq', prompt: 'Arjun says: "As P moves along <i>y</i> = [[f:6/x]] away from the <i>y</i>-axis, the rectangle under P gets longer, so its area grows." Which is the best reply?', options: ['It gets longer but also shorter in height by exactly the same factor, because <i>x</i> × <i>y</i> = 6 for every point: the area stays 6.', 'He is right: the area grows without limit.', 'The area shrinks, because the curve gets close to the axis.', 'The area is 3, not 6.'], answer: 0,
      hint: 'What is <i>x</i> × <i>y</i> at P?', solution: ['If ' + X + ' doubles, <i>y</i> = [[f:6/x]] halves, so the product stays 6: <b>the first reply</b>.'] },
    { id: 'w2', level: 2, think: 'create', type: 'proof', prompt: 'Design a question: choose ' + K + ' so that the triangle formed by O, a point P on <i>y</i> = [[f:k/x]] and its foot A on the <i>x</i>-axis has area 5. Give both possible values of ' + K + ', and check one with a particular point P.',
      hint: 'The area is [[f:1/2]]|' + K + '|.', solution: ['[[f:1/2]]|' + K + '| = 5, so <b>' + K + ' = 10 or −10</b>.', 'Check ' + K + ' = 10 with P(2, 5): A = (2, 0), area = [[f:1/2]] × 2 × 5 = 5 ✓.', 'For ' + K + ' = −10, P is in quadrant II or IV, e.g. P(−2, 5), and the area is again 5.'],
      checklist: ['I used area = [[f:1/2]]|' + K + '|.', 'I gave both signs of ' + K + '.', 'I checked with an actual point.'] },
    { id: 'c', level: 2, exam: true, type: 'blanks', prompt: 'Rhombus OABC has A on the positive <i>x</i>-axis and OA = 3. C is in quadrant I, and the curve <i>y</i> = [[f:k/x]] (' + X + ' &gt; 0) passes through C and through the centre M of the rhombus. Find ' + K + ' as an exact value.', template: K + ' = {0}', blanks: [{ kind: 'exact', answer: '2√2' }],
      hint: 'Let C = (<i>p</i>, <i>q</i>). Then B = (3 + <i>p</i>, <i>q</i>) and M is the midpoint of OB.', solution: ['M = ([[f:3 + p/2]], [[f:q/2]]). C and M on the curve: <i>pq</i> = [[f:3 + p/2]] · [[f:q/2]], so 4<i>p</i> = 3 + <i>p</i>, <i>p</i> = 1.', 'OC = 3: 1 + <i>q</i>² = 9, <i>q</i> = 2√2.', K + ' = <i>pq</i> = <b>2√2</b>.'] },
    { id: 'd', level: 3, exam: true, type: 'blanks', prompt: 'A and B are on <i>y</i> = [[f:k/x]] (' + X + ' &gt; 0), with A higher. A horizontal line through A meets the <i>y</i>-axis at D, and C is on it with BC vertical. AD = [[f:1/2]]DC and the area of quadrilateral AOBC is 6. Find ' + K + '.', template: K + ' = {0}', blanks: [{ answer: 6 }],
      hint: 'Let A = (<i>a</i>, [[f:k/a]]). Then C = (2<i>a</i>, [[f:k/a]]) and B = (2<i>a</i>, [[f:k/2a]]).', solution: ['Area AOBC = rectangle under C − triangle ODA − triangle O, B and its foot = 2<i>a</i> · [[f:k/a]] − [[f:k/2]] − [[f:k/2]] = 2' + K + ' − ' + K + ' = ' + K + '.', 'So <b>' + K + ' = 6</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Graphs of <i>y</i> = [[f:k/x]] are O-level (Sec 3–4), but the area results here go beyond the syllabus; they are popular in competitions and build fluency with coordinates.<br><b>Common mistakes.</b> Using <i>k</i> instead of |<i>k</i>| for areas in quadrants II and IV; forgetting the factor [[f:1/2]] for triangles; giving up because a point is "any point" (choosing letters, or a special case, settles it).<br><b>Tip.</b> Name one point with letters and write the rest in terms of it. <b>21st Century Competencies.</b> Pupils explain why the area stays fixed as one side grows (communication) and design their own question with two answers (inventive thinking). The opening story has the Green Club giving every group a plot of the same size (fairness, harmony).',
};

export default { s3t09 };
