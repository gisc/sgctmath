// S3 Chapter 7 · Investigation: the secret in the sine (sine rule, then the cosine rule). Original content.
import { geo, onCircle, foot, table } from './draw.js';

const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
const d2 = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const angAt = (P, Q, R) => { const a = [P[0] - Q[0], P[1] - Q[1]], b = [R[0] - Q[0], R[1] - Q[1]]; return deg(Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b))); };
const f2 = v => v.toFixed(2);

const s3E5 = {
  id: 's3E5',
  title: 'Investigation: The Secret in the Sine',
  intro: 'Two angles and a side fix a triangle (AAS), and so do two sides and the angle between them (SAS). So there must be formulas that find the other sides and angles. Aisyah and Arjun go looking for them: first by measuring, then by proving, then by using them on real distances they cannot measure directly.',
  skills: ['Measure and spot a pattern', 'Prove the sine rule', 'Use the sine rule', 'When the sine rule is stuck: the cosine rule'],
  practiceTitle: 'More to Explore',
  types: [
    {
      label: 'Task 1', title: 'Measure and discover', icon: '📏', idea: 'Side ÷ sine of the opposite angle',
      master: {
        prompt: 'Draw any acute triangle ABC. Measure the sides <i>a</i> = BC, <i>b</i> = CA, <i>c</i> = AB and the angles, and work out [[f:a/sin A]], [[f:b/sin B]] and [[f:c/sin C]]. Then test your idea on an exact case: ∠B = 45°, ∠C = 60°, and the height from A to BC is 6. Find [[f:b/sin B]] exactly.',
        art: () => geo({ P: { A: [6, 6], B: [0, 0], C: [6 + 2 * Math.sqrt(3), 0], H: [6, 0] }, segs: 'AB BC CA', dash: 'AH', right: ['AHC'], arcs: [{ at: 'B', from: 'C', to: 'A', text: '45°', r: 22, tr: 38 }, { at: 'C', from: 'A', to: 'B', text: '60°', r: 22, tr: 38 }], lab: { H: 's' }, scale: 26, label: 'Triangle ABC with angles 45° at B and 60° at C and height AH' }),
        try: { ask: 'Have a go first.', template: '[[f:b/sin B]] = {0}', blanks: [{ kind: 'exact', answer: '4√6' }], hint: 'b = AC = [[f:6/sin 60°]].' },
        steps: [
          { why: 'From the height AH = 6:', text: 'AC = [[f:6/sin 60°]] = 4√3 and AB = [[f:6/sin 45°]] = 6√2.' },
          { why: 'Divide each by the sine of the opposite angle:', text: '[[f:b/sin B]] = [[f:4√3/sin 45°]] = 4√6 and [[f:c/sin C]] = [[f:6√2/sin 60°]] = 4√6.' },
          { why: 'Your own drawings agree up to measuring error:', text: '<b>[[f:a/sin A]] = [[f:b/sin B]] = [[f:c/sin C]]</b>. This is the <b>sine rule</b>.' },
        ],
        tip: 'Keep a table of your measurements. Three ratios that agree to within 1 or 2% are a strong hint; a proof makes it certain.',
      },
      explorer: {
        title: 'Slide a corner round the circle',
        intro: 'B and C are fixed on a circle of radius 3. Move A along the circle and watch the three ratios.',
        slider: { min: 40, max: 140, step: 5, value: 100, label: 'Position of A (°)', unit: '' },
        view: t => {
          const O = [0, 0], A = onCircle(O, 3, t), B = onCircle(O, 3, 215), C = onCircle(O, 3, 325);
          const a = d2(B, C), b = d2(C, A), c = d2(A, B), Aa = angAt(B, A, C), Bb = angAt(A, B, C), Cc = angAt(A, C, B);
          return {
            svg: geo({ P: { A, B, C, O }, circles: [{ c: 'O', r: 3 }], segs: 'AB BC CA', hide: 'O', arcs: [{ at: 'A', from: 'B', to: 'C', text: `${Math.round(Aa)}°`, r: 20, tr: 36 }], scale: 40, maxw: 300, label: 'Triangle ABC inside a circle of radius 3, with A movable' }),
            readout: table(['', 'side', 'angle', 'side ÷ sine'], [['A', f2(a), `${Aa.toFixed(1)}°`, f2(a / Math.sin(rad(Aa)))], ['B', f2(b), `${Bb.toFixed(1)}°`, f2(b / Math.sin(rad(Bb)))], ['C', f2(c), `${Cc.toFixed(1)}°`, f2(c / Math.sin(rad(Cc)))]]),
            note: 'Every ratio is 6.00, the diameter of the circle. That is the clue to the proof.',
          };
        },
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'Aisyah measures a triangle and gets [[f:a/sin A]] = 10.3, [[f:b/sin B]] = 10.1 and [[f:c/sin C]] = 10.2. What should she conclude?', options: ['The three ratios are probably equal; the small differences are measuring errors.', 'The ratios are different, so there is no pattern.', 'Her triangle must be right-angled.', 'Only [[f:a/sin A]] is correct.'], answer: 0,
          hint: 'A ruler is accurate to about 1 mm and a protractor to about 1°.', solution: ['They agree to within 2%, which is about the size of measuring errors. <b>The first option</b>, and then look for a proof.'] },
      ],
    },
    {
      label: 'Task 2', title: 'Prove it', icon: '✍', idea: 'Use the circle through A, B and C',
      master: {
        prompt: 'Triangle ABC is acute, and its corners lie on a circle with centre O and radius R. Prove that [[f:a/sin A]] = 2R. Deduce the sine rule.',
        art: () => { const O = [0, 0], A = onCircle(O, 3, 100), B = onCircle(O, 3, 215), C = onCircle(O, 3, 325), D = onCircle(O, 3, 35); return geo({ P: { A, B, C, D, O }, circles: [{ c: 'O', r: 3 }], segs: 'AB BC CA', dash: 'BD DC', right: ['BCD'], lab: { O: 'w' }, scale: 38, label: 'Triangle ABC in a circle, with the diameter BD and the chord DC' }); },
        steps: [
          { why: 'Draw the diameter BD and join DC.', text: '∠BCD = 90° (angle in a semicircle).' },
          { why: '∠A and ∠D stand on the same arc BC:', text: '∠D = ∠A.' },
          { why: 'In right-angled triangle BCD:', text: 'sin A = sin D = [[f:BC/BD]] = [[f:a/2R]], so <b>[[f:a/sin A]] = 2R</b>.' },
          { why: 'The same argument works from each corner:', text: '[[f:b/sin B]] = 2R and [[f:c/sin C]] = 2R, so <b>[[f:a/sin A]] = [[f:b/sin B]] = [[f:c/sin C]]</b>.' },
        ],
        tip: 'The rule holds for right-angled and obtuse triangles too, once you know that sin(180° − θ) = sin θ.',
      },
      practice: [
        { id: '2a', level: 2, think: 'explain', type: 'proof', prompt: 'Prove the sine rule another way: in acute triangle ABC, draw the height AD to BC and show that [[f:b/sin B]] = [[f:c/sin C]].',
          hint: 'Write AD in two ways, once from each right-angled triangle.', solution: ['In triangle ABD: sin B = [[f:AD/c]], so AD = <i>c</i> sin B.', 'In triangle ACD: sin C = [[f:AD/b]], so AD = <i>b</i> sin C.', 'So <i>c</i> sin B = <i>b</i> sin C, which gives [[f:b/sin B]] = [[f:c/sin C]]. A height from B gives [[f:a/sin A]] = [[f:c/sin C]] in the same way.'],
          checklist: ['I wrote AD using angle B and side c.', 'I wrote AD using angle C and side b.', 'I set them equal and rearranged.'] },
      ],
    },
    {
      label: 'Task 3', title: 'Use it', icon: '🎯', idea: 'Two angles and a side',
      master: {
        prompt: 'In acute triangle ABC, <i>b</i> = √6, ∠B = 60° and ∠C = 45°. Find the exact perimeter. (sin 75° = [[f:√6 + √2/4]].)',
        art: () => geo({ P: { A: [1.27, 2.2], B: [0, 0], C: [3.47, 0] }, segs: 'AB BC CA', arcs: [{ at: 'B', from: 'C', to: 'A', text: '60°', r: 22, tr: 38 }, { at: 'C', from: 'A', to: 'B', text: '45°', r: 22, tr: 38 }], scale: 70, label: 'Triangle ABC with angles 60° at B and 45° at C' }),
        try: { ask: 'Have a go first.', template: 'perimeter = {0}', blanks: [{ kind: 'exact', answer: '3+√3+√6' }], hint: '[[f:b/sin B]] = [[f:√6/sin 60°]] = 2√2, and ∠A = 75°.' },
        steps: [
          { why: 'The common ratio:', text: '[[f:b/sin B]] = [[f:√6/√3/2]] = 2√2.' },
          { why: '∠A = 75°:', text: '<i>a</i> = 2√2 sin 75° = 2√2 × [[f:√6 + √2/4]] = √3 + 1, and <i>c</i> = 2√2 sin 45° = 2.' },
          { why: 'Add:', text: 'Perimeter = √3 + 1 + √6 + 2 = <b>3 + √3 + √6</b>.' },
        ],
        tip: 'The sine rule needs one complete pair: a side and its opposite angle. Then every other side or angle follows.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'Two small islands A and B are in a reservoir. From a point C on the shore, a team measures BC ≈ 341 m, and with a drone, ∠A ≈ 43° and ∠B ≈ 51° in triangle ABC. Find AB to the nearest metre.', template: '{0} m', blanks: [{ answer: 499 }],
          hint: '∠C = 86°. [[f:AB/sin C]] = [[f:BC/sin A]].', solution: ['AB = [[f:341 sin 86°/sin 43°]] ≈ <b>499 m</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'A tower stands at A, across a canal. From B and C on this side, BC = 48 m, ∠ABC = 45° and ∠BCA = 75° (all on level ground). From C, the angle of elevation of the top of the tower is 75°. Find the height of the tower in surd form. (tan 75° = 2 + √3.)', template: '{0} m', blanks: [{ kind: 'exact', answer: '32√6+48√2' }],
          hint: '∠BAC = 60°. Use the sine rule for AC, then the height is AC tan 75°.', solution: ['AC = [[f:48 sin 45°/sin 60°]] = 16√6.', 'Height = 16√6 (2 + √3) = <b>32√6 + 48√2 m</b> (about 146 m).'] },
        { id: '3c', level: 3, type: 'blanks', prompt: 'In triangle ABC, ∠B is obtuse with sin B = [[f:√6 + √2/4]], AB = 8√3 and BC = 4√6. Find the exact area.', template: '{0}', blanks: [{ kind: 'exact', answer: '24+24√3' }],
          hint: 'Area = [[f:1/2]] × AB × BC × sin B, which works for obtuse angles too.', solution: ['[[f:1/2]] × 8√3 × 4√6 = 48√2.', 'Area = 48√2 × [[f:√6 + √2/4]] = 12(√12 + 2) = <b>24 + 24√3</b>.'] },
      ],
    },
    {
      label: 'Task 4', title: 'When the sine rule is stuck', icon: '🔧', idea: 'Two sides and the angle between them',
      master: {
        prompt: 'Two kayaks leave a jetty A together. One paddles 8 km in a straight line and the other 5 km, and the angle between their routes is 60°. The sine rule cannot start, because no side has its opposite angle known. Show that <i>a</i>² = <i>b</i>² + <i>c</i>² − 2<i>bc</i> cos A, and use it to find how far apart the kayaks are.',
        art: () => geo({ P: { A: [0, 0], B: [8, 0], C: [2.5, 4.33], H: [2.5, 0] }, segs: 'AB AC BC', dash: 'CH', right: ['CHB'], arcs: [{ at: 'A', from: 'B', to: 'C', text: '60°', r: 22, tr: 38 }], lens: [['AB', '8', -16], ['AC', '5', 16]], lab: { H: 's' }, scale: 32, label: 'Triangle ABC with AB = 8, AC = 5, the angle at A 60°, and the height CH' }),
        try: { ask: 'Have a go at the distance first.', template: '{0} km', blanks: [{ answer: 7 }], hint: 'Height CH: AH = 5 cos 60° = 2.5 and CH = 5 sin 60°. Then use Pythagoras in triangle CHB.' },
        steps: [
          { why: 'Draw the height CH:', text: 'AH = <i>b</i> cos A and CH = <i>b</i> sin A, so HB = <i>c</i> − <i>b</i> cos A.' },
          { why: 'Pythagoras in triangle CHB:', text: '<i>a</i>² = <i>b</i>² sin² A + (<i>c</i> − <i>b</i> cos A)² = <i>b</i>²(sin² A + cos² A) + <i>c</i>² − 2<i>bc</i> cos A.' },
          { why: 'sin² A + cos² A = 1:', text: '<b><i>a</i>² = <i>b</i>² + <i>c</i>² − 2<i>bc</i> cos A</b>, the <b>cosine rule</b>.' },
          { why: 'The kayaks:', text: '<i>a</i>² = 25 + 64 − 2 × 5 × 8 × [[f:1/2]] = 49, so they are <b>7 km</b> apart.' },
        ],
        tip: 'Use the cosine rule for SAS (to find the third side) and SSS (to find an angle). Use the sine rule when you know a side and its opposite angle.',
      },
      practice: [
        { id: '4a', level: 2, type: 'blanks', prompt: 'A triangular sail has sides 7 m, 8 m and 13 m. Find its largest angle.', template: '{0}°', blanks: [{ answer: 120 }],
          hint: 'The largest angle is opposite the longest side. cos C = [[f:a² + b² − c²/2ab]].', solution: ['cos C = [[f:49 + 64 − 169/112]] = −[[f:1/2]].', 'C = <b>120°</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'In triangle ABC, ∠A = 30°, <i>a</i> = 5 and <i>b</i> = 8. Daniel uses the sine rule: sin B = [[f:8 sin 30°/5]] = 0.8, so B = 53.1°. What has he missed?', options: ['B could also be 180° − 53.1° = 126.9°, since sin 126.9° = 0.8 too; both triangles exist here.', 'Nothing.', 'He should have used cos B.', 'sin B cannot be 0.8.'], answer: 0,
      hint: 'Which other angle has a sine of 0.8? Does it still fit with ∠A = 30°?', solution: ['126.9° + 30° < 180°, so a second triangle is possible. <b>The first option</b>: always check the obtuse answer when finding an angle with the sine rule.'] },
    { id: 'w2', level: 2, think: 'team', type: 'mcq', prompt: 'Aisyah and Arjun want the distance between the two reservoir islands another way. They have a drone that measures angles, a rangefinder that measures distances on land, and a tape. Which plan works and uses the cosine rule?', options: ['From one point C on the shore, measure CA and CB with the rangefinder and ∠ACB with the drone, then use AB² = CA² + CB² − 2 × CA × CB × cos C.', 'Measure AB with the tape.', 'Measure only ∠A and ∠B.', 'Measure CA only.'], answer: 0,
      hint: 'The cosine rule needs two sides and the angle between them.', solution: ['SAS fixes the triangle, and the cosine rule finds the third side. <b>The first option</b>. The team splits the jobs: one on the rangefinder, one on the drone, both checking the arithmetic.'] },
    { id: 'a', level: 3, exam: true, type: 'blanks', prompt: 'In triangle ABC, AB = √6, ∠C = 60° and ∠B = 45°. Find the radius of the circle through A, B and C.', template: '{0}', blanks: [{ kind: 'exact', answer: '√2' }],
      hint: '[[f:c/sin C]] = 2R.', solution: ['2R = [[f:√6/sin 60°]] = [[f:√6/√3/2]] = 2√2.', 'R = <b>√2</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics (Sec 3–4): the sine rule, the cosine rule, the area formula ½<i>ab</i> sin C, and sines of obtuse angles. The result [[f:a/sin A]] = 2R is beyond the syllabus but gives a short proof using circle properties.<br><b>Common mistakes.</b> Using the sine rule without a complete side–angle pair; forgetting the obtuse possibility when finding an angle; mixing up which side is opposite which angle.<br><b>Tip.</b> Label sides with small letters opposite the matching capital-letter angles before choosing a rule. <b>21st Century Competencies.</b> Pupils move from measurement to conjecture to proof (critical thinking), catch the missing obtuse case (critical thinking), and plan a measurement as a team (collaboration). In the story the pair share the measuring jobs and check each other\'s working (respect, responsibility).',
};

export default { s3E5 };
