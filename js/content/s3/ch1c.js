// S3 Chapter 1 · Quadratic Equations — topic 3 (quadratic equations in real life). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { money } from '../../explorer.js';
import { geo, svg, T, INK, table } from './draw.js';

const X = '<i>x</i>', N = '<i>n</i>';
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;

// Bars for the totals after each round (a quick picture of fast growth).
function rounds(vals, { max, label, color = '#4b4fc9', names } = {}) {
  const W = 460, H = 210, L = 40, B = 176, bw = 64, gap = (W - L - 20 - vals.length * bw) / Math.max(1, vals.length - 1);
  let g = `<path d="M${L - 6} ${B} H${W - 10}" stroke="${INK}" stroke-width="2.5"/>`;
  vals.forEach((v, i) => {
    const x = L + i * (bw + gap), h = Math.max(2, Math.min(1, v / max) * (B - 30));
    g += `<rect x="${x}" y="${B - h}" width="${bw}" height="${h}" rx="6" fill="${v > max ? '#ff6b5b' : color}" opacity="${0.55 + 0.15 * i}"/>`;
    g += T(x + bw / 2, B - h - 8, v > max ? v + ' ↑' : v, { size: 16 }) + T(x + bw / 2, B + 22, names ? names[i] : 'Round ' + i, { size: 14, fill: '#56627a' });
  });
  return svg(`0 0 ${W} ${H}`, g, label, 'style="max-width:480px"');
}

// Rectangle garden with two crossing paths of width w (a cross shape), drawn to scale.
function garden(L, Wd, w, { label } = {}) {
  const P = { A: [0, Wd], B: [0, 0], C: [L, 0], D: [L, Wd] };
  const extra = px => {
    const a = px([L * 0.45, Wd]), b = px([L * 0.45 + w, 0]), c = px([0, Wd * 0.4 + w]), d = px([L, Wd * 0.4]);
    return `<rect x="${a[0]}" y="${a[1]}" width="${b[0] - a[0]}" height="${b[1] - a[1]}" fill="#e8dcc4"/><rect x="${c[0]}" y="${c[1]}" width="${d[0] - c[0]}" height="${d[1] - c[1]}" fill="#e8dcc4"/>` +
      T((a[0] + b[0]) / 2, a[1] - 7, '<tspan font-style="italic">x</tspan> m', { size: 13 });
  };
  return geo({ P, fills: [['ABCD', '#d7f5df']], extra, segs: 'AB BC CD DA', hide: 'ABCD', lens: [['BC', L + ' m', -16], ['BA', Wd + ' m', 24]], scale: 9, pad: 46, maxw: 360, label: label || `A ${L} m by ${Wd} m garden with two paths of equal width crossing it` });
}

