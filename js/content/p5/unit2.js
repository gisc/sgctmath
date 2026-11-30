// P5 Unit 2 · Calculation Power — original content, Singapore context.
import * as A from '../../art.js';
import { frac } from '../../format.js';
const { svg, kid, leo } = A;
const INK = A.ink;
const T = (x, y, s, txt, { size = 16, fill = INK, anchor = 'middle', font = 'Nunito, sans-serif', weight = 800 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" fill="${fill}">${txt}</text>`;

/* ---------- shared drawing helpers for this unit ---------- */
// a little potted plant
const pot = (x, y, c = '#3dbb6b') => `<g transform="translate(${x} ${y})"><path d="M-9 0 h18 l-3 14 h-12z" fill="#e0794a" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M0 0 q-12 -6 -10 -16 q8 2 10 12 q2 -12 10 -14 q2 10 -10 18z" fill="${c}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></g>`;
// a chair seen from the front
const chair = (x, y, c = '#4aa8ff') => `<g transform="translate(${x} ${y})"><rect x="-8" y="-14" width="16" height="12" rx="3" fill="${c}" stroke="${INK}" stroke-width="2"/><rect x="-9" y="-2" width="18" height="5" rx="2" fill="${c}" stroke="${INK}" stroke-width="2"/><path d="M-7 3 v8 M7 3 v8" stroke="${INK}" stroke-width="2"/></g>`;

// factor-pair "rainbow": numbers in a row with arcs joining each pair that multiplies to n
function factorRainbow(n, { w = 340 } = {}) {
  const fs = []; for (let d = 1; d <= n; d++) if (n % d === 0) fs.push(d);
  const gap = (w - 40) / (fs.length - 1), x = i => 20 + i * gap, base = 120;
  const cols = ['#ff6b5b', '#f2a516', '#3dbb6b', '#4aa8ff', '#7b61ff', '#0f9d94'];
  let arcs = '';
  for (let i = 0; i < Math.floor(fs.length / 2); i++) {
    const j = fs.length - 1 - i, r = (x(j) - x(i)) / 2;
    arcs += `<path d="M${x(i)} ${base - 14} A${r} ${(r * .62 + 4).toFixed(1)} 0 0 1 ${x(j)} ${base - 14}" fill="none" stroke="${cols[i % 6]}" stroke-width="4" stroke-linecap="round"/>`;
  }
  const mid = fs.length % 2 ? `<circle cx="${x((fs.length - 1) / 2)}" cy="${base - 6}" r="17" fill="none" stroke="${cols[Math.floor(fs.length / 2) % 6]}" stroke-width="4" stroke-dasharray="5 4"/>` : '';
  const nums = fs.map((f, i) => T(x(i), base, 0, f, { size: 18 })).join('');
  return svg(`0 0 ${w} 150`, arcs + mid + nums + T(w / 2, 145, 0, `Factors of ${n} joined in pairs that multiply to ${n}`, { size: 13, fill: '#56627a', weight: 700 }), `Factor pairs of ${n}`, `style="max-width:${w + 40}px"`);
}

/* ===================== Topic 2: Factors and Multiples ===================== */
const t02 = {
  id: 'p5t02',
  title: 'Factors and Multiples',
  intro: 'When things can be arranged in equal rows with nothing left over, factors are at work. Learn to find <b>every</b> factor of a number, quickly and without missing any.',
  skills: ['Factors', 'Multiples', 'Factor pairs'],
  img: { src: 'img/p5/t02-banner.webp', alt: 'A grandfather and two children arranging potted plants into equal rows at a rooftop garden with the city skyline behind' },
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#dff3ff"/>
    ${A.cloud(250, 18, .6)}${A.hdb(14, 30, 70, 130, '#ffe3b3', 6)}
    <path d="M0 150 h360 v50 a20 20 0 0 1 -20 20 h-320 a20 20 0 0 1 -20 -20z" fill="#bfe8c9"/>
    <rect x="132" y="66" width="214" height="146" rx="14" fill="#fff8ea" stroke="${INK}" stroke-width="2.5"/>
    ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => pot(166 + c * 48, 98 + r * 40, ['#3dbb6b', '#2fa35b', '#58c97c'][r])).join('')).join('')}
    <rect x="150" y="16" width="190" height="36" rx="18" fill="#0f9d94"/>
    ${T(245, 40, 0, '3 rows of 4 = 12', { size: 18, fill: '#fff', font: 'Baloo 2, sans-serif' })}
    ${kid('arjun', { x: 70, y: 96, s: .8, pose: 'wave' })}`, 'Arjun beside 12 potted plants arranged in 3 rows of 4 at a rooftop garden'),
  explore: {
    setup: 'It\'s Racial Harmony Day! Mrs Lim needs <b>36 chairs</b> in the school hall for the parents watching the dances. She wants <b>equal rows</b>, with no chair left over.',
    img: { src: 'img/p5/t02-explore.webp', alt: 'Pupils helping a teacher arrange chairs into equal rows in a school hall, with children in traditional costumes in the background' },
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff6e4"/>
      ${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5, 6, 7, 8].map(c => chair(60 + c * 30, 40 + r * 34, ['#ff6b5b', '#4aa8ff', '#ffc94a', '#3dbb6b'][r])).join('')).join('')}
      ${kid('chloe', { x: 90, y: 190, s: .7, pose: 'think', mood: 'think' })}${leo({ x: 240, y: 196, s: .66, pose: 'point' })}`, 'Chloe and Leo with 36 chairs in 4 rows of 9'),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Can we do rows of 4? 36 ÷ 4 = 9 exactly, so yes: <b>4 rows of 9</b>.' },
      { who: 'leo', text: 'Because 36 ÷ 4 = 9 with <b>no remainder</b>, we say <b>4 is a factor of 36</b> and <b>9 is a factor of 36</b>. Turned around, <b>36 is a multiple of 4</b> and of 9. Always say "factor <b>of</b>" or "multiple <b>of</b>": a number is never just "a factor" by itself.' },
      { who: 'arjun', text: 'Rows of 5? 36 ÷ 5 = 7 remainder 1. One chair left over, so 5 is <b>not</b> a factor of 36.' },
      { who: 'leo', mood: 'think', text: 'To find <b>all</b> the ways, divide by 1, 2, 3, … in order and write each answer as a <b>factor pair</b>:',
        art: () => `<table class="tbl"><thead><tr><th>Try</th><th>Result</th><th>Factor pair</th></tr></thead><tbody>
          <tr><td>36 ÷ 1</td><td>36</td><td>1 × 36</td></tr><tr><td>36 ÷ 2</td><td>18</td><td>2 × 18</td></tr><tr><td>36 ÷ 3</td><td>12</td><td>3 × 12</td></tr>
          <tr><td>36 ÷ 4</td><td>9</td><td>4 × 9</td></tr><tr><td>36 ÷ 5</td><td>7 r 1</td><td>✗</td></tr><tr><td>36 ÷ 6</td><td>6</td><td class="hl">6 × 6 (the pair meets!)</td></tr></tbody></table>` },
      { who: 'weiming', text: 'At 6 × 6 the two sides <b>meet</b>. If I carried on, 36 ÷ 9 = 4 just repeats the pair 4 × 9. So I can stop. 36 has <b>9 factors</b>:', art: () => factorRainbow(36) },
      { who: 'aisyah', text: 'Multiples are different: the multiples of 4 are 4, 8, 12, 16, … and they <b>never end</b>. A number\'s smallest multiple is the number itself, and so is its biggest factor!' },
    ],
  },
  keys: [
    { title: 'Factor and multiple', text: 'If a ÷ b is a whole number with no remainder, then b is a <b>factor of</b> a, and a is a <b>multiple of</b> b. Example: 36 ÷ 4 = 9, so 4 is a factor of 36 and 36 is a multiple of 4.' },
    { title: 'Find factors in pairs', text: 'Divide by 1, 2, 3, … and write factor pairs. <b>Stop when the pairs meet</b> or start to repeat. Then you know you have them all.' },
    { title: 'Smallest and biggest', text: '1 is a factor of every whole number. A number\'s biggest factor is itself. Its smallest multiple is itself, and its multiples go on forever.' },
    { title: 'Bigger ≠ more factors', text: 'The number of factors does not depend on size: 20 has 6 factors, but 23 has only 2. A number has an <b>odd</b> number of factors only when a pair meets, like 6 × 6.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'We know that 6 × 8 = 48. Which statements are <b>correct</b>?',
      options: ['48 is a multiple of 6 and of 8', '8 is a multiple of 48', '6 and 8 are factors of 48', '48 is a factor of 6'], answer: [0, 2],
      hint: 'In a multiplication, the two numbers being multiplied are factors of the answer, and the answer is a multiple of each of them.',
      solution: ['48 ÷ 6 = 8 and 48 ÷ 8 = 6 with no remainder, so 48 is a multiple of 6 and of 8 ✓, and 6 and 8 are factors of 48 ✓.', '8 is a <b>factor</b> of 48, not a multiple of it ✗. 48 is a <b>multiple</b> of 6, not a factor of it ✗.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Auntie Mei has <b>40 pineapple tarts</b> to arrange in a rectangle on a tray. Complete the factor pairs of 40.',
      template: '40 = 1 × 40 = 2 × {0} = {1} × 10 = 5 × {2}<br>So 40 has {3} factors.',
      blanks: [{ answer: 20, size: 'sm' }, { answer: 4, size: 'sm' }, { answer: 8, size: 'sm' }, { answer: 8, size: 'sm', label: 'number of factors' }],
      hint: 'Divide 40 by 2, then find what times 10 makes 40, then divide 40 by 5. Count every number in the pairs.',
      solution: ['40 ÷ 2 = 20, 40 ÷ 10 = 4, 40 ÷ 5 = 8.', '40 ÷ 6 and 40 ÷ 7 leave remainders, and after 5 × 8 the next pair would be 8 × 5 (a repeat), so we can stop.', 'The factors are 1, 2, 4, 5, 8, 10, 20, 40: <b>8 factors</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which statements are <b>always true</b>?',
      options: ['The smallest multiple of a number is the number itself.', 'Every factor of a number is smaller than the number.', '1 is a factor of every whole number.', 'A bigger number always has more factors than a smaller number.'], answer: [0, 2],
      hint: 'Is a number a factor of itself? Compare how many factors 20 and 23 have.',
      solution: ['The multiples of 7 are 7, 14, 21, …, so the smallest is 7 itself ✓.', 'Every number is a factor of itself (7 ÷ 7 = 1), so a factor is not always smaller ✗.', 'Any whole number ÷ 1 has no remainder ✓.', '20 has 6 factors (1, 2, 4, 5, 10, 20), but 23 has only 2 (1, 23) ✗.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'For the Racial Harmony Day dance, the P5 pupils can stand in rows of <b>6</b> or in rows of <b>8</b> with nobody left over. There are more than 30 but fewer than 60 dancers. How many dancers are there?',
      template: '{0} dancers', blanks: [{ answer: 48 }],
      hint: 'The number must be a multiple of 6 <b>and</b> a multiple of 8. List the multiples of 8 between 30 and 60 and test each one.',
      solution: ['Multiples of 8 between 30 and 60: 32, 40, 48, 56.', 'Which of these is also a multiple of 6? 32 ÷ 6, 40 ÷ 6 and 56 ÷ 6 leave remainders, but 48 ÷ 6 = 8.', 'There are <b>48</b> dancers.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Leo holds up two riddle cards. Find each number.<br>Card A: "I am a factor of 45 and a multiple of 3. I am between 10 and 40."<br>Card B: "I am a factor of 48 and a multiple of 6. I am between 20 and 40."',
      template: 'A = {0} &nbsp; B = {1}', blanks: [{ answer: 15, label: 'card A' }, { answer: 24, label: 'card B' }],
      hint: 'List the factors of 45 first, then keep only the multiples of 3, then check the range. Do the same for 48.',
      solution: ['Factors of 45: 1, 3, 5, 9, 15, 45. Multiples of 3 among them: 3, 9, 15, 45. Between 10 and 40: <b>15</b>.', 'Factors of 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48. Multiples of 6 among them: 6, 12, 24, 48. Between 20 and 40: <b>24</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'N = 2 × 5 × 7. How many factors does N have? What is the biggest factor of N that is <b>smaller</b> than N?',
      template: 'Number of factors = {0} &nbsp; Biggest factor smaller than N = {1}', blanks: [{ answer: 8, label: 'number of factors' }, { answer: 35, label: 'biggest factor smaller than N' }],
      hint: '2, 5 and 7 are factors, but so are products of them, like 2 × 5. Don\'t forget 1 and N itself. N = 70.',
      solution: ['N = 2 × 5 × 7 = 70.', 'Factors: 1; 2, 5, 7; 2 × 5 = 10, 2 × 7 = 14, 5 × 7 = 35; 2 × 5 × 7 = 70.', 'That is <b>8</b> factors. The biggest one smaller than 70 is <b>35</b> (70 ÷ 2).'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Mrs Pillai packs <b>60 curry puffs</b> into boxes for a block party at the void deck. Every box must have the same number of curry puffs, with none left over. She wants <b>more than 1 box</b> and <b>more than 1 curry puff in each box</b>. How many different ways can she pack them?',
      template: '{0} ways', blanks: [{ answer: 10 }],
      hint: 'The number of curry puffs in a box must be a factor of 60. List all the factors of 60, then cross out the ones that break the rules.',
      solution: ['Factor pairs of 60: 1 × 60, 2 × 30, 3 × 20, 4 × 15, 5 × 12, 6 × 10. So 60 has 12 factors.', '1 puff per box (60 boxes) and 60 puffs in 1 box are not allowed.', '12 − 2 = <b>10</b> ways (2, 3, 4, 5, 6, 10, 12, 15, 20 or 30 puffs per box).'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'How many whole numbers from 1 to 50 have an <b>odd</b> number of factors?',
      template: '{0} numbers', blanks: [{ answer: 7 }],
      hint: 'Factors come in pairs. When can a number have one factor without a partner? Think about 6 × 6 = 36.',
      solution: ['Factors pair up, so the count is odd only when one pair is a number times <b>itself</b> (a square number).', 'Square numbers from 1 to 50: 1, 4, 9, 16, 25, 36, 49.', 'So <b>7</b> numbers have an odd number of factors. (Check: 16 has 1, 2, 4, 8, 16, which is 5 factors.)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Arjun gives a clue about his HDB block number: "It is a 2-digit <b>odd</b> number greater than 30, and it has <b>exactly 3 factors</b>." What is his block number?',
      template: 'Blk {0}', blanks: [{ answer: 49 }],
      hint: 'A number with exactly 3 factors must be a square number (why?). Which square numbers have only 3 factors?',
      solution: ['Exactly 3 factors is an odd number of factors, so the number must be a square.', 'A square like 36 has many factors, but the square of a <b>prime</b> has only three: 25 has 1, 5, 25 and 49 has 1, 7, 49.', 'Odd 2-digit squares of primes: 25 and 49. Greater than 30: Blk <b>49</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> factors, multiples and factor pairs are in the MOE <b>P4</b> syllabus (whole numbers), so this topic consolidates them and stretches them for P5. Questions f, h and i (counting factors from a product, and square numbers having an odd number of factors) are <b>enrichment</b>.<br><b>Common mistakes:</b> saying "4 is a factor" without saying of what; missing a factor because the search was not done in order; forgetting 1 and the number itself; thinking bigger numbers have more factors.<br><b>Tip:</b> the "stop when the pairs meet" rule means you only need to test divisors up to about the square root of the number. For 36, test up to 6.',
};


// "Ladder" (short division) for HCF and LCM: rows = [[divisor, a, b], ...], last = [a, b]
function ladder(rows, last, { hl = true } = {}) {
  const h = 34, W = 210, H = rows.length * h + 56;
  let g = '';
  rows.forEach(([d, a, b], i) => {
    const y = 10 + i * h;
    g += T(36, y + 24, 0, d, { size: 20, fill: hl ? '#d6453a' : INK });
    g += `<path d="M50 ${y + 2} v${h - 2} h140" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
    g += T(95, y + 24, 0, a, { size: 20 }) + T(155, y + 24, 0, b, { size: 20 });
  });
  const y = 10 + rows.length * h;
  g += `<rect x="70" y="${y + 2}" width="110" height="30" rx="8" fill="#fff4d1" stroke="#f2a516" stroke-width="2"/>`;
  g += T(95, y + 24, 0, last[0], { size: 20, fill: '#0b7a73' }) + T(155, y + 24, 0, last[1], { size: 20, fill: '#0b7a73' });
  return svg(`0 0 ${W} ${H}`, g, 'Ladder (short division) method', 'style="max-width:240px"');
}
// a w × h rectangle (in cm) cut into s × s squares, drawn to scale
function squareGrid(w, h, s, k = 5) {
  const W = w * k, H = h * k;
  let g = `<rect x="10" y="10" width="${W}" height="${H}" fill="#ffe3b3" stroke="${INK}" stroke-width="3"/>`;
  for (let x = s; x < w; x += s) g += `<path d="M${10 + x * k} 10 v${H}" stroke="#e0794a" stroke-width="1.6"/>`;
  for (let y = s; y < h; y += s) g += `<path d="M10 ${10 + y * k} h${W}" stroke="#e0794a" stroke-width="1.6"/>`;
  g += `<rect x="10" y="10" width="${s * k}" height="${s * k}" fill="#ff6b5b" opacity=".55"/>`;
  g += T(10 + W / 2, H + 34, 0, `${w} cm`, { size: 15 }) + T(W + 18, 14 + H / 2, 0, `${h} cm`, { size: 15, anchor: 'start' });
  return svg(`0 0 ${W + 76} ${H + 44}`, g, `${w} cm by ${h} cm cut into ${s} cm squares`, `style="max-width:${W + 80}px"`);
}

/* ===================== Topic 3: Common Factors and Common Multiples ===================== */
const t03 = {
  id: 'p5t03',
  title: 'Common Factors and Common Multiples',
  intro: 'Cutting things into the <b>biggest</b> equal pieces? Waiting for two buses to leave <b>together</b> again? Meet the HCF and the LCM, and a quick "ladder" that finds both at once.',
  skills: ['HCF', 'LCM', 'Ladder method'],
  img: { src: 'img/p5/t03-banner.webp', alt: 'Commuters and two schoolchildren at a bus interchange with a green bus and a purple bus waiting under a big clock' },
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#e6f3ff"/>
    <rect x="18" y="150" width="324" height="48" rx="10" fill="#c9cfdc" stroke="${INK}" stroke-width="2.5"/>
    <rect x="16" y="16" width="328" height="44" rx="10" fill="#23304a"/>
    ${T(180, 35, 0, 'Service 10 · every 12 min', { size: 13, fill: '#ffc94a' })}${T(180, 53, 0, 'Service 63 · every 15 min', { size: 13, fill: '#c9b8ff' })}
    <g transform="translate(40 78)"><rect width="128" height="62" rx="12" fill="#3dbb6b" stroke="${INK}" stroke-width="2.5"/><rect x="10" y="10" width="26" height="20" rx="4" fill="#cfefff"/><rect x="42" y="10" width="26" height="20" rx="4" fill="#cfefff"/><rect x="74" y="10" width="26" height="20" rx="4" fill="#cfefff"/><rect x="104" y="10" width="18" height="34" rx="4" fill="#cfefff"/><circle cx="28" cy="64" r="10" fill="${INK}"/><circle cx="100" cy="64" r="10" fill="${INK}"/>${T(56, 52, 0, '10', { size: 16, fill: '#fff' })}</g>
    <g transform="translate(196 78)"><rect width="128" height="62" rx="12" fill="#7b61ff" stroke="${INK}" stroke-width="2.5"/><rect x="10" y="10" width="26" height="20" rx="4" fill="#cfefff"/><rect x="42" y="10" width="26" height="20" rx="4" fill="#cfefff"/><rect x="74" y="10" width="26" height="20" rx="4" fill="#cfefff"/><rect x="104" y="10" width="18" height="34" rx="4" fill="#cfefff"/><circle cx="28" cy="64" r="10" fill="${INK}"/><circle cx="100" cy="64" r="10" fill="${INK}"/>${T(56, 52, 0, '63', { size: 16, fill: '#fff' })}</g>
    ${T(180, 188, 0, 'Together again in … minutes?', { size: 16, font: 'Baloo 2, sans-serif' })}`, 'Two buses at an interchange with different departure intervals'),
  explore: {
    img: { src: 'img/p5/t03-explore.webp', alt: 'A teacher holding up a batik cloth with a grid of square patterns while two children paint at a community centre class' },
    setup: 'At the community centre\'s batik class, Aunty Salmah has a piece of cloth <b>42 cm</b> long and <b>30 cm</b> wide. She wants to cut it into <b>squares that are as big as possible</b>, all the same size, with no cloth wasted.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff0f5"/>
      <g transform="translate(44 44)">${(() => { let g = ''; const k = 6; g += `<rect width="${42 * k}" height="${30 * k}" fill="#ffc94a" stroke="${INK}" stroke-width="3"/>`; for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2 === 0) g += `<rect x="${i * 36}" y="${j * 36}" width="36" height="36" fill="#ff8a7a" opacity=".55"/>`; for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) g += `<circle cx="${i * 36 + 18}" cy="${j * 36 + 18}" r="7" fill="none" stroke="#7b61ff" stroke-width="2"/>`; return g; })()}</g>
      ${T(170, 32, 0, '42 cm × 30 cm batik cloth', { size: 16, font: 'Baloo 2, sans-serif' })}
      ${kid('aisyah', { x: 110, y: 238, s: .44, pose: 'wave' })}${kid('weiming', { x: 230, y: 238, s: .44, pose: 'think', mood: 'think' })}`, 'A 42 cm by 30 cm piece of batik cloth with a pattern of squares'),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'The side of each square must fit <b>exactly</b> into 42 cm <b>and</b> into 30 cm. So it must be a factor of both numbers: a <b>common factor</b>.' },
      { who: 'weiming', text: 'Factors of 42: <b>1, 2, 3, 6</b>, 7, 14, 21, 42.<br>Factors of 30: <b>1, 2, 3</b>, 5, <b>6</b>, 10, 15, 30.<br>The common factors are 1, 2, 3 and 6. The biggest is <b>6</b>.' },
      { who: 'leo', text: 'The biggest common factor is called the <b>highest common factor</b>, or <b>HCF</b>. So the squares are 6 cm by 6 cm: 42 ÷ 6 = 7 across and 30 ÷ 6 = 5 down, which makes <b>35 squares</b>.', art: () => squareGrid(42, 30, 6) },
      { who: 'arjun', mood: 'think', text: 'Now turn it round: lay many 42 cm × 30 cm cloths side by side, all the same way, to make the <b>smallest possible square</b>. Its side must be a multiple of 42 <b>and</b> of 30. Multiples of 42: 42, 84, 126, 168, <b>210</b>… and 210 ÷ 30 = 7. So the side is <b>210 cm</b>!' },
      { who: 'leo', text: 'That is the <b>lowest common multiple</b>, or <b>LCM</b>. Here\'s a quick way to find both at once, the <b>ladder</b>: keep dividing both numbers by a prime that goes into both, until nothing more goes into both.<br>• HCF = multiply the numbers down the <b>left side</b>: 2 × 3 = <b>6</b><br>• LCM = left side × the numbers at the <b>bottom</b>: 2 × 3 × 7 × 5 = <b>210</b>', art: () => ladder([[2, 42, 30], [3, 21, 15]], [7, 5]) },
      { who: 'chloe', text: 'Cool check: HCF × LCM = 6 × 210 = 1260, and 42 × 30 = 1260 too! For two numbers, this always works.' },
    ],
  },
  keys: [
    { title: 'HCF', text: 'The <b>highest common factor</b> is the biggest number that divides exactly into both numbers. Use it for "cut into the <b>biggest</b> equal pieces" or "share into the <b>most</b> equal groups".' },
    { title: 'LCM', text: 'The <b>lowest common multiple</b> is the smallest number that both numbers divide into. Use it for "when will they happen <b>together again</b>?" or "the <b>smallest</b> number that fits both".' },
    { title: 'The ladder', text: 'Divide both numbers by a common prime, again and again. HCF = product of the left side. LCM = left side × bottom row. For two numbers, HCF × LCM = the two numbers multiplied.' },
    { title: 'Leftovers and shortfalls', text: 'Fix the numbers first! "2 left over" → subtract 2. "3 short" → add 3. "1 short in every group" → the number + 1 is a common multiple.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the HCF and the LCM of 12 and 18.',
      template: 'HCF = {0} &nbsp; LCM = {1}', blanks: [{ answer: 6, label: 'HCF' }, { answer: 36, label: 'LCM' }],
      hint: 'Use the ladder: 12 and 18 can both be divided by 2, then by 3.',
      solution: ['2 | 12, 18 → 6, 9', '3 | 6, 9 → 2, 3 (nothing else goes into both)', 'HCF = 2 × 3 = <b>6</b>. LCM = 2 × 3 × 2 × 3 = <b>36</b>.', 'Check: 6 × 36 = 216 = 12 × 18 ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'For Teachers\' Day, Mr Ong cuts two ribbons, <b>45 cm</b> and <b>75 cm</b> long, into pieces that are all the same length and <b>as long as possible</b>, with nothing wasted. How long is each piece, and how many pieces are there altogether?',
      template: 'Each piece is {0} cm long. There are {1} pieces.', blanks: [{ answer: 15, label: 'length of a piece' }, { answer: 8, label: 'number of pieces' }],
      hint: '"As long as possible" and "nothing wasted" means the HCF of 45 and 75.',
      solution: ['Factors of 45: 1, 3, 5, 9, 15, 45. Factors of 75: 1, 3, 5, 15, 25, 75.', 'HCF = <b>15</b>, so each piece is 15 cm long.', '45 ÷ 15 = 3 and 75 ÷ 15 = 5, so there are 3 + 5 = <b>8</b> pieces.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which of these problems are solved by finding the <b>LCM</b>?',
      options: ['Two lights blink every 4 s and every 6 s. When do they next blink together?', 'Share 24 apples and 36 oranges equally among as many baskets as possible.', 'Find the smallest number of sweets that can be packed in 5s or in 8s with none left over.', 'Cut a 20 cm by 28 cm card into the biggest squares possible.'], answer: [0, 2],
      hint: '"Together again" and "smallest number that fits both" point to the LCM. "Biggest pieces" and "as many groups as possible" point to the HCF.',
      solution: ['A: blinking together again happens at common multiples of 4 and 6, so this is the LCM (12 s) ✓.', 'B: as many baskets as possible is the HCF of 24 and 36 (12 baskets) ✗.', 'C: the smallest number that 5 and 8 both divide into is the LCM (40) ✓.', 'D: the biggest square is the HCF of 20 and 28 (4 cm) ✗.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'At a bus interchange, Service 10 leaves every <b>12 minutes</b> and Service 63 leaves every <b>15 minutes</b>. Both buses leave together at <b>6.30 a.m.</b> When do they next leave together?',
      template: 'At {0}.{1} a.m.', blanks: [{ answer: 7, size: 'sm', label: 'hour' }, { answer: 30, size: 'sm', label: 'minutes' }],
      hint: 'Find the LCM of 12 and 15. That many minutes after 6.30 a.m., both buses leave together.',
      solution: ['Multiples of 15: 15, 30, 45, <b>60</b>. 60 ÷ 12 = 5, so the LCM of 12 and 15 is 60.', 'They leave together every 60 minutes.', '60 minutes after 6.30 a.m. is <b>7.30 a.m.</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'For Children\'s Day, Mdm Tan shares <b>62 erasers</b> and <b>45 pencils</b> equally among the prefects. Afterwards <b>2 erasers are left over</b>, but she needs <b>3 more pencils</b> to give everyone the same number. What is the greatest possible number of prefects?',
      template: '{0} prefects', blanks: [{ answer: 12 }],
      hint: 'First fix the numbers so that they share exactly: remove the 2 leftover erasers, and add the 3 missing pencils. Then find the HCF.',
      solution: ['Erasers shared exactly: 62 − 2 = 60. Pencils shared exactly: 45 + 3 = 48.', 'The number of prefects is a common factor of 60 and 48. HCF of 60 and 48 = <b>12</b>.', 'Check: 12 prefects get 5 erasers each (60) with 2 left ✓, and 4 pencils each would need 48, which is 3 more than 45 ✓.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'For Chinese New Year, Mrs Goh packs mandarin oranges. Packed in bags of 3, there are 2 left over. In bags of 4, there are 3 left over. In bags of 5, there are 4 left over. What is the <b>smallest</b> number of oranges she could have?',
      template: '{0} oranges', blanks: [{ answer: 59 }],
      hint: 'Each time, the leftover is exactly <b>1 less</b> than a full bag. What happens if you add 1 more orange?',
      solution: ['With 1 more orange, every way of packing would come out exactly. So the number of oranges + 1 is a common multiple of 3, 4 and 5.', 'LCM of 3, 4 and 5 = 60.', 'Smallest number of oranges = 60 − 1 = <b>59</b>. (Check: 59 = 3 × 19 + 2 = 4 × 14 + 3 = 5 × 11 + 4 ✓)'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Hafiz\'s mother baked kuih bangkit for Hari Raya. Whether she packs them in bags of 4, 6 or 9, there is always <b>1</b> left over. She baked between 50 and 100 cookies. How many did she bake?',
      template: '{0} cookies', blanks: [{ answer: 73 }],
      hint: 'Take away the 1 leftover cookie. The rest is a common multiple of 4, 6 and 9.',
      solution: ['Cookies − 1 is a common multiple of 4, 6 and 9.', 'LCM of 4, 6 and 9 = 36. Common multiples: 36, 72, 108, …', 'Cookies = 37, 73, 109, … Between 50 and 100: <b>73</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Two numbers have an HCF of <b>8</b> and an LCM of <b>168</b>. Their sum is <b>80</b>. Find the two numbers.',
      template: 'Smaller = {0} &nbsp; Larger = {1}', blanks: [{ answer: 24, label: 'smaller number' }, { answer: 56, label: 'larger number' }],
      hint: 'Both numbers are multiples of 8: write them as 8 × a and 8 × b, where a and b have no common factor except 1. What must a × b be?',
      solution: ['Write the numbers as 8a and 8b, where a and b share no common factor (otherwise the HCF would be bigger than 8).', 'LCM = 8 × a × b = 168, so a × b = 21.', 'Sum: 8a + 8b = 80, so a + b = 10.', 'a × b = 21 and a + b = 10 gives a = 3, b = 7.', 'The numbers are 8 × 3 = <b>24</b> and 8 × 7 = <b>56</b>. (Check: HCF 8, LCM 168, sum 80 ✓)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In a light show at Gardens by the Bay, three lights flash every <b>6 s</b>, <b>8 s</b> and <b>10 s</b>. All three flash together at exactly <b>8.00 p.m.</b> How many times do all three flash together from 8.00 p.m. to 8.10 p.m., counting both 8.00 p.m. and 8.10 p.m.?',
      template: '{0} times', blanks: [{ answer: 6 }],
      hint: 'Find the LCM of 6, 8 and 10 in seconds. How many seconds are there in 10 minutes?',
      solution: ['LCM of 6, 8 and 10: 2 | 6, 8, 10 → 3, 4, 5, which share no more factors, so LCM = 2 × 3 × 4 × 5 = 120 s.', 'They flash together every 120 s (2 minutes): at 8.00, 8.02, 8.04, 8.06, 8.08 and 8.10 p.m.', 'That is <b>6</b> times.'] },
  ],
  adult: '<b>Syllabus link:</b> common factors and common multiples of two numbers are in the MOE <b>P4</b> syllabus. The terms HCF and LCM, three numbers at once, and the HCF × LCM fact are usually formalised in <b>Secondary 1</b>, so they are enrichment here. The ladder (short division) method is widely used in Singapore classrooms and tuition.<br><b>Common mistakes:</b> mixing up the two ("biggest pieces" needs the HCF even though the word "biggest" sounds like a multiple); forgetting to adjust for leftovers or shortfalls before finding the HCF/LCM; stopping the ladder too early.<br><b>Tip:</b> ask "Is my answer bigger or smaller than the numbers I started with?" The HCF is never bigger than the smaller number; the LCM is never smaller than the bigger number.',
};

const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
// Sieve grid 1..n (10 per row): primes circled, others greyed, 1 marked separately
function sieve(n = 50) {
  const c = 34, cols = 10, rows = Math.ceil(n / cols);
  let g = '';
  for (let k = 1; k <= n; k++) {
    const x = 6 + ((k - 1) % cols) * c, y = 6 + Math.floor((k - 1) / cols) * c, p = isPrime(k);
    g += `<rect x="${x}" y="${y}" width="${c - 4}" height="${c - 4}" rx="7" fill="${p ? '#ffc94a' : k === 1 ? '#e0f0ff' : '#f1f3f7'}" stroke="${p ? INK : '#c9d0dc'}" stroke-width="${p ? 2.2 : 1.4}"/>`;
    g += T(x + (c - 4) / 2, y + 21, 0, k, { size: 14, fill: p ? INK : '#9aa3b5' });
    if (!p && k > 1) g += `<path d="M${x + 6} ${y + c - 10} L${x + c - 10} ${y + 6}" stroke="#ff6b5b" stroke-width="2" opacity=".7"/>`;
  }
  return svg(`0 0 ${cols * c + 8} ${rows * c + 8}`, g, `Sieve of numbers 1 to ${n} with the primes highlighted`, 'style="max-width:380px"');
}
// kueh arranged as an a × b rectangle
function kuehArray(a, b, label, col = '#3dbb6b') {
  const r = 9, gap = 22;
  let g = '';
  for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) g += `<circle cx="${16 + j * gap}" cy="${16 + i * gap}" r="${r}" fill="${col}" stroke="${INK}" stroke-width="2"/>`;
  return `<g>${g}${T(16 + (b - 1) * gap / 2, 16 + a * gap + 8, 0, label, { size: 14 })}</g>`;
}

/* ===================== Topic 4: Prime and Composite Numbers ===================== */
const t04 = {
  id: 'p5t04',
  title: 'Prime and Composite Numbers',
  intro: 'Some numbers can be arranged into neat rectangles in many ways. Others refuse to be anything but one long line! Meet the <b>primes</b>, the building blocks of every whole number.',
  skills: ['Primes', 'Composites', 'Odd and even'],
  img: { src: 'img/p5/t04-banner.webp', alt: 'Pupils racing to the finish line at a school Sports Day while classmates cheer' },
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#fff6e4"/>
    <g transform="translate(22 30)">${kuehArray(3, 4, '12 = 3 × 4 ✓ rectangle', '#ff8fb1')}</g>
    <g transform="translate(22 140)">${kuehArray(1, 7, '7: only 1 row!', '#3dbb6b')}</g>
    ${leo({ x: 286, y: 92, s: .72, pose: 'point', mood: 'happy' })}`, 'Twelve kueh in a 3 by 4 rectangle and seven kueh that only fit in one row'),
  explore: {
    img: { src: 'img/p5/t04-explore.webp', alt: 'A grandmother and her granddaughter at a pasar malam kueh stall with trays of kueh arranged in rectangles' },
    setup: 'Chloe is helping at her grandma\'s kueh stall at the pasar malam. Grandma likes every tray to be a <b>rectangle with at least 2 rows</b>, and every row the same length.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#eef8ff"/>
      <rect x="20" y="22" width="300" height="118" rx="12" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
      <g transform="translate(34 34)">${kuehArray(2, 6, '2 × 6', '#ff8fb1')}</g><g transform="translate(200 34)">${kuehArray(3, 4, '3 × 4', '#ffc94a')}</g>
      ${T(170, 160, 0, '12 kueh: many rectangles', { size: 15 })}
      <rect x="20" y="176" width="300" height="56" rx="12" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
      <g transform="translate(26 186)">${kuehArray(1, 13, '', '#3dbb6b')}</g>
      ${T(170, 258, 0, '13 kueh: only one long row!', { size: 15, fill: '#d6453a' })}
      ${kid('chloe', { x: 300, y: 254, s: .3, pose: 'think', mood: 'think' })}`, '12 kueh arranged as 2 by 6 and 3 by 4, and 13 kueh in a single row'),
    steps: [
      { who: 'chloe', text: '12 kueh are easy: 2 rows of 6, or 3 rows of 4. But 13 kueh? 13 ÷ 2, 13 ÷ 3, 13 ÷ 4 … nothing works. They only fit in <b>one long row</b>!' },
      { who: 'leo', text: 'That\'s because 13 has <b>exactly two factors</b>: 1 and 13. A number like that is a <b>prime number</b>. A number with <b>more</b> than two factors, like 12, is a <b>composite number</b>.' },
      { who: 'arjun', mood: 'think', text: 'What about 1? Its only factor is 1, just <b>one</b> factor. So 1 is <b>neither</b> prime nor composite.' },
      { who: 'leo', text: 'Here\'s a smart way to find all the primes up to 50, called a <b>sieve</b>. Cross out 1. Keep 2 but cross out the other multiples of 2. Keep 3 but cross out the other multiples of 3. Do the same for 5 and 7. Whatever is left is prime!', art: () => sieve(50) },
      { who: 'weiming', text: 'There are <b>15</b> primes up to 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47. And only <b>one</b> of them is even: <b>2</b>. Every other even number has 2 as a factor, so it is composite.' },
      { who: 'aisyah', text: 'That gives a great trick! Odd + odd = even. So if two primes add up to an <b>odd</b> number, one of them <b>must be 2</b>. Two primes that add up to 45? 2 + 43!' },
      { who: 'leo', mood: 'think', text: 'To test a number under 100, like 91, only try dividing by the primes 2, 3, 5 and 7 (because 11 × 11 = 121 is already too big). 91 ÷ 7 = 13, so 91 is <b>composite</b>. Tricky one!' },
    ],
  },
  keys: [
    { title: 'Prime or composite?', text: 'A <b>prime</b> has exactly 2 factors: 1 and itself (2, 3, 5, 7, 11, …). A <b>composite</b> number has more than 2 factors. <b>1</b> is neither.' },
    { title: '2 is special', text: '2 is the <b>only even prime</b>. If two primes add up to an odd number, or several primes multiply to an even number, one of them must be 2.' },
    { title: 'The sieve', text: 'List the numbers, cross out 1, then cross out the multiples of 2, 3, 5, 7, … (but not the primes themselves). What is left is prime.' },
    { title: 'Testing a number', text: 'Divide only by primes, and stop once prime × prime is bigger than the number. For any number below 100, testing 2, 3, 5 and 7 is enough.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'On Sports Day, which of these bib numbers are <b>prime</b>?',
      options: ['21', '29', '39', '41', '51', '57'], answer: [1, 3],
      hint: 'Test each number by dividing by 2, 3, 5 and 7. A quick check for 3: add the digits. If the sum is a multiple of 3, so is the number.',
      solution: ['21 = 3 × 7 ✗', '29: not divisible by 2, 3, 5 or 7 ✓ prime', '39 = 3 × 13 ✗', '41: not divisible by 2, 3, 5 or 7 ✓ prime', '51 = 3 × 17 ✗ (5 + 1 = 6, a multiple of 3)', '57 = 3 × 19 ✗ (5 + 7 = 12, a multiple of 3)'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Sort the whole numbers from 1 to 30.',
      template: 'Primes: {0} numbers &nbsp; Composites: {1} numbers &nbsp; Neither: {2} number',
      blanks: [{ answer: 10, size: 'sm', label: 'primes' }, { answer: 19, size: 'sm', label: 'composites' }, { answer: 1, size: 'sm', label: 'neither' }],
      hint: 'List the primes up to 30 first. Remember that 1 is neither prime nor composite.',
      solution: ['Primes up to 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29: that is <b>10</b>.', '1 is <b>neither</b>: <b>1</b> number.', 'All the rest are composite: 30 − 10 − 1 = <b>19</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Write each number as a product of <b>two primes</b>, with the smaller prime first.',
      template: '26 = {0} × {1}<br>65 = {2} × {3}<br>91 = {4} × {5}',
      blanks: [{ answer: 2, size: 'sm' }, { answer: 13, size: 'sm' }, { answer: 5, size: 'sm' }, { answer: 13, size: 'sm' }, { answer: 7, size: 'sm' }, { answer: 13, size: 'sm' }],
      hint: 'Try dividing by the small primes 2, 3, 5, 7 in turn.',
      solution: ['26 ÷ 2 = 13, so 26 = <b>2 × 13</b>.', '65 ends in 5: 65 ÷ 5 = 13, so 65 = <b>5 × 13</b>.', '91 ÷ 7 = 13, so 91 = <b>7 × 13</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Chloe takes two different buses to school. Both service numbers are <b>prime numbers</b>, and they add up to <b>45</b>. What are the two service numbers?',
      template: 'Service {0} and Service {1} (smaller first)', blanks: [{ answer: 2, size: 'sm', label: 'smaller service number' }, { answer: 43, size: 'sm', label: 'larger service number' }],
      hint: '45 is odd. Odd + odd = even, so the two primes cannot both be odd.',
      solution: ['Two odd numbers always add up to an even number, but 45 is odd.', 'So one of the primes must be the only even prime, <b>2</b>.', 'The other is 45 − 2 = <b>43</b>, which is prime ✓. (Both are real bus services in Singapore!)'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Volunteers pack <b>125 NDP funpacks</b> into cartons. The number of cartons is a <b>prime</b> number, and each carton holds the same <b>composite</b> number of funpacks. How many cartons are there, and how many funpacks are in each?',
      template: '{0} cartons, {1} funpacks in each', blanks: [{ answer: 5, label: 'cartons' }, { answer: 25, label: 'funpacks in each' }],
      hint: 'Write 125 as a product of two numbers in every possible way. Which way uses a prime and a composite?',
      solution: ['125 = 1 × 125 = 5 × 25. (125 ÷ 2, 3, 4, 6, 7, … do not work.)', '1 is not prime, so 1 carton of 125 is not allowed. 25 cartons of 5 is not allowed either, because 25 is not prime.', 'So there are <b>5</b> cartons (prime) with <b>25</b> funpacks in each (composite).'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Three friends\' locker numbers are prime numbers a, b and c, with a &lt; b &lt; c. Also a + b = 16 and b + c = 24. What is a + b + c?',
      template: 'a + b + c = {0}', blanks: [{ answer: 29 }],
      hint: 'List the pairs of primes that add up to 16, and the pairs that add up to 24. The number b must appear in both lists.',
      solution: ['Pairs of primes adding to 16: 3 + 13, 5 + 11.', 'Pairs of primes adding to 24: 5 + 19, 7 + 17, 11 + 13.', 'b must be the bigger number in the first pair and the smaller number in the second pair. Only <b>11</b> works: a = 5, b = 11, c = 13.', 'a + b + c = 5 + 11 + 13 = <b>29</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Leo is delivering flyers to HDB blocks numbered <b>60 to 80</b>. He only visits blocks whose numbers are prime. How many blocks does he visit?',
      template: '{0} blocks', blanks: [{ answer: 5 }],
      hint: 'Skip the even numbers and the numbers ending in 5. Then test the rest by dividing by 3 and 7.',
      solution: ['Odd numbers from 60 to 80 not ending in 5: 61, 63, 67, 69, 71, 73, 77, 79.', 'Cross out multiples of 3 (63, 69) and of 7 (77).', 'Primes left: 61, 67, 71, 73, 79, which is <b>5</b> blocks.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'p and q are prime numbers, and 3 × p + 5 × q = 43. Find p and q.',
      template: 'p = {0} &nbsp; q = {1}', blanks: [{ answer: 11, label: 'p' }, { answer: 2, label: 'q' }],
      hint: '43 is odd. If p and q were both odd, 3 × p and 5 × q would both be odd, and odd + odd is even. So one of them must be 2.',
      solution: ['Both odd would give an even total, but 43 is odd, so p = 2 or q = 2.', 'If p = 2: 5 × q = 43 − 6 = 37, which is not a multiple of 5 ✗.', 'If q = 2: 3 × p = 43 − 10 = 33, so p = 11, which is prime ✓.', 'So <b>p = 11</b> and <b>q = 2</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: '8 prime numbers add up to 200. (The same prime may be used more than once.) What is the <b>smallest possible value</b> of the largest of the 8 primes?',
      template: '{0}', blanks: [{ answer: 29 }],
      hint: 'To make the largest one small, the 8 primes should be as close to each other as possible. 200 ÷ 8 = 25. Could the largest prime be 23? Try the next prime up.',
      solution: ['200 ÷ 8 = 25, so the largest prime must be at least 25. The first prime that is 25 or more is 29 (23 is too small: 8 × 23 = 184 &lt; 200).', 'Can 29 work? Try 29 × 6 = 174, then 200 − 174 = 26 = 23 + 3.', '29 + 29 + 29 + 29 + 29 + 29 + 23 + 3 = 200 uses 8 primes ✓.', 'So the smallest possible largest prime is <b>29</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> prime and composite numbers are <b>not</b> in the current MOE primary syllabus. They appear in <b>Secondary 1</b> (primes, prime factorisation), so this whole topic is <b>enrichment</b>, building on P4 factors and multiples. It is a favourite area for maths olympiad questions.<br><b>Common mistakes:</b> thinking 1 is prime; thinking all odd numbers are prime (9, 21, 51, 57, 91 are traps); forgetting that 2 is prime.<br><b>Tip:</b> the parity idea (odd + odd = even, so an odd sum of two primes must include 2) unlocks many puzzle questions. Encourage children to ask "odd or even?" early.',
};

export default { p5t02: t02, p5t03: t03, p5t04: t04 };
