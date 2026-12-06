// S3 Chapter 7 · Trigonometry — topic 18 (trigonometric ratios). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo, gridGeo, meet } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r1 = v => Math.round(v * 10) / 10, r3 = v => Math.round(v * 1000) / 1000;
const rad = d => d * Math.PI / 180;

const s3t18 = {
  id: 's3t18',
  title: 'Trigonometric Ratios',
  beyond: 'Types 1 and 3 use A-Math ideas',
  intro: 'In a right-angled triangle, the ratios of the sides depend only on the size of the angle, not on the size of the triangle. These ratios are called sine, cosine and tangent: sin θ = opposite ÷ hypotenuse, cos θ = adjacent ÷ hypotenuse and tan θ = opposite ÷ adjacent. Exact values for 30°, 45° and 60° come from half an equilateral triangle and half a square.',
  skills: ['Exact values for special angles', 'Ratios on a square grid', 'Linking sin, cos and tan'],
  hook: {
    kicker: 'Start here',
    title: 'Is the ramp gentle enough?',
    story: 'Wei Ming fractured his ankle at basketball and will use a wheelchair for six weeks. For Friday\'s assembly the class wants him on the hall stage with them. The stage is <b>0.6 m</b> high, and the hall has a spare plank <b>4 m</b> long. A guide on access says a wheelchair ramp should be no steeper than <b>1 : 12</b> (it rises 1 m for every 12 m along the ground).',
    talk: [
      { who: 'arjun', mood: 'think', text: 'If we lay the plank from the floor to the stage, what angle does it make with the floor?' },
      { who: 'chloe', mood: 'think', text: 'The plank is the hypotenuse, and the 0.6 m is the side opposite the angle. Opposite over hypotenuse is the sine.' },
      { who: 'weiming', mood: 'happy', text: 'Please check it before I roll up it!' },
    ],
    try: { ask: 'What angle does the 4 m plank make with the floor? Give it to 1 decimal place.', template: '{0}°', blanks: [{ answer: 8.6 }],
      nudge: v => { const a = num(v[0]); if (!(a > 0 && a < 90)) return 'Type an angle in degrees, between 0 and 90.'; return `sin ${a}° = ${r3(Math.sin(rad(a)))}, but the plank needs sin θ = 0.6 ÷ 4 = 0.15. Use the sin⁻¹ key.`; } },
    explorer: {
      title: 'Tilt the plank',
      intro: 'The plank stays 4 m long. Change its angle and watch the three ratios. A 1 : 12 slope has tan θ = 1 ÷ 12 ≈ 0.083.',
      slider: { min: 2, max: 20, step: 0.2, value: 8.6, label: 'Angle with the floor (°)', unit: '' },
      view: a => {
        const s = Math.sin(rad(a)), c = Math.cos(rad(a)), t = Math.tan(rad(a));
        return {
          svg: geo({ P: { G: [0, 0], R: [4 * c, 0], T: [4 * c, 4 * s] }, segs: 'GR RT GT', right: ['GRT'], arcs: [{ at: 'G', from: 'R', to: 'T', text: 'θ', r: 40, tr: 56 }], lens: [['GT', '4 m', 16]], hide: 'GRT', scale: 72, maxw: 360, label: 'A 4 m plank leaning at an angle to the floor' }),
          readout: `sin θ = ${r3(s)} · cos θ = ${r3(c)} · tan θ = <b>${r3(t)}</b>. The plank rises ${(4 * s).toFixed(2)} m.`,
          note: t <= 1 / 12 + 1e-9 ? 'Gentle enough: tan θ is at most 1 ÷ 12.' : 'Too steep for a wheelchair: tan θ is more than 1 ÷ 12 ≈ 0.083.',
        };
      },
    },
    build: {
      head: 'Any plank, any stage',
      intro: 'A plank <i>L</i> m long rises <i>h</i> m. Type sin θ, where θ is its angle with the floor.',
      rows: [{ label: 'sin θ = ', answer: 'h/l', show: 'h/L' }],
      after: 'sin θ = [[f:opposite/hypotenuse]]. Only the angle decides this ratio: a 2 m plank and a 4 m plank at the same angle give the same value.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'A side stage is 0.45 m high. A ramp at exactly 1 : 12 must start how far from the stage, measured along the floor?', template: '{0} m', blanks: [{ answer: 5.4 }],
      hint: 'tan θ = [[f:rise/run]] = [[f:1/12]].', solution: ['run = 12 × 0.45 = <b>5.4 m</b>.'] },
    wrap: [
      { who: 'weiming', mood: 'happy', text: 'So 8.6° is far too steep. The ramp has to start more than 7 m from the stage.' },
      { who: 'aisyah', mood: 'happy', text: 'We showed Mr Tan our working, and the school hired a proper ramp. We also take turns carrying Wei Ming\'s bag between lessons.' },
      { who: 'leo', mood: 'teach', text: 'SOH CAH TOA: sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, tangent is opposite over adjacent.' },
    ],
  },
  types: [
    {
      title: 'Special angles', icon: '📐', idea: 'Build the angle you need',
      master: {
        prompt: 'In triangle ABC, ∠ACB = 90°, ∠ABC = 15° and BC = 1. Find the exact length of AC.',
        art: () => geo({ P: { B: [-10, 0], C: [0, 0], A: [0, 2.68], D: [-4.64, 0] }, segs: 'BC CA AB', dash: 'AD', right: ['BCA'], arcs: [{ at: 'B', from: 'C', to: 'A', text: '15°', r: 60, tr: 78 }], lab: { B: 'w', C: 'se', A: 'n', D: 's' }, scale: 30, label: 'Long thin right-angled triangle ABC with the right angle at C; D on BC with AD drawn' }),
        try: { ask: 'Have a go first. Give the exact value.', template: 'AC = {0}', blanks: [{ kind: 'exact', answer: '2-√3' }], hint: '15° is half of 30°. Mark D on BC so that DA = DB.' },
        steps: [
          { why: 'Make a 30° angle: mark D on BC with DA = DB.', text: 'Then ∠DAB = ∠B = 15°, so the exterior angle ∠ADC = 30°.' },
          { why: 'Let AC = <i>x</i>. Triangle ADC is half an equilateral triangle:', text: 'AD = 2<i>x</i> and DC = √3<i>x</i>, so DB = 2<i>x</i>.' },
          { why: 'BC = DB + DC = 1:', text: '(2 + √3)<i>x</i> = 1, so <i>x</i> = [[f:1/2 + √3]] = <b>2 − √3</b> (multiply top and bottom by 2 − √3).' },
        ],
        tip: 'So tan 15° = 2 − √3. Putting an isosceles triangle on the long leg halves an angle whose tangent you know. The exact values sin 30° = [[f:1/2]], cos 30° = [[f:√3/2]], tan 45° = 1 and so on all come from half an equilateral triangle and half a square.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'In triangle ABC, |cos A − [[f:1/2]]| + (1 − tan B)² = 0. Find ∠C.', template: '∠C = {0}°', blanks: [{ answer: 75 }],
          hint: 'Each part is at least 0, and they add up to 0, so both parts are 0.', solution: ['cos A = [[f:1/2]] → A = 60°; tan B = 1 → B = 45°.', '∠C = 180° − 60° − 45° = <b>75°</b>.'] },
        { id: '1b', level: 1, type: 'blanks', prompt: 'Without a calculator, find the exact value of √2 cos 45° + cos² 30° + 2 sin 60°.', template: '{0}', blanks: [{ kind: 'exact', answer: '7/4+√3' }],
          hint: 'cos 45° = [[f:√2/2]], cos 30° = [[f:√3/2]], sin 60° = [[f:√3/2]].', solution: ['√2 × [[f:√2/2]] + [[f:3/4]] + 2 × [[f:√3/2]] = 1 + [[f:3/4]] + √3 = <b>[[f:7/4]] + √3</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'In isosceles triangle ABC, AB = AC, ∠A = 30° and the base BC = 2. Find the exact height from A to BC.', template: '{0}', blanks: [{ kind: 'exact', answer: '2+√3' }],
          hint: 'The height AH splits the triangle into two right-angled triangles with a 15° angle at A and a short side of 1.', solution: ['In triangle ABH, ∠BAH = 15° and BH = 1, so AH = [[f:1/tan 15°]].', 'tan 15° = 2 − √3, so AH = [[f:1/2 − √3]] = <b>2 + √3</b>.'] },
        { id: '1d', level: 3, type: 'blanks', prompt: 'tan α = [[f:1/2]], where α is acute. Find the exact value of tan [[f:α/2]].', template: '{0}', blanks: [{ kind: 'exact', answer: '√5-2' }],
          hint: 'Draw a right-angled triangle with legs 1 and 2 and angle α at B. Extend the leg of length 2 beyond C (the far side from B) by the hypotenuse length √5.', solution: ['Triangle ABC: ∠C = 90°, AC = 1, BC = 2, AB = √5, ∠B = α.', 'Extend CB beyond B to D with BD = BA = √5. Then ∠D = [[f:α/2]] (isosceles triangle, exterior angle).', 'tan [[f:α/2]] = [[f:AC/DC]] = [[f:1/2 + √5]] = <b>√5 − 2</b>.'] },
        { id: '1e', level: 3, type: 'blanks', prompt: 'In right-angled triangle ABC, ∠C = 90°, ∠B = 15° and the hypotenuse AB = 8. Find the area of the triangle without using a calculator.', template: '{0}', blanks: [{ answer: 8 }],
          hint: 'Join C to the midpoint M of AB. CM = 4, and the exterior angle ∠CMA = 30°.', solution: ['M is the centre of the circle through A, B, C, so MC = MB = 4 and ∠MCB = 15°.', '∠CMA = 15° + 15° = 30°, so the height from C to AB is 4 sin 30° = 2.', 'Area = [[f:1/2]] × 8 × 2 = <b>8</b>.'] },
      ],
    },
    {
      title: 'Ratios on a grid', icon: '▦', idea: 'Find a right angle in the squares',
      master: {
        prompt: 'On a grid of unit squares, A(0, 0), M(2, 0), N(3, 1) and C(3, 2) are grid points. AN and CM meet at P. Find tan ∠CPN.',
        art: () => { const A = [0, 0], M = [2, 0], N = [3, 1], C = [3, 2]; return gridGeo(3, 2, { P: { A, M, N, C, P: meet(A, N, C, M), E: [1, 2] }, segs: 'AN CM', dash: 'AE EN', lab: { A: 'sw', M: 's', N: 'e', C: 'ne', P: 'w', E: 'n' }, scale: 70, label: 'A 3 by 2 grid with AN and CM crossing at P, and helper lines AE and EN' }); },
        try: { ask: 'Have a go first.', template: 'tan ∠CPN = {0}', blanks: [{ answer: 1 }], hint: 'Slide MC two squares to the left so that it starts at A.' },
        steps: [
          { why: 'Slide MC two squares left: it becomes AE with E(1, 2), and AE ∥ MC.', text: 'So ∠CPN = ∠EAN (corresponding angles).' },
          { why: 'Use Pythagoras on the grid:', text: 'AE² = 1 + 4 = 5, EN² = 4 + 1 = 5, AN² = 9 + 1 = 10.' },
          { why: 'AE² + EN² = AN², and AE = EN:', text: 'Triangle AEN is a right-angled isosceles triangle, so ∠EAN = 45° and <b>tan ∠CPN = 1</b>.' },
        ],
        tip: 'On a grid, look for a right angle you can make from the squares: drop a perpendicular, slide a line to a better place, or use two ways of writing an area.',
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: 'A(0, 0) and B(4, 0) are grid points, and C is another grid point with tan A = [[f:2/3]] in triangle ABC. Which of these could C be?', options: ['(6, 4)', '(1, 2)', '(2, 3)', '(3, 5)'], answer: 0,
          hint: 'tan A = [[f:up/across]] from A.', solution: ['(6, 4): [[f:4/6]] = [[f:2/3]]. The others give 2, [[f:3/2]] and [[f:5/3]]. <b>(6, 4)</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'A(0, 0), B(4, 2) and C(2, 4) are grid points. Find sin A in triangle ABC.', template: 'sin A = {0}', blanks: [{ answer: 0.6 }],
          hint: 'Use the area two ways: area = [[f:1/2]] × AB × (height from C to AB).', solution: ['Area = 4 × 4 − 4 − 4 − 2 = 6 (box minus three corner triangles).', 'AB = √20, so the height from C is [[f:12/√20]], and AC = √20.', 'sin A = [[f:12/√20]] ÷ √20 = [[f:12/20]] = <b>0.6</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'On a grid of unit squares, B(0, 1), C(3, 2) and A(4, 4) are grid points. Find the exact value of cos ∠CBA.', template: '{0}', blanks: [{ kind: 'exact', answer: '3√10/10' }],
          hint: 'Draw CH ⊥ BA. Find the area of triangle ABC first.', solution: ['Area of triangle ABC = 2.5 (the 4 × 3 box minus the pieces around the triangle).', 'BA = 5, so CH = [[f:2 × 2.5/5]] = 1. BC = √10, so BH = √(10 − 1) = 3.', 'cos ∠CBA = [[f:BH/BC]] = [[f:3/√10]] = <b>[[f:3√10/10]]</b>.'] },
        { id: '2d', level: 2, type: 'blanks', prompt: 'A(0, 2), B(3, 1), C(3, 2) and D(2, 1) are grid points. AB and CD meet at P. Find tan ∠APD.', template: '{0}', blanks: [{ answer: 2 }],
          hint: 'Slide DC so that it starts at A, then look for a right angle.', solution: ['Slide DC to AE with E(1, 3): AE ∥ DC. PA and PD point the opposite ways to AB and AE, so ∠APD = ∠BAE.', 'AE² = 2, EB² = 4 + 4 = 8, AB² = 10, so AE² + EB² = AB² and ∠AEB = 90°.', 'tan ∠BAE = [[f:EB/AE]] = [[f:√8/√2]] = <b>2</b>.'] },
        { id: '2e', level: 3, type: 'mcq', prompt: 'On a 5 × 5 grid, A(2, 4), B(4, 3), C(4, 4) and D(0, 1). AB and CD meet at M. Find sin ∠AMD.', options: ['[[f:2√5/5]]', '[[f:√2/2]]', '[[f:2√2/3]]', '[[f:3√2/5]]'], answer: 0,
          hint: 'Slide AB so that it starts at D, then look for a right angle.', solution: ['Slide AB to DE with E(2, 0): DE ∥ AB.', 'DE² = 5, DC² = 25, EC² = 4 + 16 = 20, so ∠DEC = 90°.', '∠AMD equals the angle between DE and DC, so sin ∠AMD = [[f:EC/DC]] = [[f:√20/5]] = <b>[[f:2√5/5]]</b>.'] },
      ],
    },
    {
      title: 'Linking sin, cos and tan', icon: '🔗', idea: 'One angle, three ratios',
      master: {
        prompt: 'In triangle ABC, ∠C = 90°. (a) Use the definitions to show that sin² A + cos² A = 1 and tan A = [[f:sin A/cos A]]. (b) If tan A = 3, find the value of [[f:3 cos A + 2 sin A/6 cos A + sin A]].',
        art: () => geo({ P: { A: [0, 0], C: [4, 0], B: [4, 3] }, segs: 'AC CB BA', right: ['ACB'], lens: [['AC', 'b', -16], ['CB', 'a', -16], ['AB', 'c', 16]], scale: 40, label: 'Right-angled triangle ABC with the right angle at C and sides a, b, c' }),
        try: { ask: 'Have a go at part (b) first.', template: '{0}', blanks: [{ answer: 1 }], hint: 'Divide the top and the bottom by cos A.' },
        steps: [
          { why: '(a) sin A = [[f:a/c]] and cos A = [[f:b/c]]:', text: 'sin² A + cos² A = [[f:a² + b²/c²]] = [[f:c²/c²]] = 1 (Pythagoras), and [[f:sin A/cos A]] = [[f:a/b]] = tan A.' },
          { why: '(b) Divide the top and the bottom by cos A:', text: '[[f:3 + 2 tan A/6 + tan A]] = [[f:3 + 6/6 + 3]] = <b>1</b>.' },
        ],
        tip: 'Also, the two acute angles of a right-angled triangle add up to 90°, and the side opposite one is next to the other: sin A = cos(90° − A).',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'In triangle ABC, ∠C = 90° and cos A = [[f:1/3]]. Find sin B.', template: '{0}', blanks: [{ answer: '1/3' }],
          hint: 'The side next to A is the side opposite B.', solution: ['sin B = [[f:AC/AB]] = cos A = <b>[[f:1/3]]</b>.'] },
        { id: '3b', level: 1, type: 'blanks', prompt: 'sin 50° = cos(70° − α), where α is acute. Find α.', template: 'α = {0}°', blanks: [{ answer: 30 }],
          hint: 'sin 50° = cos 40°.', solution: ['70° − α = 40°, so <b>α = 30°</b>.'] },
        { id: '3c', level: 2, type: 'mcq', prompt: 'α is acute and sin α = 3 cos α. Find sin α cos α.', options: ['[[f:3/10]]', '[[f:1/6]]', '[[f:1/5]]', '[[f:2/9]]'], answer: 0,
          hint: 'tan α = 3. Draw a right-angled triangle with legs 1 and 3.', solution: ['The hypotenuse is √10, so sin α = [[f:3/√10]] and cos α = [[f:1/√10]].', 'sin α cos α = <b>[[f:3/10]]</b>.'] },
        { id: '3d', level: 2, type: 'mcq', prompt: 'α is acute and tan α is a root of <i>x</i>² − <i>x</i> − 2 = 0. Find [[f:3 sin α − cos α/2 cos α + sin α]].', options: ['[[f:5/4]]', '[[f:1/2]]', '[[f:3/2]]', '[[f:3/4]]'], answer: 0,
          hint: 'The roots are 2 and −1. Which one can be tan of an acute angle?', solution: ['tan α = 2. Divide the top and the bottom by cos α: [[f:3 × 2 − 1/2 + 2]] = <b>[[f:5/4]]</b>.'] },
        { id: '3e', level: 3, type: 'blanks', prompt: 'Find sin² 1° + sin² 2° + sin² 3° + … + sin² 88° + sin² 89°.', template: '{0}', blanks: [{ answer: 44.5 }],
          hint: 'Pair sin² 1° with sin² 89° = cos² 1°.', solution: ['Each pair sin² <i>k</i>° + sin²(90 − <i>k</i>)° = sin² <i>k</i>° + cos² <i>k</i>° = 1.', 'There are 44 pairs (1° with 89°, …, 44° with 46°) and sin² 45° = [[f:1/2]] is left.', 'Total = 44 + [[f:1/2]] = <b>44.5</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'From a point A on the field, 6 m from the foot C of a tree, the angle of elevation of the top B is 75°. Given tan 75° = 2 + √3, find the exact height of the tree.', template: '{0} m', blanks: [{ kind: 'exact', answer: '12+6√3' }],
      hint: 'BC = AC × tan 75°.', solution: ['BC = 6(2 + √3) = <b>12 + 6√3 m</b> (about 22.4 m).'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'In triangle ABC, AB = AC = 1 and ∠B = 36°. D on BC has BD = 1. Find DC, and use the figure to find sin 18°. Enter DC.', template: 'DC = {0}', blanks: [{ kind: 'exact', answer: '(√5-1)/2' }],
      hint: '∠BAC = 108°, and triangle ABD is isosceles with ∠BAD = 72°, so ∠DAC = 36°: triangle CAD ∼ triangle CBA.', solution: ['Triangle CAD ∼ triangle CBA, so CA² = CD × CB: 1 = <i>x</i>(1 + <i>x</i>), where <i>x</i> = DC.', '<i>x</i> = <b>[[f:√5 − 1/2]]</b>. Also ∠DAC = ∠C = 36°, so AD = DC = <i>x</i>.', 'In triangle ABD, BA = BD = 1 and ∠B = 36°. The perpendicular from B to AD halves it: sin 18° = [[f:x/2]] = [[f:√5 − 1/4]].'] },
    { id: 'w1', level: 2, think: 'error', type: 'mcq', prompt: 'Daniel writes: "60° is twice 30°, so sin 60° = 2 sin 30° = 1." What is wrong?', options: ['Sine is not proportional to the angle: sin 60° = [[f:√3/2]] ≈ 0.87, not 1.', 'Nothing: sin 60° = 1.', 'He should have used cos.', 'It only fails because 60° is a special angle.'], answer: 0,
      hint: 'If sine doubled when the angle doubled, what would sin 120° be?', solution: ['sin 90° = 1 is the largest sine of any angle, and sin 60° ≈ 0.87. Doubling the angle does not double the sine. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'world', type: 'mcq', prompt: 'A long ramp must rise 0.6 m. One plan uses a 1 : 12 slope; another uses a gentler 1 : 15 slope with a flat landing halfway. Which is the best reason a designer might choose the gentler, longer ramp?', options: ['It takes less effort to push up and is safer coming down, which matters more than saving floor space for many wheelchair users.', 'It uses less material.', 'It is always shorter.', 'The angle is the same, so it makes no difference.'], answer: 0,
      hint: 'tan θ for each slope, and who uses the ramp.', solution: ['tan θ = [[f:1/12]] ≈ 0.083 against [[f:1/15]] ≈ 0.067: a smaller angle means less force needed. It needs 9 m of run instead of 7.2 m. <b>The first option</b>: a trade-off between space and the people who use it.'] },
    { id: 'c', level: 3, exam: true, type: 'blanks', prompt: 'A rectangular sheet of paper ABCD stands with AB along the bottom (A on the left). Fold it along a line through B so that A lands on E on side BC; unfold. Then fold along a line through E so that A lands on F on BC, beyond E. Use the folds to find the exact value of tan 67.5°.', template: 'tan 67.5° = {0}', blanks: [{ kind: 'exact', answer: '1+√2' }],
      hint: 'The first fold makes BE = BA (a square), so AE = √2 × AB. The second fold makes EF = EA.', solution: ['Let AB = 1. Then BE = 1 and AE = √2; ∠AEB = 45°.', 'EF = EA = √2, so BF = 1 + √2, and in triangle ABF, ∠BAF = 67.5° (∠EAF = ∠EFA = 22.5°).', 'tan 67.5° = [[f:BF/AB]] = <b>1 + √2</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics (Sec 3): sine, cosine and tangent of acute angles in right-angled triangles. Exact values for 15°, 30°, 45° and 60° and the identities sin² A + cos² A = 1 and tan A = sin A ÷ cos A (Types 1 and 3) are Additional Mathematics topics; they are included because they deepen understanding.<br><b>Common mistakes.</b> Using the hypotenuse as the "adjacent" side; treating sine as proportional to the angle; using the obtuse root when an angle must be acute.<br><b>Tip.</b> Say SOH CAH TOA aloud while labelling the sides of the triangle from the angle\'s point of view. <b>21st Century Competencies.</b> Pupils spot a classmate\'s "double the angle" error (critical thinking) and weigh space against the needs of ramp users (civic literacy). In the story the class checks the ramp for an injured classmate and helps him between lessons (care, responsibility).',
};

export default { s3t18 };