const s3t03 = {
  id: 's3t03',
  title: 'Quadratic Equations in Real Life',
  intro: 'Messages that spread in rounds, growth and decline at a steady rate, borders and paths, and prices that change sales. Each time: choose the unknown, write an equation, solve, and keep only the answers that make sense.',
  skills: ['Spreading in rounds', 'Steady growth and decline', 'Areas: borders and paths', 'Price and profit'],
  hook: {
    kicker: 'Start here',
    title: 'How fast does a fake message spread?',
    story: 'On Sunday night a message appears in a class group chat: <b>"School is closed tomorrow!! Forward to everyone!"</b> It is not true. Each person who receives it forwards it to the same number of new people, and they do the same. After two rounds of forwarding, <b>49 people</b> (counting the first sender) have seen it.',
    talk: [
      { who: 'arjun', mood: 'think', text: '49 people after two rounds? Then each person must forward it to about 24.' },
      { who: 'weiming', mood: 'think', text: 'No, the new people forward it too. It snowballs.' },
      { who: 'aisyah', mood: 'happy', text: 'Let\'s work out how many each person sends it to, and how big it gets if nobody stops it.' },
    ],
    try: {
      ask: 'To how many new people does each person forward the message? Guess a number and count the people after two rounds.',
      template: '{0} new people each', blanks: [{ answer: 6 }],
      nudge: v => {
        const x = num(v[0]);
        if (!(x >= 1) || !Number.isInteger(x)) return 'Try a whole number, such as 3.';
        const r1 = 1 + x, r2_ = r1 * (1 + x);
        return `If each person forwards it to ${x}, round 1 makes 1 + ${x} = ${r1} people, and round 2 makes ${r1} + ${r1} × ${x} = ${r2_}. ` + (r2_ < 49 ? 'Too few: try <b>more</b>.' : r2_ > 49 ? 'Too many: try <b>fewer</b>.' : 'That works.');
      },
    },
    explorer: {
      title: 'Change how many each person forwards to',
      intro: 'Everyone who has the message forwards it to <i>x</i> new people in each round. Watch the totals.',
      slider: { min: 1, max: 10, step: 1, value: 3, label: 'New people per person', unit: '' },
      view: x => {
        const v = [1, 1 + x, (1 + x) ** 2, (1 + x) ** 3];
        return {
          svg: rounds(v, { max: Math.max(60, v[3] * 1.05), label: `People who have seen the message after each round, when each forwards to ${x}`, names: ['Start', 'Round 1', 'Round 2', 'Round 3'] }),
          readout: `Each round multiplies the total by 1 + ${x} = ${1 + x}: 1 → ${v[1]} → <b>${v[2]}</b> → ${v[3]}.`,
          note: x === 6 ? 'Forwarding to 6 each gives 7 × 7 = 49 after two rounds, as in the story. One more round: 343 people.' : '',
        };
      },
    },
    build: {
      head: 'Now say it as an equation',
      intro: 'Let each person forward it to <i>x</i> new people. Type the total number of people after each round.',
      rows: [{ label: 'After round 1: ', answer: '1+x', show: '1 + x' }, { label: 'After round 2: ', answer: '(1+x)^2', show: '(1 + x)²' }],
      after: 'After round 2 the total is (1 + <i>x</i>) + (1 + <i>x</i>)<i>x</i> = <b>(1 + <i>x</i>)²</b>. So (1 + <i>x</i>)² = 49, 1 + <i>x</i> = 7 (a number of people cannot be negative) and <b><i>x</i> = 6</b>.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'If nobody stops it, how many people will have seen the message after <b>three</b> rounds?', template: '{0} people', blanks: [{ answer: 343 }],
      hint: 'Each round multiplies the total by 7.', solution: ['After three rounds: (1 + 6)³ = 7³ = <b>343</b> people.'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: 'I checked the school website: no closure. I posted that in the chat and asked people not to forward it. Two people replied "thanks, deleted".' },
      { who: 'leo', mood: 'teach', text: 'Every round multiplies the total, which is why the equation has a square in it. <b>Type 1</b> below compares this with a different kind of spreading.' },
    ],
  },
  types: [
    {
      title: 'Spreading in rounds', icon: '🌱', idea: '(1 + x)² or 1 + x + x²',
      master: {
        prompt: 'In the Green Club\'s garden, a pothos plant grows from one main stem. The stem grows some side branches, and each branch grows the same number of small shoots. Counting the main stem, the branches and the shoots, there are 43 in all. How many shoots grow on each branch?',
        try: { ask: 'Have a go first. If there are <i>x</i> branches, how many shoots are there?', template: '{0} shoots on each branch', blanks: [{ answer: 6 }],
          nudge: v => { const x = num(v[0]); if (!(x >= 1) || !Number.isInteger(x)) return 'Try a whole number, such as 4.'; const t = 1 + x + x * x; return `With ${x} branches and ${x} shoots on each: 1 + ${x} + ${x * x} = ${t}. ` + (t < 43 ? 'Try <b>more</b>.' : t > 43 ? 'Try <b>fewer</b>.' : 'That works.'); } },
        steps: [
          { why: 'Let each branch carry ' + X + ' shoots. "The same number" means there are ' + X + ' branches too.', text: 'Stem: 1. Branches: ' + X + '. Shoots: ' + X + ' × ' + X + ' = ' + X + '².' },
          { why: 'The branches do not grow more branches, so we add, not multiply.', text: '1 + ' + X + ' + ' + X + '² = 43, so ' + X + '² + ' + X + ' − 42 = 0.' },
          { why: 'Factorise and keep the answer that makes sense.', text: '(' + X + ' + 7)(' + X + ' − 6) = 0, so ' + X + ' = 6 (not −7). <b>6 shoots</b> on each branch.' },
        ],
        tip: 'Two kinds of spreading. If everyone who has it keeps passing it on (a message, a virus), the total after two rounds is (1 + ' + X + ')². If only the newest ones grow (branches, then shoots), the total is 1 + ' + X + ' + ' + X + '².',
      },
      practice: [
        { id: '1a', level: 2, type: 'blanks', prompt: 'Three classmates start a "kindness chain" to collect old textbooks for juniors. Each round, everyone already in the chain recruits the same number of new people. After two rounds there are 147 people in the chain. How many does each person recruit per round, and how many people are in the chain after three rounds?', template: '{0} each, {1} people', blanks: [{ answer: 6, label: 'per person' }, { answer: 1029, label: 'after three rounds' }],
          hint: 'The 3 starters grow to 3(1 + ' + X + ') and then 3(1 + ' + X + ')².', solution: ['3(1 + ' + X + ')² = 147, so (1 + ' + X + ')² = 49 and ' + X + ' = 6.', 'After three rounds: 3 × 7³ = <b>1029</b> people.'] },
        { id: '1b', level: 2, type: 'blanks', prompt: 'At the end of the year, each member of the Art Club sends one handmade card to every other member. 90 cards are sent altogether. How many members does the club have?', template: '{0} members', blanks: [{ answer: 10 }],
          hint: 'Each of the ' + N + ' members sends ' + N + ' − 1 cards.', solution: [N + '(' + N + ' − 1) = 90, so ' + N + '² − ' + N + ' − 90 = 0.', '(' + N + ' − 10)(' + N + ' + 9) = 0, so <b>10 members</b>. (Cards go both ways, so we do not halve, as we would for handshakes.)'] },
      ],
    },
    {
      title: 'Steady growth and decline', icon: '📈', idea: 'a(1 ± r)² = b',
      master: {
        prompt: 'The school\'s recycling drive collected 500 kg of paper in 2024 and 720 kg in 2026. The amount grew by the same percentage each year. Find that yearly growth rate.',
        try: { ask: 'Have a go first. Guess a percentage and grow 500 kg twice.', template: '{0}%', blanks: [{ answer: 20 }],
          nudge: v => { const r = num(v[0]); if (!(r > 0)) return 'Try a percentage, such as 10.'; const a = 500 * (1 + r / 100), b = a * (1 + r / 100); return `Growing by ${r}% a year: 500 → ${r2(a)} → ${r2(b)} kg. ` + (b < 720 ? 'Not enough: try a <b>higher</b> rate.' : b > 720 ? 'Too much: try a <b>lower</b> rate.' : 'That works.'); } },
        steps: [
          { why: 'Let the yearly rate be ' + X + ' (as a decimal). Each year multiplies the amount by 1 + ' + X + '.', text: '2025: 500(1 + ' + X + '). 2026: 500(1 + ' + X + ')².' },
          { why: 'Set up the equation and take square roots.', text: '500(1 + ' + X + ')² = 720, so (1 + ' + X + ')² = 1.44 and 1 + ' + X + ' = ±1.2.' },
          { why: 'A growth rate here must be positive.', text: X + ' = 0.2 (not −2.2). The growth rate is <b>20%</b> a year.' },
        ],
        tip: 'Start amount <i>a</i>, steady rate ' + X + ', end amount <i>b</i> after <i>n</i> steps: <i>a</i>(1 + ' + X + ')<sup><i>n</i></sup> = <i>b</i> for growth, <i>a</i>(1 − ' + X + ')<sup><i>n</i></sup> = <i>b</i> for decline. Two 20% rises are not a 40% rise: 1.2² = 1.44.',
      },
      explorer: {
        title: 'Try a growth rate',
        intro: 'Slide the yearly growth rate and watch the 2026 amount.',
        slider: { min: 0, max: 40, step: 1, value: 10, label: 'Growth rate', unit: '%' },
        view: r => {
          const v = [500, 500 * (1 + r / 100), 500 * (1 + r / 100) ** 2].map(r2);
          return {
            svg: rounds(v, { max: 1100, color: '#3dbb6b', names: ['2024', '2025', '2026'], label: `Paper collected each year with ${r}% growth` }),
            readout: `500 × ${r2(1 + r / 100)} × ${r2(1 + r / 100)} = <b>${v[2]} kg</b> in 2026.`,
            note: r === 20 ? '20% a year gives exactly 720 kg. Notice that the second rise (+120 kg) is bigger than the first (+100 kg).' : r === 22 ? 'Two rises of 22% overshoot 720 kg: you cannot just halve the 44% total rise.' : '',
          };
        },
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'A phone model cost $1250 when it was launched. After two price cuts of the same percentage, it costs $800. What was each cut?', template: '{0}%', blanks: [{ answer: 20 }],
          hint: '1250(1 − ' + X + ')² = 800.', solution: ['(1 − ' + X + ')² = 0.64, so 1 − ' + X + ' = 0.8.', X + ' = 0.2: each cut was <b>20%</b>.'] },
        { id: '2b', level: 3, type: 'blanks', prompt: 'The school library lent 200 e-books in July. The number grew by the same percentage each month, and July, August and September together came to 662 e-books. Find the monthly growth rate.', template: '{0}%', blanks: [{ answer: 10 }],
          hint: 'Let <i>y</i> = 1 + ' + X + '. Then 200 + 200<i>y</i> + 200<i>y</i>² = 662.', solution: ['<i>y</i>² + <i>y</i> + 1 = 3.31, so <i>y</i>² + <i>y</i> − 2.31 = 0.', '(<i>y</i> − 1.1)(<i>y</i> + 2.1) = 0, so <i>y</i> = 1.1.', 'The growth rate is <b>10%</b>. (Check: 200 + 220 + 242 = 662 ✓)'] },
      ],
    },
    {
      title: 'Areas: borders and paths', icon: '🟩', idea: 'Slide the paths to the edge',
      master: {
        prompt: 'A school garden is a rectangle 32 m long and 20 m wide. Two straight paths of the same width cross it, one parallel to each side. The planted area left over is 540 m². How wide are the paths?',
        art: () => garden(32, 20, 2),
        try: { ask: 'Have a go first. Hint from Leo: imagine sliding the paths to the edges of the garden.', template: '{0} m', blanks: [{ answer: 2 }],
          nudge: v => { const w = num(v[0]); if (!(w > 0 && w < 20)) return 'Try a width between 0 and 20 m, such as 1.'; const a = (32 - w) * (20 - w); return `With paths ${w} m wide the planted area is (32 − ${w})(20 − ${w}) = ${r2(a)} m². ` + (a > 540 ? 'Too much planted: make the paths <b>wider</b>.' : a < 540 ? 'Too little: make the paths <b>narrower</b>.' : 'That works.'); } },
        steps: [
          { why: 'Slide the paths to two edges. The planted parts join into one rectangle, and the area does not change.', text: 'Planted rectangle: (32 − ' + X + ') m by (20 − ' + X + ') m.', art: () => geo({ P: { A: [0, 20], B: [0, 0], C: [32, 0], D: [32, 20], E: [30, 20], F: [30, 0], G: [0, 18], H: [32, 18], I: [30, 18] }, fills: [['ABCD', '#e8dcc4'], ['BFIG', '#d7f5df']], segs: 'AB BC CD DA EF GH', hide: 'ABCDEFGHI', lens: [['BF', '32 − x', -16], ['BG', '20 − x', 26]], scale: 7, pad: 54, maxw: 320, label: 'The paths slid to the top and right edges; the planted part is one rectangle' }) },
          { why: 'Write the equation.', text: '(32 − ' + X + ')(20 − ' + X + ') = 540, so ' + X + '² − 52' + X + ' + 100 = 0.' },
          { why: 'Solve and keep the sensible root.', text: '(' + X + ' − 2)(' + X + ' − 50) = 0. A 50 m path is wider than the garden, so the paths are <b>2 m</b> wide.' },
        ],
        tip: 'Moving the paths (or cutting and joining the planted parts) turns an awkward shape into one rectangle. Always reject roots that do not fit: a path cannot be wider than the garden.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'A 60 cm by 40 cm poster for the Racial Harmony Day board gets a coloured border of the same width all round. The poster with its border covers 3500 cm². How wide is the border?', template: '{0} cm', blanks: [{ answer: 5 }],
          hint: 'The outside measures (60 + 2' + X + ') cm by (40 + 2' + X + ') cm.', solution: ['(60 + 2' + X + ')(40 + 2' + X + ') = 3500 → 4' + X + '² + 200' + X + ' − 1100 = 0 → ' + X + '² + 50' + X + ' − 275 = 0.', '(' + X + ' − 5)(' + X + ' + 55) = 0, so the border is <b>5 cm</b> wide.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'The Nature Club fences a rectangular herb patch against a garden wall 8 m long, using the wall as one side. They have 16 m of fencing for the other three sides, and leave a 1 m gap for a gate in the side opposite the wall. The patch has an area of 30 m². How long is the side opposite the wall?', template: '{0} m', blanks: [{ answer: 5 }],
          art: () => geo({ P: { A: [0, 6], B: [0, 0], C: [5, 0], D: [5, 6], E: [2, 0], F: [3, 0] }, segs: 'AB BE FC CD', hide: 'EF', lab: { A: 'nw', D: 'ne' }, extra: px => { const a = px([-0.6, 6]), b = px([5.6, 6]); return `<rect x="${a[0]}" y="${a[1] - 12}" width="${b[0] - a[0]}" height="12" fill="#c9cfd9"/>` + T((a[0] + b[0]) / 2, a[1] - 18, 'wall (8 m long)', { size: 13 }) + T(px([2.5, 0])[0], px([2.5, 0])[1] + 18, 'gate 1 m', { size: 12, fill: '#d6453a' }); }, scale: 30, maxw: 260, label: 'A fenced patch against a wall, with a 1 m gate in the side opposite the wall' }),
          hint: 'Let the two sides that touch the wall be ' + X + ' m each. The side opposite the wall is (17 − 2' + X + ') m, because the gate is not fencing.', solution: ['Fencing: 2' + X + ' + (side opposite − 1) = 16, so the side opposite is 17 − 2' + X + '.', X + '(17 − 2' + X + ') = 30 → 2' + X + '² − 17' + X + ' + 30 = 0 → (2' + X + ' − 5)(' + X + ' − 6) = 0.', X + ' = 6 gives 5 m; ' + X + ' = 2.5 gives 12 m, longer than the 8 m wall ✗.', 'The side opposite the wall is <b>5 m</b>.'] },
      ],
    },
    {
      title: 'Price and profit', icon: '🏷️', idea: '(profit per item) × (number sold)',
      master: {
        prompt: 'The Enterprise Club makes keychains at $2 each and sells them at the school carnival. At $5 each they expect to sell 60. Every $0.50 rise in price means 5 fewer sales. The club wants a profit of $200 and, to be fair to younger pupils, the lower of the possible prices. What price should they charge?',
        try: { ask: 'Have a go first. Try a price, work out how many sell and the profit.', template: '${0}', blanks: [{ answer: 6 }],
          nudge: v => { const p = num(v[0]); if (!(p >= 5 && p <= 11)) return 'Try a price from $5 to $11, in steps of $0.50.'; const n = 60 - 10 * (p - 5), pr = (p - 2) * n; return `At ${money(p)}: ${r2(n)} sold, profit (${money(p)} − $2) × ${r2(n)} = ${money(pr)}. ` + (pr === 200 ? (p > 6 ? 'That gives $200, but is there a <b>lower</b> price that also does?' : 'That works.') : pr < 200 ? 'Not enough profit.' : 'More than $200: a lower price may still reach $200.'); } },
        steps: [
          { why: 'Let the price be $' + X + '. Each $1 rise loses 10 sales.', text: 'Number sold: 60 − 10(' + X + ' − 5) = 110 − 10' + X + '. Profit on each: ' + X + ' − 2.' },
          { why: 'Profit = profit on each × number sold.', text: '(' + X + ' − 2)(110 − 10' + X + ') = 200 → −10' + X + '² + 130' + X + ' − 420 = 0 → ' + X + '² − 13' + X + ' + 42 = 0.' },
          { why: 'Both roots are possible prices; the club chose the lower.', text: '(' + X + ' − 6)(' + X + ' − 7) = 0. <b>$6</b> (sell 50 keychains; $7 would sell only 40).' },
        ],
        tip: 'Profit problems: (selling price − cost) × number sold = total profit. Write the number sold in terms of the price change. Read the last sentence carefully: it tells you which root to keep.',
      },
      practice: [
        { id: '4a', level: 2, type: 'blanks', prompt: 'At the Founders\' Day fair, a drinks stall makes $1.50 profit on each cup and sells 120 cups. Each $0.10 cut in price sells 20 more cups. The stall wants a profit of $216 and wants to sell as many cups as possible, to finish its stock. By how much should it cut the price?', template: '${0}', blanks: [{ answer: 0.6 }],
          hint: 'With ' + N + ' cuts of $0.10: (1.5 − 0.1' + N + ')(120 + 20' + N + ') = 216.', solution: ['Multiply out: (15 − ' + N + ')(6 + ' + N + ') = 108 → ' + N + '² − 9' + N + ' + 18 = 0 → ' + N + ' = 3 or 6.', 'More cups means more cuts: ' + N + ' = 6, a cut of <b>$0.60</b> (240 cups at $0.90 profit each = $216 ✓).'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'In a CCA futsal league, every team plays every other team once. There are 28 matches in all. How many teams are there?', template: '{0} teams', blanks: [{ answer: 8 }],
      hint: N + '(' + N + ' − 1) ÷ 2 = 28.', solution: [N + '² − ' + N + ' − 56 = 0, so (' + N + ' − 8)(' + N + ' + 7) = 0: <b>8 teams</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Two consecutive positive even numbers multiply to 168. Find the smaller one.', template: '{0}', blanks: [{ answer: 12 }],
      hint: X + '(' + X + ' + 2) = 168.', solution: [X + '² + 2' + X + ' − 168 = 0, so (' + X + ' − 12)(' + X + ' + 14) = 0.', 'Positive: <b>12</b> (and 14).'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'In rectangle ABCD, AB = 6 cm and BC = 12 cm. Point P starts at A and moves towards B at 1 cm/s. At the same time, point Q starts at B and moves towards C at 2 cm/s. After how many seconds is the area of triangle PBQ 8 cm²? Give every answer.', template: '{0} s', blanks: [{ kind: 'set', answer: [2, 4] }],
      art: () => geo({ P: { A: [0, 6], B: [0, 0], C: [12, 0], D: [12, 6], P: [0, 4], Q: [4, 0] }, segs: 'AB BC CD DA PQ', dash: '', fills: [['PBQ', 'b']], lab: { P: 'w', Q: 'ne' }, lens: [['BC', '12 cm', -16], ['BA', '6 cm', 26]], scale: 20, pad: 44, maxw: 320, label: 'Rectangle ABCD with P on AB and Q on BC; triangle PBQ shaded' }),
      hint: 'After <i>t</i> seconds, PB = 6 − <i>t</i> and BQ = 2<i>t</i>.', solution: ['Area = [[f:1/2]](6 − <i>t</i>)(2<i>t</i>) = 8, so <i>t</i>² − 6<i>t</i> + 8 = 0.', '(<i>t</i> − 2)(<i>t</i> − 4) = 0. Both fit (P is still on AB until 6 s, Q on BC until 6 s): <b>2 s or 4 s</b>.'] },
    { id: 'w1', level: 2, think: 'check', type: 'mcq', prompt: 'A phone screen is ' + X + ' cm wide and (' + X + ' + 7) cm long, and its diagonal is 13 cm. Chloe solves ' + X + '² + (' + X + ' + 7)² = 169 and writes: "The width is 5 cm or −12 cm." What should the answer be?', options: ['5 cm or −12 cm, as she wrote.', '5 cm only: a width cannot be negative.', '12 cm only: take the bigger size.', 'There is no answer, because one root is negative.'], answer: 1,
      hint: 'Both roots solve the equation. Do both fit the phone?', solution: ['The equation gives ' + X + '² + 7' + X + ' − 60 = 0, so ' + X + ' = 5 or −12.', 'A width must be positive, so <b>5 cm only</b> (the screen is 5 cm by 12 cm). The equation is right; the last step is to check each root against the real situation.'] },
    { id: 'w2', level: 2, think: 'data', type: 'blanks', prompt: 'The Enterprise Club recorded its sales of a $2-cost tote bag at three trial prices:' + table(['Price', '$3', '$4', '$5'], [['Bags sold', '200', '180', '160']]) + 'The pattern continues in the same way. At which prices would the profit be $480? Give both.', template: '${0}', blanks: [{ kind: 'set', answer: [5, 10] }],
      hint: 'Each $1 rise sells 20 fewer, so bags sold = 260 − 20' + X + ' at a price of $' + X + '.', solution: ['Bags sold = 260 − 20' + X + '. Profit (' + X + ' − 2)(260 − 20' + X + ') = 480.', '−20' + X + '² + 300' + X + ' − 520 = 480 → ' + X + '² − 15' + X + ' + 50 = 0 → (' + X + ' − 5)(' + X + ' − 10) = 0.', 'Prices <b>$5 and $10</b> (160 or 60 bags). Reading the trend from the table is the key step.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'During a fitness challenge, Wei Ming\'s average daily step count rose from 5000 in week 1 to 7200 in week 3, growing by the same percentage each week. Find the weekly growth rate.', template: '{0}%', blanks: [{ answer: 20 }],
      hint: '5000(1 + ' + X + ')² = 7200.', solution: ['(1 + ' + X + ')² = 1.44, so 1 + ' + X + ' = 1.2 and the rate is <b>20%</b>.'] },
    { id: 'e', level: 3, exam: true, type: 'blanks', prompt: 'A 20 cm by 12 cm card has an equal square cut from each corner, and the sides are folded up to make an open box. The base of the box has an area of 128 cm². Find the side of each square cut out.', template: '{0} cm', blanks: [{ answer: 2 }],
      art: () => geo({ P: { A: [0, 12], B: [0, 0], C: [20, 0], D: [20, 12] }, segs: 'AB BC CD DA', hide: 'ABCD', extra: px => [[0, 0], [18, 0], [0, 10], [18, 10]].map(([x, y]) => { const a = px([x, y + 2]), b = px([x + 2, y]); return `<rect x="${a[0]}" y="${a[1]}" width="${b[0] - a[0]}" height="${b[1] - a[1]}" fill="#ffd6d1" stroke="#d6453a" stroke-width="2" stroke-dasharray="5 4"/>`; }).join('') + `<rect x="${px([2, 10])[0]}" y="${px([2, 10])[1]}" width="${px([18, 2])[0] - px([2, 10])[0]}" height="${px([18, 2])[1] - px([2, 10])[1]}" fill="none" stroke="#7b61ff" stroke-width="2" stroke-dasharray="6 5"/>`, lens: [['BC', '20 cm', -16], ['BA', '12 cm', 28]], scale: 12, pad: 46, maxw: 320, label: 'A 20 cm by 12 cm card with equal squares cut from the corners; dashed lines are the folds' }),
      hint: 'The base is (20 − 2' + X + ') cm by (12 − 2' + X + ') cm.', solution: ['(20 − 2' + X + ')(12 − 2' + X + ') = 128 → 4' + X + '² − 64' + X + ' + 112 = 0 → ' + X + '² − 16' + X + ' + 28 = 0.', '(' + X + ' − 2)(' + X + ' − 14) = 0. A 14 cm square is too big for a 12 cm card, so <b>2 cm</b>. (Check: the base is 16 cm by 8 cm = 128 cm² ✓)'] },
    { id: 'f', level: 3, exam: true, type: 'blanks', prompt: 'A bubble tea kiosk near a secondary school sells 300 cups a day at $4, making $1.50 profit on each cup. A survey suggests that every $0.10 the price is <b>lowered</b> sells 30 more cups a day. The owner wants a profit of $468 a day and, to attract students, the lower of the possible prices. What price should she charge?', template: '${0}', blanks: [{ answer: 3.7 }],
      hint: 'With ' + N + ' cuts of $0.10: (1.5 − 0.1' + N + ')(300 + 30' + N + ') = 468.', solution: ['Expand: 450 + 15' + N + ' − 3' + N + '² = 468, so 3' + N + '² − 15' + N + ' + 18 = 0 and ' + N + '² − 5' + N + ' + 6 = 0.', '(' + N + ' − 2)(' + N + ' − 3) = 0: 2 cuts ($3.80) or 3 cuts ($3.70).', 'The lower price is <b>$3.70</b> (390 cups at $1.20 profit = $468 ✓).'] },
  ],
  adult: '<b>Syllabus link.</b> MOE O-level Mathematics, Sec 3: solving quadratic equations by factorisation, the formula and completing the square, and formulating quadratic equations to solve problems in real-world contexts. The Type 2 rate problems also prepare pupils for compound interest and growth (Sec 3–4).<br><b>Common mistakes.</b> Treating two 20% rises as a 40% rise; confusing (1 + <i>x</i>)² (everyone keeps spreading) with 1 + <i>x</i> + <i>x</i>² (only the newest branch out); halving the card count as if it were handshakes; keeping a root that does not fit (a negative width, a path wider than the garden, a side longer than the wall).<br><b>Tip.</b> Make "check the roots against the story" the last line of every solution; the question usually says which root to keep ("the lower price", "as many cups as possible"). <b>21st Century Competencies.</b> Pupils reject an impossible root in a real context (critical thinking), read a trend from a sales record to build the equation (information skills), and the opening story shows checking a source before forwarding (civic literacy and integrity).',
};

export default { s3t03 };
