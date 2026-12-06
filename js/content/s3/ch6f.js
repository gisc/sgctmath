// S3 Chapter 6 · Method: hand-in-hand figures, half angles, opposite angles adding to 180°. Original content.
import { geo } from './draw.js';

const s3M6 = {
  id: 's3M6',
  title: 'Method: Hand-in-Hand Figures',
  beyond: 'Beyond O-level',
  intro: 'When two similar triangles share a corner and one is turned about it, the lines joining matching corners make a second pair of similar triangles: the triangles are "holding hands". The same turning idea explains two more classic figures: an angle with its half-angle inside, and a right angle placed with its corner on a fixed point.',
  skills: ['Hand in hand: a second similar pair', 'An angle and its half', 'Two right angles: drop perpendiculars'],
  practiceTitle: 'Targeted Practice',
  lead: {
    text: '<b>Hand in hand.</b> Triangles ABC and ADE are similar with A matching A, and ∠BAC = ∠DAE. Then ∠BAD = ∠CAE and [[f:AB/AC]] = [[f:AD/AE]], so triangle ABD ∼ triangle ACE (SAS). Their sides BD and CE are in the ratio AB : AC. <b>Half angle.</b> A 45° angle inside a 90° corner (or 60° inside 120°) makes three equal angles on a line or a hand-in-hand pair. <b>Right angle on a point.</b> When a set square turns about a fixed point, drop perpendiculars from that point to the two sides it meets: the two small right-angled triangles are similar, so the ratio of the arms never changes.',
  },
  types: [
    {
      label: 'Model 1', title: 'Hand in hand', icon: '🤝', idea: 'A second similar pair',
      master: {
        prompt: 'Triangles ABC and ADE have ∠BAC = ∠DAE = 90° and ∠ABC = ∠ADE = 30°. D is on BC with BD = 6 and CD = 10, and AC meets DE at F. Find [[f:DF/CF]].',
        art: () => { const B = [0, 0], C = [16, 0], A = [12, 6.93], D = [6, 0], E = [17, 3.46]; return geo({ P: { A, B, C, D, E, F: [14.33, 2.89] }, segs: 'AB BC CA AD DE EA CE', dash: 'CE', lab: { A: 'n', B: 'sw', C: 's', D: 's', E: 'e', F: 'nw' }, scale: 20, label: 'Right triangles ABC and ADE sharing A, with D on BC; DE crosses AC at F' }); },
        try: { ask: 'Have a go first.', template: '{0}', blanks: [{ kind: 'exact', answer: '√7' }], hint: 'Triangle ABD ∼ triangle ACE, with ratio AB : AC = √3. So CE = [[f:6/√3]] and ∠ACE = 30°.' },
        steps: [
          { why: 'Hand in hand: triangle ABD ∼ triangle ACE.', text: 'CE = [[f:BD/√3]] = 2√3 and ∠ACE = ∠ABD = 30°, so ∠DCE = 60° + 30° = 90°.' },
          { why: 'DE² = 10² + (2√3)² = 112, so DE = 4√7.', text: 'CF splits the right angle DCE into 60° and 30°.' },
          { why: 'Area of DCE two ways: [[f:1/2]] × 10 × 2√3 = [[f:1/2]] × CF × (10 sin 60° + 2√3 sin 30°).', text: 'CF = [[f:10/3]], and [[f:DF/FE]] = [[f:10 sin 60°/2√3 sin 30°]] = 5, so DF = [[f:5/6]] × 4√7 = [[f:10√7/3]].' },
          { why: 'So:', text: '[[f:DF/CF]] = <b>√7</b>.' },
        ],
        tip: 'If you see two similar triangles sharing a corner, join the other matching corners. The new pair of triangles is similar too, and the joining lines meet at the same angle as the turn.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'In quadrilateral ABCD, AD ∥ BC and ∠C = 45°. Triangle BAE is right-angled and isosceles with ∠BAE = 90°, and E lies on CD. AD = 2. Find CE.', template: 'CE = {0}', blanks: [{ kind: 'exact', answer: '2√2' }],
          hint: 'Put B at the origin with BC along the <i>x</i>-axis, A = (<i>a</i>, <i>h</i>). Turning B about A through 90° gives E.', solution: ['E = (<i>a</i> + <i>h</i>, <i>h</i> − <i>a</i>). CD is the line <i>x</i> + <i>y</i> = BC, and D = (<i>a</i> + 2, <i>h</i>) is on it, so BC = <i>a</i> + <i>h</i> + 2.', 'E on CD gives 2<i>h</i> = <i>a</i> + <i>h</i> + 2, so E is 2 units above BC and 2 units from C horizontally.', '<b>CE = 2√2</b>, whatever the shape of ABCD.'] },
        { id: '1b', level: 3, type: 'blanks', prompt: 'Square ABCD has side 10 and square BEGF has side 4 (E on BC, F on AB to start with). The small square turns about B. Find [[f:EC/GD]], and find CE when D, G and E are in a line.', template: '[[f:EC/GD]] = {0}; CE = {1}', blanks: [{ kind: 'exact', answer: '√2/2' }, { kind: 'set', answer: ['2√23-2√2', '2√23+2√2'] }],
          hint: 'Triangle BEC ∼ triangle BGD (hand in hand, ratio 1 : √2). When D, G, E line up, ∠BED = 90°.', solution: ['[[f:BG/BE]] = [[f:BD/BC]] = √2 and ∠GBD = ∠EBC, so GD = √2 EC: [[f:EC/GD]] = [[f:√2/2]] at every turn.', 'With D, G, E in a line: DE = √(200 − 16) = 2√46, and GD = 2√46 ∓ 4.', 'CE = [[f:GD/√2]] = <b>2√23 − 2√2 or 2√23 + 2√2</b>.'] },
      ],
    },
    {
      label: 'Model 2', title: 'An angle and its half', icon: '∡', idea: '45° inside 90°',
      master: {
        prompt: 'Triangle ABC has ∠BAC = 90° and AB = AC = 6. D and E are on BC with ∠DAE = 45° (order B, D, E, C). BE = 4.5. Find CD.',
        art: () => geo({ P: { A: [4.24, 4.24], B: [0, 0], C: [8.49, 0], D: [0.53, 0], E: [4.5, 0] }, segs: 'AB AC BC AD AE', right: ['BAC'], lab: { A: 'n', B: 'sw', C: 'se', D: 's', E: 's' }, scale: 34, label: 'Right isosceles triangle with D and E on BC and angle DAE of 45 degrees' }),
        try: { ask: 'Have a go first.', template: 'CD = {0}', blanks: [{ answer: 8 }], hint: 'Show triangle ABE ∼ triangle DCA: ∠B = ∠C = 45°, and ∠BAE = ∠ADC.' },
        steps: [
          { why: '∠ADC = ∠B + ∠BAD = 45° + ∠BAD, and ∠BAE = ∠BAD + 45°.', text: 'So ∠BAE = ∠ADC, and ∠B = ∠C: triangle ABE ∼ triangle DCA.' },
          { why: '[[f:AB/DC]] = [[f:BE/CA]]:', text: 'BE × CD = AB × AC = 36, so CD = [[f:36/4.5]] = <b>8</b>.' },
        ],
        tip: 'In a right isosceles triangle with a 45° angle at the top: BE × CD = AB², which is the same as BC² = 2 BE × CD.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'C and D are on segment AB, triangle PCD is equilateral and ∠APB = 120°. AC = 1 and DB = 4. Find CD.', template: 'CD = {0}', blanks: [{ answer: 2 }],
          hint: '∠PCA = ∠PDB = 120°, and ∠APC = ∠PBD. Triangle ACP ∼ triangle PDB.', solution: ['[[f:AC/PD]] = [[f:CP/DB]], so CD² = AC × DB = 4.', '<b>CD = 2</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Square ABCD has side 6. E is on BC and F is on CD with ∠EAF = 45°. BE = 2. Find DF.', template: 'DF = {0}', blanks: [{ answer: 3 }],
          hint: 'Turn triangle ADF about A through 90° so AD lands on AB. Then EF = BE + DF.', solution: ['Turning ADF to ABF′ gives triangle AEF ≅ triangle AEF′, so EF = BE + DF = 2 + <i>x</i>.', 'In triangle ECF: (2 + <i>x</i>)² = 4² + (6 − <i>x</i>)² → 16<i>x</i> = 48.', '<b>DF = 3</b>.'] },
      ],
    },
    {
      label: 'Model 3', title: 'A right angle turning about a point', icon: '📐', idea: 'Drop two perpendiculars',
      master: {
        prompt: 'Rectangle ABCD has AB = 4 and AD = 6, with centre O. A set square has its right angle at O and its arms meet BC at M and AB at N. Let OM = <i>x</i> and ON = <i>y</i>. Find <i>y</i> in terms of <i>x</i>.',
        art: () => geo({ P: { A: [0, 4], B: [0, 0], C: [6, 0], D: [6, 4], O: [3, 2], M: [4, 0], N: [0, 3.5] }, segs: 'AB BC CD DA OM ON', right: ['MON'], lab: { A: 'nw', B: 'sw', C: 'se', D: 'ne', O: 'ne', M: 's', N: 'w' }, scale: 42, label: 'Rectangle with centre O; a right angle at O meets BC at M and AB at N' }),
        try: { ask: 'Have a go first.', template: '<i>y</i> = {0}', blanks: [{ kind: 'expr', answer: '3x/2' }], hint: 'O is 2 from BC and 3 from AB. Drop those perpendiculars.' },
        steps: [
          { why: 'Let G and H be the feet of the perpendiculars from O to BC and AB: OG = 2, OH = 3, and ∠GOH = 90°.', text: '∠GOM = ∠HON (both are 90° minus ∠MOH), so triangle OGM ∼ triangle OHN.' },
          { why: '[[f:ON/OM]] = [[f:OH/OG]] = [[f:3/2]]:', text: '<b><i>y</i> = [[f:3x/2]]</b>.' },
        ],
        tip: 'Two right angles at the same point (the set square, and the corner between the two perpendiculars) turn by the same amount. The ratio of the arms is the ratio of the distances to the two sides.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'Triangle ABC has ∠ABC = 90° and ∠A = 30°. P is on AC with PC = 2PA. M is on AB and N is on BC with ∠MPN = 90°. Find [[f:PN/PM]].', template: '{0}', blanks: [{ kind: 'exact', answer: '2√3' }],
          hint: 'The distance from P to AB is PA sin 30°; to BC it is PC sin 60°.', solution: ['Distance to AB: [[f:PA/2]]. Distance to BC: 2PA × [[f:√3/2]] = √3 PA.', '[[f:PN/PM]] = [[f:√3 PA/PA ÷ 2]] = <b>2√3</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'In triangle ABC, AB = 6 and AC = 4, and D is the midpoint of BC. An angle EDF with E on AB and F on AC satisfies ∠EDF + ∠A = 180°. Find [[f:DE/DF]].', template: '{0}', blanks: [{ answer: '2/3' }],
          hint: 'Triangles ABD and ACD have equal areas, so 6 × (distance from D to AB) = 4 × (distance from D to AC).', solution: ['Distances from D: to AB : to AC = 4 : 6.', 'As in the example, [[f:DE/DF]] = that ratio = <b>[[f:2/3]]</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'Rectangle ABCD has ∠ACB = 30°. A set square has its right angle at P, the centre of the rectangle, and its arms meet lines AB and BC at E and F. Find [[f:PE/PF]].', template: '{0}', blanks: [{ kind: 'exact', answer: '√3' }],
      hint: 'Distance from P to AB is [[f:BC/2]]; to BC it is [[f:AB/2]].', solution: ['[[f:PE/PF]] = [[f:BC/AB]] = [[f:1/tan 30°]] = <b>√3</b>, at every turn.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'In the same rectangle, P is moved along AC so that AP : PC = 1 : 2. Find [[f:PE/PF]] now.', template: '{0}', blanks: [{ kind: 'exact', answer: '√3/2' }],
      hint: '∠BAC = 60°. Distance to AB is AP sin 60°; to BC it is PC sin 30°.', solution: ['[[f:AP sin 60°/PC sin 30°]] = [[f:√3/2 ÷ 1]] = <b>[[f:√3/2]]</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Triangles ABC and ADE have ∠ADE = ∠ABC and ∠BAD = ∠CAE, with AB = √10 and AC = 5. Find [[f:CE/BD]].', template: '{0}', blanks: [{ kind: 'exact', answer: '√10/2' }],
      hint: 'First show triangle ABC ∼ triangle ADE; then hand in hand gives triangle ABD ∼ triangle ACE.', solution: ['∠BAC = ∠DAE and ∠ABC = ∠ADE, so triangle ABC ∼ triangle ADE; then [[f:AB/AD]] = [[f:AC/AE]] and ∠BAD = ∠CAE give triangle ABD ∼ triangle ACE.', '[[f:CE/BD]] = [[f:AC/AB]] = [[f:5/√10]] = <b>[[f:√10/2]]</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Beyond O-level: these figures come from rotation, which is not in the syllabus, though each step uses only similar triangles and Pythagoras.<br><b>Tip.</b> If a figure has two right angles (or two equal angles) at one point, look for the angle that both of them "lose" when they turn: that equal pair starts the similar triangles.',
};

export default { s3M6 };
