// S2 Chapter 2 · Reflection symmetry — topic 5 (isosceles triangles). Original content, Singapore context.
import { frac, parseNum } from '../../format.js';
import { geo, lerp, mid, meet, foot, INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r1 = v => Math.round(v * 10) / 10;
const r2 = v => Math.round(v * 100) / 100;
const rad = d => d * Math.PI / 180;
const pol = (r, d, o = [0, 0]) => [o[0] + r * Math.cos(rad(d)), o[1] + r * Math.sin(rad(d))];
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const dirOf = (P, Q) => Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180 / Math.PI;
const param = (P, A, B) => ((P[0] - A[0]) * (B[0] - A[0]) + (P[1] - A[1]) * (B[1] - A[1])) / ((B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2);

// Hook: a 28 cm wire bent into an isosceles triangle with legs L and base 28 − 2L.
function frame(L) {
  const b = 28 - 2 * L;
  if (b <= 0 || b >= 2 * L) {
    const P = { B: [0, 0], C: [14, 0], Z: [0, 3] };
    const extra = px => T(px([7, 0])[0], px([0, 1.5])[1], b <= 0 ? 'Nothing is left for the base.' : 'The base is too long: the legs lie flat.', { size: 14, fill: '#d6453a' });
    return geo({ P, segs: 'BC', hide: 'BCZ', extra, scale: 20, maxw: 340, label: 'No triangle' });
  }
  const h = Math.sqrt(L * L - (b / 2) ** 2), P = { B: [0, 0], C: [b, 0], A: [b / 2, h] };
  return geo({ P, segs: 'AB AC BC', fills: [['ABC', 'b']], ticks: [['AB', 1], ['AC', 1]], lens: [['BC', `${r2(b)} cm`, -16], ['AB', `${r2(L)} cm`, 14]], scale: 20, maxw: 340, label: `Isosceles wire frame with legs ${L} cm and base ${r2(b)} cm` });
}

// Type 1 master: A at the top, ∠B = ∠C = 30°; the case ∠BAD = 30° (so ∠AED = 120°).
const ISO = { A: [0, 3], B: [-3 * Math.sqrt(3), 0], C: [3 * Math.sqrt(3), 0] };
function caseFig(bad) {
  const { A, B, C } = ISO, D = meet(A, pol(1, dirOf(A, B) + bad, A), B, C);
  const da = dirOf(D, A); let E = null;
  for (const s of [30, -30]) { const Q = meet(D, pol(1, da + s, D), A, B), t = param(Q, A, B); if (t > 0 && t < 1) E = Q; }
  return { A, B, C, D, E };
}
// 1b: right-angled isosceles, ∠A = 90°; BD = BA, E on AC with AE = AD.
const K1b = (() => { const A = [0, 4], B = [-4, 0], C = [4, 0], D = [-4 + 4 * Math.SQRT2, 0], E = lerp(A, C, dist(A, D) / dist(A, C)); return { A, B, C, D, E }; })();
// Type 2 master: AB = AC = 10, BC = 12, height 8; O on BC.
const TB = { A: [0, 8], B: [-6, 0], C: [6, 0] };
const tri2 = x => { const O = [x - 6, 0]; return { ...TB, O, E: foot(O, TB.A, TB.B), F: foot(O, TB.A, TB.C) }; };
// 2c: equilateral ABC with BG = 12; P just below BC.
const EQ2 = (() => { const s = 12 / Math.sin(rad(60)), B = [0, 0], C = [s, 0], A = [s / 2, 12], P = [s * 0.62, -1]; return { A, B, C, P, E: foot(P, A, B), F: foot(P, A, C), M: [P[0], 0], G: foot(B, A, C) }; })();
// Practice figures.
const KQ1 = (() => { const A = [0, 8], B = [-6, 0], C = [6, 0]; return { A, B, C, D: [0, 0], P: foot(B, A, C) }; })();
const KQ4 = (() => { const C = [0, 0], A = [0, 8], B = [6, 0]; return { A, B, C, P: lerp(A, B, 0.4) }; })();
const KQ9 = (() => { const B = [0, 0], C = [7, 0], A = [2, 4], d = (dirOf(B, A)) / 2; const P = foot(A, B, pol(1, d)); return { A, B, C, P }; })();
const KQ10 = (() => { const B = [0, 0], C = [8, 0], A = [4, 4 * Math.sqrt(3)], ap = 8 / 3, P = lerp(A, C, ap / 8), Q = [-ap, 0]; return { A, B, C, P, Q, D: meet(P, Q, A, B), E: foot(P, A, B) }; })();

const s2t05 = {
  id: 's2t05',
  title: 'Isosceles Triangles',
  beyond: 'Sec 2 enrichment',
  intro: 'An isosceles triangle has two equal sides and two equal base angles. When a question doesn\'t say <b>which</b> sides are equal, there can be more than one answer: check every case, and keep only the ones that make a real triangle. Equal areas also give a neat fact about distances to the equal sides.',
  skills: ['More than one answer: check every case', 'Distances to the sides by equal areas'],
  hook: {
    kicker: 'Start here',
    title: 'Two frames, both right?',
    story: 'For the Art Club\'s Racial Harmony Day display, each member bends <b>28 cm</b> of wire into an isosceles triangle frame, and the brief says <b>one side must be 1.5 times another</b>. Chloe and Arjun hold up their frames. They look quite different.',
    talk: [
      { who: 'arjun', mood: 'think', text: 'My equal sides are 10.5 cm. Chloe, one of us has measured wrong.' },
      { who: 'chloe', mood: 'think', text: 'Mine are 8 cm, and I checked twice. Maybe the brief allows both?' },
      { who: 'aisyah', mood: 'happy', text: 'The brief doesn\'t say which side is 1.5 times which. Let\'s count the possibilities.' },
    ],
    try: {
      ask: 'How many <b>different</b> frames fit the brief?',
      template: '{0} frames', blanks: [{ answer: 2 }],
      nudge: v => { const n = num(v[0]); if (!(n >= 0)) return 'Type a number of frames.'; if (n < 2) return 'Either the base is 1.5 times a leg, or a leg is 1.5 times the base. Try both: does each one give a real triangle?'; return 'There are only two ways to say which side is 1.5 times which. Do both give real triangles?'; },
    },
    explorer: {
      title: 'Bend the wire',
      intro: 'Slide the length of each equal side. The base is what is left of the 28 cm.',
      slider: { min: 5, max: 14, step: 0.5, value: 9, label: 'Equal sides', unit: 'cm' },
      view: L => { const b = 28 - 2 * L, ok = b > 0 && b < 2 * L; return { svg: frame(L), readout: ok ? `Legs ${L} cm, base ${r2(b)} cm. Base ÷ leg = <b>${r2(b / L)}</b>, leg ÷ base = <b>${r2(L / b)}</b>` : '<b>No triangle</b> with these legs.', note: L === 8 ? 'Chloe\'s frame: the base (12 cm) is 1.5 times a leg (8 cm).' : L === 10.5 ? 'Arjun\'s frame: a leg (10.5 cm) is 1.5 times the base (7 cm).' : L <= 7 ? 'With legs of 7 cm or less, the base is too long to close the frame.' : '' }; },
    },
    after: 'Call a leg <i>x</i>. <b>Case 1:</b> the base is 1.5<i>x</i>, so 3.5<i>x</i> = 28, <i>x</i> = 8 and the sides are 8, 8, 12. <b>Case 2:</b> a leg is 1.5 times the base <i>y</i>, so 4<i>y</i> = 28, <i>y</i> = 7 and the sides are 10.5, 10.5, 7. Both pass the side rule, so both frames are right.',
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'List every possible length of the equal sides.', template: '{0} cm', blanks: [{ kind: 'set', answer: [8, 10.5] }],
      hint: 'Type both answers, separated by "or" or a comma.', solution: ['<b>8 cm or 10.5 cm</b>: one for each case.'] },
    wrap: [
      { who: 'arjun', mood: 'happy', text: 'Sorry, Chloe. I should have checked the brief before saying you were wrong.' },
      { who: 'chloe', mood: 'happy', text: 'No worries! Let\'s hang them side by side and label them "Same brief, two answers".' },
      { who: 'leo', mood: 'teach', text: 'When a question doesn\'t say which sides or angles are equal, split it into cases, then check each case makes a real triangle.' },
    ],
  },
  types: [
    {
      title: 'More than one answer: check every case', icon: '🔀', idea: 'Split into cases, then check',
      master: {
        prompt: 'In △ABC, AB = AC and ∠B = 30°. D is on BC (not at B or C). ∠ADE = 30°, with E on side AB. △ADE is isosceles. Find every possible value of ∠CAD.',
        art: () => geo({ P: caseFig(30), segs: 'AB AC BC AD DE', scale: 48, maxw: 420, lab: { D: 's', E: 'nw' }, arcs: [{ at: 'B', from: 'C', to: 'A', text: '30°', r: 26 }], label: 'Wide isosceles triangle ABC with D on BC and E on AB; segments AD and DE' }),
        try: { template: '∠CAD = {0}°', blanks: [{ kind: 'set', answer: [45, 90] }], hint: '∠BAC = 120°. Let ∠BAD = <i>x</i>. Which two angles of △ADE could be equal?' },
        steps: [
          { why: 'Angles of △ABC.', text: '∠BAC = 180° − 30° − 30° = 120°. Let ∠BAD = <i>x</i>. In △ADE: ∠ADE = 30°, ∠DAE = <i>x</i>, ∠AED = 150° − <i>x</i>.' },
          { why: 'Case 1: ∠DAE = ∠ADE.', text: '<i>x</i> = 30°, so ∠CAD = 120° − 30° = <b>90°</b>.' },
          { why: 'Case 2: ∠DAE = ∠AED.', text: '<i>x</i> = 150° − <i>x</i>, so <i>x</i> = 75° and ∠CAD = <b>45°</b>.' },
          { why: 'Case 3: ∠ADE = ∠AED.', text: '150° − <i>x</i> = 30° gives <i>x</i> = 120°: then D would be C. Rejected.' },
        ],
        tip: 'For "which sides are equal" problems, list all three pairings. Then check each answer: does it make a real triangle, and does the point land where the question allows?',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'Equilateral △ABC has side 4. D is on the ray AC with CD = 2, and E is on BC extended beyond C, with DB = DE. Find every possible length of BE.', template: 'BE = {0}', blanks: [{ kind: 'set', answer: [6, 10] }],
          hint: 'D can be between A and C, or beyond C. Drop a perpendicular from D to BE: it bisects BE.', solution: ['D between A and C: AD = 2, so D is the midpoint of AC and ∠DBC = 30°. Then ∠E = 30° and ∠CDE = 60° − 30° = 30°, so CE = CD = 2 and BE = <b>6</b>.', 'D beyond C: the foot H of the perpendicular from D to line BC has CH = ' + F(1, 2) + ' × 2 = 1 (∠DCH = 60°). DB = DE means H is the midpoint of BE: BE = 2BH = 2 × 5 = <b>10</b>.'] },
        { id: '1b', level: 3, type: 'blanks', prompt: 'In △ABC, ∠BAC = 90° and AB = AC. D is on BC and E is on AC with AE = AD. △ABD is isosceles. Find every possible value of ∠CDE.', template: '∠CDE = {0}°', blanks: [{ kind: 'set', answer: [22.5, 33.75] }],
          art: () => geo({ P: K1b, segs: 'AB AC BC AD DE', right: ['BAC'], scale: 34, maxw: 280, lab: { D: 's', E: 'ne' }, label: 'Right-angled isosceles triangle ABC with D on BC and E on AC, AD equal to AE' }),
          hint: 'Which two sides of △ABD can be equal? One pairing puts D at C.', solution: ['AB = AD would need ∠ADB = 45° = ∠B, so ∠BAD = 90° and D = C. Rejected.', 'DA = DB: ∠BAD = 45°, so D is the midpoint. ∠DAC = 45°, ∠ADE = 67.5°, ∠ADC = 90°, so ∠CDE = <b>22.5°</b>.', 'BA = BD: ∠BAD = ∠BDA = 67.5°, so ∠DAC = 22.5° and ∠ADE = 78.75°. ∠CDE = 112.5° − 78.75° = <b>33.75°</b>.', 'Both times ∠CDE = ' + F(1, 2) + '∠BAD: a neat pattern to remember.'] },
      ],
    },
    {
      title: 'Distances to the sides by equal areas', icon: '📏', idea: 'Two areas make one',
      master: {
        prompt: 'In △ABC, AB = AC = 10 cm, BC = 12 cm and the height AD = 8 cm. O is any point on BC. OE ⊥ AB at E and OF ⊥ AC at F. Find OE + OF.',
        art: () => geo({ P: tri2(4), segs: 'AB AC BC AO OE OF', right: ['OEA', 'OFA'], scale: 22, maxw: 280, lab: { O: 's', E: 'w', F: 'e' }, label: 'Isosceles triangle ABC with O on BC and perpendiculars OE to AB and OF to AC; AO joined' }),
        try: { template: 'OE + OF = {0} cm', blanks: [{ answer: 9.6 }], hint: 'Join AO. It splits △ABC into two triangles whose bases are AB and AC.' },
        steps: [
          { why: 'Area of △ABC.', text: F(1, 2) + ' × 12 × 8 = 48 cm².' },
          { why: 'Join AO: △ABO and △ACO make up △ABC.', text: F(1, 2) + ' × 10 × OE + ' + F(1, 2) + ' × 10 × OF = 48.' },
          { why: 'Take out the common factor.', text: '5(OE + OF) = 48, so OE + OF = <b>9.6 cm</b>.' },
          { why: 'This is the height from C to AB!', text: 'The sum is the same wherever O is on BC.' },
        ],
        tip: 'When the bases are equal, two areas add up to one. The same idea shows that from any point inside an equilateral triangle, the three distances to the sides add up to the height.',
      },
      explorer: {
        title: 'Slide O along BC',
        intro: 'Move O and watch the two distances. One grows while the other shrinks.',
        slider: { min: 0.5, max: 11.5, step: 0.5, value: 4, label: 'BO', unit: 'cm' },
        view: x => { const K = tri2(x), a = dist(K.O, K.E), b = dist(K.O, K.F); return { svg: geo({ P: K, segs: 'AB AC BC OE OF', right: ['OEA', 'OFA'], scale: 22, maxw: 280, lab: { O: 's', E: 'w', F: 'e' }, label: `O on BC, ${x} cm from B` }), readout: `OE = ${r2(a)} cm, OF = ${r2(b)} cm, OE + OF = <b>${r2(a + b)} cm</b>`, note: x === 6 ? 'At the midpoint the two distances are equal: 4.8 cm each.' : '' }; },
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: 'In △ABC, AB = AC = 8 and the area of △ABC is 24. O is any point on BC. What is the sum of the distances from O to AB and to AC?', options: ['6', '7.5', '9', '10'], answer: 0,
          hint: F(1, 2) + ' × 8 × (sum) = 24.', solution: ['4 × (sum) = 24, so the sum is <b>6</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'The Scouts mark out an equilateral triangle on the field for a game. Its height is 9 m. Kumar stands at a point P inside it and walks straight to each side in turn, coming back to P each time. How far is it from P to the three sides added together?', template: '{0} m', blanks: [{ answer: 9 }],
          hint: 'Split the triangle into three by joining P to the corners. All three have the same base.', solution: ['Let the side be <i>s</i> and the distances be <i>d</i>₁, <i>d</i>₂, <i>d</i>₃.', F(1, 2) + '<i>s d</i>₁ + ' + F(1, 2) + '<i>s d</i>₂ + ' + F(1, 2) + '<i>s d</i>₃ = ' + F(1, 2) + '<i>s</i> × 9.', 'So <i>d</i>₁ + <i>d</i>₂ + <i>d</i>₃ = <b>9 m</b>, wherever P is.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'P is a point just outside equilateral △ABC, below BC. PE ⊥ AB, PF ⊥ AC and PM ⊥ BC, with feet E, F and M. BG ⊥ AC at G. BG = 12 and PM = 1. Find PE + PF.', template: 'PE + PF = {0}', blanks: [{ answer: 13 }],
          art: () => geo({ P: EQ2, segs: 'AB AC BC PE PF PM BG', dash: 'PB PC', right: ['PEA', 'PFA', 'PMB', 'BGC'], scale: 16, maxw: 260, lab: { P: 's', M: 'ne', G: 'e', E: 'w', F: 'e' }, label: 'Equilateral triangle ABC with P just below BC; perpendiculars from P to the three sides and BG perpendicular to AC' }),
          hint: 'Area ABC = area PAB + area PAC − area PBC. All the bases are equal.', solution: ['With side <i>s</i>: ' + F(1, 2) + '<i>s</i> × 12 = ' + F(1, 2) + '<i>s</i> × PE + ' + F(1, 2) + '<i>s</i> × PF − ' + F(1, 2) + '<i>s</i> × 1.', 'So 12 = PE + PF − 1, and PE + PF = <b>13</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'In △ABC, AB = AC = 10, BC = 12 and AD ⊥ BC with AD = 8. P moves along AC. What is the smallest possible length of BP?', options: ['9.8', '9.6', '10', '10.2'], answer: 1,
      art: () => geo({ P: KQ1, segs: 'AB AC BC AD BP', right: ['ADB'], scale: 18, maxw: 220, lab: { D: 's', P: 'e' }, label: 'Isosceles triangle ABC with height AD and BP to a point P on AC' }),
      hint: 'BP is shortest when BP ⊥ AC. Use the area twice.', solution: ['Area = ' + F(1, 2) + ' × 12 × 8 = 48.', 'Also area = ' + F(1, 2) + ' × 10 × BP, so the shortest BP is <b>9.6</b>.'] },
    { id: 'b', level: 2, type: 'mcq', prompt: '∠ABC = 50° and D is a point on the bisector of ∠ABC. E is on side BC and △DBE is isosceles. What could ∠BDE be?', options: ['25° only', '130° only', '25°, 77.5° or 130°', '50° or 130°'], answer: 2,
      hint: '∠DBE = 25°. Which two sides of △DBE could be equal?', solution: ['DB = DE: ∠DEB = 25°, so ∠BDE = 130°.', 'BD = BE: ∠BDE = (180° − 25°) ÷ 2 = 77.5°.', 'ED = EB: ∠BDE = ∠DBE = 25°.', 'So <b>25°, 77.5° or 130°</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'In △ABC, AB = AC. The median BD to side AC splits the perimeter into two parts of 15 cm and 12 cm. Find every possible length of AB.', template: 'AB = {0} cm', blanks: [{ kind: 'set', answer: [10, 8] }],
      art: () => { const A = [3, 7], B = [0, 0], C = [6, 0]; return geo({ P: { A, B, C, D: mid(A, C) }, segs: 'AB AC BC BD', ticks: [['AD', 1], ['DC', 1]], scale: 24, maxw: 200, lab: { D: 'e' }, label: 'Isosceles triangle ABC with the median BD to AC' }); },
      hint: 'One part is AB + AD = ' + F(3, 2) + 'AB. Is that part 15 or 12? Check each answer with the side rule.', solution: ['If ' + F(3, 2) + 'AB = 15: AB = 10, and BC = 12 − 5 = 7. Sides 10, 10, 7 ✓', 'If ' + F(3, 2) + 'AB = 12: AB = 8, and BC = 15 − 4 = 11. Sides 8, 8, 11 ✓', 'So AB = <b>10 cm or 8 cm</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In △ABC, ∠ACB = 90°, AB = 10 cm, AC = 8 cm and BC = 6 cm. P starts at A and moves along AB towards B at 2 cm/s. After how many seconds is △ACP isosceles? Give every answer.', template: '{0} s', blanks: [{ kind: 'set', answer: [4, 2.5] }],
      art: () => geo({ P: KQ4, segs: 'AB BC CA CP', right: ['ACB'], scale: 22, maxw: 200, lab: { P: 'ne', C: 'sw' }, label: 'Right angle at C with A above C and B to the right; P on AB; CP joined' }),
      hint: 'Three cases: AP = AC, PA = PC, or CA = CP. Does P stay on AB in each?', solution: ['AP = AC = 8: <i>t</i> = 4.', 'PA = PC: P is the midpoint of the hypotenuse (it is equally far from all three corners), so AP = 5 and <i>t</i> = 2.5.', 'CA = CP: AP would be 12.8 cm, longer than AB. Rejected.', 'So <b>4 s or 2.5 s</b>.'] },
    { id: 'e', level: 3, type: 'blanks', prompt: 'In △ABC, ∠C = 90° and CA = CB. A line <i>l</i> through C is parallel to AB. F is a point on <i>l</i> with BF = AB. Find every possible value of ∠BAF.', template: '∠BAF = {0}°', blanks: [{ kind: 'set', answer: [15, 75] }],
      hint: 'Let the distance between <i>l</i> and AB be <i>h</i>. Then AB = 2<i>h</i>, so the distance from F to AB is half of BF.', solution: ['The height of F above AB is ' + F(1, 2) + 'AB = ' + F(1, 2) + 'BF, so ∠ABF = 30° or 150° (F on either side of C).', 'BA = BF, so ∠BAF = (180° − 30°) ÷ 2 = <b>75°</b> or (180° − 150°) ÷ 2 = <b>15°</b>.'] },
    { id: 'f', level: 3, type: 'blanks', prompt: 'The area of △ABC is 2 cm². BP bisects ∠ABC, and AP ⊥ BP at P. Find the area of △PBC.', template: '{0} cm²', blanks: [{ answer: 1 }],
      art: () => geo({ P: KQ9, segs: 'AB BC CA BP AP CP', right: ['APB'], scale: 34, maxw: 240, lab: { P: 's' }, label: 'Triangle ABC with P inside; BP bisects angle B and AP is perpendicular to BP' }),
      hint: 'Extend AP to meet line BC at Q. What can you say about △ABP and △QBP, and about the heights of A and P above BC?', solution: ['Extend AP to meet line BC at Q (Q may land beyond C). △ABP ≌ △QBP (ASA: equal angles at B, BP common, right angles at P), so AP = PQ.', 'Q is on line BC and P is the midpoint of AQ, so the height of P above BC is half the height of A above BC.', '△PBC and △ABC share the base BC, so area △PBC = ' + F(1, 2) + ' area △ABC = <b>1 cm²</b>.'] },
    { id: 'w1', level: 1, think: 'check', type: 'blanks', prompt: 'Jun bends 20 cm of wire into an isosceles triangle with one side 4 cm. He says, "The two equal sides are 4 cm and the base is 12 cm." Does his frame close? Find the length of the equal sides of the frame that really works.', template: '{0} cm', blanks: [{ answer: 8 }],
      hint: 'Test 4 + 4 against 12 first.', solution: ['4 + 4 = 8 is less than 12, so Jun\'s frame cannot close.', 'So the 4 cm side is the base, and each equal side is (20 − 4) ÷ 2 = <b>8 cm</b>. Check: 8 + 4 &gt; 8 ✓'] },
    { id: 'w2', level: 2, think: 'create', type: 'proof', prompt: 'Invent your own: design three different isosceles triangles, each with a perimeter of 12 cm, and give their sides. Then explain which lengths the two equal sides can have, and which they cannot.',
      hint: 'Call each equal side <i>x</i>. The base is 12 − 2<i>x</i>. What must be true about the base?', solution: ['Examples: 4, 4, 4; 5, 5, 2; 3.5, 3.5, 5.', 'The base 12 − 2<i>x</i> must be positive, so <i>x</i> &lt; 6.', 'The two equal sides must be longer than the base: 2<i>x</i> &gt; 12 − 2<i>x</i>, so <i>x</i> &gt; 3.', 'So the equal sides can be any length with <b>3 &lt; <i>x</i> &lt; 6</b>.'],
      checklist: ['My three triangles each have perimeter 12 cm and two equal sides.', 'I checked each one with the side rule.', 'I explained why the equal sides must be between 3 cm and 6 cm.'] },
    { id: 'g', level: 2, exam: true, type: 'blanks', prompt: 'In △ABC, ∠A = 80°. D is on the ray AB with AD = AC, and ∠BCD = 10°. Find every possible value of ∠ABC.', template: '∠ABC = {0}°', blanks: [{ kind: 'set', answer: [40, 60] }],
      hint: '∠ACD = ∠ADC = 50°. D can be beyond B or between A and B.', solution: ['AD = AC, so ∠ACD = ∠ADC = 50°.', 'D beyond B: ∠ACB = 50° − 10° = 40°, so ∠ABC = 60°.', 'D between A and B: ∠ACB = 50° + 10° = 60°, so ∠ABC = 40°.', 'So <b>40° or 60°</b>.'] },
    { id: 'h', level: 3, exam: true, type: 'blanks', prompt: '△ABC is equilateral with side 8. P is on AC, and Q is on CB extended beyond B, with AP = BQ. PQ meets AB at D, and PE ⊥ AB at E. When ∠BQD = 30°, find AP.', template: 'AP = {0}', blanks: [{ answer: '8/3' }],
      art: () => geo({ P: KQ10, segs: 'AB AC QC PQ PE', right: ['PEA'], scale: 26, maxw: 300, lab: { Q: 'sw', D: 'w', E: 'w', P: 'e' }, label: 'Equilateral triangle ABC with CB extended to Q; P on AC; PQ crosses AB at D; PE perpendicular to AB' }),
      hint: 'In △PQC, ∠Q = 30° and ∠C = 60°. What is ∠QPC?', solution: ['∠QPC = 180° − 30° − 60° = 90°, so PC = ' + F(1, 2) + 'QC.', '8 − AP = ' + F(1, 2) + '(8 + AP), so 16 − 2AP = 8 + AP and AP = <b>' + F(8, 3) + '</b>.'] },
    { id: 'i', level: 3, exam: true, type: 'proof', prompt: 'In the same figure (AP = BQ, any position), prove that the distance from Q to line AB equals PE.',
      hint: 'Drop QH ⊥ AB extended. Compare △QBH with △PAE.', solution: ['Drop QH ⊥ line AB, with H on AB extended beyond B.', '∠QBH = ∠ABC = 60° (vertically opposite angles at B), and ∠A = 60°.', '△QBH ≌ △PAE (AAS: ∠QHB = ∠PEA = 90°, ∠QBH = ∠PAE, QB = PA).', 'So QH = PE.'],
      checklist: ['I said exactly how the helper point H was made.', 'I gave a reason for each pair of equal angles.', 'I named the congruence test and concluded QH = PE.'] },
  ],
  adult: '<b>Syllabus link.</b> Isosceles and equilateral triangles are Sec 1 geometry; case analysis and equal-area arguments are Sec 2 enrichment.<br><b>Common mistakes.</b> Giving one answer when there are two; not checking the side rule; forgetting that a point must stay on the segment named in the question.<br><b>How this page works.</b> The opening puzzle (two wire frames that both fit one brief) shows why there can be two answers; the explorer bends the wire. A second explorer slides a point along the base to show a sum of distances that never changes. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (checking whether a frame can close at all) and inventive thinking (designing triangles with a given perimeter and finding the rule behind them).',
};

export default { s2t05 };
