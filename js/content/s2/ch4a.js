// S2 Chapter 4 · Algebraic fractions — topics 11 (simplifying and evaluating) and 12 (fractional equations with unknown constants). Original content, Singapore context.
import { frac } from '../../format.js';
import { INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const box = (w, h, inner, label, maxw = 460) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${maxw}px;width:100%;height:auto;display:block">${inner}</svg>`;
const r2 = v => Math.round(v * 100) / 100;

// Hook (s2t11): a ride of d km out at 12 km/h and back at 18 km/h.
function ride(d) {
  const t1 = d / 12, t2 = d / 18, W = 480, x0 = 40, sx = W / 20;
  let g = `<rect x="${x0}" y="40" width="${d * sx}" height="16" rx="8" fill="#ffb38a"/>` + T(x0 + d * sx / 2, 32, `out: ${d} km at 12 km/h = ${r2(t1 * 60)} min`, { size: 13 });
  g += `<rect x="${x0}" y="96" width="${d * sx}" height="16" rx="8" fill="#9fd8f5"/>` + T(x0 + d * sx / 2, 88, `back: ${d} km at 18 km/h = ${r2(t2 * 60)} min`, { size: 13 });
  g += T(x0 - 8, 54, 'Home', { size: 12, anchor: 'end' }) + `<circle cx="${x0 + d * sx}" cy="76" r="9" fill="#3dbb6b"/>` + T(x0 + d * sx + 14, 81, 'Park', { size: 12, anchor: 'start' });
  return box(580, 130, g, `A ride of ${d} km each way: ${r2(t1 * 60)} minutes out and ${r2(t2 * 60)} minutes back`, 560);
}

// Hook (s2t12): x/(x − 3) − 2 = a/(x − 3) clears to x − 2(x − 3) = a, so x = 6 − a.
function line(a) {
  const xv = 6 - a, sx = 40, x0 = 30;
  let g = `<path d="M${x0} 50 H${x0 + 12 * sx}" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i <= 12; i++) g += `<path d="M${x0 + i * sx} 44 v12" stroke="${INK}" stroke-width="2"/>` + T(x0 + i * sx, 76, i - 2, { size: 12, fill: '#56627a' });
  g += `<circle cx="${x0 + 5 * sx}" cy="50" r="10" fill="none" stroke="#d6453a" stroke-width="3"/>` + T(x0 + 5 * sx, 28, 'x = 3 not allowed', { size: 12, fill: '#d6453a' });
  if (xv >= -2 && xv <= 10) g += `<circle cx="${x0 + (xv + 2) * sx}" cy="50" r="7" fill="${xv === 3 ? '#d6453a' : '#3dbb6b'}" stroke="#fff" stroke-width="2"/>`;
  return box(540, 90, g, `Number line with the cleared solution x = ${xv} and the forbidden value 3`, 520);
}

const s2t11 = {
  id: 's2t11',
  title: 'Simplifying and Evaluating',
  beyond: 'Sec 2 enrichment',
  intro: 'An algebraic fraction is simplified like a number fraction: factorise the top and the bottom, then cancel common <b>factors</b> (never terms). Simplify before you substitute, and look out for three tricks: substituting a whole expression, splitting off a whole-number part, and turning a fraction upside down.',
  skills: ['Substitute a whole expression', 'When is a fraction a whole number?', 'Turn it upside down'],
  hook: {
    kicker: 'Start here',
    title: 'The average speed puzzle',
    story: 'Wei Ming cycles from home to East Coast Park at 12 km/h, and comes back along the same route at 18 km/h. He tells his friends his average speed for the whole trip.',
    talk: [
      { who: 'weiming', mood: 'happy', text: '12 and 18: my average is 15 km/h. Easy.' },
      { who: 'arjun', mood: 'think', text: 'But you spent longer on the slow half. Shouldn\'t the slow speed count more?' },
      { who: 'chloe', mood: 'think', text: 'And you never told us how far the park is. Does it matter?' },
    ],
    try: {
      ask: 'What is Wei Ming\'s average speed for the whole trip? Pick any distance to test.',
      template: '{0} km/h', blanks: [{ answer: 14.4 }],
      nudge: v => +v[0] === 15 ? '15 is the average of the two speeds, but not of the trip. Try 36 km each way: how long does each half take?' : 'Average speed = total distance ÷ total time. Try 36 km each way.',
    },
    explorer: {
      title: 'Change the distance',
      intro: 'Slide the distance to the park. Watch the times, and the average speed for the round trip.',
      slider: { min: 3, max: 18, step: 1, value: 6, label: 'Distance each way', unit: 'km' },
      view: d => ({ svg: ride(d), readout: `Average = ${2 * d} km ÷ ${r2(d / 12 + d / 18)} h = <b>${r2(2 * d / (d / 12 + d / 18))} km/h</b>`, note: d === 18 ? 'Every distance gives 14.4 km/h. The distance <i>d</i> cancels out of the fraction.' : '' }),
    },
    after: 'With <i>d</i> km each way: average = ' + F('2<i>d</i>', F('<i>d</i>', 12) + ' + ' + F('<i>d</i>', 18)) + ' = ' + F('2<i>d</i>', F('5<i>d</i>', 36)) + ' = ' + F(72, 5) + ' = 14.4 km/h. The <i>d</i> cancels, so the distance does not matter.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Why is the average speed less than 15 km/h?', options: ['He spends more time at 12 km/h than at 18 km/h', 'The distance to the park is unknown', 'Average speed is always the smaller speed', 'Because 12 + 18 is not divisible by 2'], answer: 0,
      hint: 'Which half of the trip takes longer?', solution: ['The slow half takes 1.5 times as long, so 12 km/h counts for more of the time. The true average is ' + F('2 × 12 × 18', '12 + 18') + ' = <b>14.4 km/h</b>.'] },
    wrap: [
      { who: 'weiming', mood: 'think', text: 'So I was a bit too quick. 14.4, not 15. I\'ll fix it before I post it in the class chat.' },
      { who: 'chloe', mood: 'happy', text: 'And the distance cancelled. That\'s why you didn\'t need to know it.' },
      { who: 'leo', mood: 'teach', text: 'Simplify the fraction first. Letters that cancel were never needed.' },
    ],
  },
  types: [
    {
      title: 'Substitute a whole expression', icon: '🔁', idea: 'Simplify, then use the condition as a block',
      master: {
        prompt: 'Simplify (' + F('<i>x</i> + 2', '<i>x</i> + 1') + ' − ' + F('<i>x</i> − 1', '<i>x</i>') + ') ÷ ' + F('<i>x</i><sup>2</sup> + <i>x</i>', '<i>x</i><sup>2</sup> + 2<i>x</i> + 1') + ', then evaluate it, given <i>x</i><sup>2</sup> − 2<i>x</i> − 1 = 0.',
        try: { template: '{0}', blanks: [{ answer: 1 }], hint: 'The bracket simplifies to ' + F('2<i>x</i> + 1', '<i>x</i>(<i>x</i> + 1)') + '. The condition says <i>x</i><sup>2</sup> = 2<i>x</i> + 1.' },
        steps: [
          { why: 'Combine the bracket over the common denominator <i>x</i>(<i>x</i> + 1).', text: F('<i>x</i>(<i>x</i> + 2) − (<i>x</i> − 1)(<i>x</i> + 1)', '<i>x</i>(<i>x</i> + 1)') + ' = ' + F('2<i>x</i> + 1', '<i>x</i>(<i>x</i> + 1)') + '.' },
          { why: 'Dividing is multiplying by the reciprocal. Factorise first.', text: F('2<i>x</i> + 1', '<i>x</i>(<i>x</i> + 1)') + ' × ' + F('(<i>x</i> + 1)<sup>2</sup>', '<i>x</i>(<i>x</i> + 1)') + ' = ' + F('2<i>x</i> + 1', '<i>x</i><sup>2</sup>') + '.' },
          { why: 'Use the condition as a block: <i>x</i><sup>2</sup> = 2<i>x</i> + 1.', text: F('2<i>x</i> + 1', '2<i>x</i> + 1') + ' = <b>1</b>.' },
        ],
        tip: 'If the condition does not give <i>x</i> neatly, do not solve for <i>x</i>. Simplify, then look for the condition\'s expression inside your answer.',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: '<i>x</i> − <i>y</i> = 6. What is (<i>x</i> − ' + F('<i>y</i><sup>2</sup>', '<i>x</i>') + ') ÷ ' + F('<i>x</i> + <i>y</i>', '<i>x</i>') + '?', options: ['2', '−6', '6', '12'], answer: 2,
          hint: '<i>x</i> − ' + F('<i>y</i><sup>2</sup>', '<i>x</i>') + ' = ' + F('<i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>', '<i>x</i>') + '.', solution: [F('(<i>x</i> + <i>y</i>)(<i>x</i> − <i>y</i>)', '<i>x</i>') + ' × ' + F('<i>x</i>', '<i>x</i> + <i>y</i>') + ' = <i>x</i> − <i>y</i> = <b>6</b>.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: F(1, '<i>a</i>') + ' + ' + F(1, '<i>b</i>') + ' = 3. Find ' + F('2<i>a</i> − 3<i>ab</i> + 2<i>b</i>', '<i>a</i> − 2<i>ab</i> + <i>b</i>') + '.', template: '{0}', blanks: [{ answer: 3 }],
          hint: 'The condition gives <i>a</i> + <i>b</i> = 3<i>ab</i>.', solution: ['Top: 2(<i>a</i> + <i>b</i>) − 3<i>ab</i> = 6<i>ab</i> − 3<i>ab</i> = 3<i>ab</i>. Bottom: 3<i>ab</i> − 2<i>ab</i> = <i>ab</i>.', 'So the value is <b>3</b>.'] },
        { id: '1c', level: 2, type: 'blanks', prompt: '<i>x</i> − 3<i>y</i> − 4 = 0. Find ' + F(1, '<i>x</i> − 3<i>y</i>') + ' + ' + F('2<i>x</i> − 6<i>y</i>', '<i>x</i><sup>2</sup> − 6<i>xy</i> + 9<i>y</i><sup>2</sup>') + '.', template: '{0}', blanks: [{ answer: '3/4' }],
          hint: 'Write everything in terms of <i>x</i> − 3<i>y</i>.', solution: ['The second fraction is ' + F('2(<i>x</i> − 3<i>y</i>)', '(<i>x</i> − 3<i>y</i>)<sup>2</sup>') + ' = ' + F(2, '<i>x</i> − 3<i>y</i>') + '.', 'So the total is ' + F(3, '<i>x</i> − 3<i>y</i>') + ' = <b>' + F(3, 4) + '</b>.'] },
        { id: '1d', level: 3, type: 'blanks', prompt: '<i>b</i> − 2<i>a</i> = 0 (and <i>a</i> ≠ 0). Find ' + F('<i>a</i>', '<i>a</i> − <i>b</i>') + ' ÷ ' + F('<i>a</i><sup>2</sup> − <i>b</i><sup>2</sup>', '<i>a</i><sup>2</sup> − 2<i>ab</i> + <i>b</i><sup>2</sup>') + ' − ' + F('<i>a</i> − <i>b</i>', '<i>a</i> + <i>b</i>') + '.', template: '{0}', blanks: [{ answer: '2/3' }],
          hint: 'The division simplifies to ' + F('<i>a</i>', '<i>a</i> + <i>b</i>') + '.', solution: [F('<i>a</i>', '<i>a</i> − <i>b</i>') + ' × ' + F('(<i>a</i> − <i>b</i>)<sup>2</sup>', '(<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i>)') + ' = ' + F('<i>a</i>', '<i>a</i> + <i>b</i>') + '.', F('<i>a</i> − (<i>a</i> − <i>b</i>)', '<i>a</i> + <i>b</i>') + ' = ' + F('<i>b</i>', '<i>a</i> + <i>b</i>') + ' = ' + F('2<i>a</i>', '3<i>a</i>') + ' = <b>' + F(2, 3) + '</b>.'] },
      ],
    },
    {
      title: 'When is a fraction a whole number?', icon: '🔢', idea: 'Split off the whole-number part',
      master: {
        prompt: '<i>x</i> is an integer and ' + F('2<i>x</i><sup>2</sup> − 1', '<i>x</i> − 1') + ' is also an integer. Find every possible <i>x</i>.',
        try: { template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: [2, 0] }], hint: '2<i>x</i><sup>2</sup> − 1 = 2(<i>x</i> − 1)(<i>x</i> + 1) + 1.' },
        steps: [
          { why: 'Split off a whole part, as with 15/4 = 3 + 3/4.', text: F('2<i>x</i><sup>2</sup> − 1', '<i>x</i> − 1') + ' = 2(<i>x</i> + 1) + ' + F(1, '<i>x</i> − 1') + '.' },
          { why: '2(<i>x</i> + 1) is already an integer, so ' + F(1, '<i>x</i> − 1') + ' must be one.', text: '<i>x</i> − 1 = 1 or −1.' },
          { why: 'So:', text: '<b><i>x</i> = 2 or 0</b>.' },
        ],
        tip: 'Write the fraction as (whole expression) + ' + F('number', 'denominator') + '. Then the denominator must divide the number, which leaves only a few cases.',
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: F('3<i>x</i> + 2', '<i>x</i> − 1') + ' is an integer, and <i>x</i> is an integer. What is the smallest possible <i>x</i>?', options: ['0', '−6', '−4', '2'], answer: 2,
          hint: F('3<i>x</i> + 2', '<i>x</i> − 1') + ' = 3 + ' + F(5, '<i>x</i> − 1') + '.', solution: ['<i>x</i> − 1 is ±1 or ±5, so <i>x</i> = 2, 0, 6 or −4.', 'The smallest is <b>−4</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: F('2<i>x</i> + 9', '<i>x</i> + 3') + ' is an integer, and <i>x</i> is an integer. Find every possible <i>x</i>.', template: '<i>x</i> = {0}', blanks: [{ kind: 'set', answer: [-2, -4, 0, -6] }],
          hint: F('2<i>x</i> + 9', '<i>x</i> + 3') + ' = 2 + ' + F(3, '<i>x</i> + 3') + '.', solution: ['<i>x</i> + 3 = ±1 or ±3.', '<b><i>x</i> = −2, −4, 0 or −6</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: F('<i>x</i><sup>2</sup> − 3<i>x</i> + 7', '<i>x</i> − 3') + ' is an integer, and <i>x</i> is an integer. Find the sum of all possible <i>x</i>.', template: '{0}', blanks: [{ answer: 12 }],
          hint: '<i>x</i><sup>2</sup> − 3<i>x</i> = <i>x</i>(<i>x</i> − 3).', solution: ['The fraction is <i>x</i> + ' + F(7, '<i>x</i> − 3') + ', so <i>x</i> − 3 = ±1 or ±7.', '<i>x</i> = 4, 2, 10, −4, with sum <b>12</b>.'] },
      ],
    },
    {
      title: 'Turn it upside down', icon: '🙃', idea: 'Take reciprocals',
      master: {
        prompt: '<i>a</i>, <i>b</i>, <i>c</i> are non-zero with ' + F('<i>ab</i>', '<i>a</i> + <i>b</i>') + ' = ' + F(1, 4) + ', ' + F('<i>bc</i>', '<i>b</i> + <i>c</i>') + ' = ' + F(1, 5) + ' and ' + F('<i>ca</i>', '<i>c</i> + <i>a</i>') + ' = ' + F(1, 6) + '. Find ' + F('<i>abc</i>', '<i>ab</i> + <i>bc</i> + <i>ca</i>') + '.',
        try: { template: '{0}', blanks: [{ answer: '2/15' }], hint: 'Flip the first one: ' + F('<i>a</i> + <i>b</i>', '<i>ab</i>') + ' = ' + F(1, '<i>a</i>') + ' + ' + F(1, '<i>b</i>') + ' = 4.' },
        steps: [
          { why: 'Take reciprocals.', text: F(1, '<i>a</i>') + ' + ' + F(1, '<i>b</i>') + ' = 4, ' + F(1, '<i>b</i>') + ' + ' + F(1, '<i>c</i>') + ' = 5, ' + F(1, '<i>c</i>') + ' + ' + F(1, '<i>a</i>') + ' = 6.' },
          { why: 'Add all three and halve.', text: F(1, '<i>a</i>') + ' + ' + F(1, '<i>b</i>') + ' + ' + F(1, '<i>c</i>') + ' = ' + F(15, 2) + '.' },
          { why: 'The target is the reciprocal of that.', text: F('<i>ab</i> + <i>bc</i> + <i>ca</i>', '<i>abc</i>') + ' = ' + F(1, '<i>c</i>') + ' + ' + F(1, '<i>a</i>') + ' + ' + F(1, '<i>b</i>') + ' = ' + F(15, 2) + ', so the answer is <b>' + F(2, 15) + '</b>.' },
        ],
        tip: 'When the top is a single product and the bottom is a sum, flip it: each term of the sum divides by the product into something simple.',
      },
      practice: [
        { id: '3a', level: 2, type: 'mcq', prompt: '<i>x</i> + ' + F(1, '<i>x</i>') + ' = 3. What is ' + F('<i>x</i>', '<i>x</i><sup>2</sup> + 5<i>x</i> + 1') + '?', options: [F(1, 8), F(1, 10), F(5, 12), F(2, 7)], answer: 0,
          hint: 'Flip it: ' + F('<i>x</i><sup>2</sup> + 5<i>x</i> + 1', '<i>x</i>') + ' = <i>x</i> + 5 + ' + F(1, '<i>x</i>') + '.', solution: ['The reciprocal is 3 + 5 = 8, so the value is <b>' + F(1, 8) + '</b>.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: F('<i>a</i>', '<i>a</i><sup>2</sup> + <i>a</i> + 1') + ' = ' + F(1, 3) + '. Find ' + F('<i>a</i><sup>2</sup>', '<i>a</i><sup>4</sup> + <i>a</i><sup>2</sup> + 1') + '.', template: '{0}', blanks: [{ answer: '1/3' }],
          hint: 'Flip: <i>a</i> + 1 + ' + F(1, '<i>a</i>') + ' = 3, so <i>a</i> + ' + F(1, '<i>a</i>') + ' = 2.', solution: ['<i>a</i><sup>2</sup> + ' + F(1, '<i>a</i><sup>2</sup>') + ' = 4 − 2 = 2.', 'Flip the target: <i>a</i><sup>2</sup> + 1 + ' + F(1, '<i>a</i><sup>2</sup>') + ' = 3, so the value is <b>' + F(1, 3) + '</b>.'] },
        { id: '3c', level: 3, type: 'blanks', prompt: F('<i>ab</i>', '<i>a</i> + <i>b</i>') + ' = 1, ' + F('<i>bc</i>', '<i>b</i> + <i>c</i>') + ' = 2 and ' + F('<i>ca</i>', '<i>c</i> + <i>a</i>') + ' = 4. Find <i>c</i>.', template: '<i>c</i> = {0}', blanks: [{ answer: -8, signed: true }],
          hint: 'Flip each: ' + F(1, '<i>a</i>') + ' + ' + F(1, '<i>b</i>') + ' = 1, and so on.', solution: ['Adding the three and halving: ' + F(1, '<i>a</i>') + ' + ' + F(1, '<i>b</i>') + ' + ' + F(1, '<i>c</i>') + ' = ' + F(7, 8) + '.', F(1, '<i>c</i>') + ' = ' + F(7, 8) + ' − 1 = −' + F(1, 8) + ', so <b><i>c</i> = −8</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: '<i>x</i> = 5 + <i>y</i>. What is ' + F('2<i>x</i> + <i>y</i>', '<i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>') + ' + ' + F('<i>x</i>', '<i>y</i><sup>2</sup> − <i>x</i><sup>2</sup>') + '?', options: [F(1, 2), F(1, 3), F(1, 4), F(1, 5)], answer: 3,
      hint: 'The second denominator is −(<i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>).', solution: [F('2<i>x</i> + <i>y</i> − <i>x</i>', '<i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>') + ' = ' + F('<i>x</i> + <i>y</i>', '(<i>x</i> + <i>y</i>)(<i>x</i> − <i>y</i>)') + ' = ' + F(1, '<i>x</i> − <i>y</i>') + ' = <b>' + F(1, 5) + '</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: F('2<i>x</i> + 5', '<i>x</i> + 1') + ' = 2 + ' + F('<i>n</i>', '<i>x</i> + 1') + '. What is <i>n</i>?', options: ['4', '1', '−1', '3'], answer: 3,
      hint: '2<i>x</i> + 5 = 2(<i>x</i> + 1) + ?', solution: ['2<i>x</i> + 5 = 2(<i>x</i> + 1) + 3, so <b><i>n</i> = 3</b>.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: F(1, '<i>x</i>') + ' − ' + F(1, '<i>y</i>') + ' = 5. What is ' + F('3<i>x</i> − 9<i>xy</i> − 3<i>y</i>', '<i>x</i> − 2<i>xy</i> − <i>y</i>') + '?', options: [F(12, 5), F(8, 3), F(15, 4), F(24, 7)], answer: 3,
      hint: 'The condition gives <i>y</i> − <i>x</i> = 5<i>xy</i>, so <i>x</i> − <i>y</i> = −5<i>xy</i>.', solution: ['Top: 3(−5<i>xy</i>) − 9<i>xy</i> = −24<i>xy</i>. Bottom: −5<i>xy</i> − 2<i>xy</i> = −7<i>xy</i>.', 'Value: <b>' + F(24, 7) + '</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<i>x</i> is an integer and ' + F('<i>x</i> + 6', '<i>x</i> + 4') + ' is a negative integer. Find <i>x</i>.', template: '<i>x</i> = {0}', blanks: [{ answer: -5, signed: true }],
      hint: F('<i>x</i> + 6', '<i>x</i> + 4') + ' = 1 + ' + F(2, '<i>x</i> + 4') + '.', solution: ['For the value to be negative, ' + F(2, '<i>x</i> + 4') + ' must be an integer below −1, so it is −2 and <i>x</i> + 4 = −1.', '<b><i>x</i> = −5</b> (value −1).'] },
    { id: 'e', level: 3, type: 'blanks', prompt: F('<i>x</i>', '<i>y</i> + <i>z</i>') + ' = <i>a</i>, ' + F('<i>y</i>', '<i>z</i> + <i>x</i>') + ' = <i>b</i> and ' + F('<i>z</i>', '<i>x</i> + <i>y</i>') + ' = <i>c</i>, with <i>x</i> + <i>y</i> + <i>z</i> ≠ 0. Find ' + F(1, '<i>a</i> + 1') + ' + ' + F(1, '<i>b</i> + 1') + ' + ' + F(1, '<i>c</i> + 1') + '.', template: '{0}', blanks: [{ answer: 2 }],
      hint: '<i>a</i> + 1 = ' + F('<i>x</i> + <i>y</i> + <i>z</i>', '<i>y</i> + <i>z</i>') + '.', solution: [F(1, '<i>a</i> + 1') + ' = ' + F('<i>y</i> + <i>z</i>', '<i>x</i> + <i>y</i> + <i>z</i>') + ', and similarly for the others.', 'The sum is ' + F('2(<i>x</i> + <i>y</i> + <i>z</i>)', '<i>x</i> + <i>y</i> + <i>z</i>') + ' = <b>2</b>.'] },
    { id: 'w1', level: 1, think: 'error', type: 'blanks', prompt: 'Kumar "simplifies" ' + F('<i>x</i> + 3', '<i>x</i> + 6') + ' by crossing out the <i>x</i>s and the 3, and writes ' + F(1, 2) + '. Test his answer with <i>x</i> = 2. What is the true value of the fraction?', template: '{0}', blanks: [{ answer: '5/8' }],
      hint: 'Substitute <i>x</i> = 2 into the original fraction.', solution: ['(2 + 3) ÷ (2 + 6) = <b>' + F(5, 8) + '</b>, not ' + F(1, 2) + '.', 'You may only cancel common <b>factors</b> of the whole top and bottom. <i>x</i> + 3 and <i>x</i> + 6 share no factor, so the fraction is already in its simplest form.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'In a NAPFA 2.4 km run, Aisyah runs the first 1.2 km at 12 km/h and gets tired, so she runs the second 1.2 km at 8 km/h. What is her average speed for the whole run?', template: '{0} km/h', blanks: [{ answer: 9.6 }],
      hint: 'Total time = ' + F('1.2', 12) + ' + ' + F('1.2', 8) + ' hours.', solution: ['Time: 0.1 h + 0.15 h = 0.25 h (15 minutes).', 'Average: 2.4 ÷ 0.25 = <b>9.6 km/h</b>, less than the 10 km/h halfway between the two speeds.'] },
    { id: 'f', level: 2, exam: true, type: 'blanks', prompt: F('<i>b</i>', '<i>a</i>') + ' + ' + F('<i>a</i>', '<i>b</i>') + ' = 3. Find ' + F('<i>a</i><sup>4</sup> + <i>a</i><sup>2</sup><i>b</i><sup>2</sup> + <i>b</i><sup>4</sup>', '<i>a</i><sup>4</sup> + 7<i>a</i><sup>2</sup><i>b</i><sup>2</sup> + <i>b</i><sup>4</sup>') + '.', template: '{0}', blanks: [{ answer: '4/7' }],
      hint: 'Divide top and bottom by <i>a</i><sup>2</sup><i>b</i><sup>2</sup>.', solution: [F('<i>a</i><sup>2</sup>', '<i>b</i><sup>2</sup>') + ' + ' + F('<i>b</i><sup>2</sup>', '<i>a</i><sup>2</sup>') + ' = 3<sup>2</sup> − 2 = 7.', 'Value: ' + F('7 + 1', '7 + 7') + ' = <b>' + F(4, 7) + '</b>.'] },
    { id: 'g', level: 3, exam: true, type: 'blanks', prompt: '<i>a</i> + <i>b</i> + <i>c</i> = 6 and ' + F(1, '<i>a</i> + <i>b</i>') + ' + ' + F(1, '<i>b</i> + <i>c</i>') + ' + ' + F(1, '<i>c</i> + <i>a</i>') + ' = ' + F(2, 3) + '. Find ' + F('<i>a</i>', '<i>b</i> + <i>c</i>') + ' + ' + F('<i>b</i>', '<i>c</i> + <i>a</i>') + ' + ' + F('<i>c</i>', '<i>a</i> + <i>b</i>') + '.', template: '{0}', blanks: [{ answer: 1 }],
      hint: '<i>a</i> = 6 − (<i>b</i> + <i>c</i>), so ' + F('<i>a</i>', '<i>b</i> + <i>c</i>') + ' = ' + F(6, '<i>b</i> + <i>c</i>') + ' − 1.', solution: ['The sum is 6 × ' + F(2, 3) + ' − 3 = <b>1</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Simplifying algebraic fractions by factorising is in the Sec 2 syllabus (N3). Integer values, reciprocal tricks and substituting whole expressions go further and are Sec 2 enrichment.<br><b>Common mistakes.</b> Cancelling terms instead of factors; averaging two speeds instead of dividing total distance by total time.<br><b>How this page works.</b> The opening puzzle (average speed on a bike ride) is tried first, then explored for different distances, showing that the distance cancels. First attempts are not scored.<br><b>21st Century Competencies.</b> Critical thinking (testing an invalid cancellation with a number) and civic literacy through a real NAPFA run.',
};

const s2t12 = {
  id: 's2t12',
  title: 'Fractional Equations with Unknown Constants',
  beyond: 'Sec 2 enrichment',
  intro: 'To solve an equation with <i>x</i> in a denominator, multiply through by the lowest common denominator. This can create a <b>false root</b>: a value that solves the cleared equation but makes a denominator 0 in the original. With an unknown constant in the equation, you can ask: for which constant is there a false root, no solution, or a positive solution?',
  skills: ['False roots', 'No solution', 'The solution in a range'],
  hook: {
    kicker: 'Start here',
    title: 'The answer that doesn\'t work',
    story: 'In the Maths Club, Arjun solves ' + F('<i>x</i>', '<i>x</i> − 3') + ' − 2 = ' + F(3, '<i>x</i> − 3') + '. He multiplies through by <i>x</i> − 3, solves, and proudly announces <i>x</i> = 3.',
    talk: [
      { who: 'chloe', mood: 'think', text: 'Let me check it in the original… 3 − 3 is 0. You can\'t divide by 0!' },
      { who: 'arjun', mood: 'think', text: 'But my working was right. I checked every line.' },
      { who: 'aisyah', mood: 'happy', text: 'Maybe the working was right and the equation just has no answer?' },
    ],
    try: {
      ask: 'How many solutions does ' + F('<i>x</i>', '<i>x</i> − 3') + ' − 2 = ' + F(3, '<i>x</i> − 3') + ' really have?',
      template: '{0} solutions', blanks: [{ answer: 0 }],
      nudge: () => 'Multiplying by <i>x</i> − 3 gives <i>x</i> − 2(<i>x</i> − 3) = 3. Its only solution is <i>x</i> = 3. Is <i>x</i> = 3 allowed in the original?',
    },
    explorer: {
      title: 'Change the 3 on the right',
      intro: 'Look at ' + F('<i>x</i>', '<i>x</i> − 3') + ' − 2 = ' + F('<i>a</i>', '<i>x</i> − 3') + '. Clearing the fractions gives <i>x</i> = 6 − <i>a</i>. Slide <i>a</i>.',
      slider: { min: 0, max: 8, step: 1, value: 1, label: 'a' },
      view: a => ({ svg: line(a), readout: `Cleared equation gives <i>x</i> = ${6 - a}. ` + (6 - a === 3 ? '<b>Not allowed:</b> it makes <i>x</i> − 3 = 0. No solution.' : '<b>Allowed:</b> it is a real solution.'), note: a === 3 ? 'Only <i>a</i> = 3 sends the solution onto the forbidden value. That is Arjun\'s equation.' : '' }),
    },
    after: 'Multiplying by <i>x</i> − 3 is only allowed when <i>x</i> − 3 ≠ 0. The cleared equation can have a solution that the original cannot: a <b>false root</b>. Always check the answer in the original denominators.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'For which value of <i>a</i> does ' + F('<i>x</i>', '<i>x</i> − 3') + ' − 2 = ' + F('<i>a</i>', '<i>x</i> − 3') + ' have no solution?', options: ['<i>a</i> = 3', '<i>a</i> = 0', '<i>a</i> = 6', 'It always has a solution'], answer: 0,
      hint: 'The cleared equation gives <i>x</i> = 6 − <i>a</i>. When is that 3?', solution: ['6 − <i>a</i> = 3 when <b><i>a</i> = 3</b>; then the only candidate is the forbidden value.'] },
    wrap: [
      { who: 'arjun', mood: 'happy', text: 'So my algebra was fine. I just forgot the last step: check the answer.' },
      { who: 'chloe', mood: 'happy', text: 'And I only spotted it because I checked. Teamwork.' },
      { who: 'leo', mood: 'teach', text: 'Clearing fractions can add a false root. Set each denominator to 0 to find the values that are not allowed.' },
    ],
  },
  types: [
    {
      title: 'False roots', icon: '👻', idea: 'The false root makes a denominator 0',
      master: {
        prompt: 'The equation ' + F('2<i>x</i>', '<i>x</i> − 2') + ' − 1 = ' + F('<i>m</i> + 1', '(<i>x</i> − 2)(<i>x</i> + 5)') + ' has a false root. Find every possible <i>m</i>.',
        try: { template: '<i>m</i> = {0}', blanks: [{ kind: 'set', answer: [27, -1] }], hint: 'Clear the fractions. A false root must be 2 or −5. Substitute each into the cleared equation.' },
        steps: [
          { why: 'Multiply by (<i>x</i> − 2)(<i>x</i> + 5).', text: '2<i>x</i>(<i>x</i> + 5) − (<i>x</i> − 2)(<i>x</i> + 5) = <i>m</i> + 1, so <i>x</i><sup>2</sup> + 7<i>x</i> + 10 = <i>m</i> + 1.' },
          { why: 'A false root makes a denominator 0.', text: '<i>x</i> = 2 or <i>x</i> = −5.' },
          { why: 'Each must satisfy the cleared equation.', text: '<i>x</i> = 2: 28 = <i>m</i> + 1, <i>m</i> = 27. <i>x</i> = −5: 0 = <i>m</i> + 1, <i>m</i> = −1.' },
          { why: 'So:', text: '<b><i>m</i> = 27 or −1</b>.' },
        ],
        tip: 'Three steps: (1) clear the fractions; (2) set the common denominator to 0 to list the possible false roots; (3) put each into the cleared equation to find the constant.',
      },
      practice: [
        { id: '1a', level: 2, type: 'mcq', prompt: 'The equation ' + F('<i>m</i> + 4', '<i>x</i> − 2') + ' = ' + F('3<i>x</i>', '<i>x</i><sup>2</sup> − 2<i>x</i>') + ' + ' + F(2, '<i>x</i>') + ' has a false root. What is <i>m</i>?', options: ['−1', '−2', '−3', '−4'], answer: 0,
          hint: 'Multiply by <i>x</i>(<i>x</i> − 2). The false root is 0 or 2.', solution: ['(<i>m</i> + 4)<i>x</i> = 3<i>x</i> + 2(<i>x</i> − 2), so (<i>m</i> − 1)<i>x</i> = −4.', '<i>x</i> = 0 gives 0 = −4: impossible. <i>x</i> = 2 gives 2(<i>m</i> − 1) = −4, so <b><i>m</i> = −1</b>.'] },
        { id: '1b', level: 3, type: 'blanks', prompt: 'For which non-zero <i>m</i> does ' + F('2 + <i>x</i>', '3<i>x</i> − 1') + ' = ' + F('4 − <i>x</i>', '1 − 3<i>x</i>') + ' + ' + F('<i>m</i>', '9<i>x</i><sup>2</sup> − 1') + ' have a false root?', template: '<i>m</i> = {0}', blanks: [{ answer: 12 }],
          hint: '9<i>x</i><sup>2</sup> − 1 = (3<i>x</i> − 1)(3<i>x</i> + 1), and ' + F('4 − <i>x</i>', '1 − 3<i>x</i>') + ' = −' + F('4 − <i>x</i>', '3<i>x</i> − 1') + '.', solution: ['Clearing: (2 + <i>x</i>)(3<i>x</i> + 1) + (4 − <i>x</i>)(3<i>x</i> + 1) = <i>m</i>, so 6(3<i>x</i> + 1) = <i>m</i>.', '<i>x</i> = ' + F(1, 3) + ' gives <i>m</i> = 12; <i>x</i> = −' + F(1, 3) + ' gives <i>m</i> = 0, which is ruled out.', 'So <b><i>m</i> = 12</b>.'] },
      ],
    },
    {
      title: 'No solution', icon: '🚫', idea: 'Two ways to have no solution',
      master: {
        prompt: 'The equation ' + F('<i>m</i>(<i>x</i> + 1)', '<i>x</i> − 3') + ' + 3 = ' + F('<i>x</i> − <i>m</i>', '3 − <i>x</i>') + ' has no solution. Find every possible <i>m</i>.',
        try: { template: '<i>m</i> = {0}', blanks: [{ kind: 'set', answer: [-4, -1] }], hint: 'Clear the fractions to get (<i>m</i> + 4)<i>x</i> = 9. When does that fail, and when is its only solution forbidden?' },
        steps: [
          { why: 'Multiply by <i>x</i> − 3.', text: '<i>m</i>(<i>x</i> + 1) + 3(<i>x</i> − 3) = −(<i>x</i> − <i>m</i>), so (<i>m</i> + 4)<i>x</i> = 9.' },
          { why: 'Case 1: the cleared equation itself has no solution.', text: '<i>m</i> + 4 = 0, so <i>m</i> = −4 (it says 0 = 9).' },
          { why: 'Case 2: its solution is the false root <i>x</i> = 3.', text: '3(<i>m</i> + 4) = 9, so <i>m</i> = −1.' },
          { why: 'So:', text: '<b><i>m</i> = −4 or −1</b>.' },
        ],
        tip: '"No solution" has two causes: the cleared equation has no solution at all, or its only solution is a false root. Check both.',
      },
      practice: [
        { id: '2a', level: 2, type: 'mcq', prompt: 'The equation ' + F('<i>x</i> + <i>a</i>', '<i>x</i> − 3') + ' = <i>a</i> has no solution. What can <i>a</i> be?', options: ['2 or −1', '0 or 5', '−2 or 3', '1 or −3'], answer: 3,
          hint: 'Clearing gives (1 − <i>a</i>)<i>x</i> = −4<i>a</i>.', solution: ['<i>a</i> = 1 gives 0 = −4: no solution.', '<i>x</i> = 3 gives 3 − 3<i>a</i> = −4<i>a</i>, so <i>a</i> = −3.', 'So <b>1 or −3</b>.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'The equation ' + F(4, '<i>x</i> − 2') + ' − ' + F(1, '<i>x</i> + 2') + ' = ' + F('(<i>m</i> − 2)<i>x</i>', '<i>x</i><sup>2</sup> − 4') + ' + ' + F(3, '<i>x</i> + 2') + ' has no solution. Find every possible <i>m</i>.', template: '<i>m</i> = {0}', blanks: [{ kind: 'set', answer: [2, 10, -6] }],
          hint: 'Clearing gives (<i>m</i> − 2)<i>x</i> = 16. Then check <i>x</i> = 2 and <i>x</i> = −2.', solution: ['4(<i>x</i> + 2) − (<i>x</i> − 2) = (<i>m</i> − 2)<i>x</i> + 3(<i>x</i> − 2) gives (<i>m</i> − 2)<i>x</i> = 16.', '<i>m</i> = 2: 0 = 16. <i>x</i> = 2: <i>m</i> = 10. <i>x</i> = −2: <i>m</i> = −6.', 'So <b><i>m</i> = 2, 10 or −6</b>.'] },
      ],
    },
    {
      title: 'The solution in a range', icon: '📐', idea: 'Inequality, then remove the false root',
      master: {
        prompt: 'The solution of ' + F(3, '<i>x</i> − 4') + ' + ' + F('<i>x</i> + <i>m</i>', '4 − <i>x</i>') + ' = 1 is positive. Find the range of <i>m</i>.',
        try: { template: '<i>m</i> &lt; {0} and <i>m</i> ≠ {1}', blanks: [{ answer: 7 }, { answer: -1, signed: true }], hint: 'Clear the fractions and solve for <i>x</i> in terms of <i>m</i>.' },
        steps: [
          { why: 'Multiply by <i>x</i> − 4.', text: '3 − (<i>x</i> + <i>m</i>) = <i>x</i> − 4, so <i>x</i> = ' + F('7 − <i>m</i>', 2) + '.' },
          { why: 'The solution is positive.', text: F('7 − <i>m</i>', 2) + ' &gt; 0, so <i>m</i> &lt; 7.' },
          { why: 'It must not be the false root 4.', text: F('7 − <i>m</i>', 2) + ' ≠ 4, so <i>m</i> ≠ −1.' },
          { why: 'So:', text: '<b><i>m</i> &lt; 7 and <i>m</i> ≠ −1</b>.' },
        ],
        tip: 'Write <i>x</i> in terms of the constant, apply the condition on <i>x</i>, and then remember to exclude the constants that make <i>x</i> a false root.',
      },
      practice: [
        { id: '3a', level: 2, type: 'mcq', prompt: 'The solution of ' + F('2<i>x</i> + <i>a</i>', '<i>x</i> + 1') + ' = 4 is positive. What is the range of <i>a</i>?', options: ['<i>a</i> &gt; 4', '<i>a</i> &lt; 4', '<i>a</i> &gt; 4 and <i>a</i> ≠ 6', '<i>a</i> &lt; 4 and <i>a</i> ≠ 2'], answer: 0,
          hint: '<i>x</i> = ' + F('<i>a</i> − 4', 2) + '.', solution: [F('<i>a</i> − 4', 2) + ' &gt; 0 gives <i>a</i> &gt; 4.', 'The false root is −1, which is not positive, so nothing more is excluded: <b><i>a</i> &gt; 4</b>.'] },
        { id: '3b', level: 3, type: 'blanks', prompt: 'The solution of ' + F(3, '<i>x</i> − 1') + ' − ' + F('<i>m</i>', '<i>x</i> + 2') + ' = 0 is negative. Find the range of <i>m</i>.', template: '{0} &lt; <i>m</i> &lt; {1} and <i>m</i> ≠ {2}', blanks: [{ answer: -6, signed: true }, { answer: 3 }, { answer: 0 }],
          hint: 'Clearing gives (3 − <i>m</i>)<i>x</i> = −<i>m</i> − 6, so <i>x</i> = ' + F('<i>m</i> + 6', '<i>m</i> − 3') + '.', solution: [F('<i>m</i> + 6', '<i>m</i> − 3') + ' &lt; 0 when −6 &lt; <i>m</i> &lt; 3.', 'False roots: <i>x</i> = 1 is impossible; <i>x</i> = −2 needs <i>m</i> + 6 = −2<i>m</i> + 6, so <i>m</i> = 0.', '<b>−6 &lt; <i>m</i> &lt; 3 and <i>m</i> ≠ 0</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'The equation ' + F('4 − <i>a</i>', '<i>x</i> − 2') + ' + ' + F('<i>x</i> + <i>a</i>', '2 − <i>x</i>') + ' = 2 has a false root. What is <i>a</i>?', options: ['1', '2', '5', '6'], answer: 0,
      hint: 'The false root is <i>x</i> = 2.', solution: ['Clearing: 4 − <i>a</i> − (<i>x</i> + <i>a</i>) = 2(<i>x</i> − 2), so 8 − 2<i>a</i> = 3<i>x</i>.', '<i>x</i> = 2 gives <b><i>a</i> = 1</b>.'] },
    { id: 'b', level: 2, type: 'mcq', prompt: 'The equation ' + F('<i>mx</i>', '3 − <i>x</i>') + ' + ' + F(4, '<i>x</i> − 3') + ' = 1 has no solution. What can <i>m</i> be?', options: ['−1', '2', '−1 or ' + F(1, 2), '−1 or ' + F(4, 3)], answer: 3,
      hint: 'Clearing gives (<i>m</i> + 1)<i>x</i> = 7.', solution: ['<i>m</i> = −1: 0 = 7, no solution.', '<i>x</i> = 3: 3(<i>m</i> + 1) = 7, so <i>m</i> = ' + F(4, 3) + '.', 'So <b>−1 or ' + F(4, 3) + '</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'The solution of ' + F('<i>a</i> − <i>x</i>', '<i>x</i> + 1') + ' = 4 is positive. Find the range of <i>a</i>.', template: '{0}', blanks: [{ kind: 'ineq', answer: 'a>4' }],
      hint: '<i>x</i> = ' + F('<i>a</i> − 4', 5) + '.', solution: [F('<i>a</i> − 4', 5) + ' &gt; 0, and the false root −1 is not positive.', '<b><i>a</i> &gt; 4</b>.'] },
    { id: 'd', level: 3, type: 'blanks', prompt: 'The equation ' + F(3, '<i>x</i> − 1') + ' + ' + F(1, '<i>x</i> + 1') + ' = ' + F('<i>m</i>', '<i>x</i><sup>2</sup> − 1') + ' has a solution. Which two values can <i>m</i> <b>not</b> take?', template: '<i>m</i> ≠ {0}', blanks: [{ kind: 'set', answer: [6, -2] }],
      hint: 'Clearing gives 4<i>x</i> + 2 = <i>m</i>. The solution must not be 1 or −1.', solution: ['<i>x</i> = ' + F('<i>m</i> − 2', 4) + '.', '<i>x</i> = 1 when <i>m</i> = 6, and <i>x</i> = −1 when <i>m</i> = −2.', 'So <b><i>m</i> ≠ 6 and <i>m</i> ≠ −2</b>.'] },
    { id: 'w1', level: 1, think: 'check', type: 'blanks', prompt: 'Mei Ling solves ' + F(1, '<i>x</i> − 1') + ' = ' + F(2, '<i>x</i><sup>2</sup> − 1') + ' and gets <i>x</i> = 1. Check her answer in the original equation. How many solutions does it really have?', template: '{0}', blanks: [{ answer: 0 }],
      hint: 'Put <i>x</i> = 1 into each denominator.', solution: ['Clearing gives <i>x</i> + 1 = 2, so <i>x</i> = 1.', 'But <i>x</i> − 1 = 0 when <i>x</i> = 1: it is a false root. The equation has <b>0</b> solutions.'] },
    { id: 'w2', level: 2, think: 'explain', type: 'proof', prompt: 'Explain to a classmate the two different reasons why an equation with fractions can have no solution. Use (<i>m</i> + 4)<i>x</i> = 9 from the worked example (with denominator <i>x</i> − 3) to show both.',
      hint: 'One reason is about the cleared equation; the other is about the denominators.', solution: ['Reason 1: the cleared equation has no solution at all. Here <i>m</i> = −4 gives 0 = 9.', 'Reason 2: the cleared equation has a solution, but it makes a denominator 0. Here <i>m</i> = −1 gives <i>x</i> = 3.', 'So you must check both: solve the cleared equation, then test its answer in the denominators.'],
      checklist: ['I described the case where the cleared equation has no solution.', 'I described the case of a false root.', 'I used the example to show each case.'] },
    { id: 'e', level: 1, exam: true, type: 'mcq', prompt: 'The equation ' + F('<i>m</i> + 4', '<i>x</i> − 3') + ' = ' + F('3<i>x</i>', '<i>x</i> − 3') + ' + 2 has a false root. What is <i>m</i>?', options: ['2', '3', '4', '5'], answer: 3,
      hint: 'The false root is <i>x</i> = 3.', solution: ['Clearing: <i>m</i> + 4 = 3<i>x</i> + 2(<i>x</i> − 3).', '<i>x</i> = 3: <i>m</i> + 4 = 9, so <b><i>m</i> = 5</b>.'] },
    { id: 'f', level: 2, exam: true, type: 'mcq', prompt: 'The solution of ' + F('<i>m</i>', '<i>x</i> − 1') + ' = 2 + ' + F('<i>x</i>', '1 − <i>x</i>') + ' is not negative. What is the range of <i>m</i>?', options: ['<i>m</i> ≤ −2', '<i>m</i> ≥ −2', '<i>m</i> ≥ −2 and <i>m</i> ≠ −1', '<i>m</i> ≤ −2 and <i>m</i> ≠ −1'], answer: 2,
      hint: 'Clearing gives <i>m</i> = 2(<i>x</i> − 1) − <i>x</i>, so <i>x</i> = <i>m</i> + 2.', solution: ['<i>m</i> + 2 ≥ 0 gives <i>m</i> ≥ −2.', 'The false root is 1: <i>m</i> + 2 ≠ 1, so <i>m</i> ≠ −1.', '<b><i>m</i> ≥ −2 and <i>m</i> ≠ −1</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> Solving simple fractional equations is in the Sec 2 syllabus. Questions with an unknown constant (false roots, no solution, ranges) are Sec 2 enrichment.<br><b>Common mistakes.</b> Forgetting to check the answer in the denominators; finding only one of the two causes of "no solution"; forgetting to exclude the false root in a range question.<br><b>How this page works.</b> The opening puzzle (a solution that does not work) is tried first, then explored by changing a constant until the solution lands on the forbidden value. First attempts are not scored.<br><b>21st Century Competencies.</b> Checking work (testing a solution in the original equation) and communication (explaining the two causes of "no solution").',
};

export default { s2t11, s2t12 };
