// S2 Chapter 1 · Triangles — topic 3 (congruent triangles). Original content, Singapore context.
import { frac, parseNum } from '../../format.js';
import { geo, lerp, mid, meet, foot, INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;
const rad = d => d * Math.PI / 180;
const pol = (r, d, o = [0, 0]) => [o[0] + r * Math.cos(rad(d)), o[1] + r * Math.sin(rad(d))];
function reflect(P, A, B) { const Fp = foot(P, A, B); return [2 * Fp[0] - P[0], 2 * Fp[1] - P[1]]; }

// Hook: AB = 6, ∠B = 40°, AC = r. The circle of radius r about A cuts the base line in 0, 1 or 2 usable points.
const HA = pol(6, 40);
function ssa(r) {
  const h = HA[1], out = [];
  if (r >= h - 1e-9) { const d = Math.sqrt(Math.max(0, r * r - h * h)); [HA[0] - d, HA[0] + d].forEach(x => { if (x > 1e-6 && !out.some(y => Math.abs(y - x) < 1e-6)) out.push(x); }); }
  return out;
}
function ssaPic(r) {
  const xs = ssa(r), P = { A: HA, B: [0, 0], Z1: [-0.5, 0], Z2: [11.5, 0], Z3: [0, 6.2] };
  const lab = {}; let segs = 'AB', dash = '';
  xs.forEach((x, i) => { const n = xs.length > 1 ? (i ? 'C₂' : 'C₁') : 'C'; P[n] = [x, 0]; segs += ' A' + n; lab[n] = 's'; });
  const extra = px => { const [cx, cy] = px(HA), [bx, by] = px([0, 0]), [ex] = px([11.5, 0]), R = r * 24;
    return `<line x1="${bx}" y1="${by}" x2="${ex}" y2="${by}" stroke="${INK}" stroke-width="2.6"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#7b61ff" stroke-width="1.6" stroke-dasharray="5 5"/>`; };
  return geo({ P, segs, dash, hide: 'Z1Z2Z3', lab, extra, arcs: [{ at: 'B', from: 'Z2', to: 'A', text: '40°', r: 26 }], lens: [['BA', '6 cm', 14]], scale: 24, maxw: 380, label: `Side AB of 6 cm at 40° to the base line; a circle of radius ${r} cm about A meets the base line in ${xs.length} usable point${xs.length === 1 ? '' : 's'}` });
}

// Type 1 master figure.
const K1 = { A: [3.2, 3.8], B: [0, 0], D: [2.4, 0], E: [4, 0], C: [6.4, 0] };
// Practice 1a: △ABC ≌ △DEC, ∠B = 50°, B, C, D on a line, E on AB.
const K1a = (() => { const C = [0, 0], B = [-4, 0], A = pol(4 * Math.sin(rad(50)) / Math.sin(rad(30)), 80), D = [4 * Math.sin(rad(50)) / Math.sin(rad(30)), 0], E = pol(4, 100); return { A, B, C, D, E }; })();
// Type 2 master: point symmetry about the midpoint of CD.
const K2 = { A: [0, 0], C: [3, 0], D: [5, 0], F: [8, 0], B: [2, 3], E: [6, -3] };
// Practice 2b: hand in hand, ∠BAC = ∠DAE = 70°, ∠BAD = 24°.
const K2b = (() => { const A = [0, 0], D = pol(3, 235), E = pol(3, 305), y = D[1], B = [y / Math.tan(rad(211)), y]; const R = Math.hypot(...B); return { A, B, C: pol(R, 281), D, E }; })();
// Practice 2c: equilateral side 10, AP = CQ = 3.
const K2c = (() => { const B = [0, 0], C = [10, 0], A = [5, 5 * Math.sqrt(3)], P = lerp(A, B, 0.3), Q = [13, 0], D = mid(P, Q); return { A, B, C, P, Q, D, M: foot(P, A, C) }; })();

const s2t03 = {
  id: 's2t03',
  title: 'Congruent Triangles',
  beyond: 'Sec 3 topic',
  intro: 'Congruent triangles are exact copies: same sides, same angles. Spot the matching parts to find missing lengths and angles, and prove two triangles congruent with one of the five tests: <b>SSS, SAS, ASA, AAS</b> and <b>RHS</b>.',
  skills: ['Using matching parts', 'Proving triangles congruent'],
  hook: {
    kicker: 'Start here',
    title: 'Why didn\'t the phone stands match?',
    story: 'In D&amp;T, Chloe and Arjun each make one side panel of a phone stand: a triangle ABC cut from acrylic. To make them identical, Chloe texts Arjun three measurements: <b>AB = 6 cm, ∠B = 40° and AC = 4.5 cm</b>. When they put the panels together, they don\'t match.',
    talk: [
      { who: 'arjun', mood: 'think', text: 'I followed your numbers exactly. Mine has all three of them.' },
      { who: 'chloe', mood: 'think', text: 'So does mine. Then how can they be different?' },
      { who: 'weiming', mood: 'think', text: 'Maybe those three measurements allow more than one triangle.' },
    ],
    try: {
      ask: 'Picture it: draw AB = 6 cm at 40° to a base line from B, then swing a 4.5 cm side down from A until it hits the base line. <b>How many different triangles</b> fit Chloe\'s three measurements?',
      template: '{0} triangles', blanks: [{ answer: 2 }],
      nudge: v => { const n = num(v[0]); if (!(n >= 0)) return 'Type a number of triangles.'; if (n === 1) return 'Swing the 4.5 cm side from A like a gate. It is longer than the height of A above the line (about 3.9 cm) but shorter than AB. Does it hit the base line on one side of the foot of A, or on both sides?'; if (n === 0) return 'A is about 3.9 cm above the line, and 4.5 cm is longer than that, so the side does reach the line.'; return 'A circle can cross a straight line at most twice. How many of those crossings give a real triangle here?'; },
    },
    explorer: {
      title: 'Swing side AC',
      intro: 'AB = 6 cm and ∠B = 40° are fixed. The dashed circle shows every place a side of the chosen length can reach from A. Slide the length of AC.',
      slider: { min: 3, max: 8, step: 0.5, value: 4.5, label: 'AC', unit: 'cm' },
      view: r => {
        const n = ssa(r).length;
        return {
          svg: ssaPic(r),
          readout: n === 0 ? 'AC is too short to reach the base line: <b>no triangle</b>.' : n === 1 ? '<b>One triangle.</b> The three measurements fix it.' : `<b>Two different triangles</b>, △ABC<sub>1</sub> and △ABC<sub>2</sub>, both have AB = 6, ∠B = 40° and AC = ${r}.`,
          note: r === 4.5 ? 'This is Chloe\'s text: two triangles fit, so Arjun cut the other one.' : r >= 6 ? 'Once AC is at least as long as AB, only one crossing is on the correct side of B.' : '',
        };
      },
    },
    after: '<b>Two sides and an angle that is not between them</b> (SSA) do not always fix a triangle. These do: three sides (<b>SSS</b>), two sides and the angle <b>between</b> them (<b>SAS</b>), two angles and a matching side (<b>ASA</b> or <b>AAS</b>), and, for right-angled triangles, the hypotenuse and one other side (<b>RHS</b>).',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Which sets of three measurements would make sure the two panels match? Choose all that work.', options: ['The three sides', 'Two sides and the angle between them', 'Two angles and a side (in the same place on both)', 'Two sides and an angle not between them', 'The three angles'], answer: [0, 1, 2],
      hint: 'Think of the tests SSS, SAS, ASA/AAS. Which two options are not on that list?', solution: ['SSS, SAS and ASA/AAS each fix a triangle: <b>the first three</b>.', 'SSA can give two triangles, as the explorer shows. Three angles fix the shape but not the size: a bigger copy has the same angles.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: 'My mistake, I sent the wrong angle. I\'ll measure ∠A, the angle between AB and AC, and send that instead. Sorry for wasting your acrylic, Arjun.' },
      { who: 'arjun', mood: 'happy', text: 'No worries. The offcut can go in the D&amp;T scrap box for someone else.' },
      { who: 'leo', mood: 'teach', text: 'Five tests, one trap. When you prove two triangles congruent below, always say which test you used.' },
    ],
  },
  types: [
    {
      title: 'Using matching parts', icon: '🪞', idea: 'Match the letters in order',
      master: {
        prompt: '△ABE ≌ △ACD, and B, D, E, C lie on one straight line. (1) BE = 10 cm and DE = 4 cm: find CE. (2) ∠BAC = 80° and ∠BAD = 30°: find ∠DAE.',
        art: () => geo({ P: K1, segs: 'AB AC BC AD AE', scale: 46, maxw: 320, lab: { D: 's', E: 's' }, label: 'Triangle ABC with D and E on BC; segments AD and AE' }),
        try: { template: 'CE = {0} cm, ∠DAE = {1}°', blanks: [{ answer: 6, label: 'CE' }, { answer: 20, label: 'angle DAE' }], hint: 'Read the matching order: A↔A, B↔C, E↔D. So BE matches CD, and ∠BAE matches ∠CAD.' },
        steps: [
          { why: 'The order of the letters tells you the matching parts: A↔A, B↔C, E↔D.', text: 'BE matches CD, so CD = 10 cm.' },
          { why: 'CE is the part of CD left after DE.', text: 'CE = CD − DE = 10 − 4 = <b>6 cm</b>.' },
          { why: '∠BAE matches ∠CAD. Take the shared ∠DAE from both.', text: '∠BAD = ∠CAE = 30°.' },
          { why: 'The whole angle at A is made of three parts.', text: '∠DAE = 80° − 30° − 30° = <b>20°</b>.' },
        ],
        tip: 'Write the congruence with matching vertices in the same order (△ABE ≌ △ACD means A→A, B→C, E→D). Equal parts often overlap: subtract the shared piece.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: '△ABC ≌ △DEC (A↔D, B↔E). B, C and D lie on one straight line, and E is on AB. ∠B = 50° and ∠D = 30°. Find ∠ACE.', template: '∠ACE = {0}°', blanks: [{ answer: 20 }],
          art: () => geo({ P: K1a, segs: 'AB AC BD CE DE', scale: 34, maxw: 340, lab: { E: 'w', C: 's' }, label: 'B, C and D on a line with A above near C; E on AB; triangles ABC and DEC' }),
          hint: 'CE matches CB, so △BCE is isosceles. And ∠DCE matches ∠ACB.', solution: ['CE = CB, so ∠CEB = ∠B = 50° and ∠BCE = 80°.', '∠ACB = 180° − 50° − 30° = 100° (∠A = ∠D = 30°).', '∠ACE = ∠ACB − ∠BCE = 100° − 80° = <b>20°</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'AB = 6 cm, BC = 10 cm and ∠ABC = ∠BCD, with A and D on the same side of BC. P starts at B and moves along BC towards C at 2 cm/s. At the same moment, Q starts at C and moves along CD at 2 cm/s. After how many seconds are △ABP and △PCQ congruent?', template: '{0} s', blanks: [{ answer: 2 }],
          art: () => { const B = [0, 0], C = [10, 0]; return geo({ P: { A: pol(6, 65), B, C, D: pol(7, 115, C), P: [3, 0], Q: pol(3, 115, C) }, segs: 'AB BC CD AP PQ', arcs: [{ at: 'B', from: 'C', to: 'A', r: 20 }, { at: 'C', from: 'D', to: 'B', r: 20 }], scale: 26, maxw: 320, lab: { P: 's' }, label: 'Segment BC with AB rising on the left and CD rising on the right at equal angles; P on BC and Q on CD' }); },
          hint: 'The equal angles are ∠B and ∠C. Either AB = PC and BP = CQ, or AB = CQ and BP = PC. Test both.', solution: ['After <i>t</i> s: BP = 2<i>t</i>, PC = 10 − 2<i>t</i>, CQ = 2<i>t</i>.', 'Case 1: AB = PC and BP = CQ. 6 = 10 − 2<i>t</i> gives <i>t</i> = 2, and then BP = CQ = 4 ✓', 'Case 2: BP = PC and AB = CQ. BP = PC gives <i>t</i> = 2.5, but then CQ = 5, not 6 ✗', 'So <b><i>t</i> = 2</b> (SAS).'] },
      ],
    },
    {
      title: 'Proving triangles congruent', icon: '✅', idea: 'Name the test',
      master: {
        prompt: 'A, C, D, F lie on a straight line, with B and E on opposite sides of it. AB = EF, AB ∥ EF and BC ∥ DE. BC = 7 cm. Find DE, and say which congruence test you used.',
        art: () => geo({ P: K2, segs: 'AF AB BC EF DE', scale: 36, maxw: 340, lab: { A: 'w', F: 'e', C: 's', D: 'n' }, label: 'A, C, D, F on a horizontal line; B above between A and D, E below between C and F; AB parallel to EF and BC parallel to DE' }),
        try: { template: 'DE = {0} cm', blanks: [{ answer: 7 }], hint: 'Which two triangles look like copies of each other, turned half a turn?' },
        steps: [
          { why: 'AB ∥ EF, with AF crossing both: alternate angles.', text: '∠BAC = ∠EFD.' },
          { why: 'BC ∥ DE: alternate angles ∠BCD = ∠EDC, so their neighbours on the line are equal too.', text: '∠BCA = ∠EDF.' },
          { why: 'Two angles and a side opposite one of them.', text: 'In △ABC and △FED: ∠BAC = ∠EFD, ∠BCA = ∠EDF, AB = FE. So △ABC ≌ △FED (<b>AAS</b>).' },
          { why: 'Matching sides.', text: 'DE = CB = <b>7 cm</b>.' },
        ],
        tip: 'Parallel lines give equal angles; a shared side or a "common part" (like CD added to both AC and FD) gives equal sides. Collect three facts, then name the test.',
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: 'In △ABC, CD ⊥ AB and BE ⊥ AC, with BE = CD. ∠A = 50°. What is ∠DCB?', options: ['20°', '25°', '30°', '40°'], answer: 1,
          art: () => { const A = [0, 2 / Math.tan(rad(25))], B = [-2, 0], C = [2, 0]; return geo({ P: { A, B, C, D: foot(C, A, B), E: foot(B, A, C) }, segs: 'AB AC BC', dash: 'CD BE', right: ['CDA', 'BEA'], scale: 40, maxw: 240, lab: { D: 'w', E: 'e' }, label: 'Triangle ABC with heights CD to AB and BE to AC' }); },
          hint: 'Right-angled △BCD and △CBE share the hypotenuse BC. Which test?', solution: ['△BCD ≌ △CBE (RHS: BC common, CD = BE).', 'So ∠DBC = ∠ECB: △ABC is isosceles with base angles (180° − 50°) ÷ 2 = 65°.', '∠DCB = 90° − 65° = <b>25°</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'AB = AC, AD = AE and ∠BAC = ∠DAE = 70°. B, D and E lie on one straight line. ∠BAD = 24° and ∠ABD = 31°. Find ∠BEC.', template: '∠BEC = {0}°', blanks: [{ answer: 70 }],
          art: () => geo({ P: K2b, segs: 'AB AC AD AE BE CE', scale: 40, maxw: 260, lab: { D: 'sw', E: 'ne', C: 's' }, label: 'A at the top; B, D and E on a line below; C below E; triangles ABD and ACE' }),
          hint: 'Show △ABD ≌ △ACE first (SAS). Then ∠AEC = ∠ADB.', solution: ['∠BAD = ∠BAC − ∠DAC = ∠DAE − ∠DAC = ∠CAE, and AB = AC, AD = AE: △ABD ≌ △ACE (SAS).', '∠ADB = 180° − 24° − 31° = 125°, so ∠AEC = 125°.', '△ADE is isosceles with apex 70°: ∠AED = 55°.', '∠BEC = ∠AEC − ∠AED = 125° − 55° = <b>70°</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: '△ABC is equilateral with side 10 cm. P is on AB and Q is on BC extended past C, with AP = CQ. PQ crosses AC at D, and PD = DQ. PM ⊥ AC at M. Find DM.', template: 'DM = {0} cm', blanks: [{ answer: 5 }],
          art: () => geo({ P: K2c, segs: 'AB BQ AC PQ', dash: 'PM', right: ['PMC'], scale: 26, maxw: 320, lab: { P: 'w', M: 'ne', D: 'e', Q: 's' }, label: 'Equilateral triangle ABC with P on AB, Q on BC extended, PQ crossing AC at D, and PM perpendicular to AC' }),
          hint: 'Draw PN ∥ BC with N on AC. Then △APN is equilateral, and △PND ≌ △QCD.', solution: ['Draw PN ∥ BC, N on AC. △APN is equilateral, so PN = AP = CQ, and AM = MN (the height bisects the base).', '△PND ≌ △QCD (AAS: alternate angles, PD = QD), so ND = DC.', 'DM = MN + ND = ' + F(1, 2) + 'AN + ' + F(1, 2) + 'NC = ' + F(1, 2) + 'AC = <b>5 cm</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'In quadrilateral ABCD, the diagonal AC bisects ∠BAD. Adding which one condition does <b>not</b> prove △ABC ≌ △ADC?', options: ['AB = AD', '∠BCA = ∠DCA', '∠B = ∠D', 'BC = DC'], answer: 3,
      art: () => geo({ P: { A: [0, 0], D: [3.4, 1.8], C: [6, 0], B: [3, -1.6] }, segs: 'AB BC CD DA AC', scale: 36, maxw: 260, label: 'Quadrilateral ABCD with diagonal AC' }),
      hint: 'You already have a common side AC and one pair of equal angles at A. Which extra fact gives SSA?', solution: ['AB = AD: SAS ✓. ∠BCA = ∠DCA: ASA ✓. ∠B = ∠D: AAS ✓.', 'BC = DC gives two sides and an angle not between them (SSA), which is not a test: <b>BC = DC</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'At a playground, a swing hangs from a bar A, 3 m above the ground; the vertical line AB reaches the ground at B. At its highest point forward, the seat C is 2 m from AB (CD ⊥ AB, CD = 2 m). At its highest point backward, the seat C′ is a distance C′F from AB, where C′F = AD. How high is C′ above the ground?', template: '{0} m', blanks: [{ answer: 1 }],
      art: () => geo({ P: { A: [0, 3], B: [0, 0], C: [2, 1.5], D: [0, 1.5], "C′": [-1.5, 1], F: [0, 1] }, segs: 'AB AC AC′', dash: 'CD C′F', right: ['CDB', 'C′FB'], scale: 52, maxw: 240, lab: { D: 'w', F: 'e', B: 's' }, extra: px => { const [x1, y] = px([-2, 0]), [x2] = px([2.4, 0]); return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#56627a" stroke-width="3"/>`; }, label: 'Swing bar A above ground point B; forward seat position C with CD perpendicular to AB; backward position C′ with C′F perpendicular to AB' }),
      hint: 'The chain has the same length both ways: AC = AC′. Compare right-angled △ACD and △C′AF.', solution: ['AC = C′A (the same chain) and AD = C′F, with right angles at D and F: △ACD ≌ △C′AF (RHS).', 'So AF = CD = 2 m.', 'C′ is BF = AB − AF = 3 − 2 = <b>1 m</b> above the ground.'] },
    { id: 'c', level: 3, type: 'blanks', prompt: '△ABC has CA = CB and ∠C = 48°. D is a point inside it with AD = BD. P is a point with BP = BC and ∠DBP = ∠DBC. Find ∠BPD.', template: '∠BPD = {0}°', blanks: [{ answer: 24 }],
      art: () => { const C = [0, 0], B = [-5, 0], A = pol(5, 132), D = pol(2.2, 156), P = reflect(C, B, D); return geo({ P: { A, B, C, D, P }, segs: 'AC BC AB AD BD BP DP CD', scale: 34, maxw: 280, lab: { D: 's' }, label: 'Isosceles triangle ABC with CA = CB; D inside with AD = BD; P with BP = BC' }); },
      hint: 'AD = BD and CA = CB put D and C on the perpendicular bisector of AB. So CD bisects ∠C. Then compare △BCD and △BPD.', solution: ['C and D are both on the perpendicular bisector of AB, so ∠BCD = ' + F(1, 2) + ' × 48° = 24°.', '△BPD ≌ △BCD (SAS: BP = BC, ∠DBP = ∠DBC, BD common).', '∠BPD = ∠BCD = <b>24°</b>.'] },
    { id: 'd', level: 2, type: 'proof', prompt: 'In quadrilateral ABCD, AB ∥ CD. E and F lie on the diagonal BD with BE = FD. AF ⊥ AB and CE ⊥ CD. Prove that △ABF ≌ △CDE.',
      art: () => geo({ P: { B: [0, 0], D: [6, 2], A: [1, 3], C: [5, -1], F: [5, 5 / 3], E: [1, 1 / 3] }, segs: 'AB BC CD DA BD AF CE', right: ['BAF', 'DCE'], scale: 36, maxw: 280, lab: { E: 's', F: 'n' }, label: 'Quadrilateral ABCD with diagonal BD; F on BD near D with AF perpendicular to AB; E on BD near B with CE perpendicular to CD' }),
      hint: 'You need two angles and a side. The side comes from BE = FD by adding EF.',
      solution: ['BE = FD, so BE + EF = FD + EF, that is BF = DE.', 'AB ∥ CD gives ∠ABF = ∠CDE (alternate angles).', '∠BAF = ∠DCE = 90°.', 'So △ABF ≌ △CDE (AAS).'],
      checklist: ['I got BF = DE by adding the common part EF.', 'I gave a reason for each equal angle (alternate angles, right angles).', 'I named the test (AAS) and listed the parts in matching order.'] },
    { id: 'w1', level: 1, think: 'error', type: 'mcq', prompt: 'Ravi says: "These two triangles have the same three angles, 50°, 60° and 70°, so they must be congruent." Is he right?', options: ['No: a bigger copy has the same angles. AAA fixes the shape, not the size.', 'Yes: AAA is one of the congruence tests.', 'Yes, because the angles add up to 180°.', 'No: two triangles can never have the same three angles.'], answer: 0,
      hint: 'Picture a triangle and its enlargement on a photocopier.', solution: ['Equal angles give <b>similar</b> triangles (same shape). To be congruent you also need at least one pair of matching sides equal: AAS or ASA.'] },
    { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'On a Geography field trip by the Kallang River, a group wants the river\'s width without crossing it. Farah stands at A, opposite a lamp post T on the far bank. Kumar walks 20 m along the bank to O and plants a pole, then another 20 m to B. Daniel walks from B away from the river, at right angles to the bank, until the pole O and the lamp post T line up; he is then at D, 35 m from B. How wide is the river (AT)?', template: '{0} m', blanks: [{ answer: 35 }],
      art: () => geo({ P: { T: [0, 3.5], A: [0, 0], O: [2, 0], B: [4, 0], D: [4, -3.5] }, segs: 'TA AB BD TD', right: ['TAB', 'ABD'], scale: 30, maxw: 220, lab: { O: 'ne' }, extra: px => { const [x1, y] = px([-0.8, 0]), [x2] = px([4.8, 0]), [, yt] = px([0, 3.5]); return `<line x1="${x1}" y1="${y + 3}" x2="${x2}" y2="${y + 3}" stroke="#4aa8ff" stroke-width="3"/><line x1="${x1}" y1="${yt - 3}" x2="${x2}" y2="${yt - 3}" stroke="#4aa8ff" stroke-width="3"/>`; }, label: 'Lamp post T on the far bank opposite A; O and B along the near bank; D away from the river; T, O and D in a line' }),
      hint: 'Compare △TAO and △DBO. What is equal, and why?', solution: ['AO = BO = 20 m, ∠TAO = ∠DBO = 90°, and ∠TOA = ∠DOB (vertically opposite).', '△TAO ≌ △DBO (ASA), so AT = BD = <b>35 m</b>.', 'Three people, three jobs: one measures along the bank, one holds the line of sight, one walks out. Nobody gets wet.'] },
    { id: 'e', level: 2, exam: true, type: 'blanks', prompt: 'In △PMN, ∠MPN = 90° and PM = PN. P is (2, 0), N is (5, 4), and M is in the second quadrant. Find the coordinates of M.', template: 'M = {0}', blanks: [{ kind: 'pair', answer: [-2, 3] }],
      hint: 'Drop perpendiculars from M and N to the x-axis. The two right-angled triangles are congruent (AAS).', solution: ['From P to N: 3 right and 4 up.', 'Turning a quarter turn anticlockwise about P: 4 left and 3 up.', 'M = (2 − 4, 0 + 3) = <b>(−2, 3)</b>.'] },
    { id: 'f', level: 2, exam: true, type: 'mcq', prompt: 'In △ABC, ∠ACB = 90°. Aisyah draws an arc centred at A with radius AB, meeting AC extended at D. She then draws the bisector of ∠BAD, which meets BC at F, and joins DF. If ∠AFC = 70°, what is ∠CFD?', options: ['30°', '40°', '50°', '70°'], answer: 1,
      art: () => { const A = [0, 0], C = [4, 0], B = [4, 4 * Math.tan(rad(40))], ab = Math.hypot(...B), D = [ab, 0], Fp = [4, 4 * Math.tan(rad(20))]; return geo({ P: { A, B, C, D, F: Fp }, segs: 'AB AD BC AF DF', right: ['ACB'], scale: 44, maxw: 280, lab: { F: 'e', C: 's' }, label: 'A at the left; C and D on a line to the right; B above C; F on BC with AF bisecting angle BAD; DF drawn' }); },
      hint: '△ABF ≌ △ADF (SAS). So ∠AFD = ∠AFB.', solution: ['AB = AD, ∠BAF = ∠DAF, AF common: △ABF ≌ △ADF (SAS).', '∠AFB = 180° − 70° = 110°, so ∠AFD = 110°.', '∠CFD = 110° − 70° = <b>40°</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Congruent figures are met in Sec 2 (G3); the tests for congruent triangles (SSS, SAS, ASA/AAS, RHS) are formally a Sec 3 topic, so this page runs ahead. Pupils who know the tests can treat it as Sec 2 practice.<br><b>Common mistakes.</b> Matching vertices in the wrong order; treating SSA or AAA as a test; not saying which test was used.<br><b>How this page works.</b> The opening puzzle uses a real D&amp;T mix-up: two different triangles fit "two sides and a non-included angle". Pupils guess how many, then an explorer swings the side to show both. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (explaining why equal angles are not enough) and collaboration (the field-trip group measuring a river\'s width by sharing out the jobs).',
};

export default { s2t03 };
