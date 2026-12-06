// S3 Chapter 4 · Rotation: two method pages (join three lengths; the Fermat point). Original content.
import { geo } from './draw.js';

const s3M2 = {
  id: 's3M2',
  title: 'Method: Rotate to Join Three Lengths',
  intro: 'A point P inside an equilateral triangle or a square is joined to the corners, and three lengths PA, PB, PC are given. They point in three different directions, so you cannot use them together. Turn one triangle about a corner, and the three lengths line up as the sides of one triangle.',
  skills: ['Pick the corner and the angle', 'Find the equilateral (or right isosceles) triangle', 'Use the new triangle'],
  beyond: 'Beyond O-level',
  practiceTitle: 'Targeted Practice',
  lead: {
    text: '<b>What is the rotation method, and when can I use it?</b> Use it when a shape has <b>two equal sides meeting at a known angle</b> (60° in an equilateral triangle, 90° in a square or a right isosceles triangle) and a point P is joined to the corners. Turn the triangle containing one of the lengths about the shared corner, through that angle. Then (1) the turned copy has the <b>same lengths and angles</b> as before; (2) P and its image P′ are the same distance from the corner, with the known angle between, so PP′ is easy to find (PP′ = PB for 60°, PP′ = √2 PB for 90°); (3) the three lengths now sit together in one triangle, which is often right-angled by Pythagoras\' theorem.',
  },
  types: [
    {
      label: 'The method', title: 'An equilateral triangle with PA = 3, PB = 4, PC = 5', icon: '🔧', idea: 'Turn through 60°',
      master: {
        prompt: 'P is a point inside equilateral triangle ABC with PA = 3, PB = 4 and PC = 5. Triangle ABP is turned about B through 60° to triangle CBQ. Find ∠APB.',
        art: () => geo({ P: { A: [3.38, 5.86], B: [0, 0], C: [6.77, 0], P: [2.72, 2.93], Q: [3.9, -0.89] }, segs: 'AB BC CA PA PB PC', dash: 'BQ CQ PQ', lab: { A: 'n', B: 'sw', C: 'se', P: 'w', Q: 's' }, scale: 36, label: 'Equilateral triangle ABC with P inside, and the turned triangle CBQ below side BC' }),
        try: { ask: 'Have a go first.', template: '∠APB = {0}°', blanks: [{ answer: 150 }], hint: 'After turning, BQ = BP = 4 and ∠PBQ = 60°. What kind of triangle is BPQ? Then look at triangle PQC.' },
        steps: [
          { why: 'Turning keeps lengths: BQ = BP = 4, CQ = AP = 3. The turn is 60°, so ∠PBQ = 60°.', text: 'Triangle BPQ has two sides 4 and a 60° angle between: it is <b>equilateral</b>, so PQ = 4 and ∠BQP = 60°.' },
          { why: 'Triangle PQC now has the three given lengths: 3, 4 and 5.', text: '3² + 4² = 5², so ∠PQC = 90°.' },
          { why: 'Turning keeps angles too: ∠APB = ∠CQB.', text: '∠CQB = 60° + 90° = <b>150°</b>, so ∠APB = 150°.' },
        ],
        tip: 'The turn makes an equilateral triangle BPQ, which turns PB into PQ. The lengths PA, PB, PC become the sides CQ, PQ, PC of one triangle.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'In the example (PA = 3, PB = 4, PC = 5), which statement is <b>not</b> correct?', options: ['∠PBQ = 60°', '∠APB = 150°', 'Area of triangle PQC = 6', 'Area of triangle BPQ = 8√3'], answer: 3,
          hint: 'Triangle BPQ is equilateral with side 4.', solution: ['Area of an equilateral triangle with side 4 = [[f:√3/4]] × 16 = 4√3, not 8√3.', 'The others are true (PQC is a 3-4-5 right triangle with area 6). Answer: <b>the last one</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'P is inside equilateral triangle ABC with PA = 2, PB = 4 and PC = 2√3. Triangle ACP is turned about A through 60° to triangle ABQ. Find the area of quadrilateral APBQ.', template: '{0}', blanks: [{ kind: 'exact', answer: '3√3' }],
          hint: 'Triangle APQ is equilateral with side 2. What about triangle PQB?', solution: ['APQ is equilateral: PQ = 2, area √3.', 'BQ = PC = 2√3 and PB = 4: 2² + (2√3)² = 16 = 4², so ∠PQB = 90° and its area is [[f:1/2]] × 2 × 2√3 = 2√3.', 'Total: <b>3√3</b>.'] },
      ],
    },
    {
      label: 'Using it', title: 'Right isosceles triangles and squares', icon: '✔', idea: 'Turn through 90°',
      master: {
        prompt: 'In triangle ABC, CA = CB and ∠ACB = 90°. P is inside the triangle with PA = 3, PB = 1 and PC = 2. CP is turned about C through 90° to CD, so that triangle CDA is the turned copy of triangle CPB. Find ∠BPC.',
        art: () => geo({ P: { A: [-1.98, 0], B: [1.98, 0], C: [0, 1.98], P: [1.01, 0.25], D: [-1.73, 0.97] }, segs: 'AB BC CA PA PB PC', dash: 'CD AD PD', right: ['ACB'], lab: { A: 'sw', B: 'se', C: 'n', P: 'ne', D: 'w' }, scale: 60, label: 'Right isosceles triangle ABC with P inside and D outside next to side CA' }),
        try: { ask: 'Have a go first.', template: '∠BPC = {0}°', blanks: [{ answer: 135 }], hint: 'Triangle PCD has CP = CD = 2 and a right angle at C. Then look at triangle APD.' },
        steps: [
          { why: 'Turning keeps lengths: CD = CP = 2 and AD = BP = 1. The turn is 90°.', text: 'Triangle PCD is right isosceles: PD = 2√2 and ∠CDP = 45°.' },
          { why: 'Triangle APD has sides 1, 2√2 and 3.', text: '1² + (2√2)² = 9 = 3², so ∠ADP = 90°.' },
          { why: 'Turning keeps angles: ∠BPC = ∠ADC.', text: '∠ADC = 45° + 90° = <b>135°</b>.' },
        ],
        tip: 'For a 90° turn, PP′ = √2 × CP and the base angles are 45°. Look for a right angle in the new triangle, then add 45°.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'P is outside square ABCD, beyond corner B, with PA = 10, PB = 4 and ∠APB = 45°. Find PC.', template: 'PC = {0}', blanks: [{ kind: 'exact', answer: '2√33' }],
          art: geo({ P: { A: [0, 7.71], B: [0, 0], C: [7.71, 0], D: [7.71, 7.71], P: [-3.67, -1.59] }, segs: 'AB BC CD DA PA PB PC', lab: { A: 'nw', B: 'se', C: 'se', D: 'ne', P: 'sw' }, scale: 18, label: 'Square ABCD with P outside beyond corner B' }),
          hint: 'Turn triangle CBP about B through 90° so that C goes to A. Where does P go?', solution: ['P goes to P′ with BP′ = 4, ∠PBP′ = 90°, and AP′ = CP. So PP′ = 4√2 and ∠BPP′ = 45°.', '∠APP′ = ∠APB + ∠BPP′ = 90°, so AP′² = 10² + (4√2)² = 132.', 'PC = AP′ = √132 = <b>2√33</b>.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'P is inside square ABCD with ∠APD = 135°. Which relation holds?', options: ['PB² = 2PA² + PD²', 'PB = PA + PD', 'PB² = PA² + PD²', 'PB² = PA² + 2PD²'], answer: 0,
          hint: 'Turn triangle APD about A through 90° so that D goes to B.', solution: ['P goes to P′ with AP′ = AP, ∠PAP′ = 90°: PP′² = 2PA², ∠AP′P = 45°, and P′B = PD.', '∠AP′B = ∠APD = 135°, so ∠PP′B = 90°.', 'PB² = PP′² + P′B² = <b>2PA² + PD²</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'In triangle ABC, ∠ACB = 90° and AC = BC. P is inside with PA = 1, PB = √17 and PC = 2√2. Find AB.', template: 'AB = {0}', blanks: [{ kind: 'exact', answer: '√26' }],
          hint: 'Turn triangle CPA about C through 90° so that A goes to B. Then use the cosine rule, or drop a perpendicular, in triangle APC.', solution: ['P goes to P′: CP′ = 2√2, PP′ = 4, BP′ = 1. Since 4² + 1² = 17, ∠PP′B = 90°, and ∠CP′B = 45° + 90° = 135° = ∠CPA.', 'In triangle APC: AC² = 1 + 8 − 2 × 1 × 2√2 × cos 135° = 9 + 4 = 13.', 'AB = √2 × AC = √26. <b>AB = √26</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'P is inside equilateral triangle ABC with PA = √3, PB = √2 and PC = 1. Find ∠BPC.', template: '∠BPC = {0}°', blanks: [{ answer: 150 }],
      hint: 'Turn triangle BPC about B through 60° so that C goes to A.', solution: ['P goes to P′: BPP′ is equilateral (PP′ = √2), and AP′ = PC = 1.', 'Triangle APP′: 1² + (√2)² = 3 = (√3)², so ∠AP′P = 90°.', '∠BPC = ∠BP′A = 60° + 90° = <b>150°</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'P is inside square ABCD with AP = √5, BP = √2 and CP = 1. Find ∠BPC.', template: '∠BPC = {0}°', blanks: [{ answer: 135 }],
      hint: 'Turn triangle BPC about B through 90° so that C goes to A.', solution: ['P goes to P′: PP′ = √2 × √2 = 2, ∠BP′P = 45°, AP′ = 1.', '1² + 2² = 5 = (√5)², so ∠AP′P = 90°.', '∠BPC = ∠BP′A = 45° + 90° = <b>135°</b>.'] },
    { id: 'c', level: 3, exam: true, type: 'blanks', prompt: 'Equilateral triangle ABC has side 7. P is inside with ∠APC = 90° and ∠BPC = 120°. Find the area of triangle APC.', template: '{0}', blanks: [{ kind: 'exact', answer: '7√3' }],
      hint: 'Turn triangle BPC about C through 60° so that B goes to A. Find the angles of triangle APP′.', solution: ['P goes to P′: CPP′ is equilateral, so ∠CPP′ = 60° and ∠APP′ = 90° − 60° = 30°. Also ∠AP′C = ∠BPC = 120°, so ∠AP′P = 60°, and ∠PAP′ = 90°.', 'Let PC = <i>x</i> = PP′. Then AP = <i>x</i> cos 30° = [[f:√3/2]]<i>x</i>.', 'Triangle APC: [[f:3/4]]<i>x</i>² + <i>x</i>² = 49, <i>x</i> = 2√7, AP = √21.', 'Area = [[f:1/2]] × √21 × 2√7 = √147 = <b>7√3</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Rotation is not in the O-level Mathematics syllabus (only translation and enlargement are), so this page is <b>beyond O-level</b>. It uses O-level tools: congruent triangles, Pythagoras\' theorem, and the cosine rule.<br><b>Common mistakes.</b> Turning the wrong triangle (the turn must take one corner of the shape exactly onto another); forgetting that the turned triangle keeps its angles; adding the wrong angles at the end.<br><b>Tip.</b> Ask: which two equal sides meet at the corner? The turn goes from one to the other.',
};

const s3M3 = {
  id: 's3M3',
  title: 'Method: The Fermat Point',
  intro: 'Where should a point P go so that PA + PB + PC is as small as possible? Turn one triangle through 60°, and the three lengths straighten out into one path from a corner to a turned corner. The best P sees each side at 120°.',
  skills: ['Turn through 60°', 'Straighten the path', 'Find the shortest total'],
  beyond: 'Beyond O-level',
  practiceTitle: 'Targeted Practice',
  lead: {
    text: '<b>What is the Fermat point?</b> For a triangle whose angles are all less than 120°, the point P that makes PA + PB + PC smallest is the <b>Fermat point</b>: from it, each side is seen at an angle of 120°. <b>Why:</b> turn triangle APC about C through 60° to A′P′C. Then CPP′ is equilateral, so PC = PP′, and PA = P′A′. So PA + PB + PC = BP + PP′ + P′A′, a path from B to A′. The shortest path is the straight line BA′, so the smallest total is <b>BA′</b>, reached when B, P, P′ and A′ all lie on one line in that order. That happens exactly when P sees each side at 120°. (If one angle of the triangle is 120° or more, the best P is that corner.)',
  },
  types: [
    {
      label: 'The method', title: 'A 30-60-90 triangle', icon: '🔧', idea: 'The path becomes a line',
      master: {
        prompt: 'In triangle ABC, ∠ACB = 90°, ∠BAC = 30° and AB = 2. Find the smallest possible value of PA + PB + PC for a point P inside the triangle.',
        art: () => geo({ P: { A: [4.33, 0], B: [0, 2.5], C: [0, 0], P: [0.62, 0.71], 'A′': [2.17, -3.75], 'P′': [0.93, -0.18] }, segs: 'AB BC CA PA PB PC', dash: 'CA′ A′P′ P′C PP′', right: ['BCA'], lab: { A: 'e', B: 'n', C: 'w', P: 'n', 'A′': 's', 'P′': 'e' }, scale: 44, pad: 40, label: 'Right triangle ABC with P inside; triangle APC turned 60° about C to A′P′C below CA' }),
        try: { ask: 'Have a go first.', template: '{0}', blanks: [{ kind: 'exact', answer: '√7' }], hint: 'BC = 1 and AC = √3. Turn A about C through 60°, away from B. How far is B from the turned point?' },
        steps: [
          { why: 'The sides: BC = 1, AC = √3. Turn triangle APC about C through 60° (away from B) to A′P′C.', text: 'PC = PP′ and PA = P′A′, so PA + PB + PC = BP + PP′ + P′A′ ≥ BA′.' },
          { why: 'Find BA′ in triangle BCA′: CA′ = CA = √3 and ∠BCA′ = 90° + 60° = 150°.', text: 'BA′² = 1² + (√3)² − 2 × 1 × √3 × cos 150° = 4 + 3 = 7.' },
          { why: 'Equality needs B, P, P′ and A′ all on one straight line, in that order. Then ∠CPP′ = 60° gives ∠BPC = 120°, and ∠CP′P = 60° gives ∠APC = ∠A′P′C = 120°: P is the point that sees every side at 120° (the Fermat point). Being on BA′ alone is not enough.', text: 'Smallest value <b>√7</b>.' },
        ],
        tip: 'The smallest total is the distance from one corner to the turned position of another corner. With two sides <i>a</i>, <i>b</i> around corner C, it is √(<i>a</i>² + <i>b</i>² − 2<i>ab</i> cos(C + 60°)).',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'In triangle ABC, ∠ACB = 30°, BC = 6 and AC = 5. Find the smallest value of PA + PB + PC.', template: '{0}', blanks: [{ kind: 'exact', answer: '√61' }],
          hint: 'Turn A about C through 60°, away from B: ∠BCA′ = 90°.', solution: ['BA′² = 6² + 5² = 61 (a right angle at C).', 'Smallest value <b>√61</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Rhombus ABCD has B at the origin, C at (4, 0), ∠ABC = 60°, and A above the <i>x</i>-axis. P is a point inside triangle ABC. Find the smallest value of PA + PB + PC, and the <i>y</i>-coordinate of P then.', template: 'smallest {0}; <i>y</i> = {1}', blanks: [{ kind: 'exact', answer: '4√3', label: 'smallest' }, { kind: 'exact', answer: '2√3/3', label: 'y' }],
          hint: 'Triangle ABC is equilateral with side 4. Its Fermat point is its centre.', solution: ['In an equilateral triangle the Fermat point is the centre, at distance [[f:4/√3]] from each corner.', 'Total 3 × [[f:4/√3]] = <b>4√3</b>; the centre is at (2, [[f:2√3/3]]), so <b><i>y</i> = [[f:2√3/3]]</b>.'] },
      ],
    },
    {
      label: 'Using it', title: 'A point and a side', icon: '✔', idea: 'Symmetry first',
      master: {
        prompt: 'Rectangle ABCD has AB = 8 and BC = 12 (AD is the top side, BC the bottom). M is inside the rectangle and E is any point on BC. Find the smallest value of MA + MD + ME.',
        art: () => geo({ P: { A: [0, 8], B: [0, 0], C: [12, 0], D: [12, 8], M: [6, 4.54], E: [6, 0] }, segs: 'AB BC CD DA MA MD ME', right: ['MEC'], lab: { A: 'nw', B: 'sw', C: 'se', D: 'ne', M: 'e', E: 's' }, scale: 22, label: 'Rectangle ABCD with M inside joined to A, D and to E on BC' }),
        try: { ask: 'Have a go first.', template: '{0}', blanks: [{ kind: 'exact', answer: '8+6√3' }], hint: 'For a fixed M, the best E is directly below M. By symmetry M is on the middle line. Then each of MA, MD makes 60° with the vertical.' },
        steps: [
          { why: 'For fixed M, ME is shortest when ME ⊥ BC. And swapping A and D changes nothing, so the best M is on the middle line ' + '<i>x</i> = 6.', text: 'M = (6, <i>h</i>) above E: total = 2√(36 + (8 − <i>h</i>)²) + <i>h</i>.' },
          { why: 'At the Fermat point the three lines meet at 120°, so MA and MD each make 60° with the vertical.', text: 'The height of M below AD is 6 ÷ tan 60° = 2√3, and MA = MD = 6 ÷ sin 60° = 4√3.' },
          { why: 'Add up.', text: '4√3 + 4√3 + (8 − 2√3) = <b>8 + 6√3</b>.' },
        ],
        tip: 'When one of the three "points" is a whole line, first pick the best point on the line (the foot of the perpendicular). Then use the 120° angles at the Fermat point.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'In triangle ABC, AB = AC and ∠BAC = 30°. P is on the altitude AH. The smallest value of AP + BP + CP is 2√2. Find BC.', template: 'BC = {0}', blanks: [{ kind: 'exact', answer: '√6-√2' }],
          hint: 'Let AB = AC = <i>s</i>. Turn C about A through 60° away from B: ∠BAC′ = 90°.', solution: ['The smallest total is BC′ = √2 <i>s</i> = 2√2, so <i>s</i> = 2.', 'BC = 2<i>s</i> sin 15° = 4 sin 15° = <b>√6 − √2</b> (or use the cosine rule: BC² = 8 − 8 cos 30° = 8 − 4√3).'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'A rectangular plot ABCD has storerooms at A, B and C, with AB = 2√3 BC. The smallest possible total distance from a point inside the plot to A, B and C is 2√19 km. Find the area of the plot.', template: '{0} km²', blanks: [{ kind: 'exact', answer: '8√3' }],
          hint: 'Let BC = <i>a</i>. Turn A about B through 60° away from C: ∠A′BC = 150°.', solution: ['A′C² = (2√3<i>a</i>)² + <i>a</i>² − 2 × 2√3<i>a</i> × <i>a</i> × cos 150° = 13<i>a</i>² + 6<i>a</i>² = 19<i>a</i>².', '√19<i>a</i> = 2√19 gives <i>a</i> = 2, so AB = 4√3.', 'Area = 4√3 × 2 = <b>8√3 km²</b>.'] },
        { id: '2c', level: 2, type: 'mcq', prompt: 'Rhombus ABCD has AB = 3 and ∠ABC = 60°. G is on diagonal BD, and triangle ABG is turned about B through 60° to triangle EBF. When AG + BG + CG is smallest, how long is EF?', options: ['[[f:3√3/2]]', '√3', '[[f:3√3/4]]', '2√3'], answer: 1,
          hint: 'EF = AG. Triangle ABC is equilateral with side 3.', solution: ['The total is smallest at the Fermat point of equilateral triangle ABC, its centre, which is on BD.', 'AG = [[f:3/√3]] = √3, and EF = AG = <b>√3</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Equilateral triangle ABC has side 6. Find the smallest value of PA + PB + PC.', template: '{0}', blanks: [{ kind: 'exact', answer: '6√3' }],
      hint: 'Turn A about C through 60°: ∠BCA′ = 120°.', solution: ['BA′² = 36 + 36 − 72 cos 120° = 108.', 'Smallest <b>6√3</b> (three times the distance 2√3 from the centre to a corner).'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'In triangle ABC, ∠C = 90° and AC = BC = 2. Find the smallest value of PA + PB + PC.', template: '{0}', blanks: [{ kind: 'exact', answer: '√6+√2' }],
      hint: '∠BCA′ = 150°.', solution: ['BA′² = 4 + 4 − 8 cos 150° = 8 + 4√3 = (√6 + √2)².', 'Smallest <b>√6 + √2</b>.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'Triangle ABC has ∠A = 130°. Where is the point P that makes PA + PB + PC smallest?', options: ['At A', 'At the point that sees each side at 120°', 'At the midpoint of BC', 'At the centre of the circle through A, B and C'], answer: 0,
      hint: 'Can a point inside see all three sides at 120° when one angle is already more than 120°?', solution: ['When an angle is 120° or more, no inside point sees all sides at 120°, and the best point is that corner: <b>A</b>. The total is then AB + AC.'] },
  ],
  adult: '<b>Syllabus link.</b> Beyond O-level: rotation is not in the syllabus. The page uses the cosine rule (Sec 3–4) and the idea that a straight line is the shortest path.<br><b>Common mistakes.</b> Turning the wrong way (the turned corner must be on the far side from the third corner); using 60° instead of the full angle C + 60° in the cosine rule; forgetting the 120° condition.<br><b>Tip.</b> Fermat asked this question in the 1600s; the same idea is used to plan short road or cable networks joining three towns.',
};

export default { s3M2, s3M3 };
