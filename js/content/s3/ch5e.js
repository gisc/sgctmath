// S3 Chapter 5 · Investigation: where should you shoot from? Original content, Singapore context.
import { geo, plane, onCircle } from './draw.js';

const r1 = v => Math.round(v * 10) / 10;
const deg = (P, A, B) => { const a = Math.atan2(A[1] - P[1], A[0] - P[0]), b = Math.atan2(B[1] - P[1], B[0] - P[0]); let d = Math.abs(a - b) * 180 / Math.PI; return d > 180 ? 360 - d : d; };

const s3E2 = {
  id: 's3E2',
  title: 'Investigation: Where Should You Shoot from?',
  intro: 'At football CCA, Arjun dribbles down the right wing towards goal. Coach says, "Don\'t shoot too early, and don\'t run too close to the goal line either!" Arjun, Wei Ming and Chloe want to know if there is a best moment to shoot. They measure the <b>shooting angle</b>: the angle between the lines from the ball to the two goalposts. The bigger the angle, the more of the goal there is to aim at.',
  skills: ['Angles inside, on and outside a circle', 'The biggest angle seen from a line', 'Tangent circle and equal tangents', 'A real football pitch'],
  practiceTitle: 'More to Explore',
  types: [
    {
      label: 'Task 1', title: 'Pass or shoot?', icon: '⚽', idea: 'On the circle beats outside',
      master: {
        prompt: 'C and D are the goalposts. Wei Ming is at B, on a circle through C and D. Arjun is at A, outside the circle on the same side as B. Considering only the shooting angle, should Arjun shoot or pass to Wei Ming?',
        art: () => { const C = [-1.5, 3], D = [1.5, 3], O = [0, 0.5], R = Math.hypot(1.5, 2.5), B = onCircle(O, R, -20), E = onCircle(O, R, 200), A = [E[0] + 0.35 * (E[0] - C[0]), E[1] + 0.35 * (E[1] - C[1])]; return geo({ P: { C, D, O, B, E, A }, circles: [{ c: 'O', r: R, dash: true }], segs: 'CD AC AD BC BD DE', dash: 'DE', hide: 'O', lab: { C: 'n', D: 'n', B: 'e', E: 'w', A: 'sw' }, scale: 40, label: 'Goalposts C and D on a circle; B on the circle; A outside it; AC meets the circle again at E' }); },
        steps: [
          { why: 'Let AC meet the circle at E, and join DE.', text: '∠CED = ∠CBD (same arc CD).' },
          { why: '∠CED is an exterior angle of triangle ADE.', text: '∠CED = ∠CAD + ∠ADE > ∠CAD.' },
          { why: 'So:', text: '<b>∠CBD > ∠CAD</b>: pass to Wei Ming.' },
        ],
        tip: 'Every point on the same arc sees CD at the same angle. On that side of CD, points inside the circle see it at a bigger angle, and points outside at a smaller one. (On the other side of CD the comparison is with the other arc.)',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'Sailors use a "danger angle". Hidden rocks lie inside a circle through two lighthouses A and B. From any point C on the major arc AB, ∠ACB is the danger angle. A ship P is outside the circle, on the same side of AB as that major arc (the open sea). How does ∠APB compare with the danger angle?', options: ['∠APB < ∠ACB', '∠APB = ∠ACB', '∠APB > ∠ACB', 'It depends on where P is'], answer: 0,
          hint: 'Use the same argument as Task 1, with AP meeting the circle at D.', solution: ['∠ADB = ∠ACB (same arc), and ∠ADB is an exterior angle of triangle BDP, so ∠ADB > ∠APB.', '<b>∠APB < ∠ACB</b>: as long as the measured angle stays below the danger angle, the ship is outside the circle.'] },
      ],
    },
    {
      label: 'Task 2', title: 'The best point on a line', icon: '📐', idea: 'The circle that just touches',
      master: {
        prompt: 'A = (2, 0) and B = (6, 0) are fixed. C = (0, <i>t</i>) moves up the <i>y</i>-axis, with <i>t</i> > 0. For which <i>t</i> is ∠ACB largest?',
        art: () => plane({ x0: -1, x1: 7, y0: -1, y1: 5, s: 40, curves: [], segs: [[0, 3.46, 2, 0, { color: '#4b4fc9' }], [0, 3.46, 6, 0, { color: '#4b4fc9' }]], pts: [{ x: 2, y: 0, label: 'A', d: 'n' }, { x: 6, y: 0, label: 'B', d: 'n' }, { x: 0, y: 3.46, label: 'C', d: 'w' }], maxw: 320, label: 'A and B on the x-axis and C on the y-axis' }),
        try: { ask: 'Have a go first.', template: '<i>t</i> = {0}', blanks: [{ kind: 'exact', answer: '2√3' }], hint: 'By Task 1, the best C is where a circle through A and B just touches the <i>y</i>-axis. Its centre is on <i>x</i> = 4.' },
        steps: [
          { why: 'The best C is where a circle through A and B touches the <i>y</i>-axis: any other point of the axis is outside that circle and sees AB at a smaller angle.', text: 'The centre is on <i>x</i> = 4 (perpendicular bisector of AB) and, touching the <i>y</i>-axis, has radius 4.' },
          { why: 'The centre is (4, <i>t</i>), at distance 4 from A = (2, 0).', text: '2² + <i>t</i>² = 4² → <b><i>t</i> = 2√3</b>.' },
          { why: 'A shortcut: tangent² = product of the two distances along the line (from O, where the lines meet).', text: 'OC² = OA × OB = 2 × 6 = 12.' },
        ],
        tip: 'The best viewing point on a line is where a circle through the two fixed points touches the line. If the line through A and B meets it at O, then OC = √(OA × OB).',
      },
      explorer: {
        title: 'Move C up the axis',
        intro: 'Watch the angle ∠ACB as C moves.',
        slider: { min: 0.5, max: 8, step: 0.1, value: 2, label: 't', unit: '' },
        view: t => {
          const a = deg([0, t], [2, 0], [6, 0]);
          return {
            svg: plane({ x0: -1, x1: 7, y0: -1, y1: 8.5, s: 30, segs: [[0, t, 2, 0, { color: '#4b4fc9' }], [0, t, 6, 0, { color: '#4b4fc9' }]], pts: [{ x: 2, y: 0, label: 'A', d: 'n' }, { x: 6, y: 0, label: 'B', d: 'n' }, { x: 0, y: t, label: 'C', d: 'ne', color: Math.abs(t - 3.46) < 0.07 ? '#3dbb6b' : '#ff6b5b' }], maxw: 300, label: 'A and B on the x-axis and C moving on the y-axis' }),
            readout: `<i>t</i> = ${r1(t)}: ∠ACB = <b>${r1(a)}°</b>`,
            note: Math.abs(t - 3.46) < 0.07 ? 'Close to the largest angle, 30°, at <i>t</i> = 2√3 ≈ 3.46.' : '',
          };
        },
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'A sculpture MN stands beside a straight river path OA, with M and N on OA, OM = 30 m and MN = 60 m. A visitor P walks from O along a footpath OB, with ∠AOB = 30°. How far along OB is P when the angle ∠MPN is largest?', template: 'OP = {0} m', blanks: [{ kind: 'exact', answer: '30√3' }],
          hint: 'OP² = OM × ON.', solution: ['ON = 90, so OP² = 30 × 90 = 2700.', '<b>OP = 30√3 m</b> (about 52 m). The angle ∠AOB does not change the answer, only how big the best angle is.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Rectangle ABCD has AB = 8 and AD = 16, with BC the bottom side and CD the right side. M is the midpoint of CD, and P moves along BC. Find BP when ∠DPM is largest.', template: 'BP = {0}', blanks: [{ kind: 'exact', answer: '16-4√2' }],
          hint: 'Lines DM and BC meet at C. So CP² = CM × CD.', solution: ['CP² = 4 × 8 = 32, so CP = 4√2.', '<b>BP = 16 − 4√2</b>.'] },
      ],
    },
    {
      label: 'Task 3', title: 'Running down the wing', icon: '🏃', idea: 'The best distance from the goal line',
      master: {
        prompt: 'A goal is 7.32 m wide. Arjun runs straight towards the goal line, parallel to the touchline, along a path 10 m to the side of the near post (so 17.32 m from the far post, measured along the goal line). How far from the goal line should he shoot, to get the largest shooting angle? Give your answer to 1 decimal place.',
        try: { ask: 'Have a go first.', template: '{0} m', blanks: [{ answer: 13.2 }], hint: 'His path meets the goal line at a point O, 10 m from one post and 17.32 m from the other. Use Task 2.' },
        steps: [
          { why: 'His path meets the goal line (extended) at O, with the posts 10 m and 17.32 m from O.', text: 'The best point P has OP² = 10 × 17.32 = 173.2.' },
          { why: 'So:', text: 'OP ≈ <b>13.2 m</b> from the goal line.' },
          { why: 'The angle there:', text: 'tan<sup>−1</sup>(17.32 ÷ 13.16) − tan<sup>−1</sup>(10 ÷ 13.16) ≈ 52.8° − 37.2° ≈ 15.5°.' },
        ],
        tip: 'Further out on the wing (bigger offset), the best point is further from the goal line and the best angle is smaller.',
      },
      explorer: {
        title: 'Find the best spot',
        intro: 'Arjun\'s path is 10 m to the side of the near post. Slide his distance from the goal line.',
        slider: { min: 1, max: 40, step: 0.5, value: 25, label: 'Distance (m)', unit: '' },
        view: x => {
          const a = Math.atan(17.32 / x) * 180 / Math.PI - Math.atan(10 / x) * 180 / Math.PI;
          return {
            svg: plane({ x0: -2, x1: 22, y0: -2, y1: 42, sx: 13, sy: 7, xt: 5, yt: 10, xName: '', yName: '', grid: false, segs: [[0, 0, 0, 42, { dash: true }], [10, 0, 17.32, 0, { w: 4 }], [0, x, 10, 0, { color: '#4b4fc9' }], [0, x, 17.32, 0, { color: '#4b4fc9' }]], pts: [{ x: 0, y: x, label: 'Arjun', d: 'w', color: Math.abs(x - 13) < 0.6 ? '#3dbb6b' : '#ff6b5b' }], labels: false, maxw: 300, label: 'Goal on the goal line and Arjun on a path parallel to the touchline' }),
            readout: `${x} m from the goal line: shooting angle <b>${r1(a)}°</b>`,
            note: Math.abs(x - 13) < 0.6 ? 'This is about as big as the angle gets: about 15.5°.' : '',
          };
        },
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'On the left wing, Chloe receives the ball at P on the touchline DC, 4 m from the corner D. The goal line DA is perpendicular to DC, with the near post B 12 m from D and the far post A 20 m from D. She dribbles towards the goal along a path PQ at 45° to the touchline. Where should she shoot? Find PM, where M is the point on her path with the largest angle ∠AMB.', template: 'PM = {0}', blanks: [{ kind: 'exact', answer: '8√6-4√2' }],
          art: () => geo({ P: { D: [0, 0], B: [0, 12], A: [0, 20], P: [4, 0], C: [24, 0], E: [0, -4], M: [13.86, 9.86], Q: [22, 18] }, segs: 'DA DC PQ MA MB', dash: 'DE EP', hide: 'CQ', lab: { D: 'w', B: 'w', A: 'w', P: 's', E: 'w', M: 'se' }, scale: 9, label: 'Goal line DA with posts B and A; Chloe\'s path from P at 45 degrees; it meets line DA extended at E' }),
          hint: 'Extend her path backwards to meet line DA at E. Then EM² = EB × EA.', solution: ['Her path y = <i>x</i> − 4 meets the line DA at E, 4 m below D: EP = 4√2, EB = 16 and EA = 24.', 'EM² = 16 × 24 = 384, so EM = 8√6.', '<b>PM = 8√6 − 4√2</b> (about 13.9 m).'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 2, think: 'explain', type: 'mcq', prompt: 'Wei Ming says: "The closer you get to the goal line, the bigger the shooting angle, so always run right up to it." Which is the best reply?', options: ['On the goal line beside the goal, the angle is 0°: both posts are in the same direction. The angle grows and then shrinks, so there is a best point in between.', 'He is right.', 'The angle is the same everywhere on the path.', 'The angle is biggest at the start of the run.'], answer: 0,
      hint: 'What is the angle when he is on the goal line itself, outside the posts?', solution: ['Far away the angle is small; on the goal line it is 0°. So it rises to a maximum and falls again. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'In rugby, after a try the kicker may place the ball anywhere on a line through the touchdown point, perpendicular to the try line. The posts are 5.6 m apart and the try is scored 10 m to the side of the nearer post. How far back from the try line gives the largest angle between the posts? Give your answer to 1 decimal place.', template: '{0} m', blanks: [{ answer: 12.5 }],
      hint: 'Same as Task 3: √(10 × 15.6).', solution: ['√(10 × 15.6) = √156 ≈ <b>12.5 m</b>. (Real kickers also care about distance, so they often go a little closer.)'] },
    { id: 'a', level: 2, type: 'blanks', prompt: 'The parabola <i>y</i> = −<i>x</i>² + 2<i>x</i> + 3 meets the <i>x</i>-axis at A(−1, 0) and B(3, 0). P moves on its axis of symmetry, above the <i>x</i>-axis. O is the origin. Find P when ∠OPA is largest.', template: 'P = (1, {0})', blanks: [{ kind: 'exact', answer: '√2' }],
      hint: 'The axis <i>x</i> = 1 meets line OA at H(1, 0), with HO = 1 and HA = 2.', solution: ['HP² = HO × HA = 2, so <b>P = (1, √2)</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Uses O-level circle properties (angles in the same segment, exterior angle of a triangle, tangent ⊥ radius) in a modelling task. The tangent-length result OC² = OA × OB (the power of a point) is beyond the syllabus and is shown through the coordinates in Task 2.<br><b>Modelling notes.</b> Real players also think about the goalkeeper, defenders and distance; the angle is only one factor, and pupils should say so. The problem is known as Regiomontanus\' angle problem, after the 15th-century astronomer.<br><b>21st Century Competencies.</b> Pupils explain why the angle must rise and then fall (communication) and carry the method to another sport (adaptive thinking).',
};

export default { s3E2 };
