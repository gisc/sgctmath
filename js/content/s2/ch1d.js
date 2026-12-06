// S2 Chapter 1 · Triangles — three method pages (angle-bisector models, two congruence models, helper lines). Original content, Singapore context.
import { frac, parseNum } from '../../format.js';
import { geo, lerp, mid, meet, foot, INK } from './draw.js';

const F = (a, b) => frac(a, b);
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const rad = d => d * Math.PI / 180;
const pol = (r, d, o = [0, 0]) => [o[0] + r * Math.cos(rad(d)), o[1] + r * Math.sin(rad(d))];
const ray = (O, d) => pol(1, d, O);
const r1 = v => Math.round(v * 10) / 10;
function angAt(P, Q, R) { let a = Math.abs(Math.atan2(P[1] - Q[1], P[0] - Q[0]) - Math.atan2(R[1] - Q[1], R[0] - Q[0])) * 180 / Math.PI % 360; return a > 180 ? 360 - a : a; }
// A thin straight line through two points, extended both ways (for extended sides).
const longLine = (px, P, Q, t0 = -0.25, t1 = 1.25, col = '#a0a8b8') => { const [x1, y1] = px(lerp(P, Q, t0)), [x2, y2] = px(lerp(P, Q, t1)); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="1.6"/>`; };

// ---------- s2M1 figures: triangle with base BC = 6 and base angles b, c ----------
function triBC(b, c) { const B = [0, 0], C = [6, 0]; return { A: meet(B, ray(B, b), C, ray(C, 180 - c)), B, C }; }
const inin = (b, c) => { const { A, B, C } = triBC(b, c); return { A, B, C, P: meet(B, ray(B, b / 2), C, ray(C, 180 - c / 2)) }; };
const exex = (b, c) => { const { A, B, C } = triBC(b, c); return { A, B, C, P: meet(B, ray(B, (b - 180) / 2), C, ray(C, 270 - c / 2)) }; };
const inex = (b, c) => { const { A, B, C } = triBC(b, c); return { A, B, C, D: meet(B, ray(B, b / 2), C, ray(C, (180 - c) / 2)) }; };
// Explorer: all three points for one triangle.
function bisPic(a) {
  const b = 0.56 * (180 - a), c = 0.44 * (180 - a), T1 = inin(b, c), T2 = exex(b, c), T3 = inex(b, c);
  const P = { A: T1.A, B: T1.B, C: T1.C, I: T1.P, X: T2.P, D: T3.D };
  const extra = px => longLine(px, P.B, P.C, -0.3, 1.0 + 0.9 * (P.D[0] - 6) / 6 + 0.2) + longLine(px, P.A, P.B, 0, 1.6) + longLine(px, P.A, P.C, 0, 1.6);
  return geo({ P, segs: 'AB BC CA', dash: 'BD BI CI CD BX CX', extra, scale: 28, maxw: 460, lab: { I: 'e', X: 's', D: 'e' },
    arcs: [{ at: 'A', from: 'B', to: 'C', text: `${a}°`, r: 22 }],
    label: `Triangle ABC with ∠A = ${a}°; I where the two inside bisectors meet, X where the two outside bisectors meet, D where the inside bisector at B meets the outside bisector at C` });
}
// Type 1 master (A = 64) and Type 2/3 masters.
const M1a = inin(64, 52), M1b = exex(70, 62), M1c = inex(66, 42);
// 1c: DE through O parallel to BC.
const M1p = (() => { const T = inin(70, 50), y = T.P[1], D = meet(T.A, T.B, [0, y], [1, y]), E = meet(T.A, T.C, [0, y], [1, y]); return { A: T.A, B: T.B, C: T.C, O: T.P, D, E }; })();
// 2b: quadrilateral ABCD with ∠B = 75°, ∠C = 65°, ∠A = 115°, ∠D = 105°.
const Q2 = (() => { const B = [0, 0], C = [6, 0], A = pol(3, 75), D = meet(A, ray(A, 10), C, ray(C, 115)); const P = meet(B, ray(B, (75 - 180) / 2), C, ray(C, 57.5)); return { A, B, C, D, P }; })();
// 3b: chain D, D₂ with ∠A = 96 (b = 50, c = 34).
const chain = (() => {
  const b = 50, c = 34, { A, B, C } = triBC(b, c), D = meet(B, ray(B, b / 2), C, ray(C, (180 - c) / 2));
  // In △DBC: ∠DBC = b/2; exterior angle at C (between CE and CD) = (180 − c)/2; its bisector has direction (180 − c)/4.
  const D2 = meet(B, ray(B, b / 4), C, ray(C, (180 - c) / 4));
  return { A, B, C, D, 'D₂': D2 };
})();
const s2M1 = {
  id: 's2M1',
  title: 'Method: Angle-Bisector Models',
  intro: 'Two angle bisectors in a triangle always meet at an angle you can predict from ∠A alone. Learn the three models (inside–inside, outside–outside, inside–outside) and you can skip pages of angle chasing.',
  skills: ['Two inside bisectors', 'Two outside bisectors', 'One inside, one outside'],
  beyond: 'Sec 2 enrichment',
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>What are the bisector models?</b> In △ABC, bisect two of the angles at B and C, either the inside (interior) angles or the outside (exterior) angles, and let the bisectors meet. The angle where they meet depends only on ∠A:<br>• two inside bisectors: <b>90° + ' + F(1, 2) + '∠A</b><br>• two outside bisectors: <b>90° − ' + F(1, 2) + '∠A</b><br>• inside at B, outside at C: <b>' + F(1, 2) + '∠A</b><br>Each one comes from the angle sum of a triangle, or the exterior angle of a triangle. Learn to derive them, not just to quote them.' },
  types: [
    {
      label: 'Model 1', title: 'Two inside bisectors', icon: '🎯', idea: '90° + half of ∠A',
      master: {
        prompt: 'In △ABC, ∠A = 64°. The bisectors of ∠B and ∠C meet at P. Find ∠BPC.',
        art: () => geo({ P: M1a, segs: 'AB BC CA', dash: 'BP CP', scale: 34, maxw: 300, lab: { P: 'n' }, arcs: [{ at: 'A', from: 'B', to: 'C', text: '64°', r: 22 }], label: 'Triangle ABC with the bisectors of angles B and C meeting at P inside' }),
        try: { template: '∠BPC = {0}°', blanks: [{ answer: 122 }], hint: 'You don\'t know ∠B or ∠C on their own, but you know ∠B + ∠C. What about half of each?' },
        steps: [
          { why: 'Angle sum of △ABC.', text: '∠B + ∠C = 180° − 64° = 116°.' },
          { why: 'P takes half of each.', text: '∠PBC + ∠PCB = ' + F(1, 2) + ' × 116° = 58°.' },
          { why: 'Angle sum of △PBC.', text: '∠BPC = 180° − 58° = <b>122°</b>.' },
          { why: 'The same steps with any ∠A:', text: '∠BPC = 180° − ' + F(1, 2) + '(180° − ∠A) = <b>90° + ' + F(1, 2) + '∠A</b>.' },
        ],
        tip: 'The answer is always more than 90°. If you get an acute angle for two inside bisectors, check your working.',
      },
      explorer: {
        title: 'Change ∠A',
        intro: 'I is where the two inside bisectors meet, X where the two outside bisectors meet, and D where the inside bisector at B meets the outside bisector at C. Slide ∠A and watch all three angles.',
        slider: { min: 40, max: 110, step: 2, value: 64, label: '∠A', unit: '°' },
        view: a => {
          const b = 0.56 * (180 - a), c = 0.44 * (180 - a), T1 = inin(b, c), T2 = exex(b, c), T3 = inex(b, c);
          const v1 = r1(angAt(T1.B, T1.P, T1.C)), v2 = r1(angAt(T2.B, T2.P, T2.C)), v3 = r1(angAt(T3.B, T3.D, T3.C));
          return { svg: bisPic(a), readout: `∠BIC = <b>${v1}°</b> = 90° + ${a / 2}°<br>∠BXC = <b>${v2}°</b> = 90° − ${a / 2}°<br>∠BDC = <b>${v3}°</b> = ${F(1, 2)} × ${a}°`, note: 'The shape of the triangle changes, but the three angles depend only on ∠A. Notice that ∠BIC + ∠BXC is always 180°.' };
        },
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'The bisectors of ∠B and ∠C of △ABC meet at O, and ∠BOC = 125°. Find ∠A.', template: '∠A = {0}°', blanks: [{ answer: 70 }],
          hint: '125° = 90° + ' + F(1, 2) + '∠A.', solution: [F(1, 2) + '∠A = 125° − 90° = 35°, so ∠A = <b>70°</b>.'] },
        { id: '1b', level: 1, type: 'blanks', prompt: 'In △ABC, ∠C = 90°. The bisectors of ∠A and ∠B meet at O. Find ∠AOB.', template: '∠AOB = {0}°', blanks: [{ answer: 135 }],
          hint: 'The same model, with the right angle in place of ∠A.', solution: ['∠AOB = 90° + ' + F(1, 2) + ' × 90° = <b>135°</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'In △ABC, AB = 10 cm and AC = 12 cm. The bisectors of ∠B and ∠C meet at O. The line through O parallel to BC meets AB at D and AC at E. Find the perimeter of △ADE.', template: '{0} cm', blanks: [{ answer: 22 }],
          art: () => geo({ P: M1p, segs: 'AB BC CA DE', dash: 'BO CO', scale: 34, maxw: 300, lab: { O: 's', D: 'w', E: 'e' }, label: 'Triangle ABC with the bisectors of B and C meeting at O, and DE through O parallel to BC' }),
          hint: '∠DBO = ∠OBC (bisector) and ∠OBC = ∠DOB (alternate angles). What kind of triangle is △DBO?', solution: ['∠DBO = ∠OBC = ∠DOB, so △DBO is isosceles: DO = DB. In the same way EO = EC.', 'Perimeter of △ADE = AD + DO + OE + EA = (AD + DB) + (EC + EA) = AB + AC.', '= 10 + 12 = <b>22 cm</b>.'] },
      ],
    },
    {
      label: 'Model 2', title: 'Two outside bisectors', icon: '↔', idea: '90° − half of ∠A',
      master: {
        prompt: 'In △ABC, ∠A = 48°. The sides AB and AC are extended beyond B and C. The bisectors of the two outside angles at B and C meet at P. Find ∠BPC.',
        art: () => geo({ P: M1b, segs: 'AB BC CA', dash: 'BP CP', extra: px => longLine(px, M1b.A, M1b.B, 1, 1.45) + longLine(px, M1b.A, M1b.C, 1, 1.45), scale: 30, maxw: 280, lab: { P: 's' }, arcs: [{ at: 'A', from: 'B', to: 'C', text: '48°', r: 22 }], label: 'Triangle ABC with AB and AC extended; the bisectors of the outside angles at B and C meet at P below BC' }),
        try: { template: '∠BPC = {0}°', blanks: [{ answer: 66 }], hint: 'The outside angle at B is 180° − ∠B. P takes half of it.' },
        steps: [
          { why: 'The outside angles at B and C.', text: '(180° − ∠B) + (180° − ∠C) = 360° − (∠B + ∠C) = 360° − 132° = 228°.' },
          { why: 'P takes half of each.', text: '∠PBC + ∠PCB = ' + F(1, 2) + ' × 228° = 114°.' },
          { why: 'Angle sum of △PBC.', text: '∠BPC = 180° − 114° = <b>66°</b>.' },
          { why: 'With any ∠A:', text: '∠BPC = <b>90° − ' + F(1, 2) + '∠A</b>.' },
        ],
        tip: 'Models 1 and 2 add up to 180°: the inside bisector and the outside bisector at the same corner are always at right angles.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'The bisectors of the outside angles at B and C of △ABC meet at P, and ∠BPC = 55°. Find ∠A.', template: '∠A = {0}°', blanks: [{ answer: 70 }],
          hint: '55° = 90° − ' + F(1, 2) + '∠A.', solution: [F(1, 2) + '∠A = 90° − 55° = 35°, so ∠A = <b>70°</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'In quadrilateral ABCD, ∠A = 115° and ∠D = 105°. The sides AB and DC are extended beyond B and C. The bisectors of the outside angles at B and C meet at P. Find ∠BPC.', template: '∠BPC = {0}°', blanks: [{ answer: 70 }],
          art: () => geo({ P: Q2, segs: 'AB BC CD DA', dash: 'BP CP', extra: px => longLine(px, Q2.A, Q2.B, 1, 1.55) + longLine(px, Q2.D, Q2.C, 1, 1.5), scale: 28, maxw: 260, lab: { P: 's' }, label: 'Quadrilateral ABCD with AB and DC extended beyond B and C; the bisectors of the outside angles at B and C meet at P' }),
          hint: 'First find ∠B + ∠C from the angle sum of a quadrilateral.', solution: ['∠B + ∠C = 360° − 115° − 105° = 140°.', 'The outside angles at B and C add up to 360° − 140° = 220°; half of that is 110°.', '∠BPC = 180° − 110° = <b>70°</b>, which is ' + F(1, 2) + '(∠B + ∠C).'] },
      ],
    },
    {
      label: 'Model 3', title: 'One inside, one outside', icon: '📐', idea: 'Exactly half of ∠A',
      master: {
        prompt: 'In △ABC, BC is extended to E. The bisector of ∠ABC meets the bisector of ∠ACE at D, and ∠D = 36°. Find ∠A.',
        art: () => geo({ P: { ...M1c, E: [8.5, 0] }, segs: 'AB BC CA CE', dash: 'BD CD', scale: 28, maxw: 300, lab: { D: 'ne', E: 's' }, label: 'Triangle ABC with BC extended to E; the bisector of angle ABC meets the bisector of angle ACE at D' }),
        try: { template: '∠A = {0}°', blanks: [{ answer: 72 }], hint: 'Use the exterior angle of a triangle twice: once in △ABC at C, once in △DBC at C.' },
        steps: [
          { why: 'Exterior angle of △ABC at C.', text: '∠ACE = ∠A + ∠ABC.' },
          { why: 'Exterior angle of △DBC at C.', text: '∠DCE = ∠D + ∠DBC.' },
          { why: '∠DCE and ∠DBC are halves of ∠ACE and ∠ABC.', text: F(1, 2) + '(∠A + ∠ABC) = ∠D + ' + F(1, 2) + '∠ABC, so ∠D = ' + F(1, 2) + '∠A.' },
          { why: 'So:', text: '∠A = 2 × 36° = <b>72°</b>.' },
        ],
        tip: 'Two exterior-angle equations, then subtract. You never need ∠B or ∠C on its own.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'In △ABC, ∠ABC = 70° and ∠ACB = 60°. BC is extended to E, and the bisectors of ∠ABC and ∠ACE meet at D. Find ∠D.', template: '∠D = {0}°', blanks: [{ answer: 25 }],
          hint: 'Find ∠A first.', solution: ['∠A = 180° − 70° − 60° = 50°.', '∠D = ' + F(1, 2) + ' × 50° = <b>25°</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'In △ABC, ∠A = 96°. BC is extended to E. The bisectors of ∠ABC and ∠ACE meet at D. Then the bisectors of ∠DBC and ∠DCE meet at D₂. Find ∠D₂.', template: '∠D₂ = {0}°', blanks: [{ answer: 24 }],
          art: () => geo({ P: { ...chain, E: [11, 0] }, segs: 'AB BC CA CE', dash: 'BD CD BD₂ CD₂', scale: 34, maxw: 420, lab: { D: 'n', 'D₂': 'ne', E: 's' }, label: 'Triangle ABC with BC extended to E; D from the first pair of bisectors and D₂ from the second pair' }),
          hint: 'Use the model on △ABC, then again on △DBC.', solution: ['In △ABC: ∠D = ' + F(1, 2) + ' × 96° = 48°.', 'Now △DBC with BC extended to E is the same picture, with ∠D in place of ∠A.', '∠D₂ = ' + F(1, 2) + ' × 48° = <b>24°</b>.'] },
        { id: '3c', level: 3, type: 'blanks', prompt: 'In quadrilateral ABCD, ∠A + ∠D = 230°. BC is extended to E. The bisector of ∠ABC meets the bisector of ∠DCE at P. Find ∠BPC.', template: '∠BPC = {0}°', blanks: [{ answer: 25 }],
          hint: '∠DCE is the outside angle at C, 180° − ∠BCD. Use the exterior angle of △PBC at C.', solution: ['∠B + ∠C = 360° − 230° = 130°.', 'Exterior angle of △PBC: ∠PCE = ∠BPC + ∠PBC, so ' + F(1, 2) + '(180° − ∠C) = ∠BPC + ' + F(1, 2) + '∠B.', '∠BPC = 90° − ' + F(1, 2) + '(∠B + ∠C) = 90° − 65° = <b>25°</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'In △ABC, ∠A = 60°. Each of ∠B and ∠C is cut into three equal parts. The two cutting lines nearest to BC meet at P. Find ∠BPC.', template: '∠BPC = {0}°', blanks: [{ answer: 140 }],
      hint: '∠PBC + ∠PCB is one third of ∠B + ∠C.', solution: ['∠B + ∠C = 120°, so ∠PBC + ∠PCB = 40°.', '∠BPC = 180° − 40° = <b>140°</b>.'] },
    { id: 'w1', level: 1, think: 'error', type: 'mcq', prompt: 'Mei Ling is told that ∠A = 40° and that the bisectors of the two <b>outside</b> angles at B and C meet at P. She writes "∠BPC = 90° + 20° = 110°". What is the right answer, and what went wrong?', options: ['70°: she used the inside–inside model. For outside bisectors it is 90° − ' + F(1, 2) + '∠A.', '110° is right.', '20°: it should be ' + F(1, 2) + '∠A.', '140°: it should be 180° − ∠A.'], answer: 0,
      hint: 'Is P inside or outside the triangle? An angle bigger than 90° at P would need a very flat △PBC.', solution: ['Two outside bisectors give 90° − ' + F(1, 2) + '∠A = 90° − 20° = <b>70°</b>.', 'Before using a model, check which bisectors you have: inside or outside.'] },
    { id: 'w2', level: 2, think: 'compare', type: 'mcq', prompt: 'Compare the three models for the same △ABC. Call the angles they give I (two inside), X (two outside) and D (inside at B, outside at C). Which statement is true for <b>every</b> triangle?', options: ['I + X = 180°', 'I = 2D', 'X = ∠A', 'I, X and D can never be equal to ∠A'], answer: 0,
      hint: 'Write each one in terms of ∠A, then test the statements. Try ∠A = 60°.', solution: ['I = 90° + ' + F(1, 2) + '∠A and X = 90° − ' + F(1, 2) + '∠A, so <b>I + X = 180°</b> always.', 'I = 2D only if 90° + ' + F(1, 2) + '∠A = ∠A, impossible. X = ∠A only when ∠A = 60°, so the last statement is false too.'] },
    { id: 'b', level: 3, exam: true, type: 'blanks', prompt: 'In △ABC, ∠A = 64°. The bisectors of ∠B and ∠C meet at P. BC is extended to E, and BP extended meets the bisector of ∠ACE at D. Find ∠PCD and ∠BDC.', template: '∠PCD = {0}°, ∠BDC = {1}°', blanks: [{ answer: 90, label: 'angle PCD' }, { answer: 32, label: 'angle BDC' }],
      art: () => { const T = inex(66, 50), I = inin(66, 50).P; return geo({ P: { ...T, P: I, E: [9, 0] }, segs: 'AB BC CA CE', dash: 'BD CP CD', right: ['PCD'], scale: 28, maxw: 300, lab: { P: 'n', D: 'ne', E: 's' }, label: 'Triangle ABC; P where the inside bisectors meet; BP extended meets the bisector of the outside angle ACE at D' }); },
      hint: 'CP bisects ∠ACB and CD bisects ∠ACE. Those two angles make a straight angle.', solution: ['∠PCD = ' + F(1, 2) + '∠ACB + ' + F(1, 2) + '∠ACE = ' + F(1, 2) + ' × 180° = <b>90°</b>.', '∠BDC = ' + F(1, 2) + '∠A = <b>32°</b> (Model 3).', 'Check: ∠BPC = 90° + 32° = 122°, and its outside angle ∠CPD = 58° = 90° − 32° ✓'] },
  ],
  adult: '<b>Syllabus link.</b> These results only use the angle sum and the exterior angle of a triangle (Sec 1), so they are good Sec 2 enrichment. The incentre and excentres behind them are not in the syllabus, and the page does not use those words.<br><b>Common mistakes.</b> Using the wrong model (check inside or outside first); quoting a formula without the two lines of working that justify it.<br><b>How this page works.</b> Each model starts with a try-first question, and an explorer shows all three angles change with ∠A only. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking: spotting a model used in the wrong place, and comparing the three models to find what is always true.',
};

// ---------- s2M2: K-shape (one line, three right angles) and hand in hand ----------
const K = { C: [0, 0], A: [-7, -3], D: [0, -3], E: [0, -7], B: [3, -7] };
const Kb = { C: [0, 0], A: [2, 5], D: [2, 0], E: [5, 0], B: [5, -2] };
const Kw = { C: [0, 0], A: [-3, 4], D: [-3, 0], E: [4, 0], B: [4, 3] };
function hand(th) { const A = [0, 0], B = pol(6, 270 - th / 2), C = pol(6, 270 + th / 2), D = pol(4, 160 - th / 2), E = pol(4, 160 + th / 2); return { A, B, C, D, E, F: meet(B, D, C, E) }; }
const EQ = (() => { const A = [1.5, 3.5], B = [0, 0], C = [6, 0]; const rot = (P, t) => { const c = Math.cos(rad(t)), s = Math.sin(rad(t)), x = P[0] - A[0], y = P[1] - A[1]; return [A[0] + c * x - s * y, A[1] + s * x + c * y]; }; const D = rot(B, -60), E = rot(C, 60); return { A, B, C, D, E, F: meet(B, E, C, D) }; })();
const SQ = (() => { const A = [1.5, 3], B = [0, 0], C = [5, 0]; const rot = (P, t) => { const c = Math.cos(rad(t)), s = Math.sin(rad(t)), x = P[0] - A[0], y = P[1] - A[1]; return [A[0] + c * x - s * y, A[1] + s * x + c * y]; }; const E = rot(B, -90), G = rot(C, 90); const D = [B[0] + E[0] - A[0], B[1] + E[1] - A[1]], Fp = [C[0] + G[0] - A[0], C[1] + G[1] - A[1]]; return { A, B, C, D, E, F: Fp, G }; })();

const s2M2 = {
  id: 's2M2',
  title: 'Method: Two Congruence Models',
  intro: 'Two pictures turn up again and again in congruence questions: three right angles along one line (the "K-shape"), and two triangles joined "hand in hand" at a shared corner. Spot them and you know which triangles to compare.',
  skills: ['One line, three right angles', 'Hand in hand'],
  beyond: 'Sec 3 topic',
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>Why learn models?</b> In a congruence question the hard part is choosing the two triangles. Two shapes are worth knowing by sight.<br>• <b>One line, three right angles</b> (a K-shape): a right angle sits on a line, with perpendiculars from its two arms to the line. The two side triangles are congruent (AAS).<br>• <b>Hand in hand</b>: two triangles share a corner A, with AB = AC, AD = AE and ∠BAC = ∠DAE. Then △ABD ≌ △ACE (SAS), as if one were turned onto the other about A.' },
  types: [
    {
      label: 'Model 1', title: 'One line, three right angles', icon: '📏', idea: 'Two side triangles match',
      master: {
        prompt: 'In △ABC, ∠ACB = 90° and AC = BC. A straight line through C has AD ⊥ line at D and BE ⊥ line at E, with D between C and E. AD = 7 cm and BE = 3 cm. Find DE.',
        art: () => geo({ P: K, segs: 'AC CB AD BE', extra: px => longLine(px, [0, 1], [0, -8], 0, 1), right: ['ACB', 'ADC', 'BEC'], lens: [['AD', '7', 12], ['BE', '3', -12]], scale: 26, maxw: 260, lab: { C: 'ne', D: 'ne', E: 'w' }, label: 'Vertical line through C; A to the left with AD perpendicular to the line; B to the right with BE perpendicular to the line; angle ACB is a right angle' }),
        try: { template: 'DE = {0} cm', blanks: [{ answer: 4 }], hint: 'Which side of △ACD matches which side of △CBE? Mark the equal angles first.' },
        steps: [
          { why: 'Two angles that each add to 90° with ∠ACD.', text: '∠CAD + ∠ACD = 90° (in △ACD) and ∠BCE + ∠ACD = 90° (the right angle at C on the line). So ∠CAD = ∠BCE.' },
          { why: 'Two angles and a matching side.', text: '∠ADC = ∠CEB = 90°, ∠CAD = ∠BCE, AC = CB. So △ACD ≌ △CBE (<b>AAS</b>).' },
          { why: 'Matching sides.', text: 'CE = AD = 7 cm and CD = BE = 3 cm.' },
          { why: 'D lies between C and E.', text: 'DE = CE − CD = 7 − 3 = <b>4 cm</b>.' },
        ],
        tip: 'The same picture shows up on a coordinate grid: turning a point a quarter turn about another point is a K-shape in disguise.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'A is (3, 0) and B is (0, 2). Point C is in the first quadrant, with ∠ABC = 90° and BA = BC. Find the coordinates of C.', template: 'C = {0}', blanks: [{ kind: 'pair', answer: [2, 5] }],
          hint: 'Drop perpendiculars from A and C to the <i>y</i>-axis. Going from B to A is 3 right and 2 down.', solution: ['From B to A: 3 right, 2 down.', 'Turning a quarter turn about B (the K-shape): from B to C is 2 right and 3 up.', 'C = (0 + 2, 2 + 3) = <b>(2, 5)</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: '∠ACB = 90° and AC = BC. A line through C has AD ⊥ line at D and BE ⊥ line at E, with D between C and E. BE = 2 cm and DE = 3 cm. Find AD.', template: 'AD = {0} cm', blanks: [{ answer: 5 }],
          art: () => geo({ P: Kb, segs: 'AC CB AD BE', extra: px => longLine(px, [-1, 0], [6, 0], 0, 1), right: ['ACB', 'ADC', 'BEC'], scale: 28, maxw: 240, lab: { C: 'sw', D: 'sw', E: 'ne' }, label: 'Horizontal line through C, D and E; A above with AD perpendicular to the line; B below with BE perpendicular to the line' }),
          hint: '△ACD ≌ △CBE again. Which length is CD?', solution: ['△ACD ≌ △CBE (AAS), so CD = BE = 2 cm and AD = CE.', 'CE = CD + DE = 2 + 3 = 5 cm.', 'AD = <b>5 cm</b>.'] },
      ],
    },
    {
      label: 'Model 2', title: 'Hand in hand', icon: '🤝', idea: 'Turn one triangle onto the other',
      master: {
        prompt: 'Equilateral triangles ABD and ACE are drawn on the outside of △ABC. BE and CD meet at F. CD = 9 cm. Find BE and ∠BFC.',
        art: () => geo({ P: EQ, segs: 'AB BC CA AD BD AE CE BE CD', fills: [['ABD', 'a'], ['ACE', 'b']], scale: 32, maxw: 280, lab: { F: 's', D: 'w', E: 'e' }, label: 'Triangle ABC with equilateral triangles ABD and ACE on the outside; BE and CD cross at F' }),
        try: { template: 'BE = {0} cm, ∠BFC = {1}°', blanks: [{ answer: 9, label: 'BE' }, { answer: 120, label: 'angle BFC' }], hint: 'Find two triangles that are the same shape turned 60° about A. Each one contains one of BE and CD.' },
        steps: [
          { why: 'The "hands": AD = AB and AC = AE.', text: '∠DAC = 60° + ∠BAC = ∠BAE.' },
          { why: 'Two sides and the angle between them.', text: '△ADC ≌ △ABE (<b>SAS</b>), so BE = DC = <b>9 cm</b>.' },
          { why: 'Matching angles: ∠ADC = ∠ABE. Let AB cross CD at O.', text: 'In △AOD and △FOB, ∠AOD = ∠FOB (vertically opposite) and ∠ADO = ∠FBO.' },
          { why: 'The third angles must be equal too.', text: '∠BFO = ∠DAO = 60°, so ∠BFC = 180° − 60° = <b>120°</b>.' },
        ],
        tip: 'In a hand-in-hand figure, the two "joining" segments (here BE and CD) are always equal, and they meet at the same angle as the turn (60° here).',
      },
      explorer: {
        title: 'Turn the hands',
        intro: 'AB = AC, AD = AE and ∠BAC = ∠DAE. Slide the angle at A. BD and CE meet at F.',
        slider: { min: 20, max: 90, step: 10, value: 50, label: '∠BAC', unit: '°' },
        view: t => { const H = hand(t); return { svg: geo({ P: H, segs: 'AB AC AD AE BD CE', fills: [['ABD', 'a'], ['ACE', 'b']], arcs: [{ at: 'A', from: 'B', to: 'C', text: `${t}°`, r: 22 }], scale: 26, maxw: 300, lab: { F: 'e' }, label: `Hand-in-hand figure with ∠BAC = ∠DAE = ${t}°; BD and CE meet at F` }), readout: `BD = CE ✓ &nbsp;·&nbsp; ∠BFC = <b>${r1(angAt(H.B, H.F, H.C))}°</b>`, note: 'However you turn it, BD = CE, and BD and CE meet at the same angle as ∠BAC.' }; },
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'AB = AC, AD = AE and ∠BAC = ∠DAE = 50°. BD and CE meet at F. Find ∠BFC.', template: '∠BFC = {0}°', blanks: [{ answer: 50 }],
          art: () => geo({ P: hand(50), segs: 'AB AC AD AE BD CE', scale: 26, maxw: 260, lab: { F: 'e' }, label: 'Hand-in-hand figure: triangles ABD and ACE share corner A; BD and CE meet at F' }),
          hint: '△ABD ≌ △ACE, so ∠ABD = ∠ACE. Look for an "8" shape where BD crosses AC.', solution: ['∠BAD = ∠CAE (each is 50° plus or minus the same piece) and AB = AC, AD = AE: △ABD ≌ △ACE (SAS).', 'So ∠ABD = ∠ACE. Let BD cross AC at O: ∠AOB = ∠FOC (vertically opposite).', 'The third angles match: ∠BFC = ∠BAC = <b>50°</b>.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'In the figure of the last question (∠BAC = ∠DAE = 50°, BD and CE meet at F), join AF. Find ∠AFC.', template: '∠AFC = {0}°', blanks: [{ answer: 65 }],
          art: () => geo({ P: hand(50), segs: 'AB AC AD AE BD CE', dash: 'AF', scale: 26, maxw: 260, lab: { F: 'e' }, label: 'Hand-in-hand figure with AF joined' }),
          hint: 'The heights from A in the congruent triangles ABD and ACE are equal. So A is the same distance from line BD as from line CE.', solution: ['△ABD ≌ △ACE, so their heights from A to BD and to CE are equal.', 'Then the two right-angled triangles made by these heights with AF are congruent (RHS), so FA bisects ∠DFC.', '∠DFC = 180° − ∠BFC = 130°, so ∠AFC = <b>65°</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 1, think: 'error', type: 'mcq', prompt: 'In the master K-shape, Wei Ming writes "AC = CB, ∠ADC = ∠CEB and ∠CAD = ∠BCE, so △ACD ≌ △CBE (SAS)". What should he fix?', options: ['The test is AAS: he has two angles and a side, not two sides and the angle between them.', 'Nothing: SAS is right.', 'The triangles are not congruent.', 'He should say ASA because AC is between the two angles.'], answer: 0,
      hint: 'Count: how many of his three facts are sides?', solution: ['One side and two angles: <b>AAS</b>. AC is opposite the right angle at D, not between the two angles he used, so it is not ASA either.'] },
    { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'In the school hall, Kumar holds a 5 m ladder steady at its foot C on the floor while Daniel checks two walls. Leaning on the left wall, the ladder\'s top A is 4 m up, and its foot is 3 m from that wall. Swung over to lean on the right wall, the ladder is at right angles to its first position. How far apart are the two walls?', template: '{0} m', blanks: [{ answer: 7 }],
      art: () => geo({ P: Kw, segs: 'CA CB AD BE', extra: px => longLine(px, [-4, 0], [5, 0], 0, 1, INK), right: ['ACB', 'ADC', 'BEC'], scale: 30, maxw: 260, lab: { C: 's', D: 'sw', E: 'se' }, label: 'Ladder CA leaning on the left wall AD and ladder CB on the right wall BE, at right angles at C' }),
      hint: 'This is a K-shape on the floor line. Which lengths match?', solution: ['△ADC ≌ △CEB (AAS: right angles at D and E, ∠CAD = ∠BCE, CA = BC = 5 m).', 'So CE = AD = 4 m, and the walls are DC + CE = 3 + 4 = <b>7 m</b> apart.', 'Measuring with a ladder only works safely with someone at the foot, which is why Kumar is there.'] },
    { id: 'a', level: 3, exam: true, type: 'blanks', prompt: 'Squares ABDE and ACFG are drawn on the outside of △ABC. BG = 10 cm. Find CE, and the angle between the lines BG and CE.', template: 'CE = {0} cm, angle = {1}°', blanks: [{ answer: 10, label: 'CE' }, { answer: 90, label: 'angle' }],
      art: () => geo({ P: SQ, segs: 'AB BC CA BD DE EA CF FG GA BG CE', fills: [['ABDE', 'a'], ['ACFG', 'b']], scale: 26, maxw: 300, lab: { E: 'n', G: 'n' }, label: 'Triangle ABC with squares ABDE and ACFG on the outside; BG and CE drawn' }),
      hint: 'Hand in hand with a 90° turn: AE = AB, AC = AG.', solution: ['∠EAC = 90° + ∠BAC = ∠BAG, AE = AB, AC = AG: △AEC ≌ △ABG (SAS).', 'So CE = BG = <b>10 cm</b>.', 'The turn about A is 90°, so CE and BG meet at <b>90°</b> (the same "8-shape" argument as the master).'] },
  ],
  adult: '<b>Syllabus link.</b> Congruent figures are Sec 2; the congruence tests used here are formally Sec 3, so this page runs ahead. Both models are standard tools in upper-secondary geometry.<br><b>Common mistakes.</b> Naming the wrong test (SAS for AAS); matching the wrong pair of sides in a K-shape; assuming a hand-in-hand figure without checking ∠BAC = ∠DAE.<br><b>How this page works.</b> Try-first masters, then an explorer that turns the hand-in-hand figure so pupils see BD = CE and the angle stay locked to ∠BAC. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (checking which congruence test a classmate\'s facts really give) and collaboration (two classmates sharing a measuring job safely, one holding and one measuring).',
};

// ---------- s2M3: doubling the median; cut the long, extend the short ----------
const MD = (() => { const A = [1.2, 4], B = [0, 0], C = [7, 0], D = mid(B, C), E = [2 * D[0] - A[0], 2 * D[1] - A[1]]; return { A, B, C, D, E }; })();
const MB = (() => { const A = [0, 0], C = [7, 0], E = [2, 0], Fp = pol(2, 60, E), B = pol(9, 60, E), D = mid(B, C); return { A, B, C, D, E, F: Fp }; })();
const MEF = (() => { const A = [2, 5], B = [0, 0], C = [6, 0], D = mid(B, C), E = lerp(A, B, 0.45), Fp = meet(A, C, D, [D[0] + (E[1] - D[1]), D[1] - (E[0] - D[0])]); return { A, B, C, D, E, F: Fp }; })();
const CL = (() => { const b = Math.acos(0.8) * 180 / Math.PI, B = [0, 0], A = pol(8, b), C = [7.8, 0], D = [4.8, 0], E = lerp(A, B, 5 / 8); return { A, B, C, D, E }; })();
const SQ2 = { A: [0, 6], B: [0, 0], C: [6, 0], D: [6, 6], E: [2, 0], F: [6, 3] };
const TZ = (() => { const be = 50, B = [0, 0], C = [8, 0], A = pol(3, 2 * be), D = pol(5, 2 * be, C), E = meet(B, ray(B, be), C, ray(C, 90 + be)); return { A, B, C, D, E }; })();

const s2M3 = {
  id: 's2M3',
  title: 'Method: Helper Lines for Congruence',
  intro: 'Sometimes the two triangles you need are not in the picture yet. Two helper-line tricks build them: <b>double the median</b>, and <b>cut the long side or extend the short one</b>.',
  skills: ['Double the median', 'Cut the long, extend the short'],
  beyond: 'Sec 3 topic',
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>When do I draw a helper line?</b> When a question links lengths that are far apart in the figure.<br>• A <b>midpoint</b> (a median) in the question: extend the median by its own length. The new triangle is a copy of a piece you already have, and it brings a far-away side next to the others.<br>• A sum like <b>AB = AC + CD</b>: either mark off AC along the long side AB and show the rest equals CD (cut the long), or extend AC by CD and show the result equals AB (extend the short).' },
  types: [
    {
      label: 'Trick 1', title: 'Double the median', icon: '✌', idea: 'Copy a piece across the midpoint',
      master: {
        prompt: 'In △ABC, AB = 5 cm and AC = 9 cm. AD is the median to BC (D is the midpoint of BC). Find the range of possible lengths of AD.',
        art: () => geo({ P: MD, segs: 'AB BC CA AD', dash: 'DE BE', ticks: [['BD', 1], ['DC', 1]], scale: 34, maxw: 280, lab: { D: 'se', E: 's' }, label: 'Triangle ABC with median AD; AD extended to E with DE = AD; BE joined (dashed)' }),
        try: { template: '{0} < AD < {1}', blanks: [{ answer: 2, label: 'lower' }, { answer: 7, label: 'upper' }], hint: 'AB, AC and AD are not sides of one triangle. Extend AD to E with DE = AD, and join BE.' },
        steps: [
          { why: 'The helper line.', text: 'Extend AD to E so that DE = AD, and join BE.' },
          { why: 'BD = DC, AD = ED, and the angles at D are vertically opposite.', text: '△ADC ≌ △EDB (<b>SAS</b>), so BE = AC = 9 cm.' },
          { why: 'Now AB, BE and AE = 2AD are the sides of one triangle, △ABE.', text: '9 − 5 &lt; 2AD &lt; 9 + 5, so 4 &lt; 2AD &lt; 14.' },
          { why: 'Halve.', text: '<b>2 &lt; AD &lt; 7</b>.' },
        ],
        tip: 'The median is always shorter than half the sum of the two sides next to it. Doubling it is the quickest way to see why.',
      },
      practice: [
        { id: '1a', level: 3, type: 'blanks', prompt: 'In △ABC, AD is the median to BC. A line from B crosses AD at F and meets AC at E, with AE = EF = 2 cm and BE = 9 cm. Find AC.', template: 'AC = {0} cm', blanks: [{ answer: 7 }],
          art: () => geo({ P: MB, segs: 'AB BC CA AD BE', ticks: [['AE', 1], ['EF', 1], ['BD', 2], ['DC', 2]], scale: 30, maxw: 260, lab: { E: 's', F: 'nw', D: 'e' }, label: 'Triangle ABC with median AD; BE crosses AD at F and meets AC at E' }),
          hint: 'Extend AD to G with DG = AD. Then BG = AC. Which triangle with BF and BG looks isosceles?', solution: ['Extend AD to G with DG = AD: △ADC ≌ △GDB (SAS), so BG = AC and ∠G = ∠CAD.', 'AE = EF, so ∠CAD = ∠EFA = ∠BFG (vertically opposite).', 'So ∠G = ∠BFG and △BFG is isosceles: BF = BG = AC.', 'AC = BF = BE − EF = 9 − 2 = <b>7 cm</b>.'] },
        { id: '1b', level: 2, type: 'mcq', prompt: 'D is the midpoint of side BC of △ABC. E is on AB and F is on AC, with ∠EDF = 90°. How does BE + CF compare with EF?', options: ['BE + CF &gt; EF', 'BE + CF = EF', 'BE + CF &lt; EF', 'It depends on the triangle'], answer: 0,
          art: () => geo({ P: MEF, segs: 'AB BC CA DE DF EF', right: ['EDF'], ticks: [['BD', 1], ['DC', 1]], scale: 34, maxw: 240, lab: { D: 's', E: 'w', F: 'e' }, label: 'Triangle ABC with D the midpoint of BC; E on AB and F on AC with angle EDF a right angle' }),
          hint: 'Extend ED to G with DG = ED. Then CG = BE, and FD is the perpendicular bisector of EG.', solution: ['Extend ED to G with DG = DE: △BDE ≌ △CDG (SAS), so CG = BE.', 'FD ⊥ EG and D is the midpoint of EG, so FG = FE.', 'In △CFG: CG + CF &gt; FG, so <b>BE + CF &gt; EF</b>.'] },
      ],
    },
    {
      label: 'Trick 2', title: 'Cut the long, extend the short', icon: '✂', idea: 'Prove a sum of lengths',
      master: {
        prompt: 'In △ABC, ∠ACB = 2∠B and AD bisects ∠BAC, with D on BC. AC = 5 cm and CD = 3 cm. Find AB.',
        art: () => geo({ P: CL, segs: 'AB BC CA AD', dash: 'DE', scale: 30, maxw: 300, lab: { D: 's', E: 'nw' }, label: 'Triangle ABC with the bisector AD of angle A; E on AB with AE = AC; DE dashed' }),
        try: { template: 'AB = {0} cm', blanks: [{ answer: 8 }], hint: 'Mark E on AB with AE = AC. Which triangle is then a copy of △ACD?' },
        steps: [
          { why: 'Cut the long side: mark E on AB with AE = AC = 5 cm.', text: 'AE = AC, ∠EAD = ∠CAD, AD common: △AED ≌ △ACD (<b>SAS</b>). So ED = CD = 3 cm and ∠AED = ∠C.' },
          { why: '∠AED is an exterior angle of △EBD.', text: '∠AED = ∠B + ∠EDB. Since ∠AED = ∠C = 2∠B, we get ∠EDB = ∠B.' },
          { why: 'Equal base angles.', text: '△EBD is isosceles: EB = ED = 3 cm.' },
          { why: 'Put the pieces together.', text: 'AB = AE + EB = AC + CD = 5 + 3 = <b>8 cm</b>.' },
        ],
        tip: 'You could also extend AC past C to F with CF = CD. Then show △AFD ≌ △ABD. Both routes work; choose the one where the equal angles appear sooner.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'ABCD is a square. E is on BC and F is on CD, with ∠EAF = 45°. BE = 2 cm and DF = 3 cm. Find EF.', template: 'EF = {0} cm', blanks: [{ answer: 5 }],
          art: () => geo({ P: SQ2, segs: 'AB BC CD DA AE AF EF', right: ['ABC'], arcs: [{ at: 'A', from: 'E', to: 'F', text: '45°', r: 30 }], scale: 30, maxw: 220, lab: { E: 's', F: 'e' }, label: 'Square ABCD with E on BC and F on CD; angle EAF is 45 degrees' }),
          hint: 'Extend the short: extend CB past B to G with BG = DF. Then compare △AGE and △AFE.', solution: ['Extend CB to G with BG = DF: △ABG ≌ △ADF (SAS), so AG = AF and ∠BAG = ∠DAF.', '∠GAE = ∠BAG + ∠BAE = ∠DAF + ∠BAE = 90° − 45° = 45° = ∠FAE.', '△AGE ≌ △AFE (SAS), so EF = GE = BE + DF = 2 + 3 = <b>5 cm</b>.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'ABCD is a square of side 6 cm. E is on BC and F is on CD with ∠EAF = 45°. Find the perimeter of △CEF.', template: '{0} cm', blanks: [{ answer: 12 }],
          hint: 'Use EF = BE + DF from the last question.', solution: ['Perimeter = CE + EF + FC = CE + (BE + DF) + FC.', '= (CE + BE) + (DF + FC) = BC + CD = 6 + 6 = <b>12 cm</b>.', 'It is the same wherever E is, as long as ∠EAF = 45°.'] },
        { id: '2c', level: 3, type: 'proof', prompt: 'ABCD is a square. E is on BC and F is on CD, with ∠EAF = 45°. Prove that EF = BE + DF.',
          art: () => geo({ P: { ...SQ2, G: [0, -3] }, segs: 'AB BC CD DA AE AF EF', dash: 'BG AG', scale: 26, maxw: 220, lab: { E: 's', F: 'e', G: 'w' }, label: 'Square ABCD with E on BC, F on CD; CB extended past B to G' }),
          hint: 'Extend the short: put BE and DF end to end by extending CB past B to G with BG = DF.',
          solution: ['Extend CB past B to G with BG = DF, and join AG.', 'AB = AD, ∠ABG = ∠ADF = 90°, BG = DF: △ABG ≌ △ADF (SAS). So AG = AF and ∠BAG = ∠DAF.', '∠GAE = ∠BAG + ∠BAE = ∠DAF + ∠BAE = 90° − 45° = 45° = ∠FAE.', 'AG = AF, ∠GAE = ∠FAE, AE common: △AGE ≌ △AFE (SAS).', 'So EF = GE = GB + BE = DF + BE.'],
          checklist: ['I said exactly how the helper point G was made (BG = DF).', 'I proved two pairs of triangles congruent and named the test each time.', 'I explained why ∠GAE = 45°.', 'I finished with EF = BE + DF, not just EF = GE.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'In quadrilateral ABCD, AB ∥ DC. The bisectors of ∠ABC and ∠BCD meet at E, which lies on AD. AB = 3 cm and CD = 5 cm. Find BC.', template: 'BC = {0} cm', blanks: [{ answer: 8 }],
      art: () => geo({ P: TZ, segs: 'AB BC CD DA', dash: 'BE CE', scale: 30, maxw: 280, lab: { E: 'n' }, label: 'Quadrilateral ABCD with AB parallel to DC; the bisectors from B and C meet at E on AD' }),
      hint: 'Cut the long: mark F on BC with BF = BA. Then compare △ABE with △FBE, and △FCE with △DCE.', solution: ['Mark F on BC with BF = BA = 3 cm. △ABE ≌ △FBE (SAS), so ∠BFE = ∠A.', 'AB ∥ DC, so ∠A + ∠D = 180°. Then ∠CFE = 180° − ∠BFE = 180° − ∠A = ∠D.', '△CFE ≌ △CDE (AAS), so FC = DC = 5 cm.', 'BC = BF + FC = 3 + 5 = <b>8 cm</b>.'] },
    { id: 'w1', level: 1, think: 'error', type: 'mcq', prompt: 'In △ABC, AB = 5, AC = 9 and AD is a median. Kumar writes: "By the triangle side rule, 9 − 5 &lt; AD &lt; 9 + 5, so 4 &lt; AD &lt; 14." What went wrong?', options: ['AB, AC and AD are not the sides of one triangle. Doubling AD makes a triangle with sides 5, 9 and 2AD, so 2 &lt; AD &lt; 7.', 'Nothing: 4 &lt; AD &lt; 14 is right.', 'He should have added the two sides for the lower limit.', 'The side rule only works in right-angled triangles.'], answer: 0,
      hint: 'Which triangle has sides AB, AC and AD?', solution: ['None does. The side rule needs three sides of one triangle, which is exactly what doubling the median builds: △ABE with sides 5, 9 and 2AD.', 'So 4 &lt; 2AD &lt; 14 and <b>2 &lt; AD &lt; 7</b>.'] },
    { id: 'w2', level: 2, think: 'team', type: 'mcq', prompt: 'Farah, Kumar and Aisyah each start the master proof (∠C = 2∠B, AD bisects ∠A, show AB = AC + CD) a different way. Whose start can be finished? Choose all that work.', options: ['Farah: mark E on AB with AE = AC.', 'Kumar: extend AC past C to F with CF = CD.', 'Aisyah: join D to the midpoint M of AB.'], answer: [0, 1],
      hint: 'Which starts build a copy of △ACD or of △ABD?', solution: ['Farah cuts the long side: △AED ≌ △ACD, as in the master.', 'Kumar extends the short side: △CDF is isosceles, so ∠ACB = 2∠F and ∠F = ∠B. Then △AFD ≌ △ABD (AAS), so AB = AF = AC + CD.', 'Aisyah\'s midpoint gives no pair of congruent triangles here. Two of the three routes work: comparing them is a good way to see which idea really matters (making a copy of a triangle).'] },
    { id: 'b', level: 3, exam: true, type: 'blanks', prompt: 'In △ABC, AB = 6 cm, AC = 10 cm and the median AD = 4 cm. Find the area of △ABC.', template: '{0} cm²', blanks: [{ answer: 24 }],
      hint: 'Double the median: AE = 8 and BE = 10. What kind of triangle has sides 6, 8 and 10?', solution: ['Extend AD to E with DE = AD = 4: △ADC ≌ △EDB, so BE = AC = 10 and AE = 8.', '6² + 8² = 10², so ∠BAE = 90° and area △ABE = ' + F(1, 2) + ' × 6 × 8 = 24 cm².', 'Area △ABC = area △ABD + area △ADC = area △ABD + area △EDB = area △ABE = <b>24 cm²</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Congruence tests are a Sec 3 topic, and helper-line proofs go beyond the O-level syllabus; this is enrichment for confident pupils. The Pythagoras step in the last question is Sec 2.<br><b>Common mistakes.</b> Drawing a helper line without saying exactly how it is made (by how much it is extended); using the side rule on three lengths that are not one triangle.<br><b>How this page works.</b> Each trick starts with a try-first master. The proof is a self-check: pupils compare their proof with the model and tick a checklist. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (finding where a classmate\'s side-rule argument breaks) and collaboration (comparing three different starts to the same proof).',
};

export default { s2M1, s2M2, s2M3 };
