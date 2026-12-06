// S2 Chapter 3 · Expanding and factorising — method pages (substitution; splitting and adding terms) and two investigations. Original content.
import { frac } from '../../format.js';
import { INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const box = (w, h, inner, label, maxw = 460) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${maxw}px;width:100%;height:auto;display:block">${inner}</svg>`;
const rc = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="2"/>`;

// E2 explorer: rectangle ABCD of width w with seven a × b strips (a = 6, b = 2); top band 3 strips lying down, bottom band 4 standing up.
function strips(w, a = 6, b = 2) {
  const s = 12, x0 = 30, y0 = 24, H = 3 * b + a;
  let g = rc(x0, y0, w * s, H * s, '#fff');
  g += rc(x0, y0, (w - a) * s, 3 * b * s, '#ffd27a') + T(x0 + (w - a) * s / 2, y0 + 1.5 * b * s + 5, `${(w - a) * 3 * b}`, { size: 14 });
  for (let i = 0; i < 3; i++) g += rc(x0 + (w - a) * s, y0 + i * b * s, a * s, b * s, '#c9c3ff');
  for (let i = 0; i < 4; i++) g += rc(x0 + i * b * s, y0 + 3 * b * s, b * s, a * s, '#c9c3ff');
  g += rc(x0 + 4 * b * s, y0 + 3 * b * s, (w - 4 * b) * s, a * s, '#9fd8f5') + T(x0 + (4 * b + (w - 4 * b) / 2) * s, y0 + (3 * b + a / 2) * s + 5, `${(w - 4 * b) * a}`, { size: 14 });
  g += T(x0 - 6, y0 + 4, 'A', { size: 14, anchor: 'end' }) + T(x0 - 6, y0 + H * s + 4, 'B', { size: 14, anchor: 'end' }) + T(x0 + w * s + 6, y0 + H * s + 4, 'C', { size: 14, anchor: 'start' }) + T(x0 + w * s + 6, y0 + 4, 'D', { size: 14, anchor: 'start' });
  return box(w * s + 70, H * s + 50, g, `Rectangle ABCD ${w} wide with seven strips; the two shaded areas are ${(w - a) * 3 * b} and ${(w - 4 * b) * a}`, 520);
}

// E3 explorer: the password from x² − 4 = (x − 2)(x + 2) for age x.
function pw(xv) {
  const f = [xv - 2, xv + 2];
  let g = T(20, 30, `x² − 4 = (x − 2)(x + 2), x = ${xv}`, { size: 15, anchor: 'start' });
  f.forEach((v, i) => { g += `<rect x="${30 + i * 120}" y="48" width="100" height="46" rx="10" fill="#eef3ff" stroke="${INK}" stroke-width="2"/>` + T(80 + i * 120, 79, v, { size: 20 }); });
  g += T(290, 79, '→', { size: 22 }) + `<rect x="320" y="48" width="150" height="46" rx="10" fill="#ffd27a" stroke="${INK}" stroke-width="2"/>` + T(395, 79, f.join(''), { size: 20 });
  return box(490, 110, g, `Factor values ${f.join(' and ')} give the password ${f.join('')}`);
}

const s2M4 = {
  id: 's2M4',
  title: 'Method: Factorise by Substitution',
  intro: 'When the same chunk, such as <i>x</i><sup>2</sup> + 3<i>x</i>, appears again and again, call it <i>t</i>. The expression becomes a simple quadratic in <i>t</i>. Factorise that, put the chunk back, and check whether each factor breaks down further.',
  skills: ['A chunk that repeats', 'Make the chunk appear'],
  beyond: 'Sec 2 enrichment',
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>Substitution in four steps.</b> (1) Spot the repeated chunk and let <i>t</i> stand for it. (2) Factorise the expression in <i>t</i>. (3) Put the chunk back in place of <i>t</i>. (4) Check every factor: can it be factorised again? For example, (<i>x</i><sup>2</sup> + 3<i>x</i>)<sup>2</sup> + 2(<i>x</i><sup>2</sup> + 3<i>x</i>) − 3 becomes <i>t</i><sup>2</sup> + 2<i>t</i> − 3 = (<i>t</i> + 3)(<i>t</i> − 1) = (<i>x</i><sup>2</sup> + 3<i>x</i> + 3)(<i>x</i><sup>2</sup> + 3<i>x</i> − 1).' },
  types: [
    {
      label: 'Model 1', title: 'A chunk that repeats', icon: '🔁', idea: 'Let t be the chunk',
      master: {
        prompt: 'Factorise (<i>x</i><sup>2</sup> + 2<i>x</i>)<sup>2</sup> − 5(<i>x</i><sup>2</sup> + 2<i>x</i>) − 6 completely.',
        try: { template: '{0}', blanks: [{ kind: 'expr', answer: '(x^2+2x-6)(x+1)^2', factored: true }], hint: 'Let <i>t</i> = <i>x</i><sup>2</sup> + 2<i>x</i>. One of the factors you get back is a perfect square.' },
        steps: [
          { why: 'Let <i>t</i> = <i>x</i><sup>2</sup> + 2<i>x</i>.', text: '<i>t</i><sup>2</sup> − 5<i>t</i> − 6 = (<i>t</i> − 6)(<i>t</i> + 1).' },
          { why: 'Put the chunk back.', text: '(<i>x</i><sup>2</sup> + 2<i>x</i> − 6)(<i>x</i><sup>2</sup> + 2<i>x</i> + 1).' },
          { why: 'Check each factor.', text: '<i>x</i><sup>2</sup> + 2<i>x</i> + 1 = (<i>x</i> + 1)<sup>2</sup>, so the answer is <b>(<i>x</i><sup>2</sup> + 2<i>x</i> − 6)(<i>x</i> + 1)<sup>2</sup></b>.' },
        ],
        tip: 'Step 4 is the one people skip. After substituting back, always test each factor with the cross method.',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'Factorise (<i>x</i><sup>2</sup> − 2<i>x</i>)<sup>2</sup> − 8(<i>x</i><sup>2</sup> − 2<i>x</i>) + 15.', options: ['(<i>x</i> − 3)(<i>x</i> + 1)(<i>x</i><sup>2</sup> − 2<i>x</i> − 5)', '(<i>x</i><sup>2</sup> − 2<i>x</i> + 3)(<i>x</i><sup>2</sup> − 2<i>x</i> + 5)', '(<i>x</i><sup>2</sup> − 2<i>x</i> − 5)(<i>x</i><sup>2</sup> − 2<i>x</i> + 3)', '(<i>x</i><sup>2</sup> − 2<i>x</i> + 5)(<i>x</i> − 3)(<i>x</i> + 1)'], answer: 0,
          hint: '<i>t</i><sup>2</sup> − 8<i>t</i> + 15 = (<i>t</i> − 3)(<i>t</i> − 5).', solution: ['(<i>x</i><sup>2</sup> − 2<i>x</i> − 3)(<i>x</i><sup>2</sup> − 2<i>x</i> − 5), and <i>x</i><sup>2</sup> − 2<i>x</i> − 3 = (<i>x</i> − 3)(<i>x</i> + 1).', 'So <b>(<i>x</i> − 3)(<i>x</i> + 1)(<i>x</i><sup>2</sup> − 2<i>x</i> − 5)</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Factorise (<i>x</i><sup>2</sup> + 4<i>x</i>)<sup>2</sup> − 3(<i>x</i><sup>2</sup> + 4<i>x</i>) − 18 completely.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x^2+4x-6)(x+1)(x+3)', factored: true }],
          hint: '<i>t</i><sup>2</sup> − 3<i>t</i> − 18 = (<i>t</i> − 6)(<i>t</i> + 3).', solution: ['(<i>x</i><sup>2</sup> + 4<i>x</i> − 6)(<i>x</i><sup>2</sup> + 4<i>x</i> + 3).', '<i>x</i><sup>2</sup> + 4<i>x</i> + 3 = (<i>x</i> + 1)(<i>x</i> + 3): <b>(<i>x</i><sup>2</sup> + 4<i>x</i> − 6)(<i>x</i> + 1)(<i>x</i> + 3)</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'Factorise (<i>x</i><sup>2</sup> − 5<i>x</i>)(<i>x</i><sup>2</sup> − 5<i>x</i> + 6) + 8 completely.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x^2-5x+2)(x-1)(x-4)', factored: true }],
          hint: 'Expand in <i>t</i>: <i>t</i>(<i>t</i> + 6) + 8 = <i>t</i><sup>2</sup> + 6<i>t</i> + 8.', solution: ['<i>t</i><sup>2</sup> + 6<i>t</i> + 8 = (<i>t</i> + 2)(<i>t</i> + 4).', '(<i>x</i><sup>2</sup> − 5<i>x</i> + 2)(<i>x</i><sup>2</sup> − 5<i>x</i> + 4) = <b>(<i>x</i><sup>2</sup> − 5<i>x</i> + 2)(<i>x</i> − 1)(<i>x</i> − 4)</b>.'] },
      ],
    },
    {
      label: 'Model 2', title: 'Make the chunk appear', icon: '🪄', idea: 'Pair the brackets',
      master: {
        prompt: 'Factorise (<i>x</i><sup>2</sup> + 4<i>x</i> + 3)(<i>x</i><sup>2</sup> + 4<i>x</i> + 5) + 1.',
        try: { template: '{0}', blanks: [{ kind: 'expr', answer: '(x+2)^4', factored: true }], hint: 'Let <i>t</i> = <i>x</i><sup>2</sup> + 4<i>x</i>. You should get a perfect square in <i>t</i>.' },
        steps: [
          { why: 'Let <i>t</i> = <i>x</i><sup>2</sup> + 4<i>x</i>.', text: '(<i>t</i> + 3)(<i>t</i> + 5) + 1 = <i>t</i><sup>2</sup> + 8<i>t</i> + 16 = (<i>t</i> + 4)<sup>2</sup>.' },
          { why: 'Put the chunk back.', text: '(<i>x</i><sup>2</sup> + 4<i>x</i> + 4)<sup>2</sup>.' },
          { why: 'Factorise inside.', text: '<i>x</i><sup>2</sup> + 4<i>x</i> + 4 = (<i>x</i> + 2)<sup>2</sup>, so the answer is <b>(<i>x</i> + 2)<sup>4</sup></b>.' },
        ],
        tip: 'With four brackets such as (<i>x</i> + 1)(<i>x</i> + 2)(<i>x</i> + 3)(<i>x</i> + 4), pair the outer two and the inner two: both products then start <i>x</i><sup>2</sup> + 5<i>x</i>, and that is your chunk.',
      },
      practice: [
        { id: '2a', level: 2, type: 'mcq', prompt: 'Which expression can be factorised directly by letting <i>t</i> = <i>x</i><sup>2</sup> + <i>x</i>?', options: ['<i>x</i><sup>4</sup> + 2<i>x</i><sup>3</sup> + <i>x</i><sup>2</sup> + 2<i>x</i> + 1', '<i>x</i><sup>4</sup> + 2<i>x</i><sup>3</sup> + 2<i>x</i><sup>2</sup> + 2<i>x</i> + 1', '<i>x</i><sup>4</sup> + 2<i>x</i><sup>3</sup> + <i>x</i><sup>2</sup> + <i>x</i> + 1', '<i>x</i><sup>4</sup> + 2<i>x</i><sup>3</sup> + 3<i>x</i><sup>2</sup> + 2<i>x</i> + 1'], answer: 3,
          hint: '<i>t</i><sup>2</sup> = <i>x</i><sup>4</sup> + 2<i>x</i><sup>3</sup> + <i>x</i><sup>2</sup>. What is left must be a multiple of <i>t</i> plus a number.', solution: ['<i>x</i><sup>4</sup> + 2<i>x</i><sup>3</sup> + 3<i>x</i><sup>2</sup> + 2<i>x</i> + 1 = <i>t</i><sup>2</sup> + 2<i>t</i> + 1 = (<i>t</i> + 1)<sup>2</sup> = (<i>x</i><sup>2</sup> + <i>x</i> + 1)<sup>2</sup>.', 'So the <b>last option</b>.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'Factorise (<i>x</i> + 2)(<i>x</i> + 3)(<i>x</i> + 4)(<i>x</i> + 5) − 15.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x^2+7x+7)(x^2+7x+15)', factored: true }],
          hint: 'Pair (<i>x</i> + 2)(<i>x</i> + 5) and (<i>x</i> + 3)(<i>x</i> + 4).', solution: ['(<i>x</i><sup>2</sup> + 7<i>x</i> + 10)(<i>x</i><sup>2</sup> + 7<i>x</i> + 12) − 15. Let <i>t</i> = <i>x</i><sup>2</sup> + 7<i>x</i>.', '(<i>t</i> + 10)(<i>t</i> + 12) − 15 = <i>t</i><sup>2</sup> + 22<i>t</i> + 105 = (<i>t</i> + 7)(<i>t</i> + 15).', '<b>(<i>x</i><sup>2</sup> + 7<i>x</i> + 7)(<i>x</i><sup>2</sup> + 7<i>x</i> + 15)</b>; neither factorises further.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'Factorise (<i>m</i><sup>2</sup> − 3<i>m</i> + 2)(<i>m</i><sup>2</sup> − 3<i>m</i> − 4) + 9.', template: '{0}', blanks: [{ kind: 'expr', answer: '(m^2-3m-1)^2', factored: true }],
          hint: 'Let <i>t</i> = <i>m</i><sup>2</sup> − 3<i>m</i>.', solution: ['(<i>t</i> + 2)(<i>t</i> − 4) + 9 = <i>t</i><sup>2</sup> − 2<i>t</i> + 1 = (<i>t</i> − 1)<sup>2</sup>.', '<b>(<i>m</i><sup>2</sup> − 3<i>m</i> − 1)<sup>2</sup></b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 2, think: 'error', type: 'blanks', prompt: 'Jun factorises (<i>x</i><sup>2</sup> + <i>x</i>)<sup>2</sup> − 4(<i>x</i><sup>2</sup> + <i>x</i>) + 4 and writes (<i>x</i><sup>2</sup> + <i>x</i> − 2)<sup>2</sup>. His teacher says it is not finished. Factorise it completely.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x+2)^2(x-1)^2', factored: true }],
      hint: 'Step 4: can <i>x</i><sup>2</sup> + <i>x</i> − 2 be factorised?', solution: ['Jun\'s working is right as far as it goes: (<i>t</i> − 2)<sup>2</sup> with <i>t</i> = <i>x</i><sup>2</sup> + <i>x</i>.', 'But <i>x</i><sup>2</sup> + <i>x</i> − 2 = (<i>x</i> + 2)(<i>x</i> − 1), so the answer is <b>(<i>x</i> + 2)<sup>2</sup>(<i>x</i> − 1)<sup>2</sup></b>.'] },
    { id: 'w2', level: 2, think: 'team', type: 'mcq', prompt: 'Three friends share the job of factorising (<i>x</i> + 1)(<i>x</i> + 2)(<i>x</i> + 3)(<i>x</i> + 4) − 24. First they must agree how to pair the brackets. Which pairing makes a repeated chunk?', options: ['(<i>x</i> + 1)(<i>x</i> + 4) and (<i>x</i> + 2)(<i>x</i> + 3)', '(<i>x</i> + 1)(<i>x</i> + 2) and (<i>x</i> + 3)(<i>x</i> + 4)', '(<i>x</i> + 1)(<i>x</i> + 3) and (<i>x</i> + 2)(<i>x</i> + 4)', 'Any pairing works equally well'], answer: 0,
      hint: 'Which pairs have the same sum of constants?', solution: ['1 + 4 = 2 + 3 = 5, so both products start <i>x</i><sup>2</sup> + 5<i>x</i>: (<i>t</i> + 4)(<i>t</i> + 6) − 24 = <i>t</i>(<i>t</i> + 10).', 'The answer is <i>x</i>(<i>x</i> + 5)(<i>x</i><sup>2</sup> + 5<i>x</i> + 10). Agreeing on the pairing first lets each friend do one bracket.'] },
  ],
  adult: '<b>Syllabus link.</b> Substitution to factorise quartics goes beyond the Sec 2 syllabus, but uses only Sec 2 factorising, so it is Sec 2 enrichment.<br><b>Common mistakes.</b> Stopping after putting the chunk back, when a factor still splits; pairing four brackets the wrong way.<br><b>21st Century Competencies.</b> Critical thinking (finishing an incomplete factorisation) and collaboration (agreeing a plan before sharing out the work).',
};

const s2M5 = {
  id: 's2M5',
  title: 'Method: Split a Term, Add a Term',
  intro: 'Some expressions refuse to group. Then <b>split</b> a term into two, or <b>add and subtract</b> the same term, so that a common factor or a special product appears.',
  skills: ['Split a term', 'Add and subtract a term'],
  beyond: 'Sec 2 enrichment',
  practiceTitle: 'Targeted Practice',
  lead: { text: '<b>Split or add, then group.</b> For <i>x</i><sup>3</sup> − 10<i>x</i> + 9, split −10<i>x</i> into −<i>x</i> − 9<i>x</i>: (<i>x</i><sup>3</sup> − <i>x</i>) − (9<i>x</i> − 9) = <i>x</i>(<i>x</i> − 1)(<i>x</i> + 1) − 9(<i>x</i> − 1) = (<i>x</i> − 1)(<i>x</i><sup>2</sup> + <i>x</i> − 9). The aim of the split is always a shared factor or a perfect square. Adding and subtracting the same term changes nothing, but can complete a square and leave a difference of two squares.' },
  types: [
    {
      label: 'Model 1', title: 'Split a term', icon: '✂️', idea: 'Aim for a shared factor',
      master: {
        prompt: 'Factorise <i>x</i><sup>3</sup> − 3<i>x</i><sup>2</sup> + 4.',
        try: { template: '{0}', blanks: [{ kind: 'expr', answer: '(x+1)(x-2)^2', factored: true }], hint: 'Split −3<i>x</i><sup>2</sup> into <i>x</i><sup>2</sup> − 4<i>x</i><sup>2</sup>.' },
        steps: [
          { why: 'Split −3<i>x</i><sup>2</sup> = <i>x</i><sup>2</sup> − 4<i>x</i><sup>2</sup> and group.', text: '(<i>x</i><sup>3</sup> + <i>x</i><sup>2</sup>) − (4<i>x</i><sup>2</sup> − 4).' },
          { why: 'Factorise each group.', text: '<i>x</i><sup>2</sup>(<i>x</i> + 1) − 4(<i>x</i> + 1)(<i>x</i> − 1).' },
          { why: 'Take out (<i>x</i> + 1).', text: '(<i>x</i> + 1)(<i>x</i><sup>2</sup> − 4<i>x</i> + 4) = <b>(<i>x</i> + 1)(<i>x</i> − 2)<sup>2</sup></b>.' },
        ],
        tip: 'A quick test: if putting <i>x</i> = <i>r</i> makes the expression 0, then (<i>x</i> − <i>r</i>) is a factor. Here <i>x</i> = −1 gives −1 − 3 + 4 = 0, so aim the split at (<i>x</i> + 1).',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'To factorise <i>x</i><sup>3</sup> − 2<i>x</i><sup>2</sup> − 5<i>x</i> + 6, −5<i>x</i> is split into −2<i>x</i> − 3<i>x</i>. Which grouping works?', options: ['(<i>x</i><sup>3</sup> − 2<i>x</i><sup>2</sup>) − (2<i>x</i> + 3<i>x</i> − 6)', '(<i>x</i><sup>3</sup> − 2<i>x</i><sup>2</sup> − 2<i>x</i>) − (3<i>x</i> − 6)', '(<i>x</i><sup>3</sup> − 3<i>x</i>) − (2<i>x</i><sup>2</sup> + 2<i>x</i> − 6)', '(<i>x</i><sup>3</sup> − 2<i>x</i><sup>2</sup> − 3<i>x</i>) − (2<i>x</i> − 6)'], answer: 3,
          hint: 'Which grouping gives the same bracket twice?', solution: ['<i>x</i>(<i>x</i><sup>2</sup> − 2<i>x</i> − 3) − 2(<i>x</i> − 3) = <i>x</i>(<i>x</i> − 3)(<i>x</i> + 1) − 2(<i>x</i> − 3).', '= (<i>x</i> − 3)(<i>x</i><sup>2</sup> + <i>x</i> − 2) = (<i>x</i> − 3)(<i>x</i> + 2)(<i>x</i> − 1). The <b>last option</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'Factorise <i>x</i><sup>3</sup> − 3<i>x</i> + 2.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x-1)^2(x+2)', factored: true }],
          hint: 'Split −3<i>x</i> = −<i>x</i> − 2<i>x</i>.', solution: ['(<i>x</i><sup>3</sup> − <i>x</i>) − (2<i>x</i> − 2) = <i>x</i>(<i>x</i> − 1)(<i>x</i> + 1) − 2(<i>x</i> − 1).', '= (<i>x</i> − 1)(<i>x</i><sup>2</sup> + <i>x</i> − 2) = <b>(<i>x</i> − 1)<sup>2</sup>(<i>x</i> + 2)</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: 'Factorise <i>x</i><sup>3</sup> + 2<i>x</i><sup>2</sup> − 5<i>x</i> − 6.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x+1)(x-2)(x+3)', factored: true }],
          hint: '<i>x</i> = −1 makes it 0. Split 2<i>x</i><sup>2</sup> = <i>x</i><sup>2</sup> + <i>x</i><sup>2</sup>.', solution: ['(<i>x</i><sup>3</sup> + <i>x</i><sup>2</sup>) + (<i>x</i><sup>2</sup> − 5<i>x</i> − 6) = <i>x</i><sup>2</sup>(<i>x</i> + 1) + (<i>x</i> + 1)(<i>x</i> − 6).', '= (<i>x</i> + 1)(<i>x</i><sup>2</sup> + <i>x</i> − 6) = <b>(<i>x</i> + 1)(<i>x</i> − 2)(<i>x</i> + 3)</b>.'] },
        { id: '1d', level: 3, type: 'blanks', prompt: 'Factorise <i>x</i><sup>3</sup> − 6<i>x</i><sup>2</sup> + 11<i>x</i> − 6.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x-1)(x-2)(x-3)', factored: true }],
          hint: '<i>x</i> = 1 makes it 0. Split so that (<i>x</i> − 1) appears in every group.', solution: ['(<i>x</i><sup>3</sup> − <i>x</i><sup>2</sup>) − (5<i>x</i><sup>2</sup> − 5<i>x</i>) + (6<i>x</i> − 6) = (<i>x</i> − 1)(<i>x</i><sup>2</sup> − 5<i>x</i> + 6).', '= <b>(<i>x</i> − 1)(<i>x</i> − 2)(<i>x</i> − 3)</b>.'] },
      ],
    },
    {
      label: 'Model 2', title: 'Add and subtract a term', icon: '➕', idea: 'Complete the square, then difference of squares',
      master: {
        prompt: 'Factorise <i>x</i><sup>4</sup> + 4.',
        try: { template: '{0}', blanks: [{ kind: 'expr', answer: '(x^2+2x+2)(x^2-2x+2)', factored: true }], hint: 'Add and subtract 4<i>x</i><sup>2</sup> to make (<i>x</i><sup>2</sup> + 2)<sup>2</sup>.' },
        steps: [
          { why: 'Add and subtract 4<i>x</i><sup>2</sup>.', text: '<i>x</i><sup>4</sup> + 4<i>x</i><sup>2</sup> + 4 − 4<i>x</i><sup>2</sup> = (<i>x</i><sup>2</sup> + 2)<sup>2</sup> − (2<i>x</i>)<sup>2</sup>.' },
          { why: 'Difference of two squares.', text: '<b>(<i>x</i><sup>2</sup> + 2<i>x</i> + 2)(<i>x</i><sup>2</sup> − 2<i>x</i> + 2)</b>.' },
        ],
        tip: 'Choose the term to add so that a perfect square appears, and the term you subtract is itself a square. Then the difference of two squares finishes the job.',
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: 'To factorise <i>x</i><sup>4</sup> + <i>x</i><sup>2</sup> + 1, which should you add and subtract?', options: ['<i>x</i><sup>2</sup>', '2<i>x</i><sup>2</sup>', '<i>x</i><sup>3</sup>', '4<i>x</i><sup>2</sup>'], answer: 0,
          hint: '(<i>x</i><sup>2</sup> + 1)<sup>2</sup> = <i>x</i><sup>4</sup> + 2<i>x</i><sup>2</sup> + 1.', solution: ['Add and subtract <i>x</i><sup>2</sup>: (<i>x</i><sup>2</sup> + 1)<sup>2</sup> − <i>x</i><sup>2</sup> = (<i>x</i><sup>2</sup> + <i>x</i> + 1)(<i>x</i><sup>2</sup> − <i>x</i> + 1).'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Factorise <i>x</i><sup>4</sup> + 4<i>y</i><sup>4</sup>.', template: '{0}', blanks: [{ kind: 'expr', answer: '(x^2+2xy+2y^2)(x^2-2xy+2y^2)', factored: true }],
          hint: 'Add and subtract 4<i>x</i><sup>2</sup><i>y</i><sup>2</sup>.', solution: ['(<i>x</i><sup>2</sup> + 2<i>y</i><sup>2</sup>)<sup>2</sup> − (2<i>xy</i>)<sup>2</sup>.', '= <b>(<i>x</i><sup>2</sup> + 2<i>xy</i> + 2<i>y</i><sup>2</sup>)(<i>x</i><sup>2</sup> − 2<i>xy</i> + 2<i>y</i><sup>2</sup>)</b>.'] },
        { id: '2c', level: 2, type: 'blanks', prompt: 'An equilateral triangle has side <i>a</i>, where <i>a</i><sup>3</sup> + 8<i>a</i> − 9 = 0. Find its perimeter.', template: '{0}', blanks: [{ answer: 3 }],
          hint: 'Split 8<i>a</i> − 9 as 9<i>a</i> − 9 − <i>a</i>, or test <i>a</i> = 1.', solution: ['<i>a</i><sup>3</sup> − <i>a</i> + 9<i>a</i> − 9 = <i>a</i>(<i>a</i> − 1)(<i>a</i> + 1) + 9(<i>a</i> − 1) = (<i>a</i> − 1)(<i>a</i><sup>2</sup> + <i>a</i> + 9).', '<i>a</i><sup>2</sup> + <i>a</i> + 9 &gt; 0 for a positive side, so <i>a</i> = 1 and the perimeter is <b>3</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 2, think: 'check', type: 'blanks', prompt: '<i>P</i>(<i>x</i>) = <i>x</i><sup>3</sup> + 5<i>x</i><sup>2</sup> + 8<i>x</i> + 4. First work out the value of <i>P</i>(−2). Then factorise <i>P</i>(<i>x</i>) completely and check your answer the same way.', template: '<i>P</i>(−2) = {0}; <i>P</i>(<i>x</i>) = {1}', blanks: [{ answer: 0 }, { kind: 'expr', answer: '(x+1)(x+2)^2', factored: true }],
      hint: 'Split 5<i>x</i><sup>2</sup> = 2<i>x</i><sup>2</sup> + 3<i>x</i><sup>2</sup> and 8<i>x</i> = 6<i>x</i> + 2<i>x</i>.', solution: ['<i>P</i>(−2) = −8 + 20 − 16 + 4 = <b>0</b>, so (<i>x</i> + 2) is a factor.', '(<i>x</i><sup>3</sup> + 2<i>x</i><sup>2</sup>) + (3<i>x</i><sup>2</sup> + 6<i>x</i>) + (2<i>x</i> + 4) = (<i>x</i> + 2)(<i>x</i><sup>2</sup> + 3<i>x</i> + 2) = <b>(<i>x</i> + 1)(<i>x</i> + 2)<sup>2</sup></b>.', 'Check: <i>P</i>(−1) = −1 + 5 − 8 + 4 = 0 ✓.'] },
    { id: 'w2', level: 3, think: 'create', type: 'proof', prompt: 'Invent your own: choose three whole numbers, multiply out (<i>x</i> − <i>r</i>)(<i>x</i> − <i>s</i>)(<i>x</i> − <i>t</i>), and give the cubic to a friend. Write down how your friend could factorise it by splitting a term.',
      hint: 'Your friend can find a value that makes the cubic 0, then aim the split at that factor.', solution: ['Example: (<i>x</i> − 1)(<i>x</i> + 2)(<i>x</i> − 3) = <i>x</i><sup>3</sup> − 2<i>x</i><sup>2</sup> − 5<i>x</i> + 6.', 'Your friend tests <i>x</i> = 1: 1 − 2 − 5 + 6 = 0, so (<i>x</i> − 1) is a factor.', 'Split: (<i>x</i><sup>3</sup> − <i>x</i><sup>2</sup>) − (<i>x</i><sup>2</sup> − <i>x</i>) − (6<i>x</i> − 6) = (<i>x</i> − 1)(<i>x</i><sup>2</sup> − <i>x</i> − 6) = (<i>x</i> − 1)(<i>x</i> + 2)(<i>x</i> − 3).'],
      checklist: ['I expanded my three brackets correctly.', 'I showed a value of <i>x</i> that makes the cubic 0.', 'I showed a split that gives a shared bracket.'] },
  ],
  adult: '<b>Syllabus link.</b> Factorising cubics and quartics by splitting or adding terms is beyond the Sec 2 syllabus but uses only Sec 2 techniques, so it is Sec 2 enrichment. The "value that makes it 0" idea previews the factor theorem (Additional Mathematics).<br><b>Common mistakes.</b> Splitting a term without a goal; adding a term and forgetting to subtract it.<br><b>21st Century Competencies.</b> Checking an answer by substituting a value, and creativity (designing a cubic for a friend to factorise).',
};

const s2E2 = {
  id: 's2E2',
  title: 'Investigation: Letters for Numbers',
  beyond: 'Sec 2 enrichment',
  intro: 'Using letters for numbers lets you prove a pattern for <b>every</b> case at once. The Norwegian mathematician Niels Henrik Abel (1802–1829) used one such idea, now called <b>Abel summation</b>; today the Abel Prize, one of the top awards in mathematics, carries his name. Here you meet his idea through a staircase, then use letters to explain some puzzles about areas.',
  skills: ['Abel\'s staircase', 'A difference that does not change', 'Areas give identities'],
  practiceTitle: 'More to Explore',
  types: [
    {
      label: 'Task 1', title: 'Abel\'s staircase', icon: '🪜', idea: 'Cut the same shape two ways',
      master: {
        prompt: 'A two-step staircase is made of a column of width <i>p</i> and height <i>h</i>, next to a column of width <i>q</i> and height <i>k</i> (<i>h</i> &gt; <i>k</i>). Cut vertically, its area is <i>ph</i> + <i>qk</i>. Cut it horizontally instead: a top piece <i>p</i> wide and a bottom piece <i>p</i> + <i>q</i> wide. Write the area in this new way.',
        try: { template: 'Area = {0}', blanks: [{ kind: 'expr', answer: 'p(h-k)+(p+q)k' }], hint: 'The top piece is <i>p</i> wide and <i>h</i> − <i>k</i> tall. The bottom piece is <i>k</i> tall.' },
        steps: [
          { why: 'Top piece.', text: '<i>p</i>(<i>h</i> − <i>k</i>).' },
          { why: 'Bottom piece.', text: '(<i>p</i> + <i>q</i>)<i>k</i>.' },
          { why: 'Same shape, same area.', text: '<b><i>ph</i> + <i>qk</i> = <i>p</i>(<i>h</i> − <i>k</i>) + (<i>p</i> + <i>q</i>)<i>k</i></b>: Abel\'s formula for two steps.' },
        ],
        tip: 'Cutting one shape in two ways and equating the areas is a powerful way to discover an identity. Expanding the right side then proves it for all values.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'A three-step staircase has widths <i>p</i>, <i>q</i>, <i>r</i> and heights <i>h</i> &gt; <i>k</i> &gt; <i>l</i>. Cut horizontally, what is its area?', options: ['<i>p</i>(<i>h</i> − <i>k</i>) + (<i>p</i> + <i>q</i>)(<i>k</i> − <i>l</i>) + (<i>p</i> + <i>q</i> + <i>r</i>)<i>l</i>', '<i>p</i>(<i>h</i> − <i>k</i>) + <i>q</i>(<i>k</i> − <i>l</i>) + <i>rl</i>', '(<i>p</i> + <i>q</i> + <i>r</i>)(<i>h</i> + <i>k</i> + <i>l</i>)', '<i>p</i>(<i>h</i> − <i>l</i>) + (<i>p</i> + <i>q</i>)(<i>k</i> − <i>l</i>) + <i>rl</i>'], answer: 0,
          hint: 'Each horizontal layer is as wide as all the columns that reach it.', solution: ['Top layer: <i>p</i> wide, <i>h</i> − <i>k</i> tall. Middle: <i>p</i> + <i>q</i> wide, <i>k</i> − <i>l</i> tall. Bottom: <i>p</i> + <i>q</i> + <i>r</i> wide, <i>l</i> tall.', 'So <b>the first option</b>, equal to <i>ph</i> + <i>qk</i> + <i>rl</i>.'] },
        { id: '1b', level: 1, type: 'blanks', prompt: 'Check the three-step formula with <i>p</i> = 3, <i>q</i> = 4, <i>r</i> = 5 and <i>h</i> = 9, <i>k</i> = 7, <i>l</i> = 2. What area do both ways give?', template: '{0}', blanks: [{ answer: 65 }],
          hint: 'Vertical: 3 × 9 + 4 × 7 + 5 × 2.', solution: ['Vertical: 27 + 28 + 10 = 65.', 'Horizontal: 3 × 2 + 7 × 5 + 12 × 2 = 6 + 35 + 24 = <b>65</b> ✓.'] },
      ],
    },
    {
      label: 'Task 2', title: 'A difference that does not change', icon: '📏', idea: 'Make the coefficient 0',
      master: {
        prompt: 'Seven strips, each <i>a</i> long and <i>b</i> wide (<i>a</i> &gt; <i>b</i>), sit inside rectangle ABCD without overlapping. Along the top, 3 strips lie flat, stacked at the right, leaving a shaded rectangle at the top left. Along the bottom, 4 strips stand upright at the left, leaving a shaded rectangle at the bottom right. <i>S</i> is the top-left shaded area minus the bottom-right one. When AD gets longer, <i>S</i> stays the same. How are <i>a</i> and <i>b</i> related?',
        try: { template: '<i>a</i> = {0}<i>b</i>', blanks: [{ answer: 3 }], hint: 'Let AD = <i>w</i>. Write both shaded areas in terms of <i>w</i>.' },
        steps: [
          { why: 'Top left: width <i>w</i> − <i>a</i>, height 3<i>b</i>.', text: '3<i>b</i>(<i>w</i> − <i>a</i>).' },
          { why: 'Bottom right: width <i>w</i> − 4<i>b</i>, height <i>a</i>.', text: '<i>a</i>(<i>w</i> − 4<i>b</i>).' },
          { why: 'Subtract and collect the <i>w</i> terms.', text: '<i>S</i> = (3<i>b</i> − <i>a</i>)<i>w</i> + <i>ab</i>.' },
          { why: '<i>S</i> must not depend on <i>w</i>.', text: '3<i>b</i> − <i>a</i> = 0, so <b><i>a</i> = 3<i>b</i></b>.' },
        ],
        tip: '"Stays the same when <i>w</i> changes" means the coefficient of <i>w</i> is 0, just like the missing terms in Topic 8.',
      },
      explorer: {
        title: 'Stretch the rectangle',
        intro: 'Here <i>a</i> = 6 and <i>b</i> = 2, so <i>a</i> = 3<i>b</i>. Stretch AD and watch the two shaded areas.',
        slider: { min: 14, max: 30, step: 1, value: 18, label: 'AD', unit: 'units' },
        view: w => ({ svg: strips(w), readout: `Top left 6 × ${w - 6} = ${6 * (w - 6)}, bottom right 6 × ${w - 8} = ${6 * (w - 8)}, <i>S</i> = <b>${6 * (w - 6) - 6 * (w - 8)}</b>`, note: w === 30 ? 'Both shaded areas grow by 6 for every unit, so their difference stays at <i>ab</i> = 12.' : '' }),
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Change the layout: 5 strips lie flat at the top right and 3 stand upright at the bottom left, with the same shaded corners. For <i>S</i> to stay the same as AD changes, <i>a</i> must be how many times <i>b</i>?', template: '<i>a</i> = {0}<i>b</i>', blanks: [{ answer: 5 }],
          hint: 'Top left: 5<i>b</i>(<i>w</i> − <i>a</i>). Bottom right: <i>a</i>(<i>w</i> − 3<i>b</i>).', solution: ['<i>S</i> = 5<i>b</i>(<i>w</i> − <i>a</i>) − <i>a</i>(<i>w</i> − 3<i>b</i>) = (5<i>b</i> − <i>a</i>)<i>w</i> − 2<i>ab</i>.', 'So 5<i>b</i> − <i>a</i> = 0: <b><i>a</i> = 5<i>b</i></b>.'] },
      ],
    },
    {
      label: 'Task 3', title: 'Areas give identities', icon: '🔲', idea: 'One square, two ways',
      master: {
        prompt: 'A square of side <i>a</i> + <i>b</i> + <i>c</i> is split into nine pieces by lines at <i>a</i> and <i>a</i> + <i>b</i> along each side. Use it to find <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup>, given <i>a</i> + <i>b</i> + <i>c</i> = 11 and <i>ab</i> + <i>bc</i> + <i>ca</i> = 38.',
        try: { template: '{0}', blanks: [{ answer: 45 }], hint: 'The nine pieces are three squares and six rectangles.' },
        steps: [
          { why: 'Whole square = sum of the nine pieces.', text: '(<i>a</i> + <i>b</i> + <i>c</i>)<sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup> + 2<i>ab</i> + 2<i>bc</i> + 2<i>ca</i>.' },
          { why: 'Substitute.', text: '121 = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup> + 76, so <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup> = <b>45</b>.' },
        ],
        tip: 'A picture is a quick way to remember an identity. Expanding is the way to prove it.',
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: '<i>x</i> satisfies (<i>x</i> − 12)(8 − <i>x</i>) = −3. Find (<i>x</i> − 12)<sup>2</sup> + (8 − <i>x</i>)<sup>2</sup>.', template: '{0}', blanks: [{ answer: 22 }],
          hint: 'Let <i>u</i> = <i>x</i> − 12 and <i>v</i> = 8 − <i>x</i>. Then <i>u</i> + <i>v</i> = −4.', solution: ['<i>u</i><sup>2</sup> + <i>v</i><sup>2</sup> = (<i>u</i> + <i>v</i>)<sup>2</sup> − 2<i>uv</i> = 16 + 6 = <b>22</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 2, think: 'explain', type: 'proof', prompt: 'Four <i>a</i> × <i>b</i> rectangles (<i>a</i> &gt; <i>b</i>) are placed around a square hole to make one big square. Use the picture to explain why (<i>a</i> + <i>b</i>)<sup>2</sup> − (<i>a</i> − <i>b</i>)<sup>2</sup> = 4<i>ab</i>.',
      hint: 'What is the side of the big square? Of the hole?', solution: ['The big square has side <i>a</i> + <i>b</i>, and the hole has side <i>a</i> − <i>b</i>.', 'Big square minus hole = the four rectangles: (<i>a</i> + <i>b</i>)<sup>2</sup> − (<i>a</i> − <i>b</i>)<sup>2</sup> = 4<i>ab</i>.', 'Check by expanding: (<i>a</i><sup>2</sup> + 2<i>ab</i> + <i>b</i><sup>2</sup>) − (<i>a</i><sup>2</sup> − 2<i>ab</i> + <i>b</i><sup>2</sup>) = 4<i>ab</i> ✓.'],
      checklist: ['I gave the side of the big square and of the hole.', 'I explained the areas: big square − hole = four rectangles.', 'I checked by expanding.'] },
    { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'Four friends each cut one <i>a</i> cm × <i>b</i> cm panel for a square photo frame, arranged around a square window as in w1. Together they know <i>a</i> + <i>b</i> = 9 and each panel has area 14 cm². What is the area of the window?', template: '{0} cm²', blanks: [{ answer: 25 }],
      hint: 'Window = big square − four panels.', solution: ['Window = (<i>a</i> + <i>b</i>)<sup>2</sup> − 4<i>ab</i> = 81 − 56 = <b>25 cm²</b> (a 5 cm square, since <i>a</i> = 7 and <i>b</i> = 2).'] },
  ],
  adult: '<b>Syllabus link.</b> Abel summation is university mathematics; here it appears only as an area identity, which is Sec 2 enrichment. Tasks 2 and 3 use Sec 2 expansion.<br><b>How this page works.</b> Each task has a worked example, a try-first question and a short practice set. The explorer in Task 2 shows a difference staying fixed as a rectangle stretches.<br><b>21st Century Competencies.</b> Communication (explaining an identity from a picture) and collaboration (four friends combining what each knows).',
};

const s2E3 = {
  id: 's2E3',
  title: 'Investigation: Factorising and Passwords',
  beyond: 'Sec 2 enrichment',
  intro: 'Here is a way to make a code you can rebuild from memory: factorise a polynomial, give its letters values, work out each factor, and write the factor values in order from smallest to largest. For example, <i>x</i><sup>2</sup> − 4 = (<i>x</i> − 2)(<i>x</i> + 2); with <i>x</i> = 16 the factors are 14 and 18, so the code is 1418. Then ask the real question: is a code like this actually safe?',
  skills: ['Make a code', 'Work backwards', 'Is it safe?'],
  practiceTitle: 'More to Explore',
  types: [
    {
      label: 'Task 1', title: 'Make a code', icon: '🔐', idea: 'Factorise fully, then evaluate',
      master: {
        prompt: 'Make a code from <i>x</i><sup>3</sup> − 4<i>xy</i><sup>2</sup> with <i>x</i> = 10 and <i>y</i> = 3.',
        try: { template: 'Code: {0}', blanks: [{ kind: 'text', answer: ['41016'] }], hint: 'Take out <i>x</i> first, then a difference of two squares.' },
        steps: [
          { why: 'Factorise completely.', text: '<i>x</i>(<i>x</i><sup>2</sup> − 4<i>y</i><sup>2</sup>) = <i>x</i>(<i>x</i> − 2<i>y</i>)(<i>x</i> + 2<i>y</i>).' },
          { why: 'Evaluate each factor.', text: '<i>x</i> = 10, <i>x</i> − 2<i>y</i> = 4, <i>x</i> + 2<i>y</i> = 16.' },
          { why: 'Smallest to largest.', text: 'Code <b>41016</b>.' },
        ],
        tip: 'Factorise <b>completely</b>, or a factor goes missing and the code changes. Every factor must come out as a whole number of 0 or more.',
      },
      explorer: {
        title: 'Your age as the key',
        intro: 'Use <i>x</i><sup>2</sup> − 4 with <i>x</i> = an age.',
        slider: { min: 12, max: 18, step: 1, value: 14, label: 'Age x' },
        view: v => ({ svg: pw(v), readout: `Code ${v - 2}${v + 2}`, note: v === 14 ? 'Anyone who knows the method and your age can rebuild 1216. Keep that in mind for Task 3.' : '' }),
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'Make a code from 16<i>x</i><sup>4</sup> − <i>y</i><sup>4</sup> with <i>x</i> = 6 and <i>y</i> = 4.', template: 'Code: {0}', blanks: [{ kind: 'text', answer: ['816160'] }],
          hint: 'Difference of squares twice: 16<i>x</i><sup>4</sup> − <i>y</i><sup>4</sup> = (4<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>)(2<i>x</i> + <i>y</i>)(2<i>x</i> − <i>y</i>).', solution: ['2<i>x</i> − <i>y</i> = 8, 2<i>x</i> + <i>y</i> = 16, 4<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 160.', 'Code <b>816160</b>.'] },
        { id: '1b', level: 1, type: 'blanks', prompt: 'Make a code from <i>x</i><sup>3</sup> − <i>xy</i><sup>2</sup> with <i>x</i> = 21 and <i>y</i> = 7.', template: 'Code: {0}', blanks: [{ kind: 'text', answer: ['142128'] }],
          hint: '<i>x</i>(<i>x</i> − <i>y</i>)(<i>x</i> + <i>y</i>).', solution: ['21, 14 and 28, so the code is <b>142128</b>.'] },
      ],
    },
    {
      label: 'Task 2', title: 'Work backwards', icon: '↩️', idea: 'From the code to the constants',
      master: {
        prompt: '<i>x</i><sup>3</sup> + (<i>m</i> − 2<i>n</i>)<i>x</i><sup>2</sup> + 5<i>nx</i> is factorised and <i>x</i> = 24 gives the code 242932. Find <i>m</i> and <i>n</i>.',
        try: { template: '<i>m</i> = {0}, <i>n</i> = {1}', blanks: [{ answer: 29 }, { answer: 8 }], hint: 'The factors are <i>x</i>, <i>x</i> + 5 and <i>x</i> + 8, since 29 = 24 + 5 and 32 = 24 + 8.' },
        steps: [
          { why: 'Read the factors from the code.', text: '24, 29, 32 are <i>x</i>, <i>x</i> + 5, <i>x</i> + 8.' },
          { why: 'Expand.', text: '<i>x</i>(<i>x</i> + 5)(<i>x</i> + 8) = <i>x</i><sup>3</sup> + 13<i>x</i><sup>2</sup> + 40<i>x</i>.' },
          { why: 'Compare coefficients.', text: '5<i>n</i> = 40 gives <b><i>n</i> = 8</b>; <i>m</i> − 16 = 13 gives <b><i>m</i> = 29</b>.' },
        ],
        tip: 'Working backwards is exactly what someone trying to crack your code would do. The more they know, the easier it gets.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Mr Tan made the code 182124 from <i>x</i><sup>3</sup> − 9<i>x</i>. What value of <i>x</i> did he use?', template: '<i>x</i> = {0}', blanks: [{ answer: 21 }],
          hint: '<i>x</i><sup>3</sup> − 9<i>x</i> = (<i>x</i> − 3)<i>x</i>(<i>x</i> + 3).', solution: ['The factors are <i>x</i> − 3, <i>x</i>, <i>x</i> + 3 in order: 18, 21, 24.', 'So <b><i>x</i> = 21</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 1, think: 'world', type: 'mcq', prompt: 'Chloe wants to use 1216 (from <i>x</i><sup>2</sup> − 4 with her age, 14) as the PIN for her school account. What is the best advice?', options: ['Don\'t: it is short, and anyone who knows her age and the method can rebuild it', 'It is safe because nobody can factorise', 'It is safe because it has four digits', 'Use 1418 instead, because 16 is a nicer number'], answer: 0,
      hint: 'How much would someone need to know to rebuild it?', solution: ['A short code built from facts about you (age, birthday, class) is easy to guess. A safe password is long, unpredictable and not shared.', 'So <b>don\'t use it</b>: the maths is fun, but the code is weak.'] },
    { id: 'w2', level: 2, think: 'create', type: 'proof', prompt: 'Invent your own: design a polynomial with at least three factors, choose values for its letters, and make a code. Swap with a friend: can each of you work backwards to the values?',
      hint: 'Start from factors you want, then expand to hide them.', solution: ['Example: <i>x</i>(<i>x</i> + 3)(<i>x</i> + 7) = <i>x</i><sup>3</sup> + 10<i>x</i><sup>2</sup> + 21<i>x</i>. With <i>x</i> = 12: 12, 15, 19, code 121519.', 'Your friend factorises <i>x</i><sup>3</sup> + 10<i>x</i><sup>2</sup> + 21<i>x</i> = <i>x</i>(<i>x</i> + 3)(<i>x</i> + 7) and reads <i>x</i> = 12 from the smallest factor.'],
      checklist: ['My polynomial has at least three factors.', 'Every factor gives a whole number of 0 or more.', 'I wrote the factor values from smallest to largest.', 'I checked my friend could work backwards.'] },
  ],
  adult: '<b>Syllabus link.</b> Factorising with two letters and differences of squares is Sec 2; the code idea is enrichment. Task 3 links to cyber wellness: a code built from personal facts is easy to guess.<br><b>How this page works.</b> Pupils make codes, then crack them, then judge whether such codes are safe. The explorer builds a code from an age.<br><b>21st Century Competencies.</b> Information and communication skills (judging how safe a password is) and creativity (designing a code for a friend to crack).',
};

export default { s2M4, s2M5, s2E2, s2E3 };
