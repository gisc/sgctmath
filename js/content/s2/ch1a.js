// S2 Chapter 1 · Triangles — topic 1 (the triangle side rule). Original content, Singapore context.
import { frac, parseNum } from '../../format.js';
import { geo, triSSS, lerp, mid, meet, svg, T, INK } from './draw.js';

const F = (a, b) => frac(a, b);
const X = '<i>x</i>', A_ = '<i>a</i>', B_ = '<i>b</i>', C_ = '<i>c</i>';
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;

// Two fixed sticks (a = base BC, c = AB) and a third stick b = CA of changing length.
// When the three lengths cannot close up, the two loose sticks are laid flat along the base to show the gap or the overshoot.
function triStick(a, c, b, { unit = 'm', label } = {}) {
  const t = triSSS(a, b, c);
  const frame = { Y1: [Math.min(0, a - b) - 0.3, 0], Y2: [Math.max(a, c) + 0.3, 0], Y3: [0, Math.max(3.2, Math.min(c, b) * 0.95 + 0.5)] };
  const L = label || `Sticks of ${a} ${unit} and ${c} ${unit}, and a third stick of ${b} ${unit}`;
  if (t) {
    return geo({ P: { ...t, ...frame }, segs: 'BC AB CA', hide: 'Y1Y2Y3', lens: [['BC', `${a} ${unit}`, -16], ['AB', `${c} ${unit}`, 14], ['CA', `${b} ${unit}`, 14, '#d6453a']], fills: [['ABC', 'a']], scale: 24, maxw: 380, label: L });
  }
  // flat: B at 0, C at a; AB laid towards C, CA laid towards B
  const P = { B: [0, 0], C: [a, 0], ...frame };
  const extra = px => {
    const y = px([0, 0])[1];
    const s1 = [px([0, 0])[0], px([c, 0])[0]], s2 = [px([a, 0])[0], px([a - b, 0])[0]];
    return `<line x1="${s1[0]}" y1="${y - 10}" x2="${s1[1]}" y2="${y - 10}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
      `<line x1="${s2[0]}" y1="${y - 34}" x2="${s2[1]}" y2="${y - 34}" stroke="#d6453a" stroke-width="5" stroke-linecap="round"/>` +
      T((s1[0] + s1[1]) / 2, y - 17, `${c} ${unit}`, { size: 13 }) + T((s2[0] + s2[1]) / 2, y - 42, `${b} ${unit}`, { size: 13, fill: '#d6453a' }) +
      T(px([a / 2, 0])[0], y - 64, b + c < a ? 'Gap: the ends cannot meet' : b + c === a ? 'Ends just touch: flat!' : b === a + c ? 'As long as the other two together: flat!' : 'Too long: the other two cannot reach its ends', { size: 13, fill: '#d6453a' });
  };
  return geo({ P, segs: 'BC', hide: 'Y1Y2Y3', lens: [['BC', `${a} ${unit}`, -16]], extra, scale: 24, maxw: 380, label: L });
}

const T3 = { A: [1.8, 3.6], B: [0, 0], C: [5, 0] };
const AB3 = Math.hypot(1.8, 3.6), AC3 = Math.hypot(3.2, 3.6);

const s2t01 = {
  id: 's2t01',
  title: 'The Triangle Side Rule',
  beyond: 'Beyond Sec 2',
  intro: 'Three sticks do not always make a triangle. The <b>side rule</b> says exactly when they do: any two sides together must be longer than the third. Use it to find ranges, to simplify expressions with absolute values, and to prove that one path is shorter than another.',
  skills: ['Ranges for a side or a perimeter', 'Simplifying with the side rule', 'Proving one path is shorter'],
  hook: {
    kicker: 'Start here',
    title: 'Which bamboo pole closes the frame?',
    story: 'For the Scouts\' campfire night, Arjun\'s patrol is lashing a triangular A-frame for the camp gateway. Two bamboo poles are already tied together at one corner: one is <b>4 m</b> long and the other <b>7 m</b>. They need a third pole to close the triangle (measure each pole from lashing to lashing).',
    talk: [
      { who: 'chloe', mood: 'happy', text: 'Any pole will do. We just tie the ends together.' },
      { who: 'weiming', mood: 'think', text: 'A short one, so it\'s light. A 2 m pole is easy to carry.' },
      { who: 'arjun', mood: 'think', text: 'Hmm. If it\'s too short, can the two loose ends even reach it?' },
    ],
    try: {
      ask: 'What is the <b>shortest whole number of metres</b> the third pole can be? No rule yet: picture the poles, test a length, and adjust.',
      template: '{0} m', blanks: [{ answer: 4 }],
      nudge: v => {
        const n = num(v[0]);
        if (!(n > 0)) return 'Try a length such as 2 m.';
        if (n <= 3) return `Swing the 4 m pole down flat onto the 7 m pole: with a ${n} m pole the two short ones add up to ${4 + n} m${4 + n === 7 ? ', exactly 7 m, so the frame is squashed flat' : ', less than 7 m, so their ends cannot meet'}. Try a <b>longer</b> pole.`;
        if (n >= 11) return `A ${n} m pole is at least as long as 4 m + 7 m together, so the other two cannot reach both of its ends. Try a <b>much shorter</b> pole.`;
        if (n > 4) return `A ${n} m pole works. But is it the <b>shortest</b> whole-metre pole that works? Try shorter.`;
        return 'Test it: do the two shorter poles together reach further than the longest one?';
      },
    },
    explorer: {
      title: 'Change the third pole',
      intro: 'The 7 m and 4 m poles are fixed. Slide the length of the third pole and watch whether the frame closes.',
      slider: { min: 1, max: 12, step: 0.5, value: 2, label: 'Third pole', unit: 'm' },
      view: b => {
        const ok = 4 + b > 7 && b < 11;
        return {
          svg: triStick(7, 4, b),
          readout: `4 + ${b} = <b>${r2(4 + b)}</b> m against 7 m, and 4 + 7 = 11 m against ${b} m.<br>` + (ok ? 'Every pair is longer than the third pole left over, so the frame <b>closes</b>.' : '<b>No triangle</b>: one pole is at least as long as the other two together.'),
          note: b === 3 ? 'At exactly 3 m the frame is flat: 4 + 3 = 7. Any pole longer than 3 m works.' : b === 11 ? 'At exactly 11 m the frame is flat the other way: 4 + 7 = 11.' : '',
        };
      },
    },
    build: {
      head: 'Now say it with the side rule',
      intro: 'Call the third pole <i>c</i> metres. Type the two numbers that trap <i>c</i>, as sums or differences of 4 and 7. A tick appears when you are right.',
      rows: [{ label: '<i>c</i> must be longer than', answer: '7-4', show: '7 − 4' }, { label: '<i>c</i> must be shorter than', answer: '7+4', show: '7 + 4' }],
      after: '<b>The side rule:</b> 7 − 4 &lt; <i>c</i> &lt; 7 + 4, so 3 &lt; <i>c</i> &lt; 11.<br>The third side is longer than the <b>difference</b> of the other two and shorter than their <b>sum</b>. A 2 m pole would leave a gap; the shortest whole-metre pole is 4 m.',
    },
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'The Scouts\' storeroom has bamboo poles of these lengths. Which of them can close the 4 m and 7 m frame? Choose all that work.', options: ['2.5 m', '3.5 m', '6 m', '10.5 m', '11.5 m'], answer: [1, 2, 3],
      hint: 'Keep only the lengths between 3 m and 11 m (not including 3 and 11).', solution: ['The third pole must satisfy 3 &lt; <i>c</i> &lt; 11.', '2.5 m is too short and 11.5 m is too long. <b>3.5 m, 6 m and 10.5 m</b> all work.'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: 'We used the 6 m pole. I\'ll return the others to the storeroom and coil the ropes, so the next patrol finds everything ready.' },
      { who: 'leo', mood: 'teach', text: 'Chloe trusted the knots, Wei Ming trusted the weight. The side rule settles it before anyone lifts a pole. You will use it below as <b>Type 1</b>.' },
    ],
  },
  types: [
    {
      title: 'Ranges for a side or a perimeter', icon: '📏', idea: 'Difference &lt; third side &lt; sum',
      master: {
        prompt: 'Two sides of a triangle are 5 cm and 9 cm. Find the range of the third side, and the range of the perimeter.',
        try: { ask: 'Have a go first: between which two numbers must the third side lie?', template: '{0} &lt; third side &lt; {1}', blanks: [{ answer: 4, label: 'lower' }, { answer: 14, label: 'upper' }],
          nudge: v => { const lo = num(v[0]), hi = num(v[1]); if (!(lo >= 0) || !(hi > 0)) return 'Fill in both boxes, even as a guess.'; return (lo === 4 ? 'Your lower end is right. ' : `Lower end: could the third side be just above ${lo} cm? Lay the 5 cm side flat along the 9 cm side and see how much is left. `) + (hi === 14 ? 'Your upper end is right.' : `Upper end: if the third side were ${hi} cm, could the 5 cm and 9 cm sides reach both its ends?`); } },
        steps: [
          { why: 'Let the third side be <i>c</i> cm. The two given sides together must be longer than <i>c</i>.', text: '<i>c</i> &lt; 5 + 9 = 14.' },
          { why: 'The longer given side must be shorter than the other two together: 9 &lt; 5 + <i>c</i>.', text: '<i>c</i> &gt; 9 − 5 = 4. So <b>4 &lt; <i>c</i> &lt; 14</b>.' },
          { why: 'Perimeter = 14 + <i>c</i>. Add 14 to every part of the range.', text: '18 &lt; perimeter &lt; 28, so <b>18 cm &lt; perimeter &lt; 28 cm</b>.' },
        ],
        tip: 'You only need two checks: the third side is less than the sum and more than the difference of the other two. With three known sides, check that the two shorter ones together beat the longest.',
      },
      explorer: {
        title: 'Find the edges of the range',
        intro: 'The sides 9 cm (bottom) and 5 cm are fixed. Slide the third side. Where does the triangle collapse?',
        slider: { min: 2, max: 16, step: 1, value: 6, label: 'Third side', unit: 'cm' },
        view: b => ({
          svg: triStick(9, 5, b, { unit: 'cm' }),
          readout: b > 4 && b < 14 ? `A triangle with perimeter 9 + 5 + ${b} = <b>${14 + b} cm</b>.` : '<b>No triangle.</b>',
          note: b === 4 || b === 14 ? `At ${b} cm the triangle is squashed flat, so ${b} itself is <b>not</b> allowed. The range is 4 &lt; <i>c</i> &lt; 14.` : '',
        }),
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'Two sides of a triangle are 2 cm and 7 cm. The third side is an <b>odd</b> whole number of centimetres. Find the third side and the perimeter.', template: 'Third side {0} cm, perimeter {1} cm', blanks: [{ answer: 7, label: 'third side' }, { answer: 16, label: 'perimeter' }],
          hint: 'First find the range: 7 − 2 &lt; <i>c</i> &lt; 7 + 2.', solution: ['5 &lt; <i>c</i> &lt; 9, so <i>c</i> could be 6, 7 or 8.', 'The only odd one is <b>7 cm</b>; the perimeter is 2 + 7 + 7 = <b>16 cm</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'In △ABC, AB = AC. The median CD (D is the midpoint of AB) splits the perimeter of the triangle into two parts: AC + AD = 18 cm and BD + BC = 9 cm. Find AB.', template: 'AB = {0} cm', blanks: [{ answer: 12 }],
          art: () => geo({ P: { A: [2, 5], B: [0, 0], C: [4, 0], D: [1, 2.5] }, segs: 'AB AC BC CD', ticks: [['AD', 1], ['DB', 1]], scale: 30, maxw: 200, label: 'Isosceles triangle ABC with AB = AC; D is the midpoint of AB and CD is drawn' }),
          hint: 'Let AD = DB = ' + X + ', so AC = AB = 2' + X + '. Which part contains three lots of ' + X + '?', solution: ['AC + AD = 2' + X + ' + ' + X + ' = 3' + X + ' = 18, so ' + X + ' = 6 and AB = 12.', 'Then BD + BC = 6 + BC = 9, so BC = 3. Check the side rule: 12, 12, 3 works (12 + 3 &gt; 12) ✓', 'So <b>AB = 12 cm</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'Four sticks of lengths 3, 9, 4 and ' + X + ' are joined end to end to make a four-sided frame (it must not be flat). Find the range of ' + X + '.', template: '{0}', blanks: [{ kind: 'ineq', answer: '2<x<16' }],
          art: () => geo({ P: { P: [0, 0], Q: [6, 0], R: [5.2, 2.6], S: [0.8, 2.9] }, segs: 'PQ QR RS SP', hide: 'PQRS', lens: [['QP', '9', 16], ['PS', '3', 16], ['SR', X, 16], ['RQ', '4', 16]], scale: 32, maxw: 280, label: 'A four-sided frame with sides 9 (bottom), 3 (left), x (top) and 4 (right)' }),
          hint: 'Any one stick must be shorter than the other three together. Use this for ' + X + ' and for the longest known stick, 9.', solution: [X + ' &lt; 3 + 9 + 4 = 16.', '9 &lt; 3 + 4 + ' + X + ', so ' + X + ' &gt; 2.', 'Answer: <b>2 &lt; ' + X + ' &lt; 16</b>.'] },
        { id: '1d', level: 3, type: 'blanks', prompt: 'The solution of the simultaneous equations ' + X + ' + <i>y</i> = 2<i>k</i> + 2 and ' + X + ' − <i>y</i> = 2<i>k</i> − 4 gives the lengths ' + X + ' and <i>y</i> of two sides of an isosceles triangle. The perimeter of the triangle is 13. Find <i>k</i>.', template: '<i>k</i> = {0}', blanks: [{ answer: 3 }],
          hint: 'Solve first: add and subtract the equations. Then there are two cases: the two equal sides are ' + X + ', or they are <i>y</i>.', solution: ['Adding: 2' + X + ' = 4<i>k</i> − 2, so ' + X + ' = 2<i>k</i> − 1. Subtracting: 2<i>y</i> = 6, so <i>y</i> = 3.', 'Case 1: sides ' + X + ', ' + X + ', 3. Then 2' + X + ' + 3 = 13, ' + X + ' = 5. The sides 5, 5, 3 work ✓', 'Case 2: sides 3, 3, ' + X + '. Then ' + X + ' = 7, but 3 + 3 &lt; 7 ✗ (no triangle).', 'So ' + X + ' = 5 = 2<i>k</i> − 1, and <b><i>k</i> = 3</b>.'] },
      ],
    },
    {
      title: 'Simplifying with the side rule', icon: '🧮', idea: 'Every side − the other two &lt; 0',
      master: {
        prompt: A_ + ', ' + B_ + ' and ' + C_ + ' are the side lengths of a triangle. Simplify |' + A_ + ' + ' + B_ + ' − ' + C_ + '| − |' + A_ + ' − ' + B_ + ' − ' + C_ + '|.',
        try: { ask: 'Before any rule: test it on a real triangle with sides ' + A_ + ' = 4, ' + B_ + ' = 5 and ' + C_ + ' = 6. What number do you get?', template: '{0}', blanks: [{ answer: -4, signed: true }],
          hint: 'Work out each absolute value separately: |4 + 5 − 6| and |4 − 5 − 6|.' },
        steps: [
          { why: 'Decide the sign inside each pair of bars. ' + A_ + ' + ' + B_ + ' &gt; ' + C_ + ' by the side rule.', text: A_ + ' + ' + B_ + ' − ' + C_ + ' &gt; 0, so |' + A_ + ' + ' + B_ + ' − ' + C_ + '| = ' + A_ + ' + ' + B_ + ' − ' + C_ + '.' },
          { why: A_ + ' − ' + B_ + ' − ' + C_ + ' = ' + A_ + ' − (' + B_ + ' + ' + C_ + '), and ' + B_ + ' + ' + C_ + ' &gt; ' + A_ + '.', text: A_ + ' − ' + B_ + ' − ' + C_ + ' &lt; 0, so |' + A_ + ' − ' + B_ + ' − ' + C_ + '| = −' + A_ + ' + ' + B_ + ' + ' + C_ + '.' },
          { why: 'Subtract, taking care with the brackets.', text: '(' + A_ + ' + ' + B_ + ' − ' + C_ + ') − (−' + A_ + ' + ' + B_ + ' + ' + C_ + ') = <b>2' + A_ + ' − 2' + C_ + '</b>. Check with 4, 5, 6: 8 − 12 = −4 ✓' },
        ],
        tip: 'One side minus the other two is always negative; one side plus another minus the third is always positive. Decide each sign first, then drop the bars and put brackets round what comes out.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'A triangle has sides 4, ' + X + ' and 9. Simplify |' + X + ' − 3| + |' + X + ' − 15|.', template: '{0}', blanks: [{ kind: 'expr', answer: '12', simplified: true }],
          hint: 'First find the range of ' + X + '. Then decide the sign of ' + X + ' − 3 and of ' + X + ' − 15.', solution: ['5 &lt; ' + X + ' &lt; 13.', 'So ' + X + ' − 3 &gt; 0 and ' + X + ' − 15 &lt; 0.', '(' + X + ' − 3) + (15 − ' + X + ') = <b>12</b>, whatever ' + X + ' is.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: A_ + ', ' + B_ + ', ' + C_ + ' are the sides of a triangle. Simplify |' + A_ + ' − ' + B_ + ' + ' + C_ + '| − |' + B_ + ' − ' + C_ + ' − ' + A_ + '| − |' + C_ + ' − ' + A_ + ' − ' + B_ + '|.', template: '{0}', blanks: [{ kind: 'expr', answer: 'c-a-b', simplified: true }],
          hint: 'Inside the first bars: positive. Inside the second and third: one side minus the other two, so negative.', solution: ['|' + A_ + ' − ' + B_ + ' + ' + C_ + '| = ' + A_ + ' − ' + B_ + ' + ' + C_ + '.', '|' + B_ + ' − ' + C_ + ' − ' + A_ + '| = ' + A_ + ' + ' + C_ + ' − ' + B_ + ' and |' + C_ + ' − ' + A_ + ' − ' + B_ + '| = ' + A_ + ' + ' + B_ + ' − ' + C_ + '.', '(' + A_ + ' − ' + B_ + ' + ' + C_ + ') − (' + A_ + ' + ' + C_ + ' − ' + B_ + ') − (' + A_ + ' + ' + B_ + ' − ' + C_ + ') = <b>' + C_ + ' − ' + A_ + ' − ' + B_ + '</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'The sides of △ABC are ' + A_ + ', ' + B_ + ' and ' + C_ + '. (' + B_ + ' − 4)² + |' + C_ + ' − 6| = 0, and ' + A_ + ' is a solution of |' + X + ' − 5| = 3. Find the perimeter of the triangle.', template: '{0}', blanks: [{ answer: 18 }],
          hint: 'A square and an absolute value are never negative. If they add up to 0, both are 0. Then test both solutions for ' + A_ + '.', solution: [B_ + ' = 4 and ' + C_ + ' = 6.', '|' + X + ' − 5| = 3 gives ' + X + ' = 8 or 2.', A_ + ' = 2 fails: 2 + 4 = 6, a flat "triangle". ' + A_ + ' = 8 works: 4 + 6 &gt; 8.', 'Perimeter = 8 + 4 + 6 = <b>18</b>.'] },
      ],
    },
    {
      title: 'Proving one path is shorter', icon: '🧭', idea: 'Extend a line to make a triangle',
      master: {
        prompt: 'Q is any point inside △ABC. Prove that AB + AC &gt; QB + QC.',
        art: () => geo({ P: { ...T3, Q: [2.2, 1.2], D: meet([0, 0], [2.2, 1.2], T3.A, T3.C) }, segs: 'AB BC CA QB QC', dash: 'QD', scale: 44, maxw: 300, lab: { D: 'ne', Q: 's' }, label: 'Triangle ABC with a point Q inside joined to B and C; BQ is extended to meet AC at D' }),
        steps: [
          { why: 'Two paths from B to C: B→A→C and B→Q→C. To compare them, build triangles. Extend BQ to meet AC at D.', text: 'Now B, Q, D are on one line, so BD = BQ + QD.' },
          { why: 'Side rule in △ABD.', text: 'AB + AD &gt; BD = BQ + QD. &nbsp;(1)' },
          { why: 'Side rule in △QDC.', text: 'QD + DC &gt; QC. &nbsp;(2)' },
          { why: 'Add (1) and (2), then use AD + DC = AC.', text: 'AB + AD + QD + DC &gt; BQ + QD + QC, so AB + AC &gt; QB + QC after taking QD from both sides. <b>Proved.</b>' },
        ],
        tip: 'Proofs about sums of lengths almost always end with "add the inequalities". Extending a line through a point is the usual way to make the triangles you need.',
      },
      explorer: {
        title: 'Move Q around',
        intro: 'Slide Q from near BC up towards A. Compare QB + QC with AB + AC.',
        slider: { min: 0, max: 9, step: 1, value: 2, label: 'Position of Q', unit: '' },
        view: k => {
          const Q = lerp([2.6, 0.3], T3.A, k / 10), qb = Math.hypot(Q[0], Q[1]), qc = Math.hypot(5 - Q[0], Q[1]);
          return {
            svg: geo({ P: { ...T3, Q }, segs: 'AB BC CA QB QC', scale: 44, maxw: 300, lab: { Q: 's' }, label: 'Triangle ABC with a point Q inside joined to B and C' }),
            readout: `QB + QC = ${r2(qb)} + ${r2(qc)} = <b>${r2(qb + qc)}</b><br>AB + AC = ${r2(AB3)} + ${r2(AC3)} = <b>${r2(AB3 + AC3)}</b>`,
            note: k === 9 ? 'Q is almost at A, and the two sums are almost equal. They are equal only when Q <b>is</b> A, which is not inside the triangle.' : k === 0 ? 'Near BC, QB + QC is close to BC, the shortest it can be.' : '',
          };
        },
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'P is a point inside △ABC, with AB = 6 and AC = 9. Complete the range of BP + PC.', template: '{0} &lt; BP + PC &lt; {1}', blanks: [{ answer: 3, label: 'lower' }, { answer: 15, label: 'upper' }],
          hint: 'Upper end: the worked example. Lower end: BP + PC &gt; BC, and BC &gt; 9 − 6.', solution: ['BP + PC &lt; AB + AC = 15.', 'In △PBC, BP + PC &gt; BC, and in △ABC, BC &gt; 9 − 6 = 3.', 'So <b>3 &lt; BP + PC &lt; 15</b>.'] },
        { id: '3b', level: 2, type: 'proof', prompt: 'In △ABC, AB = AC, and D is any point on side AC. Prove that 2AC &gt; BD + CD.',
          art: () => geo({ P: { A: [2, 4.4], B: [0, 0], C: [4, 0], D: [2.8, 2.64] }, segs: 'AB AC BC BD', ticks: [['AB', 1], ['AC', 1]], scale: 34, maxw: 220, lab: { D: 'e' }, label: 'Isosceles triangle ABC with AB = AC, D on AC and BD drawn' }),
          hint: 'Use the side rule in △ABD, then add DC to both sides.',
          solution: ['In △ABD: AB + AD &gt; BD.', 'Add DC to both sides: AB + AD + DC &gt; BD + DC, that is AB + AC &gt; BD + CD.', 'Since AB = AC, this says 2AC &gt; BD + CD.'],
          checklist: ['I chose a triangle that contains BD as a side (△ABD).', 'I added the same length (DC) to both sides, and used AD + DC = AC.', 'I used AB = AC only at the end.'] },
        { id: '3c', level: 2, think: 'explain', type: 'mcq', prompt: 'Three HDB blocks A, B and C form a triangle with sides AB = 300 m, BC = 400 m and CA = 500 m. The town council will put a parcel locker P somewhere inside the triangle. A resident says: "However you place it, PA + PB + PC is more than 600 m but less than 1200 m." Which explanation shows the resident is right?',
          options: ['Use the side rule in △PAB, △PBC and △PCA for "more than", and the worked example three times for "less than".', 'Each distance is about 400 m, so the sum is about 1200 m.', 'The sum always equals half the perimeter, 600 m.', 'You cannot tell without knowing where P is.'], answer: 0,
          hint: 'Use the side rule three times for the lower end, and the worked example three times for the upper end.', solution: ['Adding PA + PB &gt; 300, PB + PC &gt; 400, PC + PA &gt; 500 gives 2(PA + PB + PC) &gt; 1200, so the sum is more than <b>600 m</b>.', 'Adding PB + PC &lt; 800, PC + PA &lt; 700, PA + PB &lt; 900 gives 2(PA + PB + PC) &lt; 2400, so it is less than <b>1200 m</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Two sides ' + A_ + ' and ' + B_ + ' of an isosceles triangle satisfy (' + A_ + ' − 4)² + |' + B_ + ' − 9| = 0. What is its perimeter?', options: ['17', '22', '17 or 22', '13'], answer: 1,
      hint: 'So ' + A_ + ' = 4 and ' + B_ + ' = 9. Which side is repeated? Check both cases.', solution: ['Sides 4, 4, 9: 4 + 4 &lt; 9, no triangle.', 'Sides 9, 9, 4: fine. Perimeter <b>22</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'The Art Club bends wire into triangular frames with sides <i>m</i> + 2, <i>m</i> + 8 and 3<i>m</i> cm, where <i>m</i> is a positive whole number. How many values of <i>m</i> give a real triangle?', template: '{0}', blanks: [{ answer: 7 }],
      hint: 'Write the three side-rule inequalities and solve each for <i>m</i>.', solution: ['(<i>m</i> + 2) + (<i>m</i> + 8) &gt; 3<i>m</i> gives <i>m</i> &lt; 10.', '(<i>m</i> + 2) + 3<i>m</i> &gt; <i>m</i> + 8 gives <i>m</i> &gt; 2. The third one, (<i>m</i> + 8) + 3<i>m</i> &gt; <i>m</i> + 2, always holds.', '<i>m</i> = 3, 4, …, 9: <b>7</b> values.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A triangle has sides 3, 5 and <i>m</i>. Simplify |<i>m</i> − 1| − |<i>m</i> − 2| + |<i>m</i> − 9|.', template: '{0}', blanks: [{ kind: 'expr', answer: '10-m', simplified: true }],
      hint: '2 &lt; <i>m</i> &lt; 8. Decide each sign.', solution: ['(<i>m</i> − 1) − (<i>m</i> − 2) + (9 − <i>m</i>) = <b>10 − <i>m</i></b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The sides of △ABC are ' + A_ + ', ' + B_ + ' and ' + C_ + ', where |' + A_ + ' + ' + B_ + ' − 14| + (' + A_ + ' − ' + B_ + ' + 4)² = 0 and ' + C_ + ' is the <b>longest</b> side. Find the range of ' + C_ + '.', template: '{0}', blanks: [{ kind: 'ineq', answer: '9<=c<14' }],
      hint: 'Both parts must be 0: solve ' + A_ + ' + ' + B_ + ' = 14 and ' + A_ + ' − ' + B_ + ' = −4. "Longest" allows a tie.', solution: [A_ + ' = 5, ' + B_ + ' = 9.', 'Longest: ' + C_ + ' ≥ 9. Side rule: ' + C_ + ' &lt; 5 + 9 = 14.', '<b>9 ≤ ' + C_ + ' &lt; 14</b>.'] },
    { id: 'e', level: 3, type: 'blanks', prompt: 'A triangle has sides 6, 10 and ' + B_ + ', where ' + B_ + ' is a whole number. The simultaneous equations 2' + X + ' + ' + B_ + '<i>y</i> = 24 and 2' + X + ' − 3<i>y</i> = 0 have a solution in positive whole numbers. Find ' + B_ + '.', template: B_ + ' = {0}', blanks: [{ answer: 9 }],
      hint: 'Subtract to get (' + B_ + ' + 3)<i>y</i> = 24. Which values of ' + B_ + ' are allowed by the side rule?', solution: ['4 &lt; ' + B_ + ' &lt; 16, so 7 &lt; ' + B_ + ' + 3 &lt; 19.', '(' + B_ + ' + 3)<i>y</i> = 24, so ' + B_ + ' + 3 is 8 or 12.', B_ + ' + 3 = 8: <i>y</i> = 3, ' + X + ' = 4.5, not whole ✗. ' + B_ + ' + 3 = 12: <i>y</i> = 2, ' + X + ' = 3 ✓', '<b>' + B_ + ' = 9</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The Eco Club marks out a triangular herb bed ABC with garden tape and runs a tape from A to D, the midpoint of BC, to split it into two plots. Going round △ABD uses 2 m more tape than going round △ACD, and AB + AC = 12 m. Find AB and AC.', template: 'AB = {0} m, AC = {1} m', blanks: [{ answer: 7, label: 'AB' }, { answer: 5, label: 'AC' }],
      art: () => geo({ P: { A: [1.6, 3.4], B: [0, 0], C: [5, 0], D: [2.5, 0] }, segs: 'AB AC BC AD', ticks: [['BD', 1], ['DC', 1]], scale: 36, maxw: 260, label: 'Triangle ABC with D the midpoint of BC and AD drawn' }),
      hint: 'AD and BD = DC appear in both perimeters, so the difference of the perimeters is AB − AC.', solution: ['(AB + BD + AD) − (AC + DC + AD) = AB − AC = 2.', 'With AB + AC = 12: <b>AB = 7 m, AC = 5 m</b>.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'Call a triangle <b>lopsided</b> if its sides are all different and, with ' + A_ + ' the longest and ' + C_ + ' the shortest, ' + A_ + ' − ' + B_ + ' &gt; ' + B_ + ' − ' + C_ + '. Which sets of sticks make a lopsided triangle? Choose all.', options: ['4, 6, 9', '3, 5, 8', '5, 7, 8', '6, 7, 10'], answer: [0, 3],
      hint: 'First check each set makes a triangle at all. Then compare the two gaps.', solution: ['4, 6, 9: a triangle (4 + 6 &gt; 9); gaps 3 &gt; 2 ✓', '3, 5, 8: 3 + 5 = 8, not a triangle ✗', '5, 7, 8: gaps 1 and 2, and 1 is not more than 2 ✗', '6, 7, 10: a triangle; gaps 3 &gt; 1 ✓. So <b>4, 6, 9 and 6, 7, 10</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'M and N are two points inside △ABC, and BMNC is a quadrilateral that bends outwards at M and N (as in the diagram). Which perimeter is larger?', options: ['△ABC', 'BMNC', 'They are equal', 'It depends on where M and N are'], answer: 0,
      art: () => geo({ P: { A: [2.4, 4], B: [0, 0], C: [5.4, 0], M: [1.5, 1.8], N: [3.4, 2] }, segs: 'AB AC BC BM MN NC', scale: 40, maxw: 280, lab: { M: 'e', N: 'w' }, label: 'Triangle ABC with points M and N inside; the path B–M–N–C is drawn' }),
      hint: 'Extend MN to meet AB and AC. Then use the side rule twice, like the worked example.', solution: ['Extend MN both ways to meet AB at E and AC at F.', 'In △EBM: BE + EM &gt; BM. In △NFC: NF + FC &gt; NC.', 'Also AE + AF &gt; EF = EM + MN + NF. Adding all three: AB + AC &gt; BM + MN + NC.', 'Add BC to both: the perimeter of <b>△ABC</b> is larger.'] },
    { id: 'w1', level: 2, think: 'world', type: 'mcq', prompt: 'Our class is planning video calls with partner schools in Kuala Lumpur and Jakarta. On a map, the straight-line distance from Singapore to Kuala Lumpur is about 316 km, and from Singapore to Jakarta about 880 km. Which of these could be the straight-line distance from Kuala Lumpur to Jakarta?', options: ['About 450 km', 'About 1180 km', 'About 1250 km', 'About 1400 km'], answer: 1,
      hint: 'The three cities are the corners of a triangle. The third side must lie between the difference and the sum of the other two.', solution: ['880 − 316 = 564 and 880 + 316 = 1196, so the distance is between 564 km and 1196 km.', 'Only <b>about 1180 km</b> fits. (It is about 1180 km: the three cities lie almost in a straight line.)'] },
    { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'In the Robotics CCA, Hafiz, Nurul, Ravi and Mei Ling have each cut one aluminium rod: 3 cm, 4 cm, 6 cm and 9 cm. The team wants a triangular bracket that uses three of the rods, and they agree to try every choice before deciding. How many different choices of three rods make a triangle?', template: '{0}', blanks: [{ answer: 2 }],
      hint: 'There are only 4 ways to leave one rod out. Test each with the side rule.', solution: ['3, 4, 6: 3 + 4 &gt; 6 ✓', '3, 4, 9: 7 &lt; 9 ✗. 3, 6, 9: 9 = 9 ✗ (flat).', '4, 6, 9: 10 &gt; 9 ✓', 'So <b>2</b> choices. Listing every case is how a team makes sure nobody\'s idea is missed.'] },
    { id: 'i', level: 2, exam: true, type: 'mcq', prompt: 'For the Student Council election, Chloe makes a name stand from a strip of card 8 cm wide. She folds it along two lines into three strips, the two outer strips each ' + A_ + ' cm wide, and stands it up as a triangular tube. Which value of ' + A_ + ' works?', options: ['1', '2', '3', '4'], answer: 2,
      art: () => svg('0 0 320 90', `<rect x="10" y="20" width="300" height="50" fill="#ffe2a8" stroke="${INK}" stroke-width="2.5"/><path d="M85 20 V70 M235 20 V70" stroke="#d6453a" stroke-width="2" stroke-dasharray="6 5"/>` + T(47, 50, 'a', { size: 15 }) + T(160, 50, '8 − 2a', { size: 15 }) + T(272, 50, 'a', { size: 15 }) + T(160, 14, '8 cm', { size: 13, fill: '#0b7a73' }), 'A strip of card 8 cm wide folded along two dashed lines into strips of a, 8 − 2a and a centimetres', 'style="max-width:320px"'),
      hint: 'The tube\'s cross-section is a triangle with sides ' + A_ + ', ' + A_ + ' and 8 − 2' + A_ + '.', solution: ['Need ' + A_ + ' + ' + A_ + ' &gt; 8 − 2' + A_ + ', so ' + A_ + ' &gt; 2; and 8 − 2' + A_ + ' &gt; 0, so ' + A_ + ' &lt; 4.', 'Only <b>3</b> lies strictly between 2 and 4.'] },
    { id: 'j', level: 2, exam: true, type: 'mcq', prompt: 'Five rods of lengths 2, 6, 2, 1 and <i>d</i> are joined end to end to make a five-sided frame that is not flat. Which could <i>d</i> be?', options: ['1', '3', '11', '12'], answer: 1,
      hint: 'Every rod must be shorter than the other four together. Apply it to <i>d</i> and to the 6.', solution: ['<i>d</i> &lt; 2 + 6 + 2 + 1 = 11.', '6 &lt; 2 + 2 + 1 + <i>d</i>, so <i>d</i> &gt; 1.', 'Only <b>3</b> fits.'] },
  ],
  adult: '<b>Syllabus link.</b> The triangle inequality is not stated in the MOE G3 syllabus, but it underlies Sec 1 work on triangles and Sec 2 work on Pythagoras. Simplifying absolute values belongs to Additional Mathematics (Sec 3–4), so Type 2 is enrichment. Type 3 is a first taste of formal proof.<br><b>Common mistakes.</b> Forgetting the "flat" case (5, 8, 13 is not a triangle); in isosceles problems, not testing both cases; dropping absolute-value bars without brackets.<br><b>How this page works.</b> An opening puzzle (closing a Scouts\' bamboo frame) asks pupils to guess first, with feedback on which way to adjust, before the rule appears. Explorers let them stretch a side until the triangle collapses, and move a point inside a triangle. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (explaining the parcel-locker claim), global awareness (distances between Singapore and partner schools in Kuala Lumpur and Jakarta) and collaboration (the Robotics team testing every choice) are practised in the marked questions.',
};

export default { s2t01 };
