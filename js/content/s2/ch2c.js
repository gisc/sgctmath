// S2 Chapter 2 · Reflection symmetry — investigation (is it really isosceles? proof by contradiction). Original content, Singapore context.
import { frac } from '../../format.js';
import { geo, lerp, mid, meet, foot } from './draw.js';

const F = (a, b) => frac(a, b);
const r2 = v => Math.round(v * 100) / 100;
const rad = d => d * Math.PI / 180;
const pol = (r, d, o = [0, 0]) => [o[0] + r * Math.cos(rad(d)), o[1] + r * Math.sin(rad(d))];
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);

// Triangle with BC = 6, base angles b and c; D on AC from the bisector at B, E on AB from the bisector at C.
function bis(b, c) {
  const B = [0, 0], C = [6, 0], A = meet(B, pol(1, b), C, pol(1, 180 - c, C));
  return { A, B, C, D: meet(B, pol(1, b / 2), A, C), E: meet(C, pol(1, 180 - c / 2, C), A, B) };
}
const SL = bis(64, 64);
const T2 = { A: [4.2, 3.6], B: [0, 0], C: [6, 0] };
const T2D = lerp(T2.A, T2.B, dist(T2.A, T2.C) / dist(T2.A, T2.B));
// Exterior-bisector figure: B, C, E on a line; BA extended to D; AE bisects ∠CAD.
const XB = (() => { const B = [0, 0], A = [4, 3], C = [5.2, 0], d = Math.atan2(3, 4) * 180 / Math.PI, aC = Math.atan2(C[1] - A[1], C[0] - A[0]) * 180 / Math.PI, half = (d + aC) / 2, E = meet(A, pol(1, half, A), B, C); return { A, B, C, E, D: lerp(B, A, 1.45) }; })();
const MD = (() => { const B = [0, 0], C = [7, 0], A = [5.2, 4], M = [3.5, 0]; const ab = dist(A, B), ac = dist(A, C); return { A, B, C, M, D: [7 * ab / (ab + ac), 0] }; })();

