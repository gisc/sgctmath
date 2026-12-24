// S2 Chapter 6 · Pythagoras' theorem — topics 16 (the theorem) and 17 (using it: folding, shortest paths, moving points). Original content, Singapore context.
import { frac } from '../../format.js';
import { INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const box = (w, h, inner, label, maxw = 460) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${maxw}px;width:100%;height:auto;display:block">${inner}</svg>`;
const r2 = v => Math.round(v * 100) / 100;

// Hook (s2t16): a case w cm by 45 cm, with its diagonal.
function portfolio(w) {
  const s = 4.4, x0 = 30, y0 = 20, W = w * s, H = 45 * s, d = Math.hypot(w, 45);
  const g = `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="6" fill="#e8e3ff" stroke="${INK}" stroke-width="2"/>` +
    `<path d="M${x0} ${y0 + H} L${x0 + W} ${y0}" stroke="${d >= 72 ? '#3dbb6b' : '#d6453a'}" stroke-width="4"/>` +
    T(x0 + W / 2, y0 + H + 22, `${w} cm`, { size: 14 }) + T(x0 + W + 8, y0 + H / 2, '45 cm', { size: 14, anchor: 'start' }) +
    T(x0 + W / 2 - 10, y0 + H / 2 - 10, `${r2(d)} cm`, { size: 14, fill: d >= 72 ? '#2e8b57' : '#d6453a', anchor: 'end' });
  return box(x0 + 80 * s + 70, y0 + H + 40, g, `A case ${w} by 45 centimetres with a diagonal of ${r2(d)} centimetres`, 460);
}

// Hook (s2t17): the curved surface of the pencil holder unrolled into a 12 × 16 rectangle (half the circumference).
// The ladybird goes diagonally to a point s cm along the top rim, then along the rim to the crumb.
function unrolled(s) {
  const k = 14, x0 = 64, y0 = 20, W = 12 * k, H = 16 * k;
  const g = `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="#cdeffd" stroke="${INK}" stroke-width="2"/>` +
    `<path d="M${x0} ${y0 + H} L${x0 + s * k} ${y0} L${x0 + W} ${y0}" fill="none" stroke="#d6453a" stroke-width="3.5"/>` +
    `<circle cx="${x0}" cy="${y0 + H}" r="6" fill="${INK}"/>` + T(x0 - 6, y0 + H + 18, 'A (ladybird)', { size: 12, anchor: 'start' }) +
    `<circle cx="${x0 + W}" cy="${y0}" r="6" fill="#3dbb6b"/>` + T(x0 + W + 8, y0 + 4, 'B (crumb)', { size: 12, anchor: 'start' }) +
    T(x0 + W / 2, y0 + H + 34, 'half the circumference: 12 cm', { size: 12, fill: '#56627a' }) + T(x0 - 8, y0 + H / 2, '16 cm', { size: 12, anchor: 'end', fill: '#56627a' });
  return box(W + 170, H + 58, g, `Unrolled surface 12 by 16 centimetres with a path that meets the top rim ${s} centimetres along`, 360);
}

const s2t16 = {
  id: 's2t16',
  title: 'Pythagoras\' Theorem',
  intro: 'In a right-angled triangle with legs <i>a</i>, <i>b</i> and hypotenuse <i>c</i> (the side opposite the right angle), <b><i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = <i>c</i><sup>2</sup></b>. The converse is also true: if the sides satisfy <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = <i>c</i><sup>2</sup>, the triangle is right-angled. Watch out when a question does not say which side is the hypotenuse.',
  skills: ['Which side is the hypotenuse?', 'Proving with squares', 'Is it a right angle?'],
  hook: {
    kicker: 'Start here',
    title: 'Will the ruler fit?',
    story: 'Aisyah\'s art portfolio case is 60 cm wide and 45 cm tall inside. She wants to carry her 72 cm steel ruler in it to the art competition, lying flat. It is longer than both sides.',
    talk: [
      { who: 'aisyah', mood: 'think', text: '72 is more than 60 and more than 45. So it won\'t fit?' },
      { who: 'weiming', mood: 'happy', text: 'Put it in corner to corner! The diagonal is longer than either side.' },
      { who: 'chloe', mood: 'think', text: 'But how much longer? Is 60 + 45 a good guess?' },
    ],
    try: {
      ask: 'How long is the diagonal of the case?',
      template: '{0} cm', blanks: [{ answer: 75 }],
      nudge: v => +v[0] === 105 ? 'The diagonal is shorter than going along two sides (the straight line is the shortest way). Try squaring: 60² + 45².' : 'Use the right angle in the corner: diagonal² = 60² + 45².',
    },
    explorer: {
      title: 'Change the width',
      intro: 'The height stays at 45 cm. Slide the width and watch the diagonal. It turns green when the 72 cm ruler fits.',
      slider: { min: 40, max: 80, step: 5, value: 50, label: 'Width', unit: 'cm' },
      view: w => ({ svg: portfolio(w), readout: `Diagonal = √(${w}² + 45²) = √${w * w + 2025} ≈ <b>${r2(Math.hypot(w, 45))} cm</b>`, note: w === 60 ? '60, 45, 75 is 3, 4, 5 scaled up by 15: a whole-number answer.' : '' }),
    },
    after: 'Diagonal<sup>2</sup> = 60<sup>2</sup> + 45<sup>2</sup> = 3600 + 2025 = 5625, so the diagonal is √5625 = <b>75 cm</b>. The 72 cm ruler fits corner to corner.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Which set of side lengths makes a right-angled triangle?', options: ['5, 12, 13', '4, 5, 6', '6, 8, 9', '7, 8, 10'], answer: 0,
      hint: 'Check whether the two smaller squares add up to the largest.', solution: ['25 + 144 = 169 = 13<sup>2</sup> ✓. The others fail, e.g. 16 + 25 = 41 ≠ 36.'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: '75 cm. It fits with 3 cm to spare. Off to the competition!' },
      { who: 'weiming', mood: 'happy', text: 'And 60 + 45 = 105 was way too big. The straight line is shortest.' },
      { who: 'leo', mood: 'teach', text: 'Any right angle hides a Pythagoras. Find the hypotenuse first: it is opposite the right angle and always the longest side.' },
    ],
  },
  types: [
    {
      title: 'Which side is the hypotenuse?', icon: '🔀', idea: 'If it is not given, try both cases',
      master: {
        prompt: 'Two sides of a right-angled triangle are 3 and 4. Find the third side.',
        try: { template: 'If 4 is a leg: {0}. If 4 is the hypotenuse: {1}.', blanks: [{ kind: 'exact', answer: '5' }, { kind: 'exact', answer: 'sqrt7' }], hint: 'The question does not say which side is the hypotenuse.' },
        steps: [
          { why: 'Case 1: 3 and 4 are the legs.', text: '√(9 + 16) = 5.' },
          { why: 'Case 2: 4 is the hypotenuse.', text: '√(16 − 9) = √7.' },
          { why: 'So:', text: 'the third side is <b>5 or √7</b>.' },
        ],
        tip: 'If a question gives two sides of a right triangle without saying which is the hypotenuse, the longer one could be a leg or the hypotenuse. Work out both cases.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'Two sides of a right-angled triangle are 9 and 12. Find both possible areas.', template: 'Both legs: {0}. If 12 is the hypotenuse: {1}', blanks: [{ kind: 'exact', answer: '54' }, { kind: 'exact', answer: '27sqrt7/2' }],
          hint: 'In case 2, the other leg is √(144 − 81).', solution: ['Case 1: ' + F(1, 2) + ' × 9 × 12 = 54.', 'Case 2: the other leg is √63 = 3√7, area ' + F(1, 2) + ' × 9 × 3√7 = <b>' + F('27√7', 2) + '</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'In △ABC, AB = 15, AC = 20, and the height AD from A to the line BC is 12. Find both possible areas of △ABC.', template: 'Area = {0}', blanks: [{ kind: 'set', answer: [150, 42] }],
          hint: 'BD = √(15<sup>2</sup> − 12<sup>2</sup>) and CD = √(20<sup>2</sup> − 12<sup>2</sup>). D may lie between B and C, or outside BC.', solution: ['BD = 9, CD = 16.', 'D between B and C: BC = 25, area 150. D outside: BC = 7, area 42.', '<b>150 or 42</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: '△ABC is equilateral with side 9 cm. P starts at A and moves along AB; Q starts at B and moves along BC, both at 2 cm/s, starting together. After <i>t</i> s (before P reaches B), △PBQ has a right angle. Find every possible <i>t</i>.', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [1.5, 3] }],
          hint: 'BP = 9 − 2<i>t</i> and BQ = 2<i>t</i>, with ∠B = 60°. In a 30°–60°–90° triangle, the side next to the 60° angle is half the hypotenuse.', solution: ['Right angle at Q: BQ = ' + F(1, 2) + 'BP, so 2<i>t</i> = ' + F('9 − 2<i>t</i>', 2) + ' and <i>t</i> = 1.5.', 'Right angle at P: BP = ' + F(1, 2) + 'BQ, so 9 − 2<i>t</i> = <i>t</i> and <i>t</i> = 3.', '<b><i>t</i> = 1.5 or 3</b>.'] },
      ],
    },
    {
      title: 'Proving with squares', icon: '📐', idea: 'Drop a perpendicular, then use Pythagoras twice',
      master: {
        prompt: 'In △ABC, ∠BAC = 90° and AB = AC. D is on BC with BD = 1 and CD = 7. Find AD<sup>2</sup>, and check that BD<sup>2</sup> + CD<sup>2</sup> = 2AD<sup>2</sup>.',
        try: { template: 'AD² = {0}', blanks: [{ answer: 25 }], hint: 'Draw the height AE to BC. In an isosceles right triangle, E is the midpoint of BC and AE = BE.' },
        steps: [
          { why: 'BC = 8, so BE = EC = AE = 4.', text: 'DE = BE − BD = 3.' },
          { why: 'Pythagoras in △ADE.', text: 'AD<sup>2</sup> = 4<sup>2</sup> + 3<sup>2</sup> = <b>25</b>, and 1 + 49 = 50 = 2 × 25 ✓.' },
          { why: 'In general, with AE = BE = CE = <i>h</i> and DE = <i>d</i>:', text: 'BD<sup>2</sup> + CD<sup>2</sup> = (<i>h</i> − <i>d</i>)<sup>2</sup> + (<i>h</i> + <i>d</i>)<sup>2</sup> = 2(<i>h</i><sup>2</sup> + <i>d</i><sup>2</sup>) = 2AD<sup>2</sup>.' },
        ],
        tip: 'When a statement links squares of lengths, look for (or draw) right angles. A perpendicular from a vertex often makes two right triangles that share a side.',
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: 'In △ABC, ∠C = 90°. D is on AC with DA = DB = 5, and △DAB has area 10. How long is DC?', options: ['4', '3', '5', '4.5'], answer: 1,
          hint: 'Area of △DAB = ' + F(1, 2) + ' × DA × BC.', solution: ['10 = ' + F(1, 2) + ' × 5 × BC, so BC = 4.', 'DC = √(5<sup>2</sup> − 4<sup>2</sup>) = <b>3</b>.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'A large square is made of four identical right-angled triangles (short leg <i>a</i> = 6, hypotenuse <i>c</i> = 10) placed around a small square. How long is a side of the small square?', options: ['2√34 − 6', '2', '4', '8'], answer: 1,
          hint: 'The long leg is √(100 − 36). The small square\'s side is long leg − short leg.', solution: ['Long leg = 8, so the side is 8 − 6 = <b>2</b>.', 'Check: 4 × 24 + 2<sup>2</sup> = 100 = 10<sup>2</sup>.'] },
        { id: '2c', level: 3, type: 'proof', prompt: 'In △ABC, ∠C = 90°. M is the midpoint of BC, and MD ⊥ AB at D. Prove that AD<sup>2</sup> = AC<sup>2</sup> + BD<sup>2</sup>.',
          hint: 'Join AM. Use Pythagoras in △AMD, △BMD and △ACM, and CM = BM.', solution: ['In △AMD: AD<sup>2</sup> = AM<sup>2</sup> − MD<sup>2</sup>. In △ACM: AM<sup>2</sup> = AC<sup>2</sup> + CM<sup>2</sup>.', 'In △BMD: MD<sup>2</sup> = BM<sup>2</sup> − BD<sup>2</sup>, and BM = CM.', 'So AD<sup>2</sup> = AC<sup>2</sup> + CM<sup>2</sup> − CM<sup>2</sup> + BD<sup>2</sup> = AC<sup>2</sup> + BD<sup>2</sup>.'],
          checklist: ['I joined AM to make right triangles.', 'I used Pythagoras in three triangles.', 'I used BM = CM to cancel the extra terms.'] },
      ],
    },
    {
      title: 'Is it a right angle?', icon: '✅', idea: 'Check a² + b² = c² for the longest side c',
      master: {
        prompt: 'A triangle has sides 20 cm, 21 cm and 29 cm. Is it right-angled? Type yes or no.',
        try: { template: '{0}', blanks: [{ kind: 'text', answer: ['yes', 'y'] }], hint: 'Square the two shorter sides and add.' },
        steps: [
          { why: 'The longest side is 29.', text: '20<sup>2</sup> + 21<sup>2</sup> = 400 + 441 = 841 = 29<sup>2</sup>.' },
          { why: 'By the converse of Pythagoras\' theorem:', text: '<b>yes</b>, with the right angle opposite the 29 cm side.' },
        ],
        tip: 'Use the converse only with the longest side as <i>c</i>. If <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> &gt; <i>c</i><sup>2</sup> the largest angle is acute; if it is less, the largest angle is obtuse.',
      },
      practice: [
        { id: '3a', level: 1, type: 'mcq', prompt: 'Which triangle is right-angled?', options: ['9, 40, 41', '6, 7, 9', '10, 20, 25', '8, 14, 16'], answer: 0,
          hint: 'Test each with the longest side as <i>c</i>.', solution: ['81 + 1600 = 1681 = 41<sup>2</sup>: <b>9, 40, 41</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'For any whole number <i>n</i> &gt; 1, the numbers <i>n</i><sup>2</sup> − 1, 2<i>n</i> and <i>n</i><sup>2</sup> + 1 make a right-angled triangle. Find the three sides when <i>n</i> = 4.', template: '<i>n</i><sup>2</sup> − 1 = {0}, &nbsp; 2<i>n</i> = {1}, &nbsp; <i>n</i><sup>2</sup> + 1 = {2}', blanks: [{ answer: 15 }, { answer: 8 }, { answer: 17 }],
          hint: 'Substitute <i>n</i> = 4.', solution: ['15, 8, 17: 225 + 64 = 289 = 17<sup>2</sup> ✓.', 'In general (<i>n</i><sup>2</sup> − 1)<sup>2</sup> + (2<i>n</i>)<sup>2</sup> = <i>n</i><sup>4</sup> + 2<i>n</i><sup>2</sup> + 1 = (<i>n</i><sup>2</sup> + 1)<sup>2</sup>.'] },
        { id: '3c', level: 2, type: 'blanks', prompt: 'To check that a corner of a new school notice board is square, Wei Ming marks 30 cm along one edge and 40 cm along the other, and measures 49 cm between the marks. Is the corner angle smaller or bigger than 90°?', template: '{0}', blanks: [{ kind: 'text', answer: ['smaller', 'smaller than 90', 'less', 'acute'] }],
          hint: '30<sup>2</sup> + 40<sup>2</sup> = 50<sup>2</sup>. What if the third side is shorter than 50?', solution: ['A right angle would give exactly 50 cm. 49 &lt; 50 means the edges are a bit closer together: the angle is <b>smaller</b> than 90°.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A phone screen is 15 cm by 7 cm. Find the length of its diagonal, to 1 decimal place.', template: '{0} cm', blanks: [{ answer: 16.6 }],
      hint: '√(15<sup>2</sup> + 7<sup>2</sup>).', solution: ['√274 ≈ <b>16.6 cm</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'In △ABC, ∠C = 90°, AC = 5 and BC = 12. A point D on BC is equally far from A and B. Find CD.', template: 'CD = {0}', blanks: [{ answer: '119/24' }],
      hint: 'Let CD = <i>x</i>, so AD = BD = 12 − <i>x</i>. Use Pythagoras in △ACD.', solution: ['(12 − <i>x</i>)<sup>2</sup> = 5<sup>2</sup> + <i>x</i><sup>2</sup>, so 144 − 24<i>x</i> = 25.', '<b>CD = ' + F(119, 24) + '</b> (about 4.96).'] },
    { id: 'w1', level: 1, think: 'error', type: 'blanks', prompt: 'Arjun says: "A right triangle with sides 5 and 12 always has third side 13." Find the third side when 12 is the hypotenuse.', template: '{0}', blanks: [{ kind: 'exact', answer: 'sqrt119' }],
      hint: '√(12<sup>2</sup> − 5<sup>2</sup>).', solution: ['√(144 − 25) = <b>√119</b> ≈ 10.9. Arjun forgot the second case: 13 is only right when 5 and 12 are both legs.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'During a fire drill, the SCDF props a 13 m ladder against the school block so that it reaches a window 12 m above the ground. How far from the wall is the foot of the ladder?', template: '{0} m', blanks: [{ answer: 5 }],
      hint: 'The ladder is the hypotenuse.', solution: ['√(13<sup>2</sup> − 12<sup>2</sup>) = √25 = <b>5 m</b>.'] },
    { id: 'c', level: 2, exam: true, type: 'blanks', prompt: 'In △ABC, AB = AC = 13 and BC = 10. E is a point on AB. On the other side of BC from A, BF is drawn parallel to AC with BF = AE. Find the area of quadrilateral EBFC.', template: '{0}', blanks: [{ answer: 60 }],
      hint: '△BFC and △AEC have equal bases (BF = AE) and equal heights. So EBFC has the same area as △ABC.', solution: ['The height from A to BC is √(13<sup>2</sup> − 5<sup>2</sup>) = 12, so △ABC has area 60.', 'Area EBFC = △EBC + △BFC = △EBC + △AEC = △ABC = <b>60</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Pythagoras\' theorem and its converse are in the Sec 2 syllabus. Moving-point questions (1c) and the proof in 2c are stretch items.<br><b>Common mistakes.</b> Assuming the longer given side is a leg; using the converse with the wrong side as <i>c</i>.<br><b>How this page works.</b> The opening puzzle (will the ruler fit the portfolio case?) is tried first, then explored by changing the width. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (finding the missing case in Arjun\'s claim) and real uses: checking a square corner and SCDF ladder safety.',
};

const s2t17 = {
  id: 's2t17',
  title: 'Using Pythagoras\' Theorem',
  beyond: 'Sec 2 enrichment',
  intro: 'Pythagoras\' theorem turns many problems into an equation. When paper is <b>folded</b>, the folded part keeps its lengths, which gives two equal sides to work with. For the <b>shortest path</b> over a surface, unfold the surface flat and join the points with a straight line. When a point <b>moves</b>, write its distances in terms of time, then look at every case.',
  skills: ['Folding', 'Shortest paths on surfaces', 'Moving points'],
  hook: {
    kicker: 'Start here',
    title: 'The ladybird\'s shortcut',
    story: 'A ladybird sits at point A on the bottom rim of Chloe\'s cylindrical pencil holder, which is 16 cm tall with radius 4 cm. A cookie crumb sits at B on the top rim, directly opposite A. The ladybird crawls on the outside. (Take π as 3.)',
    talk: [
      { who: 'chloe', mood: 'think', text: 'Straight up 16 cm, then halfway round the top rim? That\'s 16 + 12 = 28 cm.' },
      { who: 'arjun', mood: 'think', text: 'Or a slanted path round the side. But the side is curved: how do you measure a slanted line on a curve?' },
      { who: 'aisyah', mood: 'happy', text: 'The label on a can peels off flat! Maybe we can unroll the side.' },
    ],
    try: {
      ask: 'What is the shortest distance from A to B on the outside of the holder?',
      template: '{0} cm', blanks: [{ answer: 20 }],
      nudge: () => 'Unroll the curved side: going halfway round is 3 × 8 ÷ 2 = 12 cm across, and 16 cm up. The straight line across the rectangle is the hypotenuse.',
    },
    explorer: {
      title: 'Where should it reach the rim?',
      intro: 'Here is the curved side unrolled (half of it). The ladybird goes straight to a point on the top rim, then along the rim. Slide the point.',
      slider: { min: 0, max: 12, step: 1, value: 0, label: 'Distance along the rim', unit: 'cm' },
      view: s => ({ svg: unrolled(s), readout: `√(16² + ${s}²) + ${12 - s} = <b>${r2(Math.hypot(16, s) + 12 - s)} cm</b>`, note: s === 12 ? 'Going straight to B, with no rim walk, is shortest: 20 cm.' : '' }),
    },
    after: 'Unrolled, the curved side is a rectangle. Half the circumference is ' + F('2 × 3 × 4', 2) + ' = 12 cm. The shortest path is the diagonal: √(16<sup>2</sup> + 12<sup>2</sup>) = <b>20 cm</b>, much shorter than 28 cm.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Why can we unroll the curved surface to find the shortest path?', options: ['Unrolling does not stretch the surface, so lengths on it stay the same', 'A cylinder is really a rectangle', 'Because π is about 3', 'The ladybird can fly'], answer: 0,
      hint: 'Think of peeling off a can\'s label.', solution: ['The label flattens without stretching or tearing, so any path on the can has the same length on the flat label. On the flat rectangle, the shortest path is a straight line.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: '20 cm instead of 28. Smart ladybird.' },
      { who: 'arjun', mood: 'happy', text: 'Curved problem, flat answer. Unroll, join, Pythagoras.' },
      { who: 'leo', mood: 'teach', text: 'For a box there can be several ways to unfold. Work out each one and choose the shortest.' },
    ],
  },
  types: [
    {
      title: 'Folding', icon: '📄', idea: 'Folded lengths stay equal: let one be x',
      master: {
        prompt: 'In △ABC, ∠B = 90°, AB = 9 and BC = 6. The triangle is folded so that A lands on D, the midpoint of BC. The crease meets AB at N. Find BN.',
        try: { template: 'BN = {0}', blanks: [{ answer: 4 }], hint: 'Let BN = <i>x</i>. Then AN = 9 − <i>x</i>, and after folding ND = AN.' },
        steps: [
          { why: 'Folding keeps lengths: ND = AN = 9 − <i>x</i>. Also BD = 3.', text: 'In △NBD: <i>x</i><sup>2</sup> + 3<sup>2</sup> = (9 − <i>x</i>)<sup>2</sup>.' },
          { why: 'Expand.', text: '<i>x</i><sup>2</sup> + 9 = 81 − 18<i>x</i> + <i>x</i><sup>2</sup>, so 18<i>x</i> = 72.' },
          { why: 'So:', text: '<b>BN = 4</b>.' },
        ],
        tip: 'In a folding problem, a length is often split into two parts that become two sides of a right triangle. Let one part be <i>x</i>, write the other in terms of <i>x</i>, and use Pythagoras.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'Rectangle ABCD has AB = 2 cm and AD = 6 cm. It is folded so that D lands on B; the crease meets AD at E. Find the area of △ABE.', template: '{0} cm²', blanks: [{ answer: '8/3' }],
          hint: 'Let AE = <i>x</i>. Then BE = DE = 6 − <i>x</i>.', solution: ['<i>x</i><sup>2</sup> + 4 = (6 − <i>x</i>)<sup>2</sup> gives 12<i>x</i> = 32, <i>x</i> = ' + F(8, 3) + '.', 'Area = ' + F(1, 2) + ' × 2 × ' + F(8, 3) + ' = <b>' + F(8, 3) + ' cm²</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'In △ABC, ∠ACB = 90°, AC = 6 and BC = 4. D is the midpoint of AC and E is on BC. △CDE is folded along DE so that C lands at F on BD. Find CE.', template: 'CE = {0}', blanks: [{ answer: 1.5 }],
          hint: 'BD = √(3<sup>2</sup> + 4<sup>2</sup>) = 5 and DF = DC = 3, so BF = 2. Also EF = CE and ∠DFE = 90°.', solution: ['Let CE = EF = <i>x</i>; BE = 4 − <i>x</i>.', 'In △BFE: <i>x</i><sup>2</sup> + 2<sup>2</sup> = (4 − <i>x</i>)<sup>2</sup>, so 8<i>x</i> = 12 and <b>CE = 1.5</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'Rectangle ABCD has AB = 3 and BC = 16. M is on BC with BM = 9. The rectangle is folded along AM, so B lands at B′, and MB′ crosses AD at E. Find AE.', template: 'AE = {0}', blanks: [{ answer: 5 }],
          hint: 'AD ∥ BC, so ∠EAM = ∠AMB = ∠AMB′: △AEM is isosceles with AE = EM.', solution: ['Let AE = EM = <i>x</i>. Then B′E = 9 − <i>x</i>, AB′ = 3 and ∠AB′E = 90°.', '<i>x</i><sup>2</sup> = 9 + (9 − <i>x</i>)<sup>2</sup> gives 18<i>x</i> = 90, so <b>AE = 5</b>.'] },
      ],
    },
    {
      title: 'Shortest paths on surfaces', icon: '🐜', idea: 'Unfold, join, Pythagoras',
      master: {
        prompt: 'A gecko crawls on the outside of a box 7 cm long, 5 cm wide and 9 cm tall, from a bottom corner A to the opposite top corner B. Find the shortest path.',
        try: { template: '{0} cm', blanks: [{ answer: 15 }], hint: 'There are three ways to unfold two faces flat. In each, the path is the hypotenuse of a right triangle.' },
        steps: [
          { why: 'Unfold front and side: legs 7 + 5 and 9.', text: '√(12<sup>2</sup> + 9<sup>2</sup>) = 15.' },
          { why: 'Other unfoldings: legs 7 + 9 and 5, or 5 + 9 and 7.', text: '√(16<sup>2</sup> + 5<sup>2</sup>) = √281 ≈ 16.8; √(14<sup>2</sup> + 7<sup>2</sup>) = √245 ≈ 15.7.' },
          { why: 'Choose the shortest.', text: '<b>15 cm</b>.' },
        ],
        tip: 'For a box, add the two dimensions that the path crosses as one leg; the third dimension is the other leg. The shortest path pairs the two smallest dimensions together.',
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: 'A path goes A → B → C → D → E → F with right-angled turns: down AB = 3, right BC = 4, down CD = 3, right DE = 4, down EF = 9. How far is A from F in a straight line?', options: ['17', '18', '19', '20'], answer: 0,
          hint: 'Add all the "across" and all the "down" parts.', solution: ['Across 8, down 15: √(64 + 225) = <b>17</b>.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'Three steps each have length 8 cm, tread 3.5 cm and height 1.5 cm. An ant crawls over the steps from A (at the back of the top step, one end) to B (front of the bottom step, the other end). What is the shortest route?', options: ['14 cm', '15 cm', '16 cm', '17 cm'], answer: 3,
          hint: 'Unfold the steps into a flat strip: one side is 8, the other is 3 × (3.5 + 1.5).', solution: ['√(8<sup>2</sup> + 15<sup>2</sup>) = √289 = <b>17 cm</b>.'] },
        { id: '2c', level: 2, type: 'mcq', prompt: 'A pillar 4 m tall has a base circumference of 1.5 m. A Racial Harmony Day ribbon is wound twice round it from the bottom at A to the top directly above A. What is the shortest ribbon?', options: ['4 m', '4.3 m', '5 m', '6 m'], answer: 2,
          hint: 'Each turn rises 2 m while going 1.5 m round.', solution: ['One turn: √(2<sup>2</sup> + 1.5<sup>2</sup>) = 2.5 m.', 'Two turns: <b>5 m</b>.'] },
        { id: '2d', level: 3, type: 'blanks', prompt: 'A cylindrical glass is 12 cm tall with base circumference 18 cm. A drop of honey is on the inside, 4 cm above the bottom. An ant is on the outside, 4 cm below the rim, exactly opposite the honey. Find the shortest crawl.', template: '{0} cm', blanks: [{ answer: 15 }],
          hint: 'Unroll the glass and reflect the ant\'s position in the rim (it must go over the top).', solution: ['Across: half the circumference, 9 cm. Up and over: 4 (ant to rim) + 8 (rim down to honey) = 12 cm.', '√(9<sup>2</sup> + 12<sup>2</sup>) = <b>15 cm</b>.'] },
      ],
    },
    {
      title: 'Moving points', icon: '🏃', idea: 'Lengths in terms of t, then every case',
      master: {
        prompt: 'In △ABC, ∠C = 90°, AC = 5 cm and AB = 13 cm. P starts at B and moves along ray BC at 2 cm/s. After <i>t</i> s, △APB is isosceles. Find every possible <i>t</i>.',
        try: { template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: ['169/48', 6.5, 12] }], hint: 'BC = 12. There are three cases: AP = BP, BP = BA, AP = AB.' },
        steps: [
          { why: 'BC = √(13<sup>2</sup> − 5<sup>2</sup>) = 12. Let BP = 2<i>t</i>.', text: '' },
          { why: 'AP = BP: with BP = <i>x</i>, PC = 12 − <i>x</i>.', text: '<i>x</i><sup>2</sup> = 25 + (12 − <i>x</i>)<sup>2</sup> gives <i>x</i> = ' + F(169, 24) + ', <i>t</i> = ' + F(169, 48) + '.' },
          { why: 'BP = BA = 13.', text: '<i>t</i> = 6.5.' },
          { why: 'AP = AB: P is the reflection of B in AC, so BP = 24.', text: '<i>t</i> = 12.' },
          { why: 'So:', text: '<b><i>t</i> = ' + F(169, 48) + ', 6.5 or 12</b>.' },
        ],
        tip: 'Write each moving length in terms of <i>t</i>. For "isosceles", check all three pairs of sides; for "right-angled", check all three angles. Then drop any case outside the allowed range of <i>t</i>.',
      },
      practice: [
        { id: '3a', level: 2, type: 'mcq', prompt: 'In △ABC, ∠ACB = 90°, AC = 8 and BC = 16. P starts at B and moves along ray BC at 4 units/s. △ABP is isosceles with AP as one of the equal sides. What is <i>t</i>?', options: ['4', '8', F(5, 2), F(5, 2) + ' or 8'], answer: 3,
          hint: 'Either AP = BP or AP = AB.', solution: ['AP = BP: <i>x</i><sup>2</sup> = 64 + (16 − <i>x</i>)<sup>2</sup>, <i>x</i> = 10, <i>t</i> = ' + F(5, 2) + '.', 'AP = AB: BP = 32, <i>t</i> = 8.', '<b>' + F(5, 2) + ' or 8</b>.'] },
        { id: '3b', level: 3, type: 'blanks', prompt: 'In △ABC, AD ⊥ BC at D, AC = 5, AD = 4 and BC = 10. P starts at C and moves towards B at 2 units/s. Find every <i>t</i> for which △ACP is isosceles.', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [2.5, 3, '25/12'] }],
          hint: 'DC = 3. Cases: CP = CA, AP = AC, PA = PC.', solution: ['CP = 5: <i>t</i> = 2.5.', 'AP = AC: P is the reflection of C in AD, CP = 6, <i>t</i> = 3.', 'PA = PC = <i>x</i>: 16 + (<i>x</i> − 3)<sup>2</sup> = <i>x</i><sup>2</sup>, <i>x</i> = ' + F(25, 6) + ', <i>t</i> = ' + F(25, 12) + '.', '<b><i>t</i> = 2.5, 3 or ' + F(25, 12) + '</b>.'] },
        { id: '3c', level: 3, type: 'mcq', prompt: 'In △ABC, ∠C = 90°, AB = 10 cm and BC = 6 cm. P starts at A and moves along A → C → B → A at 1 cm/s. When is P on the perpendicular bisector of AB?', options: ['1', F(25, 4), F(25, 4) + ' or 19', '1 or ' + F(25, 4)], answer: 2,
          hint: 'AC = 8. On the bisector, PA = PB. Check P on AC, on CB and on BA.', solution: ['On AC (AP = <i>x</i>): <i>x</i><sup>2</sup> = 36 + (8 − <i>x</i>)<sup>2</sup>, <i>x</i> = ' + F(25, 4) + '.', 'On CB the equation gives BP = ' + F(25, 3) + ' &gt; 6: impossible. On BA it is the midpoint: <i>t</i> = 8 + 6 + 5 = 19.', '<b>' + F(25, 4) + ' or 19</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'Rectangle ABCD has AB = 4 and BC = 8. It is folded along the diagonal BD; C lands at E, and BE crosses AD at F. Find the area of △BDF.', template: '{0}', blanks: [{ answer: 10 }],
      hint: '∠FBD = ∠CBD = ∠FDB, so FB = FD. Let FD = <i>x</i>; AF = 8 − <i>x</i>.', solution: ['<i>x</i><sup>2</sup> = 4<sup>2</sup> + (8 − <i>x</i>)<sup>2</sup> gives <i>x</i> = 5.', 'Area = ' + F(1, 2) + ' × FD × AB = ' + F(1, 2) + ' × 5 × 4 = <b>10</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'A cylindrical pen holder (no lid) has height 10 cm and base circumference 24 cm (take π as 3). A pencil 14.6 cm long is put inside. What is the least length that sticks out, to 1 decimal place?', template: '{0} cm', blanks: [{ answer: 1.8 }],
      hint: 'Diameter = 24 ÷ 3 = 8 cm. The longest stretch inside is from a bottom edge to the opposite top edge.', solution: ['Inside: √(8<sup>2</sup> + 10<sup>2</sup>) = √164 ≈ 12.81 cm.', '14.6 − 12.81 ≈ <b>1.8 cm</b>.'] },
    { id: 'w1', level: 2, think: 'compare', type: 'mcq', prompt: 'A cube has edge 10. An ant goes over the surface from vertex A (bottom-left of the front face) to B, the centre of the right-hand face. Compare the unfoldings. What is the shortest path?', options: ['2√5', '5√10', '5√5', '2√10'], answer: 1,
      hint: 'Unfold the front and right faces into one 20 × 10 rectangle. B is 15 across and 5 up from A.', solution: ['√(15<sup>2</sup> + 5<sup>2</sup>) = √250 = <b>5√10</b> ≈ 15.8.', 'Over the bottom face and then the right face instead: by symmetry B is again 15 and 5 away, giving the same √250. A route through the top or back face is longer. Comparing routes is the key step.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'At a skate park, the U-shaped ramp is a half-cylinder channel: its curved cross-section is a semicircle with diameter ' + F(32, 'π') + ' m, and its straight edges AB and CD are 16 m long. E is on CD, 4 m from C, and A is at the other end on the opposite edge. A skater rides the shortest path across the curve from A to E. How long is it?', template: '{0} m', blanks: [{ answer: 20 }],
      hint: 'Flatten the curve: the semicircle becomes ' + F(1, 2) + ' × π × ' + F(32, 'π') + ' = 16 m wide.', solution: ['Flattened, the ramp is a 16 m × 16 m square. A to E: 16 m across and 16 − 4 = 12 m along.', '√(16<sup>2</sup> + 12<sup>2</sup>) = <b>20 m</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Applying Pythagoras\' theorem is in the Sec 2 syllabus. Folding, surface shortest paths and moving-point case analysis are multi-step problems beyond routine practice, so the page is tagged Sec 2 enrichment.<br><b>Common mistakes.</b> Using the full circumference when the path goes halfway round; checking only one way to unfold a box; missing a case for an isosceles triangle.<br><b>How this page works.</b> The opening puzzle (a ladybird on a pencil holder) is tried first, then explored on the unrolled surface. First attempts are not scored.<br><b>21st Century Competencies.</b> Comparing several solution routes and choosing the best (critical thinking), and applying the method to a skate-park ramp.',
};

export default { s2t16, s2t17 };
