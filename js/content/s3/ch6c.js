// S3 Chapter 6 · Similarity — topic 17 (moving points and similar triangles). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo, plane } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;

const s3t17 = {
  id: 's3t17',
  title: 'Moving Points and Similar Triangles',
  intro: 'When points move, write every length in terms of the time <i>t</i>. "Similar" without a fixed order usually means two (or more) cases, one for each way the vertices can match. Solve each case, then check that the answer is inside the allowed time or on the allowed side.',
  skills: ['Lengths in terms of t', 'Every way to match the vertices', 'Check the range'],
  hook: {
    kicker: 'Start here',
    title: 'When do the robots line up?',
    story: 'In Robotics CCA, two robots drive along the edges of a right-angled corner of the hall, with ∠C = 90°, CA = <b>6 m</b> and CB = <b>8 m</b>. Robot P starts at B and drives to C at <b>2 m/s</b>. Robot Q starts at C and drives to A at <b>1 m/s</b>. A string joins them. The challenge: stop both robots when triangle PCQ has the same shape as triangle BCA.',
    talk: [
      { who: 'arjun', mood: 'think', text: 'PC shrinks and CQ grows. They both share the right angle at C.' },
      { who: 'chloe', mood: 'happy', text: 'So we just need the two legs in the right ratio. 8 : 6, or…' },
      { who: 'weiming', mood: 'think', text: '…or 6 : 8, if the short leg of one matches the long leg of the other!' },
    ],
    try: { ask: 'At what times does triangle PCQ have the same shape as triangle BCA? Give every time.', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [2.4, '32/11'] }],
      nudge: v => 'At time <i>t</i>, PC = 8 − 2<i>t</i> and CQ = <i>t</i>. Solve [[f:8 − 2t/t]] = [[f:8/6]] and also [[f:8 − 2t/t]] = [[f:6/8]].' },
    explorer: {
      title: 'Run the robots',
      intro: 'Slide the time.',
      slider: { min: 0, max: 4, step: 0.05, value: 1, label: 't (s)', unit: '' },
      view: t => {
        const pc = 8 - 2 * t, cq = Math.min(t, 6), k = cq > 0 ? pc / cq : Infinity;
        const hit = Math.abs(t - 2.4) < 0.03 || Math.abs(t - 32 / 11) < 0.03;
        return {
          svg: geo({ P: { C: [0, 0], A: [0, 6], B: [8, 0], P: [pc, 0], Q: [0, cq] }, segs: 'CA CB AB PQ', right: ['ACB'], lab: { C: 'sw', A: 'nw', B: 'se', P: 's', Q: 'w' }, scale: 30, maxw: 300, label: 'Right triangle ACB with robot P on CB and robot Q on CA joined by a string' }),
          readout: `PC = ${r2(pc)}, CQ = ${r2(cq)}, PC ÷ CQ = <b>${isFinite(k) ? r2(k) : '—'}</b> (target 1.33 or 0.75)`,
          note: hit ? 'Same shape as triangle BCA!' : '',
        };
      },
    },
    build: {
      head: 'Lengths in terms of t',
      intro: 'Type each length after <i>t</i> seconds.',
      rows: [{ label: 'PC = ', answer: '8-2t', show: '8 − 2t' }, { label: 'CQ = ', answer: 't', show: 't' }],
      after: 'Case 1: [[f:PC/CB]] = [[f:CQ/CA]] gives <i>t</i> = 2.4. Case 2: [[f:PC/CA]] = [[f:CQ/CB]] gives <i>t</i> = [[f:32/11]]. Both are before P reaches C at <i>t</i> = 4.',
    },
    decide: { id: 'hook', level: 2, type: 'blanks', prompt: 'Next round, robot Q is upgraded to 2 m/s as well. Now when does triangle PCQ have the same shape as triangle BCA? Give every time.', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: ['12/7', '16/7'] }],
      hint: 'PC = 8 − 2<i>t</i>, CQ = 2<i>t</i>, and Q reaches A at <i>t</i> = 3.', solution: ['[[f:8 − 2t/8]] = [[f:2t/6]] → <i>t</i> = [[f:12/7]].', '[[f:8 − 2t/6]] = [[f:2t/8]] → <i>t</i> = [[f:16/7]].', 'Both are less than 3: <b><i>t</i> = [[f:12/7]] or [[f:16/7]]</b>.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: 'Our robots stopped at 2.4 s on the first run. Wei Ming spotted the second case, so we shared the bonus points with his team.' },
      { who: 'leo', mood: 'teach', text: 'Moving points: lengths in <i>t</i>, every matching, then check the time is allowed.' },
    ],
  },
  types: [
    {
      title: 'How many times?', icon: '⏱', idea: 'One equation per matching',
      master: {
        prompt: 'In triangle ABC, AB = 10 cm and AC = 16 cm. D starts at A and moves along AB at 2 cm/s, stopping at B. At the same moment, E starts at C and moves along CA towards A at 1 cm/s (E keeps going after D stops). When is triangle ADE similar to triangle ABC?',
        art: () => geo({ P: { A: [2, 6], B: [0, 0], C: [16, 0], D: [1.2, 3.6], E: [9, 3] }, segs: 'AB BC CA DE', lab: { A: 'n', B: 'sw', C: 'se', D: 'w', E: 'ne' }, scale: 20, label: 'Triangle ABC with D on AB and E on CA joined by DE' }),
        try: { ask: 'Have a go first. Give every time.', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: ['80/21', 9.75] }], hint: 'AD = 2<i>t</i> until <i>t</i> = 5, then AD = 10. AE = 16 − <i>t</i>.' },
        steps: [
          { why: 'While D moves (<i>t</i> ≤ 5): match D with B.', text: '[[f:2t/10]] = [[f:16 − t/16]] → <i>t</i> = [[f:80/21]] ✓.' },
          { why: 'Match D with C:', text: '[[f:2t/16]] = [[f:16 − t/10]] → <i>t</i> = [[f:64/9]] > 5 ✗ (D has already stopped).' },
          { why: 'After D stops (AD = 10): matching D with C gives', text: '[[f:10/16]] = [[f:16 − t/10]] → <i>t</i> = 9.75 ✓. (Matching D with B would need AE = 16, at <i>t</i> = 0.)' },
          { why: 'So:', text: '<b><i>t</i> = [[f:80/21]] or 9.75</b>.' },
        ],
        tip: 'Write down when each point stops. A solution outside that time has to be redone with the stopped length.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'Rectangle OABC has O(0, 0), A(4, 0), B(4, 3) and C(0, 3). M starts at O and moves along OA, and N starts at B and moves along BC, both at 1 unit per second. The vertical line through N meets AC at P. When is triangle APM similar to triangle AOC?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [2, '64/41'] }],
          hint: 'P = (4 − <i>t</i>, [[f:3t/4]]), so AP = [[f:5t/4]] and AM = 4 − <i>t</i>. The angle at A is shared; the right angle can be at M or at P.', solution: ['Right angle at M: M is below P, so <i>t</i> = 4 − <i>t</i> → <i>t</i> = 2.', 'Right angle at P: [[f:AP/AM]] = [[f:AO/AC]] = [[f:4/5]] → [[f:5t/4]] = [[f:4/5]](4 − <i>t</i>) → <i>t</i> = [[f:64/41]].', '<b><i>t</i> = 2 or [[f:64/41]]</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'ABCD has AB ∥ DC, CB ⊥ AB, AB = 16 cm, BC = 6 cm and CD = 8 cm. P moves from D along DA, and Q from A along AB, both at 2 cm/s (0 < <i>t</i> < 5). When is triangle APQ similar to triangle ABD?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: ['25/13', '40/13'] }],
          hint: 'AD = 10. AP = 10 − 2<i>t</i>, AQ = 2<i>t</i>, and the angle at A is shared.', solution: ['[[f:10 − 2t/16]] = [[f:2t/10]] → <i>t</i> = [[f:25/13]].', '[[f:10 − 2t/10]] = [[f:2t/16]] → <i>t</i> = [[f:40/13]].', '<b><i>t</i> = [[f:25/13]] or [[f:40/13]]</b>.'] },
      ],
    },
    {
      title: 'How many positions?', icon: '📍', idea: 'Cases for a moving point',
      master: {
        prompt: 'Rectangle ABDE has AB = 3 and BD = 7. C is on ED with EC = 1, and P is a point on BD. When is triangle PCD similar to triangle ABP? Find every possible PD.',
        art: () => geo({ P: { A: [0, 3], B: [0, 0], D: [7, 0], E: [7, 3], C: [7, 2], P: [4.2, 0] }, segs: 'AB BD DE EA AP PC', right: ['ABD', 'BDE'], lab: { A: 'nw', B: 'sw', D: 'se', E: 'ne', C: 'e', P: 's' }, scale: 34, label: 'Rectangle ABDE with C on ED and P on BD joined to A and C' }),
        try: { ask: 'Have a go first. Give every value.', template: 'PD = {0}', blanks: [{ kind: 'set', answer: [1, 2.8, 6] }], hint: 'Both triangles have a right angle (at B and at D). Let BP = <i>x</i>, so PD = 7 − <i>x</i> and CD = 2.' },
        steps: [
          { why: 'Match AB with PD and BP with DC:', text: '[[f:3/x]] = [[f:7 − x/2]] → <i>x</i>² − 7<i>x</i> + 6 = 0 → <i>x</i> = 1 or 6, so PD = 6 or 1.' },
          { why: 'Match AB with CD and BP with DP:', text: '[[f:3/x]] = [[f:2/7 − x]] → <i>x</i> = 4.2, so PD = 2.8.' },
          { why: 'So:', text: '<b>PD = 1, 2.8 or 6</b>.' },
        ],
        tip: 'With two right-angled triangles, the right angles match; then the two legs can match in two ways. A quadratic can give two answers in one case.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'P is inside square ABCD with AB = 10 and PB = 6. BF ⊥ BP, with F outside the square, on the far side of BC from P. M is on ray BF and triangle BMC is similar to triangle BPA. Find every possible BM.', template: 'BM = {0}', blanks: [{ kind: 'set', answer: [6, '50/3'] }],
          hint: '∠MBC = ∠PBA, because both are 90° minus ∠PBC. So B matches B.', solution: ['[[f:BM/BP]] = [[f:BC/BA]] → BM = 6.', '[[f:BM/BA]] = [[f:BC/BP]] → BM = [[f:100/6]] = [[f:50/3]].', '<b>BM = 6 or [[f:50/3]]</b>.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'Rhombus ABCD has AB = 4 and ∠A = 120°. M is the midpoint of the diagonal BD. P moves along the path A → D → C. When is triangle PMD similar to triangle ABD? Find every possible length of path AP travelled.', template: 'path = {0}', blanks: [{ kind: 'set', answer: [2, 6] }],
          hint: 'Triangle ABD has angles 120°, 30°, 30°, and the angle at D in triangle PMD is 30° on both sides. BD = 4√3, MD = 2√3.', solution: ['If P is the 120° vertex: PD = [[f:MD/√3]] = 2. On AD, AP = 2; on DC, the path is 4 + 2 = 6.', 'If M is the 120° vertex: PD = √3 × MD = 6 > 4, not on a side.', '<b>2 or 6</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'Rectangle ABCD has AB = 6 and BC = 8. M is on ray BD (not at B or D), and MN ⊥ ray BC at N. Triangle MNC is similar to triangle ABD. Find every possible BM.', template: 'BM = {0}', blanks: [{ kind: 'set', answer: [5, 6.4, '160/7'] }],
          hint: 'With BM = <i>m</i>: MN = 0.6<i>m</i>, BN = 0.8<i>m</i>, NC = |8 − 0.8<i>m</i>|. MN : NC must be 3 : 4 or 4 : 3.', solution: ['3 : 4 with M before D: 2.4<i>m</i> = 3(8 − 0.8<i>m</i>) → <i>m</i> = 5. Beyond D there is no solution.', '4 : 3: before D, 1.8<i>m</i> = 4(8 − 0.8<i>m</i>) → <i>m</i> = 6.4; beyond D, 1.8<i>m</i> = 4(0.8<i>m</i> − 8) → <i>m</i> = [[f:160/7]].', '<b>BM = 5, 6.4 or [[f:160/7]]</b>.'] },
      ],
    },
    {
      title: 'On a graph', icon: '📈', idea: 'Coordinates in t',
      master: {
        prompt: 'The parabola <i>y</i> = −[[f:1/2]]<i>x</i>² + [[f:3/2]]<i>x</i> + 2 meets the <i>x</i>-axis at A and B (B on the right) and the <i>y</i>-axis at C. M is on the parabola in the first quadrant, and MN ⊥ <i>x</i>-axis at N. When is triangle MON similar to triangle BOC? Find every possible <i>x</i>-coordinate of M.',
        art: () => plane({ x0: -1.5, x1: 4.5, y0: -0.5, y1: 3.6, s: 50, curves: [{ f: x => -x * x / 2 + 1.5 * x + 2, from: -1.2, to: 4.2, color: '#4b4fc9' }], pts: [{ x: 4, y: 0, label: 'B', d: 'n' }, { x: 0, y: 2, label: 'C', d: 'e' }, { x: -1, y: 0, label: 'A', d: 'n' }, { x: 2.5, y: 2.625, label: 'M', d: 'ne' }, { x: 2.5, y: 0, label: 'N', d: 's' }], segs: [[0, 0, 2.5, 2.625], [2.5, 2.625, 2.5, 0, { dash: true }], [0, 2, 4, 0]], maxw: 320, label: 'Parabola through A, C and B, with M on the curve and N below it on the x-axis' }),
        try: { ask: 'Have a go first. Give every value.', template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: ['1+√5', '(√17-1)/2'] }], hint: 'B = (4, 0), C = (0, 2). With M = (<i>x</i>, <i>y</i>), MN : ON must be 1 : 2 or 2 : 1.' },
        steps: [
          { why: '<i>y</i> = 0 gives <i>x</i> = −1 or 4, so B = (4, 0) and OC : OB = 1 : 2.', text: 'Both triangles are right-angled (at N and at O).' },
          { why: 'Case <i>y</i> = [[f:x/2]]:', text: '−[[f:1/2]]<i>x</i>² + <i>x</i> + 2 = 0 → <i>x</i> = 1 + √5.' },
          { why: 'Case <i>y</i> = 2<i>x</i>:', text: '<i>x</i>² + <i>x</i> − 4 = 0 → <i>x</i> = [[f:√17 − 1/2]].' },
          { why: 'Both are between 0 and 4:', text: '<b><i>x</i> = 1 + √5 or [[f:√17 − 1/2]]</b>.' },
        ],
        tip: 'On a graph, "similar right-angled triangles" becomes "the line OM has a certain gradient". Meet that line with the curve.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'A(−2, 0), B(4, 0), C(0, 4). P starts at A and moves along the <i>x</i>-axis towards B at 1 unit per second. PQ ∥ BC meets AC at Q. Find the area <i>S</i> of triangle CPQ in terms of <i>t</i>, and the time when triangle QPC ∼ triangle PCB (with 0 < <i>t</i> < 6).', template: '<i>S</i> = {0}; <i>t</i> = {1}', blanks: [{ kind: 'expr', answer: '2t-t^2/3' }, { answer: '10/3' }],
          hint: 'Area APC = 2<i>t</i> and area APQ = 12 × ([[f:t/6]])². For the second part, PC² = PQ × BC.', solution: ['<i>S</i> = 2<i>t</i> − [[f:t²/3]].', 'PQ ∥ BC gives ∠QPC = ∠PCB, so the similarity needs [[f:QP/PC]] = [[f:PC/CB]]: PC² = PQ × BC = [[f:t/6]] × 32.', '(<i>t</i> − 2)² + 16 = [[f:16t/3]] → 3<i>t</i>² − 28<i>t</i> + 60 = 0 → <i>t</i> = 6 or [[f:10/3]]. <i>t</i> = 6 puts P at B, so <b><i>t</i> = [[f:10/3]]</b>.'] },
        { id: '3b', level: 3, type: 'blanks', prompt: 'A moves on the branch of <i>y</i> = −[[f:9/x]] in the second quadrant. AO extended meets the other branch at B. Triangle ABC is isosceles with base AB and ∠ACB = 120°, and C is in the first quadrant. C always lies on <i>y</i> = [[f:k/x]]. Find <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ answer: 3 }],
          hint: 'O is the midpoint of AB, so OC ⊥ OA and OC = [[f:OA/√3]].', solution: ['Turning A = (<i>a</i>, −[[f:9/a]]) through 90° about O and shrinking by [[f:1/√3]] gives C = [[f:1/√3]]([[f:9/a]], <i>a</i>) (up to sign).', '<i>k</i> = <i>x</i><sub>C</sub><i>y</i><sub>C</sub> = [[f:1/3]] × 9 = <b>3</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'In triangle ABC, ∠C = 90°, AB = 10 and AC = 8. P moves from B along BA, and Q from A along AC, both at 2 units per second. When is triangle APQ similar to triangle ABC?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: ['20/9', '25/9'] }],
      hint: 'AP = 10 − 2<i>t</i>, AQ = 2<i>t</i>.', solution: ['[[f:10 − 2t/10]] = [[f:2t/8]] → <i>t</i> = [[f:20/9]]; [[f:10 − 2t/8]] = [[f:2t/10]] → <i>t</i> = [[f:25/9]].'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'In triangle ABC, ∠C = 90°, AC = 6 and BC = 8. D is the midpoint of BC and E is on AB. The corner at B is folded along DE, and B lands on a side of the triangle. Find every possible AE.', template: 'AE = {0}', blanks: [{ kind: 'set', answer: [5, 6.8] }],
      hint: 'DB′ = DB = 4. B′ can land on AB, or on AC (where the only point 4 from D is C).', solution: ['B′ = C: the fold is the perpendicular bisector of BC, so E is the midpoint of AB: AE = 5.', 'B′ on AB: DE ⊥ AB, BE = 4 cos B = 3.2, so AE = 6.8.', '<b>AE = 5 or 6.8</b>.'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'For the robot problem, Arjun writes [[f:8 − 2t/8]] = [[f:t/6]], gets <i>t</i> = 2.4, and says "the answer is 2.4". What has he missed?', options: ['The other way of matching the legs, [[f:8 − 2t/6]] = [[f:t/8]], which gives a second time.', 'Nothing.', 'He should have used areas.', 'The answer must be a whole number.'], answer: 0,
      hint: 'Which side of PCQ matches CB?', solution: ['PC could match CA instead of CB. That gives <i>t</i> = [[f:32/11]]. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'team', type: 'mcq', prompt: 'A group splits up the cases for "triangle PCD ∼ triangle ABP" (rectangle ABDE, right angles at B and D) so that each member checks one. Which plan covers every case exactly once?', options: ['One member: AB matches PD (legs swapped). Another: AB matches CD (legs in the same order). Then each checks that P is on BD.', 'Each of three members tries a different value of P.', 'One member checks AB matches PC.', 'Two members both check AB matches CD.'], answer: 0,
      hint: 'The right angles must match. How many ways can the legs match?', solution: ['Right angle to right angle leaves two ways to match the legs. <b>The first option</b>.'] },
    { id: 'c', level: 3, exam: true, type: 'blanks', prompt: 'Triangle ABC has AB = 6 cm, BC = 8 cm and AC = 4 cm. D is on AB with AD = 1.5 cm. P starts at A and moves along A → C → B at 2 cm/s. When does the line DP cut off a triangle similar to triangle ABC?', template: '<i>t</i> = {0}', blanks: [{ kind: 'set', answer: [0.5, '9/8', 3, '69/16'] }],
      hint: 'On AC (<i>t</i> ≤ 2): AP = 2<i>t</i>, angle A shared. On CB: BP = 12 − 2<i>t</i>, BD = 4.5, angle B shared.', solution: ['On AC: [[f:1.5/6]] = [[f:2t/4]] → <i>t</i> = 0.5; [[f:1.5/4]] = [[f:2t/6]] → <i>t</i> = [[f:9/8]].', 'On CB: [[f:4.5/6]] = [[f:12 − 2t/8]] → <i>t</i> = 3; [[f:4.5/8]] = [[f:12 − 2t/6]] → <i>t</i> = [[f:69/16]].', '<b>Four times</b>: 0.5, [[f:9/8]], 3 and [[f:69/16]].'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics: similar triangles (Sec 2) with algebra; moving-point questions are a common exam style, though the many-case versions here are harder than most O-level papers.<br><b>Common mistakes.</b> Solving only one matching; forgetting that a point stops; keeping a solution that puts a point off its side.<br><b>Tip.</b> List the cases before solving any of them. <b>21st Century Competencies.</b> Pupils find a missed case (critical thinking) and split cases fairly in a group (collaboration). In the story Chloe\'s team shares credit with the classmate who found the second case (integrity, respect).',
};

export default { s3t17 };
