// S3 Chapter 6 · Method: the A and 8 shapes (and a rectangle in a triangle). Original content.
import { geo } from './draw.js';

const s3M4 = {
  id: 's3M4',
  title: 'Method: The A and 8 Shapes',
  intro: 'Most similar triangles in a figure come in a few familiar shapes. Learn to spot an "A" (a small triangle inside a big one, sharing a corner) and an "8" (two triangles meeting at a point between them), and you can find the ratio you need in one line.',
  skills: ['The A shape', 'The 8 shape', 'A rectangle in a triangle'],
  practiceTitle: 'Targeted Practice',
  lead: {
    text: '<b>The A shape.</b> D on AB and E on AC with DE ∥ BC: triangle ADE ∼ triangle ABC. If instead ∠AED = ∠B (a "reversed A"), then triangle ADE ∼ triangle ACB. <b>The 8 shape.</b> AC and BD cross at O with AB ∥ CD: triangle AOB ∼ triangle COD. If instead ∠A = ∠D, triangle AOB ∼ triangle DOC. <b>Rectangle in a triangle.</b> A rectangle with one side on BC and its top corners on AB and AC cuts off a small "A": [[f:height left above it/height of triangle]] = [[f:top side/BC]].',
    art: () => geo({ P: { A: [2, 4], B: [0, 0], C: [5, 0], D: [1, 2], E: [3.5, 2], P: [7, 4], Q: [10, 4], O: [8.2, 2.4], R: [7.6, 1.6], S: [9.4, 1.6] }, segs: 'AB BC CA DE PS QR PQ RS', hide: 'O', dots: false, lab: { A: 'n', B: 'sw', C: 'se', D: 'w', E: 'e', P: 'nw', Q: 'ne', R: 'sw', S: 'se' }, scale: 30, maxw: 340, label: 'Left: an A shape, triangle ABC with DE parallel to BC. Right: an 8 shape, PQ parallel to RS with PS and QR crossing' }),
  },
  types: [
    {
      label: 'Model 1', title: 'The A shape', icon: 'A', idea: 'A smaller copy in the corner',
      master: {
        prompt: 'In triangle ABC, AD ⊥ BC at D and BE ⊥ AC at E. AD and BE meet at F. EF = 4, BF = 6 and AE = 8. Find CE.',
        art: () => geo({ P: { A: [3, 8], B: [0, 0], C: [8, 0], D: [3, 0], E: [6, 3.2], F: [3, 1.9] }, segs: 'AB BC CA AD BE', right: ['ADB', 'BEC'], lab: { A: 'n', B: 'sw', C: 'se', D: 's', E: 'ne', F: 'w' }, scale: 26, label: 'Triangle ABC with altitudes AD and BE meeting at F' }),
        try: { ask: 'Have a go first.', template: 'CE = {0}', blanks: [{ answer: 5 }], hint: 'Triangles AEF and BDF are similar (right angles and vertical angles at F). Then triangle BDF ∼ triangle BEC (right angles, shared angle B).' },
        steps: [
          { why: 'Triangle AEF: right angle at E, so AF = √(8² + 4²) = 4√5.', text: 'Triangle BDF ∼ triangle AEF (right angle, equal angles at F).' },
          { why: 'So [[f:DF/BD]] = [[f:EF/AE]] = [[f:1/2]].', text: 'Triangle BDF ∼ triangle BEC (right angles at D and E, shared angle B).' },
          { why: 'So [[f:CE/BE]] = [[f:DF/BD]] = [[f:1/2]], with BE = 6 + 4 = 10.', text: 'CE = <b>5</b>.' },
        ],
        tip: 'Two right angles and a shared (or vertical) angle make an A or an 8 straight away. Look for them whenever a figure has two altitudes.',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'In triangle ABC, BC = 3 and AC = 2.5. The bisector of ∠C meets AB at D, and DM ∥ BC meets AC at M. Find DM.', template: 'DM = {0}', blanks: [{ answer: '15/11' }],
          hint: '∠MDC = ∠DCB = ∠DCM, so MC = DM. Then use the A shape AMD, ACB.', solution: ['Let DM = <i>x</i>. Then MC = <i>x</i> and AM = 2.5 − <i>x</i>.', '[[f:AM/AC]] = [[f:DM/BC]]: [[f:2.5 − x/2.5]] = [[f:x/3]] → <i>x</i> = <b>[[f:15/11]]</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'In triangle ABC, DE ∥ BC (D on AB, E on AC) and F is the midpoint of BC. AF meets DE at G. CG ⊥ DE, CD = 4 and AE = 2. Find [[f:DE/BC]].', template: '{0}', blanks: [{ answer: '1/3' }],
          hint: 'G is the midpoint of DE (two A shapes with the median). So CG is the perpendicular bisector of DE.', solution: ['[[f:DG/BF]] = [[f:AG/AF]] = [[f:GE/FC]] and BF = FC, so DG = GE.', 'CG ⊥ DE through its midpoint, so CE = CD = 4 and AC = 6.', '[[f:DE/BC]] = [[f:AE/AC]] = <b>[[f:1/3]]</b>.'] },
      ],
    },
    {
      label: 'Model 2', title: 'The 8 shape', icon: '8', idea: 'Two triangles meeting at a point',
      master: {
        prompt: 'ABCD is a parallelogram and N is on BA extended beyond A. CN meets BD at E and AD at F. BE = 2ED and EF = 1. Find CN.',
        art: () => geo({ P: { A: [1, 3], B: [0, 0], C: [4, 0], D: [5, 3], N: [2, 6], F: [3, 3], E: [3.33, 2] }, segs: 'AB BC CD DA BD NB CN', dash: 'NA', lab: { A: 'w', B: 'sw', C: 'se', D: 'e', N: 'n', F: 'n', E: 'e' }, scale: 40, label: 'Parallelogram ABCD with N above A on BA extended; CN crosses AD at F and BD at E' }),
        try: { ask: 'Have a go first.', template: 'CN = {0}', blanks: [{ answer: 6 }], hint: 'DF ∥ BC makes an 8 at E. Then NAF and NBC make an A.' },
        steps: [
          { why: '8 shape: triangle DEF ∼ triangle BEC.', text: '[[f:EF/EC]] = [[f:DF/BC]] = [[f:ED/EB]] = [[f:1/2]], so EC = 2, FC = 3 and DF = [[f:1/2]]AD.' },
          { why: 'So F is the midpoint of AD, and AF = [[f:1/2]]BC. A shape: triangle NAF ∼ triangle NBC.', text: '[[f:NF/NC]] = [[f:AF/BC]] = [[f:1/2]], so NF = FC = 3.' },
          { why: 'So:', text: 'CN = 3 + 3 = <b>6</b>.' },
        ],
        tip: 'In a parallelogram or trapezium, every line across it makes 8 shapes with the parallel sides. Chain an 8 and an A to pass a ratio along.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'In triangle ABC, D and E are the midpoints of AC and BC. BD and AE meet at F, and triangle BEF has area 2. Find the area of triangle ABF.', template: '{0}', blanks: [{ answer: 4 }],
          hint: 'DE ∥ AB with DE = [[f:1/2]]AB makes an 8 at F.', solution: ['[[f:FE/FA]] = [[f:DE/AB]] = [[f:1/2]], so AF = 2FE.', 'Triangles ABF and EBF share the height from B: area ABF = 2 × 2 = <b>4</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'In parallelogram ABCD, E is on CD with DE = 2CE. AE meets BD at F, and triangle DEF has area 8. Find the area of quadrilateral CBFE.', template: '{0}', blanks: [{ answer: 22 }],
          hint: 'DE : AB = 2 : 3, so DF : FB = 2 : 3.', solution: ['Area ABF = 8 × [[f:9/4]] = 18 and area ADF = 18 × [[f:2/3]] = 12, so area ABD = 30 = area BCD.', 'CBFE = 30 − 8 = <b>22</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'In triangle ABC, E is on AB and F is on AC with AB = 4AE and AC = 4AF. BF and CE meet at D, and ED = 1. Find EC.', template: 'EC = {0}', blanks: [{ answer: 5 }],
          hint: 'EF ∥ BC with EF = [[f:1/4]]BC.', solution: ['8 shape: [[f:ED/DC]] = [[f:EF/BC]] = [[f:1/4]], so DC = 4.', 'EC = 1 + 4 = <b>5</b>.'] },
      ],
    },
    {
      label: 'Model 3', title: 'A rectangle in a triangle', icon: '▭', idea: 'The top side is an A shape',
      master: {
        prompt: 'A triangular card ABC has BC = 40 cm and altitude AD = 30 cm. A rectangle EFGH with HG twice as long as HE is cut from it, with EF on BC, H on AB and G on AC. Find the perimeter of the rectangle.',
        art: () => geo({ P: { A: [14, 30], B: [0, 0], C: [40, 0], D: [14, 0], E: [5.6, 0], F: [29.6, 0], G: [29.6, 12], H: [5.6, 12], M: [14, 12] }, segs: 'AB BC CA AD EH HG GF', right: ['ADC'], lab: { A: 'n', B: 'sw', C: 'se', D: 's', E: 's', F: 's', G: 'e', H: 'w', M: 'ne' }, scale: 8, label: 'Triangle ABC with altitude AD and rectangle EFGH standing on BC' }),
        try: { ask: 'Have a go first.', template: '{0} cm', blanks: [{ answer: 72 }], hint: 'Let HE = <i>x</i>, HG = 2<i>x</i>. Triangle AHG ∼ triangle ABC, and its height is 30 − <i>x</i>.' },
        steps: [
          { why: 'A shape: [[f:AM/AD]] = [[f:HG/BC]].', text: '[[f:30 − x/30]] = [[f:2x/40]] → 1200 − 40<i>x</i> = 60<i>x</i> → <i>x</i> = 12.' },
          { why: 'Perimeter = 2(<i>x</i> + 2<i>x</i>):', text: '<b>72 cm</b>.' },
        ],
        tip: 'For a square of side <i>a</i> in a triangle with base <i>b</i> and height <i>h</i>: <i>a</i> = [[f:bh/b + h]]. The biggest rectangle has its top at half the height, and its area is half the triangle\'s.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'In triangle ABC, the altitude AD and the base BC are both 10. Rectangle PQMN has P on AB, N on AC and Q, M on BC. Find its perimeter.', template: '{0}', blanks: [{ answer: 20 }],
          hint: '[[f:10 − PQ/10]] = [[f:PN/10]].', solution: ['PN = 10 − PQ, so PN + PQ = 10 and the perimeter is <b>20</b> wherever the rectangle is.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'The Eco Club has a right-angled triangular plot with legs AC = 4 m and BC = 3 m (right angle at C). Plan 1 puts a square pond in the corner C. Plan 2 puts a square pond with one side along the long side AB. Find the side of each pond.', template: 'plan 1: {0} m; plan 2: {1} m', blanks: [{ answer: '12/7' }, { answer: '60/37' }],
          hint: 'Plan 1: [[f:4 − s/4]] = [[f:s/3]]. Plan 2: AB = 5 and the height to AB is [[f:12/5]]; use <i>a</i> = [[f:bh/b + h]].', solution: ['Plan 1: 3(4 − <i>s</i>) = 4<i>s</i> → <i>s</i> = [[f:12/7]] ≈ 1.71 m.', 'Plan 2: <i>a</i> = [[f:5 × 2.4/5 + 2.4]] = [[f:60/37]] ≈ 1.62 m.', 'Plan 1 gives the bigger pond.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'In triangle ABC, BC = 10 and the altitude AD = 6. Square PQMN has P on AB, N on AC and Q, M on BC. Find its side.', template: '{0}', blanks: [{ answer: 3.75 }],
      hint: '<i>a</i> = [[f:bh/b + h]].', solution: ['[[f:10 × 6/16]] = <b>3.75</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'In the same triangle (BC = 10, AD = 6), rectangle PQMN has PN = 2MN. Find its perimeter.', template: '{0}', blanks: [{ answer: '180/11' }],
      hint: '[[f:6 − MN/6]] = [[f:2MN/10]].', solution: ['60 − 10 MN = 12 MN → MN = [[f:30/11]].', 'Perimeter = 6 MN = <b>[[f:180/11]]</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'In the same triangle, what is the largest possible area of a rectangle PQMN?', template: '{0}', blanks: [{ answer: 15 }],
      hint: 'Area = PN × (6 − [[f:6PN/10]]), a quadratic in PN.', solution: ['With PN = <i>x</i>: area = <i>x</i>(6 − 0.6<i>x</i>), largest at <i>x</i> = 5, giving <b>15</b>: half the triangle\'s area of 30.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics: similar triangles (Sec 2). The named shapes are study aids, not syllabus terms; the "largest rectangle" result uses the vertex of a quadratic (Sec 3).<br><b>Tip.</b> When a ratio is hard to reach, chain two shapes: an 8 to cross a parallelogram, then an A to reach the corner.',
};

export default { s3M4 };
