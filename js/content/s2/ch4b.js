// S2 Chapter 4 · Algebraic fractions — topic 13 (fractional equations in real life) and Investigation 4 (symmetry everywhere). Original content, Singapore context.
import { frac } from '../../format.js';
import { INK, T } from './draw.js';

const F = (a, b) => frac(a, b);
const box = (w, h, inner, label, maxw = 460) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="max-width:${maxw}px;width:100%;height:auto;display:block">${inner}</svg>`;
const r2 = v => Math.round(v * 100) / 100;
const money = v => '$' + r2(v).toFixed(2);

// Hook (s2t13): x shirts for $300, then 2x shirts for $660. Bars show the price of one shirt in each batch.
function shirts(xv) {
  const p1 = 300 / xv, p2 = 660 / (2 * xv), sx = 18, x0 = 120;
  let g = '';
  [[p1, `Batch 1: $300 ÷ ${xv}`, '#ffb38a', 20], [p2, `Batch 2: $660 ÷ ${2 * xv}`, '#9fd8f5', 70]].forEach(([p, lab, col, y]) => {
    g += T(x0 - 8, y + 18, lab, { size: 12, anchor: 'end' }) + `<rect x="${x0}" y="${y}" width="${Math.min(p, 30) * sx}" height="26" rx="6" fill="${col}"/>` + T(x0 + Math.min(p, 30) * sx + 6, y + 18, money(p), { size: 13, anchor: 'start' });
  });
  return box(720, 110, g, `Price of one shirt: ${money(p1)} in batch 1 and ${money(p2)} in batch 2`, 620);
}

// Type 2 explorer (s2t13): 1200 books at x books per hour, or at 1.2x books per hour.
function books(xv) {
  const t1 = 1200 / xv, t2 = 1200 / (1.2 * xv), sx = 24, x0 = 110;
  let g = '';
  [[t1, 'Usual speed', '#ffb38a', 16], [t2, '20% faster', '#3dbb6b', 60]].forEach(([t, lab, col, y]) => {
    g += T(x0 - 8, y + 18, lab, { size: 12, anchor: 'end' }) + `<rect x="${x0}" y="${y}" width="${t * sx}" height="26" rx="6" fill="${col}"/>` + T(x0 + t * sx + 6, y + 18, `${r2(t)} h`, { size: 13, anchor: 'start' });
  });
  return box(640, 100, g, `1200 books take ${r2(t1)} hours at ${xv} books per hour and ${r2(t2)} hours when 20% faster`, 600);
}

// s2E4 explorer: digit pairs (a, b) with a + b ≤ 9 and a ≠ b.
const PAIRS = [];
for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) if (a !== b && a + b <= 9) PAIRS.push([a, b]);
function mirror(i) {
  const [a, b] = PAIRS[i], L1 = 10 * a + b, L2 = 100 * b + 10 * (a + b) + a, R1 = 100 * a + 10 * (a + b) + b, R2 = 10 * b + a;
  const g = T(250, 40, `${L1} × ${L2}  =  ${R1} × ${R2}`, { size: 26, fill: INK }) + T(250, 80, `${L1 * L2}  =  ${R1 * R2}`, { size: 18, fill: '#3dbb6b' }) + `<path d="M250 52 v12" stroke="#56627a" stroke-dasharray="3 3"/>`;
  return { svg: box(500, 100, g, `${L1} times ${L2} equals ${R1} times ${R2}`, 480), a, b, L1, L2, R1, R2, v: L1 * L2 };
}

const s2t13 = {
  id: 's2t13',
  title: 'Fractional Equations in Real Life',
  intro: 'Many real problems compare two situations: two batches bought at different prices, two journeys at different speeds, two teams working at different rates. In each, one quantity is a total divided by another (price = cost ÷ number, time = distance ÷ speed). Let <i>x</i> be one unknown, write both situations as fractions, and link them with the fact the question gives. Then solve, and <b>check</b> that the answer is a real solution and makes sense.',
  skills: ['Price and quantity', 'Speed, time and work'],
  hook: {
    kicker: 'Start here',
    title: 'The Charity Day T-shirts',
    story: 'For the school\'s Charity Day, Class 2E prints T-shirts to sell, with all profit going to a children\'s home. Chloe, the class treasurer, pays $300 for the first batch. They sell out, so she orders a second batch with twice as many shirts. It costs $660, because each shirt is $1 more than before.',
    talk: [
      { who: 'chloe', mood: 'think', text: 'I need the price of one shirt for my accounts, but the receipt only shows the totals.' },
      { who: 'arjun', mood: 'think', text: 'We don\'t know how many shirts were in the first batch either. Two unknowns!' },
      { who: 'aisyah', mood: 'happy', text: 'But the second batch is just "twice as many". So one letter is enough.' },
    ],
    try: {
      ask: 'How much did one shirt in the first batch cost?',
      template: '${0}', blanks: [{ answer: 10 }],
      nudge: () => 'Let <i>x</i> be the number of shirts in the first batch. Then one shirt cost ' + F(300, '<i>x</i>') + ' dollars, and in the second batch ' + F(660, '2<i>x</i>') + ' dollars. The second is $1 more.',
    },
    explorer: {
      title: 'Guess the batch size',
      intro: 'Slide the number of shirts in the first batch. The second batch has twice as many. Find the size where the second price is exactly $1 more.',
      slider: { min: 10, max: 60, step: 5, value: 20, label: 'Shirts in batch 1' },
      view: xv => ({ svg: shirts(xv), readout: `Difference in price: ${money(330 / xv - 300 / xv)}` + (xv === 30 ? ' <b>✓ exactly $1</b>' : ''), note: xv === 30 ? 'At 30 shirts the first batch cost $10 each and the second $11 each.' : '' }),
    },
    after: F(660, '2<i>x</i>') + ' − ' + F(300, '<i>x</i>') + ' = 1 gives ' + F(30, '<i>x</i>') + ' = 1, so <i>x</i> = 30 shirts. Check: <i>x</i> = 30 does not make a denominator 0, and 30 shirts is sensible. One shirt in the first batch cost <b>$10</b>.',
    decide: { id: 'hook', level: 1, type: 'mcq', prompt: 'Why is it easier to let <i>x</i> be the number of shirts, not the price?', options: ['"Twice as many" is easy to write in terms of the number of shirts', 'Prices cannot be letters', 'The number of shirts must be a whole number', 'It makes no difference at all'], answer: 0,
      hint: 'Which fact in the story links the two batches most simply?', solution: ['The second batch is 2<i>x</i> shirts, so both prices are quick to write: ' + F(300, '<i>x</i>') + ' and ' + F(660, '2<i>x</i>') + '. Choose the unknown that makes the link simplest.'] },
    wrap: [
      { who: 'chloe', mood: 'happy', text: '$10, then $11. My accounts balance, and every cent of profit goes to the home.' },
      { who: 'arjun', mood: 'happy', text: 'One letter, two fractions, one fact linking them.' },
      { who: 'leo', mood: 'teach', text: 'Then check: the answer must not make a denominator 0, and it must make sense: a whole number of shirts, a positive price.' },
    ],
  },
  types: [
    {
      title: 'Price and quantity', icon: '🏷️', idea: 'Price = total cost ÷ number',
      master: {
        prompt: 'The school bookshop spends $150 on a first batch of notebooks. They sell out, so it spends $400 on a second batch with twice as many notebooks, each costing $0.50 more. (1) How much did one notebook in the first batch cost? (2) The bookshop sells every notebook from both batches at the same price, and wants a profit of at least $350 to fund a library corner. What is the lowest selling price?',
        try: { template: '(1) ${0}  (2) ${1}', blanks: [{ answer: 1.5 }, { answer: 3 }], hint: 'Let the first batch have <i>x</i> notebooks: ' + F(400, '2<i>x</i>') + ' − ' + F(150, '<i>x</i>') + ' = 0.5.' },
        steps: [
          { why: 'Write both prices in terms of <i>x</i>, the number in the first batch.', text: F(400, '2<i>x</i>') + ' − ' + F(150, '<i>x</i>') + ' = 0.5, so ' + F(50, '<i>x</i>') + ' = 0.5.' },
          { why: 'Solve and check.', text: '<i>x</i> = 100 (not 0, and a whole number). One notebook cost 150 ÷ 100 = <b>$1.50</b>.' },
          { why: '(2) There are 100 + 200 = 300 notebooks costing $550 in all. Let the selling price be $<i>p</i>.', text: '300<i>p</i> − 550 ≥ 350, so <i>p</i> ≥ 3. The lowest price is <b>$3</b>.' },
        ],
        tip: 'Choose <i>x</i> so the link ("twice as many", "10 more") is simple, write each price as cost ÷ number, and set up the equation from the fact that compares them.',
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'A CCA buys <i>x</i> water bottles for $180. Later it buys 10 more bottles than before for $200, and each bottle is $1 cheaper. Which equation fits?', options: [F(180, '<i>x</i>') + ' − ' + F(200, '<i>x</i> + 10') + ' = 1', F(200, '<i>x</i> + 10') + ' − ' + F(180, '<i>x</i>') + ' = 1', F(180, '<i>x</i>') + ' = ' + F(200, '<i>x</i> + 10'), F(180, '<i>x</i> + 10') + ' − ' + F(200, '<i>x</i>') + ' = 1'], answer: 0,
          hint: 'The first price is the higher one.', solution: ['First price ' + F(180, '<i>x</i>') + ', second price ' + F(200, '<i>x</i> + 10') + ', and the first is $1 more: <b>the first option</b>.', 'It gives <i>x</i> = 30: $6 a bottle, then $5.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'The Scouts spend $200 on badges. After a $1 discount on each badge, the same $200 buys 10 more badges. What was the original price of one badge?', template: '${0}', blanks: [{ answer: 5 }],
          hint: 'Let the original price be $<i>p</i>: ' + F(200, '<i>p</i> − 1') + ' − ' + F(200, '<i>p</i>') + ' = 10.', solution: ['200<i>p</i> − 200(<i>p</i> − 1) = 10<i>p</i>(<i>p</i> − 1), so <i>p</i><sup>2</sup> − <i>p</i> − 20 = 0.', '(<i>p</i> − 5)(<i>p</i> + 4) = 0. A price cannot be negative, so <b>$5</b>.'] },
        { id: '1c', level: 3, type: 'blanks', prompt: 'Some classmates share the $240 cost of a farewell gift for their form teacher equally. Then 4 more classmates join in, and each person pays $2 less. How many classmates were there at first?', template: '{0}', blanks: [{ answer: 20 }],
          hint: F(240, '<i>x</i>') + ' − ' + F(240, '<i>x</i> + 4') + ' = 2.', solution: ['960 = 2<i>x</i>(<i>x</i> + 4), so <i>x</i><sup>2</sup> + 4<i>x</i> − 480 = 0 and (<i>x</i> + 24)(<i>x</i> − 20) = 0.', 'The number of people is positive: <b>20</b> (each paid $12, then $10).'] },
      ],
    },
    {
      title: 'Speed, time and work', icon: '⏱️', idea: 'Time = distance ÷ speed = job ÷ rate',
      master: {
        prompt: 'For their Values in Action project, a team of library volunteers covers 1200 new books in plastic. After a practice session, they work 20% faster than planned and finish 2 hours early. How many books an hour had they planned to cover?',
        try: { template: '{0} books per hour', blanks: [{ answer: 100 }], hint: 'Planned time ' + F(1200, '<i>x</i>') + ', actual time ' + F(1200, '1.2<i>x</i>') + '.' },
        steps: [
          { why: 'Let the planned rate be <i>x</i> books an hour. Times differ by 2 hours.', text: F(1200, '<i>x</i>') + ' − ' + F(1200, '1.2<i>x</i>') + ' = 2.' },
          { why: 'Multiply by 1.2<i>x</i>.', text: '1440 − 1200 = 2.4<i>x</i>, so <i>x</i> = 100.' },
          { why: 'Check: <i>x</i> ≠ 0, and 12 hours planned, 10 hours actual.', text: '<b>100 books an hour</b>.' },
        ],
        tip: 'For work problems, think of the whole job as 1 (or as the number of items). Rate × time = work, so time = work ÷ rate, just as time = distance ÷ speed.',
      },
      explorer: {
        title: 'Try a planned rate',
        intro: 'Slide the planned rate. Compare the time for 1200 books at that rate and at 20% faster.',
        slider: { min: 60, max: 150, step: 10, value: 80, label: 'Planned rate', unit: 'books/h' },
        view: xv => ({ svg: books(xv), readout: `Time saved: <b>${r2(1200 / xv - 1000 / xv)} h</b>`, note: xv === 100 ? 'At 100 books an hour, working 20% faster saves exactly 2 hours.' : '' }),
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'A school coach drives 300 km to a camp in Malaysia. On the way back it drives 25% faster and takes 1 hour less. What was its speed on the way back?', template: '{0} km/h', blanks: [{ answer: 75 }],
          hint: F(300, '<i>v</i>') + ' − ' + F(300, '1.25<i>v</i>') + ' = 1.', solution: [F(300, '1.25<i>v</i>') + ' = ' + F(240, '<i>v</i>') + ', so ' + F(300, '<i>v</i>') + ' − ' + F(240, '<i>v</i>') + ' = ' + F(60, '<i>v</i>') + ' = 1 and <i>v</i> = 60.', 'Way back: 1.25 × 60 = <b>75 km/h</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Class 2A alone would paint the school\'s Racial Harmony mural in 20 hours. With Class 2B helping, it takes 7.5 hours. How long would Class 2B take alone?', template: '{0} hours', blanks: [{ answer: 12 }],
          hint: F(1, 20) + ' + ' + F(1, '<i>t</i>') + ' = ' + F(1, '7.5') + '.', solution: [F(1, '<i>t</i>') + ' = ' + F(2, 15) + ' − ' + F(1, 20) + ' = ' + F(5, 60) + ' = ' + F(1, 12) + '.', '<b>12 hours</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'Aisyah cycles 18 km along a park connector to Pasir Ris. Wei Ming leaves the same place half an hour later, cycles 1.5 times as fast, and they arrive together. What is Aisyah\'s speed?', template: '{0} km/h', blanks: [{ answer: 12 }],
          hint: F(18, '<i>v</i>') + ' − ' + F(18, '1.5<i>v</i>') + ' = ' + F(1, 2) + '.', solution: [F(18, '<i>v</i>') + ' − ' + F(12, '<i>v</i>') + ' = ' + F(6, '<i>v</i>') + ' = ' + F(1, 2) + ', so <b><i>v</i> = 12 km/h</b>.', 'Check: Aisyah takes 1.5 h; Wei Ming at 18 km/h takes 1 h.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Wei Ming cycles 15 km in the same time that Arjun walks 5 km. Wei Ming is 8 km/h faster. What is Arjun\'s walking speed?', options: ['4 km/h', '2 km/h', '6 km/h', '8 km/h'], answer: 0,
      hint: F(15, '<i>v</i> + 8') + ' = ' + F(5, '<i>v</i>') + '.', solution: ['15<i>v</i> = 5(<i>v</i> + 8), so 10<i>v</i> = 40 and <b><i>v</i> = 4</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'The science lab\'s fish tank fills in 30 minutes with tap A alone, and in 12 minutes with taps A and B together. How long does tap B take alone?', template: '{0} minutes', blanks: [{ answer: 20 }],
      hint: F(1, 30) + ' + ' + F(1, '<i>t</i>') + ' = ' + F(1, 12) + '.', solution: [F(1, '<i>t</i>') + ' = ' + F(5, 60) + ' − ' + F(2, 60) + ' = ' + F(1, 20) + '.', '<b>20 minutes</b>.'] },
    { id: 'w1', level: 1, think: 'check', type: 'blanks', prompt: 'Aisyah reads 90 pages in the same time as Arjun reads 60 pages. Aisyah reads 5 more pages an hour. Wei Ming writes ' + F(90, '<i>x</i>') + ' = ' + F(60, '<i>x</i> − 5') + ' (<i>x</i> = Aisyah\'s rate) and gets <i>x</i> = 15. Check it: does it make both times equal and every rate positive? What is Aisyah\'s rate?', template: '{0} pages per hour', blanks: [{ answer: 15 }],
      hint: 'Work out both times with <i>x</i> = 15.', solution: ['Aisyah: 90 ÷ 15 = 6 h. Arjun: 60 ÷ 10 = 6 h. Same time, both rates positive.', 'So <b>15 pages an hour</b> is a real answer.'] },
    { id: 'w2', level: 2, think: 'team', type: 'blanks', prompt: 'For a food drive, Team Red packs all the hampers in 4 hours and Team Blue packs them all in 6 hours. They decide to work together. How long will it take?', template: '{0} hours', blanks: [{ answer: 2.4 }],
      hint: 'Together they do ' + F(1, 4) + ' + ' + F(1, 6) + ' of the job each hour.', solution: [F(1, 4) + ' + ' + F(1, 6) + ' = ' + F(5, 12) + ' of the job an hour.', 'Time: ' + F(12, 5) + ' = <b>2.4 hours</b> (2 h 24 min), quicker than either team alone.'] },
    { id: 'c', level: 2, exam: true, type: 'blanks', prompt: 'In a 6 km walkathon, Group A walks at a steady speed. Group B walks 1.5 times as fast and finishes 40 minutes earlier. What is Group A\'s speed?', template: '{0} km/h', blanks: [{ answer: 3 }],
      hint: '40 minutes = ' + F(2, 3) + ' h.', solution: [F(6, '<i>v</i>') + ' − ' + F(6, '1.5<i>v</i>') + ' = ' + F(2, '<i>v</i>') + ' = ' + F(2, 3) + '.', '<b><i>v</i> = 3 km/h</b>. Check: 2 h against 1 h 20 min.'] },
    { id: 'd', level: 3, exam: true, type: 'blanks', prompt: 'The Science Club spends $480 on a first batch of robot kits and $960 on a second batch with 1.5 times as many kits, each costing $2 more. How much did one kit in the first batch cost?', template: '${0}', blanks: [{ answer: 6 }],
      hint: 'Let the first batch have <i>x</i> kits: ' + F(960, '1.5<i>x</i>') + ' − ' + F(480, '<i>x</i>') + ' = 2.', solution: [F(640, '<i>x</i>') + ' − ' + F(480, '<i>x</i>') + ' = 2, so <i>x</i> = 80.', 'One kit: 480 ÷ 80 = <b>$6</b> (then $8).'] },
  ],
  adult: '<b>Syllabus link.</b> Forming and solving fractional equations from word problems is in the Sec 2 syllabus. Problems that end in a quadratic (1b, 1c) use factorisation from Chapter 3.<br><b>Common mistakes.</b> Subtracting the fractions the wrong way round; forgetting to check that the answer is a sensible whole number or a positive price.<br><b>How this page works.</b> The opening puzzle (Charity Day T-shirts) is tried first, then explored by sliding the batch size until the prices differ by $1. First attempts are not scored.<br><b>21st Century Competencies.</b> Checking whether a solution makes sense, and teamwork (two teams packing hampers together). The contexts show care and service: a charity sale, library volunteers and a food drive.',
};

const s2E4 = {
  id: 's2E4',
  title: 'Investigation: Symmetry Everywhere',
  beyond: 'Sec 2 enrichment',
  intro: 'Symmetry is not only in pictures. Some equations stay true when you read them backwards, some expressions stay the same when you swap the letters, and some numbers read the same both ways. Algebra can explain why each one works.',
  skills: ['Equations that read backwards', 'Swap the letters', 'Palindromes'],
  practiceTitle: 'More to Explore',
  types: [
    {
      label: 'Task 1', title: 'Equations that read backwards', icon: '🪞', idea: 'Write the digits with letters',
      master: {
        prompt: '52 × 275 = 572 × 25 is true, and the right side is the left side read backwards. The pattern: a two-digit number <i>ab</i> times the three-digit number with digits <i>b</i>, <i>a</i> + <i>b</i>, <i>a</i>. Complete 63 × ___ = ___ × 36.',
        try: { template: '63 × {0} = {1} × 36', blanks: [{ answer: 396 }, { answer: 693 }], hint: 'The middle digit is 6 + 3.' },
        steps: [
          { why: 'Follow the pattern with <i>a</i> = 6, <i>b</i> = 3.', text: '63 × <b>396</b> = <b>693</b> × 36 (both 24 948).' },
          { why: 'Why it works: write the numbers with letters.', text: '(10<i>a</i> + <i>b</i>)(100<i>b</i> + 10(<i>a</i> + <i>b</i>) + <i>a</i>) = (10<i>a</i> + <i>b</i>) × 11(<i>a</i> + 10<i>b</i>).' },
          { why: 'The right side is the same product in the other order.', text: '(100<i>a</i> + 10(<i>a</i> + <i>b</i>) + <i>b</i>)(10<i>b</i> + <i>a</i>) = 11(10<i>a</i> + <i>b</i>) × (<i>a</i> + 10<i>b</i>). Equal for every <i>a</i>, <i>b</i> with <i>a</i> + <i>b</i> ≤ 9.' },
        ],
        tip: 'A two-digit number with digits <i>a</i>, <i>b</i> is 10<i>a</i> + <i>b</i>. Letters turn "it works for the ones I tried" into "it always works".',
      },
      explorer: {
        title: 'Try other digits',
        intro: 'Slide through digit pairs with <i>a</i> + <i>b</i> ≤ 9. Every one gives a true equation that reads the same backwards.',
        slider: { min: 0, max: PAIRS.length - 1, step: 1, value: 0, label: 'Pair' },
        view: i => { const r = mirror(i); return { svg: r.svg, readout: `<i>a</i> = ${r.a}, <i>b</i> = ${r.b}: both sides are <b>${r.v}</b>`, note: '' }; },
      },
      practice: [
        { id: '1a', level: 1, type: 'mcq', prompt: 'Which equation is true?', options: ['34 × 473 = 374 × 43', '34 × 437 = 734 × 43', '34 × 734 = 437 × 43', '34 × 374 = 473 × 43'], answer: 0,
          hint: 'The middle digit of the three-digit number is 3 + 4.', solution: ['34 × 473 = 16 082 = 374 × 43, so <b>the first one</b>.'] },
        { id: '1b', level: 3, type: 'blanks', prompt: 'Why must <i>a</i> + <i>b</i> be at most 9? With <i>a</i> = 7 and <i>b</i> = 5, the "middle digit" would be 12. Work out 75 × 5(12)7 with 5(12)7 meaning 5 × 100 + 12 × 10 + 7, and compare it with 7(12)5 × 57. Are they still equal? Type 1 for yes, 0 for no.', template: '{0}', blanks: [{ answer: 1 }],
          hint: 'The algebra never used "<i>a</i> + <i>b</i> is a digit".', solution: ['75 × 627 = 47 025 and 825 × 57 = 47 025: still equal (<b>1</b>).', 'The identity holds for all <i>a</i>, <i>b</i>. The limit ≤ 9 is only so the numbers can be <i>written</i> with digits that read backwards.'] },
      ],
    },
    {
      label: 'Task 2', title: 'Swap the letters', icon: '🔄', idea: 'Use the sum and the product',
      master: {
        prompt: '<i>x</i> + <i>y</i> = 1 and <i>xy</i> = −' + F(1, 2) + '. Find <i>x</i><sup>6</sup> + <i>y</i><sup>6</sup> without finding <i>x</i> and <i>y</i>.',
        try: { template: '{0}', blanks: [{ answer: '13/2' }], hint: 'First find <i>x</i><sup>3</sup> + <i>y</i><sup>3</sup> = (<i>x</i> + <i>y</i>)<sup>3</sup> − 3<i>xy</i>(<i>x</i> + <i>y</i>).' },
        steps: [
          { why: '<i>x</i><sup>6</sup> + <i>y</i><sup>6</sup> is <b>symmetric</b>: swapping <i>x</i> and <i>y</i> leaves it unchanged. So it can be written with <i>x</i> + <i>y</i> and <i>xy</i>.', text: '<i>x</i><sup>3</sup> + <i>y</i><sup>3</sup> = 1 − 3(−' + F(1, 2) + ')(1) = ' + F(5, 2) + '.' },
          { why: 'Square it and remove the cross term.', text: '<i>x</i><sup>6</sup> + <i>y</i><sup>6</sup> = (<i>x</i><sup>3</sup> + <i>y</i><sup>3</sup>)<sup>2</sup> − 2(<i>xy</i>)<sup>3</sup> = ' + F(25, 4) + ' + ' + F(1, 4) + ' = <b>' + F(13, 2) + '</b>.' },
        ],
        tip: 'Every symmetric expression in <i>x</i> and <i>y</i> can be built from <i>x</i> + <i>y</i> and <i>xy</i>. Useful pieces: <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = (<i>x</i> + <i>y</i>)<sup>2</sup> − 2<i>xy</i> and <i>x</i><sup>3</sup> + <i>y</i><sup>3</sup> = (<i>x</i> + <i>y</i>)<sup>3</sup> − 3<i>xy</i>(<i>x</i> + <i>y</i>).',
      },
      practice: [
        { id: '2a', level: 1, type: 'mcq', prompt: 'Which expression is symmetric in <i>a</i> and <i>b</i> (unchanged when they swap)?', options: ['<i>a</i><sup>2</sup><i>b</i> + <i>ab</i><sup>2</sup>', '<i>a</i><sup>2</sup> − <i>b</i><sup>2</sup>', '2<i>a</i> + <i>b</i>', F('<i>a</i>', '<i>b</i>')], answer: 0,
          hint: 'Swap the letters in each and compare.', solution: ['<i>a</i><sup>2</sup><i>b</i> + <i>ab</i><sup>2</sup> becomes <i>b</i><sup>2</sup><i>a</i> + <i>ba</i><sup>2</sup>, the same: <b>the first one</b>. It equals <i>ab</i>(<i>a</i> + <i>b</i>).'] },
        { id: '2b', level: 2, type: 'blanks', prompt: '<i>a</i> + <i>b</i> = 3 and <i>ab</i> = 1. Find (<i>a</i> + 2)(<i>b</i> + 2).', template: '{0}', blanks: [{ answer: 11 }],
          hint: 'Expand: <i>ab</i> + 2(<i>a</i> + <i>b</i>) + 4.', solution: ['1 + 6 + 4 = <b>11</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'Solve <i>x</i> + <i>y</i> = 1, <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 5, with <i>x</i> &gt; <i>y</i>.', template: '(<i>x</i>, <i>y</i>) = {0}', blanks: [{ kind: 'pair', answer: [2, -1] }],
          hint: 'Find <i>xy</i> first. Swapping <i>x</i> and <i>y</i> gives a second solution.', solution: ['<i>xy</i> = ' + F('1 − 5', 2) + ' = −2. Two numbers with sum 1 and product −2: 2 and −1.', 'With <i>x</i> &gt; <i>y</i>: <b>(2, −1)</b>. The swap (−1, 2) is the other solution, as symmetry predicts.'] },
      ],
    },
    {
      label: 'Task 3', title: 'Palindromes', icon: '🔤', idea: 'Count digits, then use letters',
      master: {
        prompt: 'A <b>palindrome</b> reads the same forwards and backwards, like 383 or 1221. How many three-digit palindromes are there?',
        try: { template: '{0}', blanks: [{ answer: 90 }], hint: 'A three-digit palindrome looks like <i>aba</i>. How many choices for <i>a</i>? For <i>b</i>?' },
        steps: [
          { why: 'The first digit <i>a</i> cannot be 0.', text: '9 choices for <i>a</i>.' },
          { why: 'The middle digit <i>b</i> can be anything; the last digit must equal <i>a</i>.', text: '10 choices for <i>b</i>, 1 for the last digit.' },
          { why: 'So:', text: '9 × 10 = <b>90</b>.' },
        ],
        tip: 'With letters, a four-digit palindrome <i>abba</i> is 1000<i>a</i> + 100<i>b</i> + 10<i>b</i> + <i>a</i> = 1001<i>a</i> + 110<i>b</i>. Both 1001 and 110 are multiples of 11.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'Work out 1221 ÷ 11.', template: '{0}', blanks: [{ answer: 111 }],
          hint: '1221 = 1001 + 220.', solution: ['1001 ÷ 11 = 91 and 220 ÷ 11 = 20, so <b>111</b>.'] },
        { id: '3b', level: 2, type: 'proof', prompt: 'Prove that every four-digit palindrome is divisible by 11.',
          hint: 'Write it as <i>abba</i> = 1000<i>a</i> + 100<i>b</i> + 10<i>b</i> + <i>a</i>.', solution: ['<i>abba</i> = 1001<i>a</i> + 110<i>b</i>.', '= 11(91<i>a</i> + 10<i>b</i>), and 91<i>a</i> + 10<i>b</i> is a whole number.', 'So every four-digit palindrome is a multiple of 11.'],
          checklist: ['I wrote the palindrome with letters as a sum of place values.', 'I collected it into 1001a + 110b.', 'I took out 11 as a factor and said why the other factor is a whole number.'] },
        { id: '3c', level: 2, type: 'blanks', prompt: 'How many three-digit square numbers are palindromes?', template: '{0}', blanks: [{ answer: 3 }],
          hint: 'Check the squares from 10<sup>2</sup> to 31<sup>2</sup>.', solution: ['121 = 11<sup>2</sup>, 484 = 22<sup>2</sup>, 676 = 26<sup>2</sup>.', 'So <b>3</b>.'] },
      ],
    },
  ],
  practice: [
    { id: '1', level: 1, type: 'blanks', prompt: '<i>x</i> + ' + F(1, '<i>x</i>') + ' = 3. Find <i>x</i><sup>2</sup> + ' + F(1, '<i>x</i><sup>2</sup>') + '.', template: '{0}', blanks: [{ answer: 7 }],
      hint: 'This is symmetric in <i>x</i> and ' + F(1, '<i>x</i>') + ', whose product is 1.', solution: ['3<sup>2</sup> − 2 × 1 = <b>7</b>.'] },
    { id: '2', level: 2, type: 'blanks', prompt: 'How many five-digit palindromes are there?', template: '{0}', blanks: [{ answer: 900 }],
      hint: 'A five-digit palindrome is <i>abcba</i>.', solution: ['9 × 10 × 10 = <b>900</b>.'] },
    { id: 'w1', level: 2, think: 'create', type: 'blanks', prompt: 'Make your own equation that reads backwards, using <i>a</i> = 2 and <i>b</i> = 1. Then check it on a calculator.', template: '21 × {0} = {1} × 12', blanks: [{ answer: 132 }, { answer: 231 }],
      hint: 'Middle digit: 2 + 1.', solution: ['21 × <b>132</b> = <b>231</b> × 12 = 2772.', 'Try a pair of your own and swap with a friend to check.'] },
    { id: 'w2', level: 2, think: 'world', type: 'blanks', prompt: 'Dates in Singapore are often written DDMMYYYY. 12 February 2021 was 12022021, a palindrome. Find the first palindrome date after 6 December 2026.', template: 'Day {0}, month {1}, year {2}', blanks: [{ answer: 3 }, { answer: 2 }, { answer: 2030 }],
      hint: 'In a given year the date is fixed: DDMM is the year written backwards. Try 2027, 2028, …', solution: ['2027 backwards is 7202: day 72 does not exist. 2028 and 2029 give days 82 and 92: also impossible.', '2030 backwards is 0302: day 03, month 02. So <b>3 February 2030</b> (03022030).'] },
  ],
  adult: '<b>Syllabus link.</b> Writing numbers with letters (10<i>a</i> + <i>b</i>), expansion and the identities for (<i>x</i> + <i>y</i>)<sup>2</sup> are in the Sec 2 syllabus. Symmetric expressions and palindrome proofs go further and are Sec 2 enrichment.<br><b>Common mistakes.</b> Treating a two-digit number <i>ab</i> as the product <i>a</i> × <i>b</i>; forgetting that a first digit cannot be 0.<br><b>21st Century Competencies.</b> Creative thinking (designing a new backwards equation) and connecting maths to everyday life (palindrome dates).',
};

export default { s2t13, s2E4 };