const s2E1 = {
  id: 's2E1',
  title: 'Investigation: Is It Really Isosceles?',
  beyond: 'Beyond Sec 2',
  intro: 'In 1840 the German teacher C. L. Lehmus wrote a letter to the mathematician Charles Sturm in Paris: "In △ABC, the bisectors of ∠B and ∠C are equal. Must the triangle be isosceles?" It looks obvious, yet it puzzled people. The Swiss geometer Jakob Steiner gave one of the first proofs, and it is now called the <b>Steiner–Lehmus theorem</b>. Here you meet the tool behind it: <b>proof by contradiction</b>.',
  skills: ['Proof by contradiction', 'Bigger side, bigger angle', 'Equal bisectors'],
  practiceTitle: 'More to Explore',
  types: [
    {
      label: 'Task 1', title: 'What is proof by contradiction?', icon: '🙃', idea: 'Assume the opposite',
      master: {
        prompt: 'Prove that a triangle has at most one right angle.',
        steps: [
          { why: 'Step 1: assume the opposite of what you want to prove.', text: 'Suppose a triangle ABC has two right angles, say ∠A = ∠B = 90°.' },
          { why: 'Step 2: reason correctly from that assumption.', text: 'Then ∠A + ∠B + ∠C = 90° + 90° + ∠C &gt; 180°, since ∠C &gt; 0°.' },
          { why: 'Step 3: reach something impossible.', text: 'That contradicts the angle sum of a triangle, which is exactly 180°.' },
          { why: 'Step 4: so the assumption was false.', text: 'A triangle has <b>at most one right angle</b>.' },
        ],
        tip: 'The first step is the one people get wrong. The opposite of "at most one" is "two or more", and the opposite of "is acute" is "is right or obtuse", not just "is obtuse".',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'To prove "the base angles of an isosceles triangle are acute" by contradiction, what should the first step assume?', options: ['The base angles are right angles.', 'The base angles are acute.', 'The base angles are obtuse.', 'The base angles are right angles or obtuse.'], answer: 3,
          hint: 'An angle that is not acute can be either of two kinds.', solution: ['The opposite of "acute" is "not acute": <b>right or obtuse</b>. Assuming only one of these would leave a case unproved.'] },
        { id: '1b', level: 2, type: 'mcq', prompt: 'Nurul proves "In △ABC with AB = AC, ∠B &lt; 90°" by contradiction. Her four lines are muddled:<br>① From AB = AC, ∠B = ∠C, so ∠C ≥ 90°.<br>② Since ∠A &gt; 0°, ∠A + ∠B + ∠C &gt; 180°, which is impossible.<br>③ Assume ∠B ≥ 90°.<br>④ So ∠B &lt; 90°.<br>What is the right order?', options: ['③ ① ② ④', '① ② ③ ④', '③ ② ① ④', '① ③ ② ④'], answer: 0,
          hint: 'A proof by contradiction always starts with the assumption.', solution: ['Assume (③), reason (①), reach the contradiction (②), conclude (④): <b>③ ① ② ④</b>.'] },
      ],
    },
    {
      label: 'Task 2', title: 'Bigger side, bigger angle', icon: '⚖️', idea: 'Compare inside one triangle',
      master: {
        prompt: 'In △ABC, AB &gt; AC. Prove that ∠ACB &gt; ∠ABC.',
        art: () => geo({ P: { ...T2, D: T2D }, segs: 'AB BC CA', dash: 'CD', ticks: [['AD', 1], ['AC', 1]], scale: 40, maxw: 280, lab: { D: 'nw' }, label: 'Triangle ABC with AB longer than AC; D on AB with AD = AC; CD dashed' }),
        try: { template: 'In △PQR, PQ = 7 cm, PR = 5 cm and QR = 6 cm. The largest angle is ∠{0}', blanks: [{ kind: 'text', answer: ['R', 'PRQ', 'QRP'] }], hint: 'Which side is longest? Which corner is opposite it?' },
        steps: [
          { why: 'The helper point: mark D on AB with AD = AC (possible because AB &gt; AC).', text: '△ACD is isosceles, so ∠ACD = ∠ADC.' },
          { why: '∠ADC is an exterior angle of △BCD.', text: '∠ADC = ∠B + ∠BCD &gt; ∠B.' },
          { why: '∠ACD is only part of ∠ACB.', text: '∠ACB &gt; ∠ACD = ∠ADC &gt; ∠B.' },
          { why: 'So:', text: '<b>∠ACB &gt; ∠ABC</b>: the bigger angle is opposite the bigger side.' },
        ],
        tip: 'The reverse is true as well: a bigger angle is opposite a bigger side. Prove it by contradiction: if the side were not bigger, it would be equal (base angles equal) or smaller (this result makes the angle smaller). Either way the angles could not be as given.',
      },
      practice: [
        { id: '2a', level: 2, type: 'proof', prompt: 'B, C and E lie on a straight line in that order, and BA is extended beyond A to D. AE bisects the exterior angle ∠CAD. Prove that AB &gt; AC.',
          art: () => geo({ P: XB, segs: 'BE BD AC AE', scale: 30, maxw: 320, lab: { C: 's', E: 's', D: 'n' }, label: 'B, C and E on a line; BA extended to D; AE bisects angle CAD' }),
          hint: 'Show ∠ACB &gt; ∠B using two exterior angles, then use "bigger angle, bigger side".', solution: ['Let ∠DAE = ∠EAC = <i>θ</i>.', 'Exterior angle of △ABE at A: <i>θ</i> = ∠B + ∠E.', 'Exterior angle of △ACE at C: ∠ACB = <i>θ</i> + ∠E = ∠B + 2∠E &gt; ∠B.', 'In △ABC the bigger angle ∠ACB is opposite AB, so AB &gt; AC.'],
          checklist: ['I wrote both exterior-angle equations.', 'I showed ∠ACB &gt; ∠B.', 'I used "bigger angle opposite bigger side" to finish.'] },
        { id: '2b', level: 3, type: 'proof', prompt: 'In △ABC, AB &gt; AC. AD bisects ∠BAC and AM is the median to BC. Use proof by contradiction to show that M and D are different points.',
          art: () => geo({ P: MD, segs: 'AB AC BC AM AD', ticks: [['BM', 1], ['MC', 1]], scale: 34, maxw: 280, lab: { M: 's', D: 's' }, label: 'Triangle ABC with AB longer than AC; the median AM and the angle bisector AD end at nearby points on BC' }),
          hint: 'Suppose M = D, so AD is both a median and an angle bisector. Double the median.', solution: ['Suppose M and D are the same point, so AD bisects ∠A and BD = DC.', 'Extend AD to E with DE = AD. △ADC ≌ △EDB (SAS), so BE = AC and ∠E = ∠CAD.', '∠CAD = ∠BAD, so ∠E = ∠BAE and △ABE is isosceles: AB = BE = AC.', 'That contradicts AB &gt; AC, so M and D are different points.'],
          checklist: ['I started by assuming M = D.', 'I used a correct argument (for example doubling the median) to get AB = AC.', 'I pointed out the contradiction and stated the conclusion.'] },
      ],
    },
    {
      label: 'Task 3', title: 'Equal bisectors', icon: '🔍', idea: 'The Steiner–Lehmus theorem',
      master: {
        prompt: 'In △ABC, the bisectors BD and CE of ∠B and ∠C are equal in length. Is △ABC isosceles?',
        art: () => geo({ P: SL, segs: 'AB BC CA BD CE', ticks: [['BD', 1], ['CE', 1]], scale: 34, maxw: 260, lab: { D: 'e', E: 'w' }, label: 'Triangle ABC with the bisectors BD and CE of angles B and C, marked equal' }),
        try: { template: 'Yes or no? {0}', blanks: [{ kind: 'text', answer: ['yes', 'y'] }], hint: 'Use the explorer below: when are the two bisectors equal?' },
        steps: [
          { why: 'Proof by contradiction. Suppose the triangle is not isosceles, say ∠B &gt; ∠C.', text: 'In △DBC and △ECB: BD = CE, BC common, and ∠DBC = ' + F(1, 2) + '∠B is bigger than ∠ECB = ' + F(1, 2) + '∠C. So the third side CD is longer than BE (two equal pairs of sides with a bigger angle between them give a longer third side).' },
          { why: 'Build a helper: complete the parallelogram EBDF, so DF = BE and EF = BD = CE.', text: '△CEF is isosceles, so ∠ECF = ∠EFC.' },
          { why: 'Compare the angles at C and F in △CDF.', text: '∠DFC = ∠EFC − ' + F(1, 2) + '∠B and ∠DCF = ∠ECF − ' + F(1, 2) + '∠C. Since ∠B &gt; ∠C, ∠DCF &gt; ∠DFC, so DF &gt; CD (bigger angle, bigger side). That means BE &gt; CD.' },
          { why: 'The two results clash.', text: 'CD &gt; BE and BE &gt; CD cannot both hold. In the same way ∠B &lt; ∠C is impossible, so <b>∠B = ∠C: yes, the triangle is isosceles</b>.' },
        ],
        tip: 'You don\'t need to learn this proof. Notice its shape: assume the opposite, find two results that clash, conclude. It took mathematicians years to find a proof as tidy as this one.',
      },
      explorer: {
        title: 'Compare the two bisectors',
        intro: 'BC = 6 and ∠C = 64° are fixed. Slide ∠B and compare the lengths of the bisectors BD and CE.',
        slider: { min: 30, max: 100, step: 2, value: 44, label: '∠B', unit: '°' },
        view: b => { const K = bis(b, 64), bd = dist(K.B, K.D), ce = dist(K.C, K.E); return { svg: geo({ P: K, segs: 'AB BC CA BD CE', scale: 30, maxw: 280, lab: { D: 'e', E: 'w' }, label: `Triangle with ∠B = ${b}° and ∠C = 64°; bisectors BD and CE` }), readout: `BD = <b>${r2(bd)}</b>, CE = <b>${r2(ce)}</b>` + (Math.abs(bd - ce) < 1e-6 ? ' · equal' : bd < ce ? ' · BD is shorter' : ' · CE is shorter'), note: b === 64 ? 'Equal exactly when ∠B = ∠C: the isosceles case.' : 'The bigger angle has the shorter bisector.' }; },
      },
      practice: [
        { id: '3a', level: 1, type: 'mcq', prompt: 'What does the explorer suggest about a triangle with ∠B &gt; ∠C?', options: ['The bisector from B is shorter than the bisector from C.', 'The bisector from B is longer.', 'The two bisectors are always equal.', 'It depends on the length of BC.'], answer: 0,
          hint: 'Set ∠B to 90° and read the lengths.', solution: ['The bigger angle has the <b>shorter</b> bisector, so equal bisectors only happen when ∠B = ∠C.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 2, think: 'explain', type: 'proof', prompt: 'Use proof by contradiction to explain why a triangle cannot have two obtuse angles. Write it in the four steps of Task 1.',
      hint: 'Two obtuse angles already add up to more than how much?', solution: ['Assume a triangle has two obtuse angles, ∠A &gt; 90° and ∠B &gt; 90°.', 'Then ∠A + ∠B &gt; 180°, and with ∠C &gt; 0° the angle sum is more than 180°.', 'That contradicts the angle sum of a triangle.', 'So a triangle cannot have two obtuse angles.'],
      checklist: ['My first line assumes the opposite of what I want to prove.', 'Each step follows from the one before.', 'I named the fact that is contradicted and stated the conclusion.'] },
    { id: 'w2', level: 2, think: 'compare', type: 'mcq', prompt: 'Two classmates prove "In △ABC, if ∠C &gt; ∠B then AB &gt; AC." Ravi marks a helper point and tries to compare lengths directly, but gets stuck. Aisyah writes: "Suppose AB ≤ AC. If AB = AC the base angles are equal; if AB &lt; AC, Task 2 gives ∠C &lt; ∠B. Either way this contradicts ∠C &gt; ∠B." Which is the fairest comment?', options: ['Aisyah\'s proof is complete and short, because it reuses a result already proved.', 'Aisyah\'s proof is wrong because it assumes the opposite.', 'Only a direct proof counts in mathematics.', 'Aisyah forgot the case AB &gt; AC.'], answer: 0,
      hint: 'The opposite of "AB &gt; AC" is "AB = AC or AB &lt; AC". Did she cover both?', solution: ['She covered both cases of the opposite and reached a contradiction each time, so the proof is <b>complete</b>.', 'Comparing methods: when a direct route is hard, proving the reverse result first and then arguing by contradiction is often the quickest way.'] },
    { id: 'a', level: 3, type: 'proof', prompt: 'Some points lie in a plane, and the distances between any two of them are all different. Each point is joined to the point nearest to it. Prove that no point is joined to six other points.',
      hint: 'Suppose P is joined to six points. Around P, two of the six segments make an angle of at most 60°. Look at that triangle.', solution: ['Suppose P is joined to six points. The six angles between neighbouring segments around P add up to 360°, so one of them, ∠Q₁PQ₂, is at most 60°. Name the points so that PQ₁ &lt; PQ₂.', 'In △PQ₁Q₂ the angle at P is at most 60°, so it is not the biggest angle, and the side Q₁Q₂ opposite it is not the longest side. All distances are different, so Q₁Q₂ &lt; PQ₂.', 'Now look at the segment PQ₂. It is there only if P is the point nearest to Q₂, or Q₂ is the point nearest to P. But Q₁ is nearer to Q₂ than P is (Q₁Q₂ &lt; PQ₂), and Q₁ is nearer to P than Q₂ is (PQ₁ &lt; PQ₂). So PQ₂ should not have been drawn: a contradiction.', 'So no point can be joined to six others.'],
      checklist: ['I started by assuming a point is joined to six others.', 'I found an angle of at most 60° at that point.', 'I used "bigger angle, bigger side" to find a shorter distance that breaks the "nearest point" rule.'] },
  ],
  adult: '<b>Syllabus link.</b> Proof by contradiction and the side–angle inequalities are not in the O-level syllabus; this investigation is enrichment for pupils who enjoy proof. The Task 3 proof uses the "hinge" fact (two equal pairs of sides with a bigger included angle give a longer third side), stated without proof.<br><b>How this page works.</b> Pupils learn the four steps of a proof by contradiction, use them on short results, then explore why equal bisectors force an isosceles triangle before reading the outline of the classical proof. Proofs are self-checks with a checklist.<br><b>21st Century Competencies.</b> Communication (writing a clear four-step argument), adaptive thinking (comparing a stuck direct proof with a contradiction proof), and a glimpse of how mathematicians in Germany, France and Switzerland built on each other\'s work by letter.',
};

export default { s2E1 };
