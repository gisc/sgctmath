// S2 Chapter 2 · Reflection symmetry — topic 4 (the perpendicular bisector). Original content, Singapore context.
import { frac, parseNum } from '../../format.js';
import { geo, lerp, mid, meet, foot, INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r1 = v => Math.round(v * 10) / 10;
const rad = d => d * Math.PI / 180;
const pol = (r, d, o = [0, 0]) => [o[0] + r * Math.cos(rad(d)), o[1] + r * Math.sin(rad(d))];
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
function reflect(P, A, B) { const Fp = foot(P, A, B); return [2 * Fp[0] - P[0], 2 * Fp[1] - P[1]]; }
// The perpendicular bisector of AB, as two points on either side of the midpoint.
function perpBis(A, B, t = 1) { const M = mid(A, B), v = [B[0] - A[0], B[1] - A[1]]; return [[M[0] - v[1] * t, M[1] + v[0] * t], [M[0] + v[1] * t, M[1] - v[0] * t]]; }
const thinLine = (px, P, Q, col = '#7b61ff', dashA = '6 5') => { const [x1, y1] = px(P), [x2, y2] = px(Q); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="1.8" stroke-dasharray="${dashA}"/>`; };

// Hook: the path is the x-axis; bed A is 8 m from the path, bed B is 6 m from it, and their feet are 14 m apart.
const HA = [0, 8], HB = [14, 6];
function pathPic(x) {
  const P = { A: HA, B: HB, P: [x, 0], Z1: [-1, 0], Z2: [15, 0] };
  // the perpendicular bisector of AB, through (7, 7) in the direction (1, 7)
  const extra = px => { const [x1, y] = px([-1, 0]), [x2] = px([15, 0]); return `<rect x="${x1}" y="${y - 6}" width="${x2 - x1}" height="12" rx="6" fill="#e6dccb"/>` + T(x1 + 34, y + 24, 'garden path', { size: 12, fill: '#8a6d3b' }) + thinLine(px, [5.86, -1], [7.29, 9]); };
  return geo({ P, segs: 'PA PB', hide: 'Z1Z2', extra, lab: { P: 's' }, lens: [['PA', `${r1(dist([x, 0], HA))} m`, -22], ['PB', `${r1(dist([x, 0], HB))} m`, 22, '#d6453a']], scale: 24, maxw: 420, label: `Compost bin P on the garden path ${x} m from the point opposite bed A; distances to beds A and B` });
}

// Type 1 master: A at the origin, C = (9, 0), B above C, F = (13, 0); D is C reflected in AB; E on AD with AE = 5.
const K1 = (() => { const A = [0, 0], C = [9, 0], B = [9, 6], Fp = [13, 0], D = reflect(C, A, B), E = lerp(A, D, 5 / 9); return { A, B, C, D, E, F: Fp }; })();
// 1a: AE ⊥ BC at E, ∠CAE = 32°, D on BC with E the midpoint of CD, and DA = DB.
const K1a = (() => { const h = 4, t = Math.tan(rad(32)), E = [0, 0], A = [0, h], C = [h * t, 0], D = [-h * t, 0], B = [-h * t - dist(A, D), 0]; const [M, N] = perpBis(A, B, 0.55); return { A, B, C, D, E, M, N }; })();
// 1b: right angle at C, ∠BAC = 30°, AD bisects it, CD = 4; EF is the perpendicular bisector of AD.
const K1b = (() => { const C = [0, 0], A = [4 / Math.tan(rad(15)), 0], B = [0, A[0] * Math.tan(rad(30))], D = [0, 4], E = mid(A, D), [Q1, Q2] = perpBis(A, D, 1); return { A, B, C, D, E, F: meet(Q1, Q2, A, B) }; })();
// 1c: obtuse at A; D, E on BC on the perpendicular bisectors of AB and AC.
const K1c = (() => { const B = [0, 0], C = [18, 0], A = [8, 3], D = [73 / 16, 0], E = [251 / 20, 0]; return { A, B, C, D, E, F: mid(A, B), G: mid(A, C) }; })();
// Type 2 master: angle ABC = 45°, O inside, P and Q its reflections in BA and BC.
const K2 = (() => { const B = [0, 0], A = pol(9, 45), C = [9, 0], O = [5, 1.6], P = reflect(O, B, A), Q = reflect(O, B, C), E = meet(P, Q, B, A), Fp = meet(P, Q, B, C); return { A, B, C, O, P, Q, E, F: Fp }; })();
// Type 2 explorer / 2a: AB = AC, BC = 4, height 10; EF is the perpendicular bisector of AC, F on AB.
const K2a = (() => { const A = [0, 10], B = [-2, 0], C = [2, 0], D = [0, 0], E = mid(A, C), [Q1, Q2] = perpBis(A, C, 1); return { A, B, C, D, E, F: meet(Q1, Q2, A, B) }; })();
function cdm(t) { const M = lerp(K2a.E, K2a.F, t); return { M, per: dist(K2a.C, K2a.D) + dist(M, K2a.D) + dist(M, K2a.C) }; }
// 2b: AB = AC, ∠BAC = 50°; O is where the bisector of ∠A meets the perpendicular bisector of AB; C folded onto O along EF.
const K2b = (() => { const A = [0, 0], B = pol(10, 245), C = pol(10, 295), [Q1, Q2] = perpBis(A, B, 1), O = meet(Q1, Q2, A, [0, -1]); const u = [B[0] - C[0], B[1] - C[1]], L = Math.hypot(...u), w = [O[0] - C[0], O[1] - C[1]]; const s = (w[0] ** 2 + w[1] ** 2) / (2 * (w[0] * u[0] + w[1] * u[1]) / L); const E = lerp(C, B, s / L); const [R1, R2] = perpBis(O, C, 1); return { A, B, C, O, E, F: meet(R1, R2, A, C) }; })();
// Exam: ∠A = 90°, EA = EB = ED, PA = PC = PD.
const KX = (() => { const A = [0, 0], B = [-6, -5], C = [7, -5]; const E = mid(A, B), P = mid(A, C); const D = reflect(A, E, P); return { A, B, C, E, P, D, F: mid(B, D), Q: mid(D, C) }; })();

const s2t04 = {
  id: 's2t04',
  title: 'The Perpendicular Bisector',
  beyond: 'Sec 2 enrichment',
  intro: 'The perpendicular bisector of AB is the line through the midpoint of AB at right angles to it. Every point on it is <b>the same distance from A and from B</b>. That one fact makes isosceles triangles appear everywhere, finds equal lengths, and solves shortest-path puzzles.',
  skills: ['Equal distances from the two ends', 'Reflections and shortest paths'],
  hook: {
    kicker: 'Start here',
    title: 'Where should the compost bin go?',
    story: 'The Eco Club is putting one compost bin on the straight garden path. Bed A is 8 m from the path and bed B is 6 m from it, and the points of the path opposite the two beds are 14 m apart. The club wants the bin <b>equally far from both beds</b>, so that nobody always gets the long walk.',
    talk: [
      { who: 'weiming', mood: 'happy', text: 'Easy: halfway along, 7 m from the point opposite A.' },
      { who: 'aisyah', mood: 'think', text: 'But bed A is further from the path than bed B. Wouldn\'t that make A\'s walk longer?' },
      { who: 'arjun', mood: 'think', text: 'So the bin should shift a bit towards A. By how much?' },
    ],
    try: {
      ask: 'How far along the path from the point opposite A should the bin go? Test a distance, then adjust.',
      template: '{0} m', blanks: [{ answer: 6 }],
      nudge: v => { const x = num(v[0]); if (!(x >= 0 && x <= 14)) return 'Try a distance between 0 and 14 m.'; const a = dist([x, 0], HA), b = dist([x, 0], HB); if (a > b) return `At ${x} m the bin is ${r1(a)} m from A but only ${r1(b)} m from B. Move it <b>towards A</b> (a smaller distance).`; return `At ${x} m the bin is ${r1(a)} m from A and ${r1(b)} m from B. Move it <b>towards B</b> (a bigger distance).`; },
    },
    explorer: {
      title: 'Slide the bin',
      intro: 'Move the bin P along the path and compare its two distances. The dashed line is the perpendicular bisector of AB.',
      slider: { min: 0, max: 14, step: 0.5, value: 7, label: 'P from the point opposite A', unit: 'm' },
      view: x => { const a = dist([x, 0], HA), b = dist([x, 0], HB); return { svg: pathPic(x), readout: `PA = <b>${r1(a)} m</b>, PB = <b>${r1(b)} m</b>` + (Math.abs(a - b) < 1e-9 ? ' · <b>equal!</b>' : ''), note: x === 6 ? 'Equal at 6 m: PA = PB = 10 m. P is on the perpendicular bisector of AB, where it crosses the path.' : x === 7 ? 'Halfway along the path is not fair: A is further from the path, so A\'s walk is longer.' : '' }; },
    },
    after: 'Every point that is the same distance from A and B lies on one line: the <b>perpendicular bisector</b> of AB. The fair spot is where that line crosses the path. With Pythagoras: <i>x</i>² + 8² = (14 − <i>x</i>)² + 6² gives 28<i>x</i> = 168, so <i>x</i> = 6 and both walks are 10 m.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Which points are exactly the same distance from A and from B?', options: ['Every point on the perpendicular bisector of AB', 'Only the midpoint of AB', 'Every point on the line AB', 'Only points on the garden path'], answer: 0,
      hint: 'The bin at 6 m is not the midpoint of AB, but it works.', solution: ['The midpoint is one such point, but so is the bin and every other point on the line through the midpoint at right angles to AB: <b>the perpendicular bisector</b>.'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: 'Six metres along. Both beds walk 10 m, so it\'s fair to both.' },
      { who: 'arjun', mood: 'happy', text: 'I\'ll take the first month of emptying it. We can put up a rota for the rest.' },
      { who: 'leo', mood: 'teach', text: 'On the perpendicular bisector, the distances to both ends are equal. Look for it whenever a question has two equal lengths from one point.' },
    ],
  },
  types: [
    {
      title: 'Equal distances from the two ends', icon: '↔', idea: 'Spot the isosceles triangle',
      master: {
        prompt: 'In △ABC, ∠ACB = 90°. △ABD is the reflection of △ABC in the line AB. E is on AD, and F is on AC extended beyond C. B lies on the perpendicular bisector of EF. AE = 5 and AF = 13. Find DE.',
        art: () => geo({ P: K1, segs: 'AF AB BC AD BD BE BF', right: ['ACB', 'ADB'], ticks: [['BE', 1], ['BF', 1]], scale: 26, maxw: 300, lab: { C: 's', F: 's', E: 'nw', D: 'n' }, label: 'A at the bottom left with C and F on the base line; B above C; D is the reflection of C in AB; E on AD; BE and BF are equal' }),
        try: { template: 'DE = {0}', blanks: [{ answer: 4 }], hint: 'B on the perpendicular bisector of EF means BE = BF. The reflection gives BD = BC and AD = AC.' },
        steps: [
          { why: 'B is on the perpendicular bisector of EF.', text: 'BE = BF.' },
          { why: 'The reflection keeps lengths and angles.', text: 'BD = BC, AD = AC and ∠ADB = ∠ACB = 90°.' },
          { why: 'Right-angled triangles with equal hypotenuses and one equal side.', text: '△BDE ≌ △BCF (RHS), so DE = CF.' },
          { why: 'Write AD = AC with the unknown DE.', text: 'AE + DE = AF − CF, so 5 + DE = 13 − DE and <b>DE = 4</b>.' },
        ],
        tip: 'A point on a perpendicular bisector, joined to the two ends, always makes an isosceles triangle. Draw the two equal segments in at once.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'In △ABC, Mei Ling draws arcs centred at A and at B with the same radius, crossing at M and N. The line MN meets BC at D. E is the midpoint of CD, and AE ⊥ BC. ∠CAE = 32°. What is ∠B?', options: ['28°', '29°', '31°', '32°'], answer: 1,
          art: () => geo({ P: K1a, segs: 'AB BC CA AD AE', dash: 'MN', right: ['AEC'], scale: 26, maxw: 320, lab: { M: 'n', N: 's', D: 's', E: 's' }, label: 'Triangle ABC with the construction line MN through D on BC; E on BC with AE perpendicular to BC' }),
          hint: 'MN is the perpendicular bisector of AB, so DA = DB. AE is the perpendicular bisector of CD, so AD = AC.', solution: ['AE is the perpendicular bisector of CD, so AC = AD and ∠ADC = ∠C = 90° − 32° = 58°.', 'D is on the perpendicular bisector of AB, so DA = DB and ∠B = ∠DAB.', '∠ADC is an exterior angle of △ABD: ∠B = ' + F(1, 2) + ' × 58° = <b>29°</b>.'] },
        { id: '1b', level: 2, type: 'mcq', prompt: 'In △ABC, ∠ACB = 90° and ∠BAC = 30°. AD bisects ∠BAC, meeting BC at D. The perpendicular bisector of AD meets AD at E and AB at F. CD = 4. What is AF?', options: ['5', '6', '7', '8'], answer: 3,
          art: () => geo({ P: K1b, segs: 'AB BC CA AD', dash: 'EF DF', right: ['ACB', 'FEA'], scale: 18, maxw: 320, lab: { C: 'sw', D: 'w', E: 's', F: 'n' }, label: 'Right angle at C; AD bisects angle A; EF is the perpendicular bisector of AD with F on AB' }),
          hint: 'Join DF, so FA = FD. Also, D is on the bisector of ∠A, so D is as far from AB as it is from AC.', solution: ['FA = FD, so ∠FDA = ∠FAD = 15°, and ∠DFB = 15° + 15° = 30° (exterior angle).', 'D is on the bisector of ∠BAC, so its distance to AB equals its distance to AC: DG = DC = 4, where G is the foot of the perpendicular from D to AB.', 'In right-angled △DGF, ∠DFG = 30°, so DF = 2DG = 8 (half of an equilateral triangle).', '<b>AF = DF = 8</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'In △ABC, BC = 18 cm. The perpendicular bisector of AB meets BC at D, and the perpendicular bisector of AC meets BC at E. Find the perimeter of △ADE.', template: '{0} cm', blanks: [{ answer: 18 }],
          art: () => geo({ P: K1c, segs: 'AB AC BC AD AE', dash: 'FD GE', right: ['DFA', 'EGC'], scale: 30, maxw: 440, lab: { D: 's', E: 's', F: 'nw', G: 'ne' }, label: 'Triangle ABC with an obtuse angle at A; D and E on BC on the perpendicular bisectors of AB and AC' }),
          hint: 'Replace AD and AE by equal lengths along BC.', solution: ['D is on the perpendicular bisector of AB: DA = DB. E is on the perpendicular bisector of AC: EA = EC.', 'Perimeter = AD + DE + EA = BD + DE + EC = BC = <b>18 cm</b>.'] },
      ],
    },
    {
      title: 'Reflections and shortest paths', icon: '🪞', idea: 'Reflect to straighten the path',
      master: {
        prompt: 'O is a point inside ∠ABC, where ∠ABC = 45°. P and Q are the reflections of O in BA and BC. PQ meets BA at E and BC at F, and PQ = 26 cm. (1) Find the perimeter of △OEF. (2) Find ∠PBQ.',
        art: () => geo({ P: K2, segs: 'BA BC PQ OE OF', dash: 'OP OQ BP BQ', scale: 28, maxw: 300, lab: { E: 'nw', F: 's', O: 'e', P: 'n', Q: 's' }, label: 'Angle ABC of 45 degrees with O inside; P and Q are the reflections of O in BA and BC; PQ crosses BA at E and BC at F' }),
        try: { template: 'Perimeter = {0} cm, ∠PBQ = {1}°', blanks: [{ answer: 26, label: 'perimeter' }, { answer: 90, label: 'angle PBQ' }], hint: 'BA is the perpendicular bisector of OP, so EO = EP. What about FO?' },
        steps: [
          { why: 'BA is the perpendicular bisector of OP, and BC of OQ.', text: 'EO = EP and FO = FQ.' },
          { why: 'Swap each side of △OEF for an equal piece of PQ.', text: 'OE + EF + FO = PE + EF + FQ = PQ = <b>26 cm</b>.' },
          { why: 'Reflection doubles the angle: ∠PBA = ∠ABO and ∠QBC = ∠CBO.', text: '∠PBQ = 2(∠ABO + ∠OBC) = 2 × 45° = <b>90°</b>, and BP = BO = BQ.' },
          { why: 'So:', text: '△PBQ is an <b>isosceles right-angled triangle</b>.' },
        ],
        tip: 'Reflecting a point in a line turns a bent path into a straight one. A straight line is the shortest path, which is why this trick finds smallest perimeters.',
      },
      explorer: {
        title: 'Move M along the bisector',
        intro: 'AB = AC, BC = 4 and the height AD is 10 (question 2.1 below). EF is the perpendicular bisector of AC and M moves along it. Watch the perimeter of △CDM.',
        slider: { min: 0, max: 1, step: 0.05, value: 0.2, label: 'M from E to F', unit: '' },
        view: t => { const { M, per } = cdm(t); return { svg: geo({ P: { ...K2a, M }, segs: 'AB AC BC AD MC MD', dash: 'EF MA', fills: [['CDM', 'b']], scale: 30, maxw: 300, lab: { D: 's', E: 'e', F: 'w', M: 'e' }, label: 'Isosceles triangle ABC with height AD; M on the perpendicular bisector EF of AC; triangle CDM shaded' }), readout: `MC = MA, so the perimeter of △CDM = CD + MD + MA = <b>${r1(per)}</b>`, note: Math.abs(per - 12) < 0.05 ? 'Smallest: M is on AD, so MD + MA is the straight line AD = 10.' : '' }; },
      },
      practice: [
        { id: '2a', level: 3, type: 'blanks', prompt: 'In △ABC, AB = AC, BC = 4 and the area of △ABC is 20. The perpendicular bisector of AC meets AC at E and AB at F. D is the midpoint of BC, and M moves along EF. Find the smallest possible perimeter of △CDM.', template: '{0}', blanks: [{ answer: 12 }],
          hint: 'MC = MA. So MD + MC = MD + MA, and the shortest way from D to A is straight.', solution: ['The height AD = 2 × 20 ÷ 4 = 10.', 'M is on the perpendicular bisector of AC, so MC = MA and MD + MC = MD + MA ≥ AD = 10.', 'Smallest perimeter = CD + 10 = 2 + 10 = <b>12</b>, when M is where EF crosses AD.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'In △ABC, AB = AC and ∠BAC = 50°. The bisector of ∠BAC and the perpendicular bisector of AB meet at O. Corner C is folded along a line EF (E on BC, F on AC) so that C lands exactly on O. Find ∠OEC.', template: '∠OEC = {0}°', blanks: [{ answer: 100 }],
          art: () => geo({ P: K2b, segs: 'AB AC BC OE OF EF', dash: 'OA OB OC', scale: 22, maxw: 240, lab: { O: 'w', E: 's', F: 'e' }, label: 'Isosceles triangle ABC with O inside; corner C folded along EF onto O' }),
          hint: 'O is on both perpendicular bisectors, so OA = OB = OC. The fold makes EO = EC.', solution: ['O is on the bisector of ∠A, which is the perpendicular bisector of BC, and on the perpendicular bisector of AB: OA = OB = OC.', '∠OAB = ∠OBA = 25° and ∠OAC = ∠OCA = 25°. ∠ACB = 65°, so ∠OCE = 65° − 25° = 40°.', 'The fold makes EO = EC: ∠EOC = ∠ECO = 40°, so ∠OEC = 180° − 80° = <b>100°</b>.', 'In general ∠OEC = 4α when ∠BAC = 2α.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 1, think: 'error', type: 'mcq', prompt: 'Wei Ming writes: "D lies on the perpendicular bisector of AB, so D is the midpoint of AB." What is wrong?', options: ['D only has DA = DB. The midpoint is just one point on the perpendicular bisector.', 'Nothing is wrong.', 'D must lie on AB, so it is the midpoint.', 'D is the same distance from every point of AB.'], answer: 0,
      hint: 'Think of the compost bin: it was on the perpendicular bisector but nowhere near AB.', solution: ['Every point on the perpendicular bisector has DA = DB. Only one of them, the midpoint, lies on AB itself.'] },
    { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'Hafiz, Nurul and Ravi live at H, N and R. On a map grid in metres, H is (0, 0), N is (800, 0) and R is (0, 600). They want a meeting point the same distance from all three homes. Hafiz draws the perpendicular bisector of HN, and Nurul draws the perpendicular bisector of HR. Ravi checks that the third bisector, of NR, goes through the same point. How far is the meeting point from each home?', template: '{0} m', blanks: [{ answer: 500 }],
      hint: 'The bisector of HN is the line <i>x</i> = 400; the bisector of HR is <i>y</i> = 300.', solution: ['The two bisectors meet at (400, 300), which is equally far from H and N and from H and R, so from all three.', 'Distance from H: √(400² + 300²) = <b>500 m</b>. It is the midpoint of NR, so Ravi\'s line passes through it too.', 'Two bisectors are enough to find the point; the third is a check, which is a good job for the third person.'] },
    { id: 'a', level: 2, type: 'proof', prompt: 'In △ABC, ∠A = 90° and D is a point on BC. The perpendicular bisector of BD meets AB at E, and the perpendicular bisector of CD meets AC at P. Also EA = EB and PA = PC. Prove that △AEP ≌ △DEP.',
      art: () => geo({ P: KX, segs: 'AB AC BC EP ED PD', dash: 'EF PQ', right: ['BAC', 'EFB', 'PQC'], scale: 26, maxw: 320, lab: { A: 'n', E: 'w', P: 'e', D: 's', F: 's', Q: 's' }, label: 'Right angle at A; E on AB and P on AC; D on BC; the perpendicular bisectors of BD and CD pass through E and P' }),
      hint: 'Collect three pairs of equal sides.', solution: ['E is on the perpendicular bisector of BD: ED = EB. With EA = EB, EA = ED.', 'P is on the perpendicular bisector of CD: PD = PC. With PA = PC, PA = PD.', 'EP is common, so △AEP ≌ △DEP (SSS).'],
      checklist: ['I used the perpendicular bisectors to get ED = EB and PD = PC.', 'I combined them with EA = EB and PA = PC.', 'I named the test (SSS) and listed matching vertices in order.'] },
    { id: 'b', level: 3, exam: true, type: 'blanks', prompt: 'In the figure of the last question, DE + DP = 11 and BC = 16. Find the perimeter of △ABC.', template: '{0}', blanks: [{ answer: 38 }],
      hint: 'AB = AE + EB and both are equal to ED.', solution: ['AB = AE + EB = 2ED and AC = AP + PC = 2PD.', 'AB + AC = 2(DE + DP) = 22.', 'Perimeter = 22 + 16 = <b>38</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Perpendicular bisectors are constructed in Sec 1 (G3); using them to find equal lengths and shortest paths, with congruent triangles, is Sec 2 enrichment. The hook uses Pythagoras (Sec 2).<br><b>Common mistakes.</b> Thinking a point on the perpendicular bisector must be the midpoint; forgetting that a fold or a reflection keeps lengths, so it also gives equal segments.<br><b>How this page works.</b> The opening puzzle (a fair spot for the Eco Club\'s compost bin) is tried first, then explored with a slider. The second explorer shows a shortest path appearing when M lands on AD. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (correcting the "midpoint" mistake) and collaboration (three friends sharing out the construction of a meeting point and using the third line as a check).',
};

export default { s2t04 };
