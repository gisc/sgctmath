// S2 Chapter 1 · Triangles — topic 2 (areas in triangles). Original content, Singapore context.
import { frac, parseNum } from '../../format.js';
import { geo, lerp, mid, meet, foot } from './draw.js';

const F = (a, b) => frac(a, b);
const S = 'S<sub>△';
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;

// Hook plot: BC = 12 m, height 9 m, area 54 m².
const HP = { A: [4, 9], B: [0, 0], C: [12, 0] };
// Type 1 master: D, E, F midpoints of BC, AD, CE.
const M1 = (() => { const A = [1.5, 4], B = [0, 0], C = [6, 0], D = mid(B, C), E = mid(A, D), Fp = mid(C, E); return { A, B, C, D, E, F: Fp }; })();
// Type 2 master: BE = 2AE, D chosen so that the shaded areas are equal (DC = 2AD).
const M2 = (() => { const A = [2, 4], B = [0, 0], C = [6, 0], E = lerp(A, B, 1 / 3), D = lerp(A, C, 1 / 3); return { A, B, C, D, E, F: meet(B, D, C, E) }; })();
// Type 3 explorer: AB = AC = 10, BC = 12.
const I3 = { A: [6, 8], B: [0, 0], C: [12, 0] };

const s2t02 = {
  id: 's2t02',
  title: 'Areas in Triangles',
  beyond: 'Sec 2 enrichment',
  intro: 'One formula, area = ' + F(1, 2) + ' × base × height, used cleverly. Triangles that share a height have areas in the ratio of their bases; a median cuts a triangle into two equal halves; and the same area worked out in two ways gives a missing height.',
  skills: ['Medians halve the area', 'Same height: compare the bases', 'Work out the area twice'],
  hook: {
    kicker: 'Start here',
    title: 'Three fair plots from one triangle',
    story: 'The school\'s Eco Club has a triangular garden plot ABC beside the canteen. Side BC is <b>12 m</b> long. Three classes, 2E1, 2E2 and 2E3, will each look after one part. The plan is to run two straight fences from corner A down to side BC.',
    talk: [
      { who: 'arjun', mood: 'think', text: 'Split the angle at A into three equal angles. Then the plots are fair.' },
      { who: 'chloe', mood: 'think', text: 'I\'m not sure. The middle plot looks thinner at the top but wider at the bottom.' },
      { who: 'aisyah', mood: 'happy', text: 'What really matters is the area each class gets, not the angle.' },
    ],
    try: {
      ask: 'Where should the two fences meet BC so that the three plots have <b>equal areas</b>? Give each distance from B.',
      template: 'First fence {0} m from B, second fence {1} m from B', blanks: [{ answer: 4, label: 'first fence' }, { answer: 8, label: 'second fence' }],
      nudge: v => {
        const p = num(v[0]), q = num(v[1]);
        if (!(p > 0 && q > p && q < 12)) return 'Choose two distances between 0 and 12 m, the first smaller than the second.';
        return `With fences at ${p} m and ${q} m, the three plots have bases ${r2(p)} m, ${r2(q - p)} m and ${r2(12 - q)} m along BC, and they all reach up to A. Do plots with the same height and equal bases have equal areas?`;
      },
    },
    explorer: {
      title: 'Slide one fence along BC',
      intro: 'The plot is 12 m along BC and 9 m high, so its area is 54 m². Slide the foot D of a fence and watch the two areas.',
      slider: { min: 0, max: 12, step: 0.5, value: 3, label: 'BD', unit: 'm' },
      view: x => {
        const D = [x, 0];
        return {
          svg: geo({ P: { ...HP, D }, segs: 'AB AC BC AD', fills: [['ABD', 'a'], ['ADC', 'b']], lens: [['BC', '12 m', -16]], scale: 22, maxw: 360, lab: { D: 's' }, label: 'Triangular plot ABC with a fence from A to a point D on BC' }),
          readout: `Plot ABD: ${F(1, 2)} × ${x} × 9 = <b>${r2(4.5 * x)} m²</b><br>Plot ADC: ${F(1, 2)} × ${r2(12 - x)} × 9 = <b>${r2(54 - 4.5 * x)} m²</b>`,
          note: x === 6 ? 'D is the midpoint: AD is a <b>median</b>, and the two plots are equal, 27 m² each.' : x === 4 ? 'BD is one third of BC, so plot ABD is one third of the area: 18 m².' : x === 8 ? 'Now plot ADC is one third: 18 m².' : '',
        };
      },
    },
    build: {
      head: 'Now say it with the area formula',
      intro: 'Let the height of A above BC be <i>h</i> m. Type each area; a tick appears when your expression matches.',
      rows: [{ label: 'A plot whose base on BC is <i>x</i> m:', answer: 'xh/2', show: 'xh/2' }, { label: 'The whole plot ABC:', answer: '6h', show: '6h' }],
      after: '<b>Same height:</b> every plot reaches up to A, so area = ' + F(1, 2) + '<i>x h</i> grows in step with the base <i>x</i>. Equal areas need equal bases: <b>4 m, 4 m and 4 m</b>, so the fences meet BC 4 m and 8 m from B.<br>Equal angles at A do not give equal areas: here they would give plots of about 16.5 m², 16.0 m² and 21.4 m², so Chloe was right to be unsure.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'The whole plot has an area of 54 m². With the fences 4 m and 8 m from B, how much area does each class get?', template: '{0} m²', blanks: [{ answer: 18 }],
      hint: 'Each plot has a third of the base, and the same height.', solution: ['Each base is 4 m, a third of 12 m, so each area is a third of 54 m² = <b>18 m²</b>.'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: 'One plot is next to the drain and gets less sun. Let\'s swap plots every term so no class is always stuck with it.' },
      { who: 'leo', mood: 'teach', text: 'Triangles with the same height have areas in the ratio of their bases. That one idea solves every type on this page.' },
    ],
  },
  types: [
    {
      title: 'Medians halve the area', icon: '½', idea: 'Same height, equal bases',
      master: {
        prompt: 'In △ABC, D is the midpoint of BC, E is the midpoint of AD, and F is the midpoint of CE. The area of △ABC is 40 cm². Find the area of the shaded △BEF.',
        art: () => geo({ P: M1, segs: 'AB AC BC AD BE CE BF', fills: [['BEF', 'b']], scale: 52, maxw: 340, lab: { D: 's', E: 'w', F: 'ne' }, label: 'Triangle ABC with D the midpoint of BC, E the midpoint of AD and F the midpoint of CE; triangle BEF is shaded' }),
        try: { template: '{0} cm²', blanks: [{ answer: 10 }], hint: 'Halve step by step: AD halves △ABC, E halves each half again, and BF is a median of △BCE.' },
        steps: [
          { why: 'AD is a median of △ABC (same height from A, equal bases BD = DC).', text: S + 'ABD</sub> = ' + S + 'ACD</sub> = 20 cm².' },
          { why: 'E is the midpoint of AD, so BE is a median of △ABD and CE a median of △ACD.', text: S + 'BDE</sub> = 10 and ' + S + 'CDE</sub> = 10, so ' + S + 'BCE</sub> = 20 cm².' },
          { why: 'F is the midpoint of CE, so BF is a median of △BCE.', text: S + 'BEF</sub> = ' + F(1, 2) + ' × 20 = <b>10 cm²</b>.' },
        ],
        tip: 'A median splits a triangle into two triangles of equal area. Chains of midpoints just keep halving: work outwards from the whole triangle one median at a time.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'BD is a median of △ABC (D is the midpoint of AC). E is the midpoint of BD and F is the midpoint of CE. The area of △AEF is 3 cm². Find the area of △ABC.', template: '{0} cm²', blanks: [{ answer: 12 }],
          art: () => { const A = [2, 4], C = [0, 0], B = [6, 0], D = mid(A, C), E = mid(B, D), Fp = mid(C, E); return geo({ P: { A, B, C, D, E, F: Fp }, segs: 'AB AC BC BD AE CE AF EF', fills: [['AEF', 'a']], scale: 46, maxw: 320, lab: { D: 'w', E: 'n', F: 's' }, label: 'Triangle ABC with D the midpoint of AC, E the midpoint of BD and F the midpoint of CE; triangle AEF is shaded' }); },
          hint: 'Let the area of △ABC be <i>S</i>. Find △ACE in terms of <i>S</i> first.', solution: ['△ABD = △CBD = ' + F('<i>S</i>', 2) + '.', 'E is the midpoint of BD: △AED = △CED = ' + F('<i>S</i>', 4) + ', so △ACE = ' + F('<i>S</i>', 2) + '.', 'F is the midpoint of CE: △AEF = ' + F('<i>S</i>', 4) + ' = 3, so <i>S</i> = <b>12 cm²</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'AD is a median of △ABC, and G is <b>any</b> point on AD. E and F are the midpoints of CG and BG. The area of △ABC is 40 cm². Find the total shaded area, △AEF + △DEF.', template: '{0} cm²', blanks: [{ answer: 20 }],
          art: () => { const B = [0, 0], C = [6, 0], D = [3, 0], A = [2, 4.5], G = lerp(D, A, 0.45), Fp = mid(B, G), E = mid(C, G); return geo({ P: { A, B, C, D, E, F: Fp, G }, segs: 'AB AC BC AD BG CG AE AF EF DE DF', fills: [['AEF', 'a'], ['DEF', 'b']], scale: 46, maxw: 320, lab: { D: 's', G: 'w', F: 'w', E: 'e' }, label: 'Triangle ABC with median AD, a point G on AD, and E, F the midpoints of CG and BG; triangles AEF and DEF are shaded' }); },
          hint: 'EF joins the midpoints of GB and GC, so EF is parallel to BC and half as long. Add the two triangles: they share the base EF.', solution: ['EF ∥ BC and EF = ' + F(1, 2) + 'BC (the midpoint theorem, or similar triangles).', 'The heights of △AEF and △DEF from EF add up to the height of A above BC.', 'So △AEF + △DEF = ' + F(1, 2) + ' × EF × (height of A) = ' + F(1, 2) + ' × ' + F(1, 2) + 'BC × (height of A) = ' + F(1, 2) + ' × 40 = <b>20 cm²</b>, wherever G is.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'G is any point on side BC of △ABC. D is the midpoint of AG, E is the midpoint of BD, and F is the midpoint of CE. The area of △ABC is 24 cm². Find the area of △DEF.', template: '{0} cm²', blanks: [{ answer: 3 }],
          art: () => { const A = [2, 4], B = [0, 0], C = [6, 0], G = [4, 0], D = mid(A, G), E = mid(B, D), Fp = mid(C, E); return geo({ P: { A, B, C, D, E, F: Fp, G }, segs: 'AB AC BC AG BD CE DF', fills: [['DEF', 'b']], scale: 46, maxw: 320, lab: { D: 'e', E: 'n', F: 's', G: 's' }, label: 'Triangle ABC with G on BC, D the midpoint of AG, E the midpoint of BD and F the midpoint of CE; triangle DEF is shaded' }); },
          hint: 'D is halfway up AG, so D is half as high above BC as A is. What does that make △DBC?', solution: ['D is the midpoint of AG, so its height above BC is half of A\'s. So △DBC = ' + F(1, 2) + ' × 24 = 12.', 'E is the midpoint of BD: △DEC = ' + F(1, 2) + ' × 12 = 6.', 'F is the midpoint of CE: △DEF = ' + F(1, 2) + ' × 6 = <b>3 cm²</b>.'] },
      ],
    },
    {
      title: 'Same height: compare the bases', icon: '📐', idea: 'Area ratio = base ratio',
      master: {
        prompt: 'In △ABC, E is on AB with BE = 2AE, and D is on AC. BD and CE meet at F. The two shaded triangles, △BEF and △DFC, have equal areas, and the area of △ABC is 30 cm². Find the area of △ABD.',
        art: () => geo({ P: M2, segs: 'AB AC BC BD CE', fills: [['BEF', 'a'], ['DFC', 'a']], scale: 50, maxw: 320, lab: { E: 'w', D: 'e', F: 's' }, label: 'Triangle ABC with E on AB and D on AC; BD and CE meet at F; triangles BEF and DFC are shaded' }),
        try: { template: '{0} cm²', blanks: [{ answer: 10 }], hint: 'Add the unshaded △BFC to each shaded triangle. What do you get?' },
        steps: [
          { why: 'Add △BFC to both equal shaded triangles.', text: S + 'BEC</sub> = ' + S + 'BDC</sub>.' },
          { why: '△BEC and △ABC share the height from C, and BE = ' + F(2, 3) + 'AB.', text: S + 'BEC</sub> = ' + F(2, 3) + ' × 30 = 20 cm², so ' + S + 'BDC</sub> = 20 cm² too.' },
          { why: 'The rest of △ABC is △ABD.', text: S + 'ABD</sub> = 30 − 20 = <b>10 cm²</b>.' },
        ],
        tip: 'Equal pieces plus a shared piece give equal wholes. Look for a triangle you can add to (or take from) both sides, then compare bases along one line.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'D is a point on side BC of △ABC, and E, F divide AD into three equal parts (E nearer A). The shaded areas are ' + 'S<sub>1</sub> = △BDF and S<sub>2</sub> = △ACE, with S<sub>1</sub> + S<sub>2</sub> = 7 cm². Find the area of △ABC.', template: '{0} cm²', blanks: [{ answer: 21 }],
          art: () => { const A = [5, 4], B = [0, 0], C = [6.2, 0], D = [3.5, 0], E = lerp(A, D, 1 / 3), Fp = lerp(A, D, 2 / 3); return geo({ P: { A, B, C, D, E, F: Fp }, segs: 'AB AC BC AD BF CE', fills: [['BDF', 'a'], ['ACE', 'b']], scale: 46, maxw: 320, lab: { D: 's', E: 'w', F: 'w' }, label: 'Triangle ABC with D on BC and E, F the trisection points of AD; triangles BDF and ACE are shaded' }); },
          hint: '△BDF is a third of △ABD (base DF on AD). △ACE is a third of △ACD.', solution: ['S<sub>1</sub> = ' + F(1, 3) + '△ABD and S<sub>2</sub> = ' + F(1, 3) + '△ACD.', 'S<sub>1</sub> + S<sub>2</sub> = ' + F(1, 3) + '(△ABD + △ACD) = ' + F(1, 3) + '△ABC = 7.', '△ABC = <b>21 cm²</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'In △ABC, ∠BAC = 90°, AB = 6 cm and AC = 8 cm. D is on BC with CD = 2BD, E is the midpoint of AC, and BE meets AD at F. Find the area of the shaded quadrilateral DCEF.', template: '{0} cm²', blanks: [{ answer: 10 }],
          art: () => { const A = [0, 0], B = [0, 6], C = [8, 0], D = lerp(B, C, 1 / 3), E = mid(A, C), Fp = meet(A, D, B, E); return geo({ P: { A, B, C, D, E, F: Fp }, segs: 'AB AC BC AD BE', fills: [['DCEF', 'b']], right: ['BAC'], scale: 30, maxw: 300, lab: { F: 'w', E: 's', D: 'ne' }, label: 'Right-angled triangle ABC with the right angle at A; D on BC with CD = 2BD, E the midpoint of AC; AD and BE meet at F; quadrilateral DCEF is shaded' }); },
          hint: 'Put A at (0, 0), B at (0, 6), C at (8, 0). Find D, E and F, then split DCEF into two triangles.', solution: ['D = (' + F(8, 3) + ', 4), E = (4, 0).', 'F is where AD meets BE: F = (2, 3).', 'Split DCEF along DE: △DCE = ' + F(1, 2) + ' × 4 × 4 = 8 and △DEF = 2.', 'DCEF = <b>10 cm²</b>. (Check: △ABE = 12, △ABF = 6, so △AFE = 6 and DCEF = △ADC − △AFE = 16 − 6 = 10.)'] },
        { id: '2c', level: 3, type: 'blanks', prompt: '△ABC has area 1. Extend each side by its own length, in the same turning direction: AB past B to B<sub>1</sub> with BB<sub>1</sub> = AB, BC past C to C<sub>1</sub>, and CA past A to A<sub>1</sub>. This makes △A<sub>1</sub>B<sub>1</sub>C<sub>1</sub>. Do the same to it to get △A<sub>2</sub>B<sub>2</sub>C<sub>2</sub>, and once more to get △A<sub>3</sub>B<sub>3</sub>C<sub>3</sub>. Find its area.', template: '{0}', blanks: [{ answer: 343 }],
          art: () => { const A = [1, 2], B = [0, 0], C = [3, 0], B1 = lerp(A, B, 2), C1 = lerp(B, C, 2), A1 = lerp(C, A, 2); return geo({ P: { A, B, C, 'A₁': A1, 'B₁': B1, 'C₁': C1 }, segs: 'AB BC CA A₁B₁ B₁C₁ C₁A₁ BB₁ CC₁ AA₁', fills: [['ABC', 'b']], scale: 40, maxw: 300, label: 'Triangle ABC with each side extended by its own length to make the larger triangle A1B1C1' }); },
          hint: 'Find the area of △A<sub>1</sub>B<sub>1</sub>C<sub>1</sub> first. Join A<sub>1</sub>B, B<sub>1</sub>C and C<sub>1</sub>A to cut it into 7 triangles.', solution: ['△BB<sub>1</sub>C: base BB<sub>1</sub> = AB on the same line, same height from C, so it has area 1. And CC<sub>1</sub> = BC, so △B<sub>1</sub>CC<sub>1</sub> also has area 1: △BB<sub>1</sub>C<sub>1</sub> = 2.', 'The same happens at the other two corners, so △A<sub>1</sub>B<sub>1</sub>C<sub>1</sub> = 1 + 3 × 2 = 7.', 'Each round multiplies the area by 7: 7 × 7 × 7 = <b>343</b>.'] },
      ],
    },
    {
      title: 'Work out the area twice', icon: '⟂', idea: 'base × height, both ways',
      master: {
        prompt: 'In △ABC, ∠ACB = 90°, AC = 12 cm, BC = 9 cm and AB = 15 cm. Find the height CD from C to AB.',
        art: () => { const C = [0, 0], B = [0, 9], A = [12, 0]; return geo({ P: { A, B, C, D: foot(C, A, B) }, segs: 'AB BC CA', dash: 'CD', right: ['BCA', 'CDA'], lens: [['CA', '12', -16], ['BC', '9', -14], ['AB', '15', -16]], scale: 18, maxw: 280, label: 'Right-angled triangle ABC with the right angle at C, AC = 12, BC = 9, AB = 15, and the height CD to AB' }); },
        try: { template: 'CD = {0} cm', blanks: [{ answer: 7.2 }], hint: 'The area is easy with the two shorter sides as base and height. Then use AB as the base instead.' },
        steps: [
          { why: 'Use the two sides that meet at the right angle.', text: 'Area = ' + F(1, 2) + ' × 12 × 9 = 54 cm².' },
          { why: 'Now take AB as the base: its height is CD.', text: F(1, 2) + ' × 15 × CD = 54.' },
          { why: 'Solve.', text: 'CD = 108 ÷ 15 = <b>7.2 cm</b>. (Check: it is shorter than both 9 and 12, as a height must be.)' },
        ],
        tip: 'Same area, two ways: base<sub>1</sub> × height<sub>1</sub> = base<sub>2</sub> × height<sub>2</sub>. In a right-angled triangle, the height to the longest side = product of the two shorter sides ÷ longest side.',
      },
      explorer: {
        title: 'Slide O along the base',
        intro: 'The same idea, used on another triangle: in △ABC, AB = AC = 10 and BC = 12, so the height from A is 8. O moves along BC; OM and ON are its distances to AB and AC. Watch their sum.',
        slider: { min: 0, max: 12, step: 1, value: 3, label: 'BO', unit: '' },
        view: x => {
          const O = [x, 0], M = foot(O, I3.A, I3.B), N = foot(O, I3.A, I3.C), om = Math.hypot(O[0] - M[0], O[1] - M[1]), on = Math.hypot(O[0] - N[0], O[1] - N[1]);
          return {
            svg: geo({ P: { ...I3, O, M, N }, segs: 'AB AC BC AO', dash: 'OM ON', fills: [['ABO', 'a'], ['AOC', 'b']], right: x > 0 && x < 12 ? ['OMA', 'ONA'] : [], scale: 22, maxw: 340, lab: { O: 's', M: 'w', N: 'e' }, label: 'Isosceles triangle ABC with O on BC and perpendiculars OM to AB and ON to AC' }),
            readout: `OM = ${r2(om)}, ON = ${r2(on)}, so OM + ON = <b>${r2(om + on)}</b><br>△ABO + △ACO = ${F(1, 2)} × 10 × OM + ${F(1, 2)} × 10 × ON = ${r2(5 * (om + on))} = area of △ABC`,
            note: x === 6 ? 'At the midpoint OM = ON = 4.8. The sum stays 9.6 everywhere: it is the height from B to AC.' : x === 0 ? 'At B, OM = 0 and ON is the full height from B to AC: 9.6.' : '',
          };
        },
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'In △ABC, AB = 4 cm and BC = 10 cm. AD is the height to BC and CE is the height to AB. Find AD : CE in simplest form.', template: 'AD : CE = {0} : {1}', blanks: [{ answer: 2, size: 'sm' }, { answer: 5, size: 'sm' }],
          art: () => { const B = [0, 0], C = [10, 0], A = [4 * Math.cos(75 * Math.PI / 180), 4 * Math.sin(75 * Math.PI / 180)]; return geo({ P: { A, B, C, D: foot(A, B, C), E: foot(C, A, B) }, segs: 'AB BC CA', dash: 'AD CE', right: ['ADC', 'CEB'], scale: 30, maxw: 320, lab: { D: 's', E: 'w' }, label: 'Triangle ABC with heights AD to BC and CE to AB' }); },
          hint: 'Area = ' + F(1, 2) + ' × BC × AD = ' + F(1, 2) + ' × AB × CE.', solution: ['10 × AD = 4 × CE, so AD : CE = 4 : 10 = <b>2 : 5</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'Rectangle ABCD has AB = 6 cm and AD = 8 cm, so its diagonals are 10 cm and cross at O. P is any point on AB. PE ⊥ AC at E and PF ⊥ BD at F. Find PE + PF.', template: '{0} cm', blanks: [{ answer: 4.8 }],
          art: () => { const A = [0, 6], B = [0, 0], C = [8, 0], D = [8, 6], O = [4, 3], P = [0, 2.4]; return geo({ P: { A, B, C, D, O, P, E: foot(P, A, C), F: foot(P, B, D) }, segs: 'AB BC CD DA AC BD PO', dash: 'PE PF', right: ['PEC', 'PFD'], scale: 30, maxw: 300, lab: { O: 'e', E: 'n', F: 's' }, label: 'Rectangle ABCD with diagonals meeting at O; P on AB with perpendiculars PE to AC and PF to BD' }); },
          hint: 'Join PO. Then △AOB is split into △APO and △BPO, with bases OA = OB = 5.', solution: ['△AOB is a quarter of the rectangle: 48 ÷ 4 = 12 cm².', '△APO + △BPO = ' + F(1, 2) + ' × 5 × PE + ' + F(1, 2) + ' × 5 × PF = 12.', 'PE + PF = 24 ÷ 5 = <b>4.8 cm</b>, wherever P is.'] },
        { id: '3c', level: 2, type: 'blanks', prompt: 'In △ABC, AB = AC = 10 cm and BC = 12 cm. O is any point on BC, with OM ⊥ AB and ON ⊥ AC. Find OM + ON. (The explorer above shows this triangle.)', template: '{0} cm', blanks: [{ answer: 9.6 }],
          hint: 'The height from A to BC is 8 cm (it meets BC at its midpoint). Join AO and add the areas of △ABO and △ACO.', solution: ['Area of △ABC = ' + F(1, 2) + ' × 12 × 8 = 48 cm².', '△ABO + △ACO = ' + F(1, 2) + ' × 10 × OM + ' + F(1, 2) + ' × 10 × ON = 5(OM + ON) = 48.', 'OM + ON = <b>9.6 cm</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'AD is a median of △ABC, and BE is a median of △ABD. The area of △ABC is 40 cm² and BD = 5 cm. What is the height of △BDE from E to BD?', options: ['2 cm', '4 cm', '8 cm', '5 cm'], answer: 1,
      art: () => { const A = [2, 4], B = [0, 0], C = [6, 0], D = [3, 0], E = mid(A, D); return geo({ P: { A, B, C, D, E }, segs: 'AB AC BC AD BE', scale: 40, maxw: 260, lab: { D: 's', E: 'e' }, label: 'Triangle ABC with median AD and BE a median of triangle ABD' }); },
      hint: '△ABD = 20, so △BDE = 10.', solution: ['△BDE = ' + F(1, 4) + ' × 40 = 10 cm².', F(1, 2) + ' × 5 × height = 10, so the height is <b>4 cm</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'A community garden has a triangular bed ABC of 160 m². D is the midpoint of AB; E is the midpoint of CD; F is the midpoint of BE. The volunteers plant herbs in △AEF. What area is that?', options: ['80 m²', '40 m²', '20 m²', '60 m²'], answer: 1,
      art: () => { const A = [0, 4], C = [6, 4], B = [2.5, 0], D = mid(A, B), E = mid(C, D), Fp = mid(B, E); return geo({ P: { A, B, C, D, E, F: Fp }, segs: 'AB BC CA CD AE BE AF', fills: [['AEF', 'e']], scale: 40, maxw: 280, lab: { D: 'w', E: 'n', F: 'e' }, label: 'Triangle ABC (A top left, C top right, B bottom) with D the midpoint of AB, E the midpoint of CD, F the midpoint of BE; triangle AEF is shaded' }); },
      hint: 'Halve along each median in turn: CD, then AE and BE, then AF.', solution: ['△ACD = △BCD = 80. E halves both: △AED = △BED = 40, so △ABE = 80.', 'AF is a median of △ABE: △AEF = <b>40 m²</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'D is on AB with AD = 2BD, and E is the midpoint of BC. AE and CD meet at F. The area of △ABC is 24 cm². Find S<sub>1</sub> − S<sub>2</sub>, where S<sub>1</sub> = △ADF and S<sub>2</sub> = △CEF.', template: '{0} cm²', blanks: [{ answer: 4 }],
      art: () => { const A = [2, 4], B = [0, 0], C = [6, 0], D = lerp(A, B, 2 / 3), E = mid(B, C), Fp = meet(A, E, C, D); return geo({ P: { A, B, C, D, E, F: Fp }, segs: 'AB AC BC AE CD', fills: [['ADF', 'a'], ['CEF', 'b']], scale: 46, maxw: 300, lab: { D: 'w', E: 's', F: 'n' }, label: 'Triangle ABC with D on AB and E the midpoint of BC; AE and CD meet at F; triangles ADF and CEF are shaded' }); },
      hint: 'Add △AFC to each: S<sub>1</sub> + △AFC = △ADC, and S<sub>2</sub> + △AFC = △AEC.', solution: ['△ADC = ' + F(2, 3) + ' × 24 = 16; △AEC = ' + F(1, 2) + ' × 24 = 12.', 'S<sub>1</sub> − S<sub>2</sub> = 16 − 12 = <b>4 cm²</b>.'] },
    { id: 'd', level: 3, type: 'blanks', prompt: 'In △ABC, D is the midpoint of AC and E is on BC with CE = 2BE. AE and BD meet at O. Find the ratio of the area of △BOE to the area of quadrilateral OECD.', template: '{0} : {1}', blanks: [{ answer: 1, size: 'sm' }, { answer: 5, size: 'sm' }],
      art: () => { const A = [1, 4], B = [0, 0], C = [6, 0], D = mid(A, C), E = lerp(B, C, 1 / 3), O = meet(A, E, B, D); return geo({ P: { A, B, C, D, E, O }, segs: 'AB AC BC AE BD', fills: [['BOE', 'a'], ['OECD', 'b']], scale: 46, maxw: 300, lab: { O: 'w', E: 's', D: 'e' }, label: 'Triangle ABC with D the midpoint of AC and E on BC with CE = 2BE; AE and BD meet at O' }); },
      hint: 'Let the area of △ABC be 6 units. Find △BOE by comparing heights, or put the triangle on a grid.', solution: ['Take A(0, 3), B(0, 0), C(3, 0): area 4.5. Then E(1, 0), D(1.5, 1.5) and O(0.75, 0.75).', '△BOE = ' + F(1, 2) + ' × 1 × 0.75 = 0.375.', '△BDC = ' + F(1, 2) + ' × 4.5 = 2.25, so OECD = 2.25 − 0.375 = 1.875.', '0.375 : 1.875 = <b>1 : 5</b>.'] },
    { id: 'e', level: 3, type: 'blanks', prompt: 'The area of △ABC is 2 cm². Extend CA past A to F so that AF = CA, AB past B to D so that BD = 2AB, and BC past C to E so that CE = 3CB. Find the area of △DEF.', template: '{0} cm²', blanks: [{ answer: 36 }],
      art: () => { const A = [0, 3], B = [0, 0], C = [4, 0], Fp = lerp(C, A, 2), D = lerp(A, B, 3), E = lerp(B, C, 4); return geo({ P: { A, B, C, D, E, F: Fp }, segs: 'AB BC CA DE EF FD AF BD CE', fills: [['ABC', 'b']], scale: 14, maxw: 320, label: 'Small triangle ABC inside the large triangle DEF, made by extending the sides of ABC' }); },
      hint: 'Join AE, BF and CD to cut △DEF into 7 triangles. Compare each one with △ABC using bases on the same line.', solution: ['Take A(0, 3), B(0, 0), C(4, 0) (area 6) and scale at the end.', 'F = (−4, 6), D = (0, −6), E = (16, 0). Area of △DEF = 108 = 18 × 6.', 'So △DEF is 18 times △ABC: 18 × 2 = <b>36 cm²</b>.'] },
    { id: 'w1', level: 2, think: 'create', type: 'proof', prompt: 'Invent your own: Chloe is designing a triangular class banner ABC with BC = 12 cm along the bottom. She wants a line from A to a point D on BC that splits the banner into two colours, with △ABD having exactly twice the area of △ADC. Draw a triangle of your own, choose D and explain why it works. Then find a point E on AC so that the line BE cuts the banner exactly in half.',
      hint: 'Both triangles have the same height from A to BC. So their areas are in the same ratio as their bases.', solution: ['△ABD and △ADC share the height from A, so area ABD : area ADC = BD : DC.', 'For 2 : 1, take <b>BD = 8 cm and DC = 4 cm</b>. This works for every triangle with BC = 12 cm, whatever shape you drew.', 'For E: △ABE and △CBE share the height from B to AC, so E must be the <b>midpoint of AC</b>.', 'Test with numbers: if the height from A is 6 cm, the areas are 24 cm² and 12 cm².'],
      checklist: ['I chose BD = 8 cm and DC = 4 cm (BD : DC = 2 : 1).', 'I explained that the two triangles share a height, so their areas are in the ratio of their bases.', 'I chose E as the midpoint of AC and checked my design with actual numbers.'] },
    { id: 'w2', level: 2, think: 'check', type: 'blanks', prompt: 'Hafiz works out the height from the right angle to the longest side of a 5-12-13 right-angled triangle and gets 13.2 cm. That cannot be right: a height is never longer than the sides next to it. Find the correct height as a fraction.', template: '{0} cm', blanks: [{ answer: 60 / 13 }],
      hint: 'Area = ' + F(1, 2) + ' × 5 × 12. Then use 13 as the base.', solution: ['Area = 30 cm².', F(1, 2) + ' × 13 × <i>h</i> = 30, so <i>h</i> = <b>' + F(60, 13) + ' cm</b> ≈ 4.6 cm, which is shorter than 5 cm ✓'] },
    { id: 'f', level: 1, exam: true, type: 'mcq', prompt: 'CD is the height and BE is the median from B in △ABC. The area of △ABE is 15 cm² and AB = 10 cm. What is CD?', options: ['3 cm', '6 cm', '9 cm', '12 cm'], answer: 1,
      art: () => { const A = [5, 4], B = [0, 0], C = [7, 0]; return geo({ P: { A, B, C, D: foot(C, A, B), E: mid(A, C) }, segs: 'AB BC CA BE', dash: 'CD', right: ['CDA'], scale: 34, maxw: 280, lab: { D: 'nw', E: 'e' }, label: 'Triangle ABC with height CD to AB and median BE to AC' }); },
      hint: 'The median doubles up: △ABC = 2 × △ABE.', solution: ['△ABC = 30 cm².', F(1, 2) + ' × 10 × CD = 30, so CD = <b>6 cm</b>.'] },
    { id: 'g', level: 1, exam: true, type: 'mcq', prompt: 'AD and BE are medians of △ABC, and DE is joined. What is the ratio of the area of △EDC to the area of △ABC?', options: ['1 : 2', '2 : 3', '1 : 3', '1 : 4'], answer: 3,
      art: () => { const C = [2.5, 4], A = [0, 0], B = [6, 0], D = mid(B, C), E = mid(A, C); return geo({ P: { A, B, C, D, E }, segs: 'AB BC CA AD BE DE', fills: [['EDC', 'b']], scale: 40, maxw: 260, lab: { D: 'e', E: 'w' }, label: 'Triangle ABC with medians AD and BE and the segment DE; triangle EDC is shaded' }); },
      hint: '△ADC is half of △ABC. Then DE is a median of △ADC.', solution: ['△ADC = ' + F(1, 2) + '△ABC, and △EDC = ' + F(1, 2) + '△ADC = ' + F(1, 4) + '△ABC: <b>1 : 4</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Only the area of a triangle (primary) is needed, so this is Sec 2 enrichment. The ideas behind it, area ratios for a shared height and the midpoint theorem in Type 1, question 1b, prepare for similar triangles (Sec 2) and for the midpoint theorem in Chapter 7.<br><b>Common mistakes.</b> Comparing areas of triangles that do not share a height; forgetting that "the area worked out twice" needs the height that belongs to each base.<br><b>How this page works.</b> The opening puzzle (sharing a garden plot fairly) lets pupils guess where the fences go before the idea is named; an explorer shows the areas changing as a fence slides. A second explorer shows that OM + ON stays constant. First attempts are not scored.<br><b>21st Century Competencies.</b> Inventive thinking (designing a banner split in a given ratio), critical thinking (whether a height of 13.2 cm makes sense) and communication (Aisyah\'s plan for sharing the shady plot fairly).',
};

export default { s2t02 };
