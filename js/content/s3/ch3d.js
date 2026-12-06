// S3 Chapter 3 · Method: finding k with algebra. Original content, Singapore context.
import { plane } from './draw.js';

const X = '<i>x</i>', K = '<i>k</i>';

const s3M1 = {
  id: 's3M1',
  title: 'Method: Finding k with Algebra',
  intro: 'When two points lie on the same curve <i>y</i> = [[f:k/x]], their coordinates multiply to the same number. Name the points with one or two letters, write that fact as an equation, and solve.',
  skills: ['Name the points', 'Same product, one equation', 'Solve and check'],
  beyond: 'Beyond O-level',
  practiceTitle: 'Targeted Practice',
  lead: {
    text: '<b>What is "finding k with algebra"?</b> Every point on <i>y</i> = [[f:k/x]] has <i>x</i> × <i>y</i> = <i>k</i>. So if two points M and N are both on the curve, <i>x</i><sub>M</sub><i>y</i><sub>M</sub> = <i>x</i><sub>N</sub><i>y</i><sub>N</sub>. Use the picture to write both points with the same unknown, set the products equal, and solve. Example: on a torn grid, M and N are on the curve; N is 1 right of M and 2 lower. Let M = (1, <i>n</i>), so N = (2, <i>n</i> − 2). Then <i>n</i> = 2(<i>n</i> − 2), <i>n</i> = 4, and <i>k</i> = 4.',
    art: () => plane({ x0: -0.5, x1: 5, y0: -0.5, y1: 5, s: 34, xt: 1, yt: 1, curves: [{ f: x => 4 / x, from: 0.85, to: 5, color: '#4b4fc9' }], pts: [{ x: 1, y: 4, label: 'M', d: 'ne' }, { x: 2, y: 2, label: 'N', d: 'ne' }], segs: [[1, 4, 2, 4, { color: '#e0564a', dash: true }], [2, 4, 2, 2, { color: '#e0564a', dash: true }]], maxw: 220, label: 'Grid points M(1, 4) and N(2, 2) on y = 4/x; N is 1 right and 2 down from M' }),
  },
  types: [
    {
      label: 'The method', title: 'A rectangle and a square', icon: '🔧', idea: 'Same product',
      master: {
        prompt: 'Rectangle OABC has A on the positive <i>y</i>-axis and C on the positive <i>x</i>-axis, with AB = 3. Square CDEF has F on the positive <i>x</i>-axis and D on BC, with BC = 2CD. B and E both lie on <i>y</i> = [[f:k/x]]. Find ' + K + '.',
        art: () => plane({ x0: -0.6, x1: 7.5, y0: -0.6, y1: 7, s: 30, xt: 1, yt: 1, labels: false, polys: [{ pts: [[0, 0], [3, 0], [3, 6], [0, 6]], fill: '#eef1ff', stroke: '#1f2a44' }, { pts: [[3, 0], [6, 0], [6, 3], [3, 3]], fill: '#e3f6ee', stroke: '#1f2a44' }], curves: [{ f: x => 18 / x, from: 2.6, to: 7.5, color: '#4b4fc9' }], pts: [{ x: 0, y: 6, label: 'A', d: 'w' }, { x: 3, y: 6, label: 'B', d: 'ne' }, { x: 3, y: 0, label: 'C', d: 's' }, { x: 3, y: 3, label: 'D', d: 'nw' }, { x: 6, y: 3, label: 'E', d: 'ne' }, { x: 6, y: 0, label: 'F', d: 's' }], maxw: 280, label: 'Rectangle OABC and square CDEF side by side; B and E on the same hyperbola' }),
        steps: [
          { why: 'Step 1: name the points with one letter. Let BC = <i>b</i>.', text: 'B = (3, <i>b</i>). The square has side CD = [[f:b/2]], so E = (3 + [[f:b/2]], [[f:b/2]]).' },
          { why: 'Step 2: B and E are on the same curve, so their products are equal.', text: '3<i>b</i> = (3 + [[f:b/2]]) · [[f:b/2]] = [[f:3b/2]] + [[f:b²/4]].' },
          { why: 'Step 3: solve (<i>b</i> &gt; 0).', text: '[[f:3b/2]] = [[f:b²/4]], so <i>b</i> = 6, and <b>' + K + ' = 3 × 6 = 18</b>.' },
        ],
        tip: 'Use as few letters as possible: one unknown length, with every point written in terms of it. Then "same product" gives the equation. Check at the end: E = (6, 3), and 6 × 3 = 18 ✓.',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'Square AEOC has O at the origin, E on the <i>y</i>-axis, C on the <i>x</i>-axis and A at the top right. The curve <i>y</i> = [[f:k/x]] meets AC at B and EA at D. AB = 3, and the line <i>y</i> = [[f:1/4]]' + X + ' passes through B. Find ' + K + '.', options: ['2', '3', '4', '8'], answer: 2,
          hint: 'Let the side be <i>s</i>. Then B = (<i>s</i>, <i>s</i> − 3).', solution: ['B is on <i>y</i> = [[f:1/4]]' + X + ': <i>s</i> − 3 = [[f:s/4]], so <i>s</i> = 4 and B = (4, 1).', K + ' = 4 × 1 = <b>4</b>.'] },
        { id: '1b', level: 2, type: 'mcq', prompt: 'A and C are on <i>y</i> = [[f:k/x]] in quadrant II, with A nearer the <i>y</i>-axis. AB is perpendicular to the <i>y</i>-axis at B, and CD is perpendicular to the <i>x</i>-axis at D. The area of triangle ACO is 4 and CD : OB = 1 : 3. Find ' + K + '.', options: ['−12', '−9', '−6', '−3'], answer: 3,
          hint: 'Let A = (<i>a</i>, [[f:k/a]]). CD : OB = 1 : 3 gives C = (3<i>a</i>, [[f:k/3a]]).', solution: ['Area ACO = [[f:1/2]]|<i>a</i> · [[f:k/3a]] − 3<i>a</i> · [[f:k/a]]| = [[f:1/2]] · [[f:8|k|/3]] = [[f:4|k|/3]].', '[[f:4|k|/3]] = 4, |' + K + '| = 3, and quadrant II means <b>' + K + ' = −3</b>.'] },
      ],
    },
    {
      label: 'Using it', title: 'A parallelogram on a hyperbola', icon: '✔', idea: 'Move along a side',
      master: {
        prompt: 'Parallelogram ABCD has A(−1, 0) and B(0, −2); C and D lie on <i>y</i> = [[f:k/x]] (' + X + ' &gt; 0). Side AD meets the <i>y</i>-axis at E, and the area of BCDE is 5 times the area of triangle ABE. Find ' + K + '.',
        steps: [
          { why: 'Name D = (<i>p</i>, <i>q</i>). Moving from A to B is 1 right and 2 down, so C is D moved the same way.', text: 'C = (<i>p</i> + 1, <i>q</i> − 2).' },
          { why: 'Same product for C and D.', text: '<i>pq</i> = (<i>p</i> + 1)(<i>q</i> − 2), so <i>q</i> = 2<i>p</i> + 2.' },
          { why: 'Where AD meets the <i>y</i>-axis.', text: 'AD goes from (−1, 0) to (<i>p</i>, 2<i>p</i> + 2): gradient 2, so E = (0, 2). Triangle ABE has base BE = 4 and height 1: area 2.' },
          { why: 'Parallelogram = ABE + BCDE = 2 + 10 = 12. Its area is also base × height from vectors AB = (1, −2) and AD = (<i>p</i> + 1, <i>q</i>).', text: '|1 · <i>q</i> + 2(<i>p</i> + 1)| = 4<i>p</i> + 4 = 12, so <i>p</i> = 2, <i>q</i> = 6, <b>' + K + ' = 12</b>.' },
        ],
        tip: 'In a parallelogram, the same "step" takes A to B and D to C. That gives two points on the curve in terms of the same letters.',
      },
      practice: [
        { id: '2a', level: 3, type: 'blanks', prompt: 'A and B are on <i>y</i> = [[f:k/x]] (' + K + ' ≠ 0) in quadrant II, with A to the right of B. A has ' + X + '-coordinate −1, and ∠AOB = ∠ABO = 45°. Find ' + K + ' as an exact value.', template: K + ' = {0}', blanks: [{ kind: 'exact', answer: '-(1+√5)/2', signed: true }],
          hint: 'Triangle AOB has a right angle at A and AO = AB. Let A = (−1, <i>a</i>) with <i>a</i> = −' + K + ' &gt; 0, and turn the vector AO through 90°.', solution: ['AO = (1, −<i>a</i>). Turning it 90° (towards the left) gives AB = (−<i>a</i>, −1), so B = (−1 − <i>a</i>, <i>a</i> − 1).', 'Same product: (−1 − <i>a</i>)(<i>a</i> − 1) = −<i>a</i>, so <i>a</i>² − <i>a</i> − 1 = 0, <i>a</i> = [[f:1 + √5/2]].', K + ' = −<i>a</i> = <b>−[[f:1 + √5/2]]</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'On a torn grid, M and N are on <i>y</i> = [[f:k/x]]. N is 2 units right of M and 4 units lower, and M has <i>x</i>-coordinate 1. Find ' + K + '.', template: K + ' = {0}', blanks: [{ answer: 6 }],
      hint: 'Let M = (1, <i>n</i>), so N = (3, <i>n</i> − 4).', solution: ['<i>n</i> = 3(<i>n</i> − 4), so <i>n</i> = 6.', 'M = (1, 6): <b>' + K + ' = 6</b>. Check: N = (3, 2) and 3 × 2 = 6 ✓'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'A(<i>a</i>, 6) and B(<i>a</i> + 3, 2) both lie on <i>y</i> = [[f:k/x]]. Find <i>a</i> and ' + K + '.', template: '<i>a</i> = {0}, ' + K + ' = {1}', blanks: [{ answer: 1.5, label: 'a' }, { answer: 9, label: 'k' }],
      hint: 'Same product: 6<i>a</i> = 2(<i>a</i> + 3).', solution: ['6<i>a</i> = 2<i>a</i> + 6, so <b><i>a</i> = 1.5</b> and <b>' + K + ' = 9</b>. Check: B = (4.5, 2), 4.5 × 2 = 9 ✓'] },
    { id: 'c', level: 2, exam: true, type: 'blanks', prompt: 'Rectangle OABC has A on the positive <i>y</i>-axis and C on the positive <i>x</i>-axis, and its area is 12. The curve <i>y</i> = [[f:k/x]] (' + X + ' &gt; 0) passes through the midpoint D of AB and through E on BC. Find ' + K + ' and [[f:CE/CB]].', template: K + ' = {0}; [[f:CE/CB]] = {1}', blanks: [{ answer: 6, label: 'k' }, { answer: 0.5, label: 'CE/CB' }],
      hint: 'Let B = (<i>w</i>, <i>h</i>) with <i>wh</i> = 12. Then D = ([[f:w/2]], <i>h</i>) and E = (<i>w</i>, <i>e</i>).', solution: ['D on the curve: ' + K + ' = [[f:w/2]] · <i>h</i> = [[f:12/2]] = <b>6</b>.', 'E on the curve: <i>we</i> = 6 = [[f:wh/2]], so <i>e</i> = [[f:h/2]]: E is the midpoint of BC and [[f:CE/CB]] = <b>[[f:1/2]]</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Uses O-level skills (coordinates, simultaneous and quadratic equations) on hyperbola problems that go beyond the syllabus.<br><b>Common mistakes.</b> Using too many letters, so the equations do not close up; forgetting the sign of <i>k</i> in quadrants II and IV; mixing up which way the "step" goes in a parallelogram.<br><b>Tip.</b> Write the check at the end: multiply the coordinates of each point.',
};

export default { s3M1 };
