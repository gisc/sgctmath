// S3 Chapter 2 · Quadratic Functions — topic 7 (quadratic functions in real life). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { plane, geo, T } from './draw.js';

const X = '<i>x</i>', N = '<i>n</i>';
const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;
const money = v => '$' + (Math.round(v * 100) / 100).toFixed(2);
const rev = p => p * (120 - 20 * (p - 3));

const s3t07 = {
  id: 's3t07',
  title: 'Quadratic Functions in Real Life',
  intro: 'Fences, prices, arches and the flight of a ball all follow quadratic rules. Write the rule, find the vertex, and you know the biggest area, the best price, the highest point or where the ball will land.',
  skills: ['Biggest area with a fixed fence', 'Best price', 'Arches and tunnels', 'Paths of balls'],
  hook: {
    kicker: 'Start here',
    title: 'What should a movie ticket cost?',
    story: 'Class 3-2 is screening a movie in the school hall to raise money for a children\'s home. From a quick class survey, Chloe estimates that at <b>$3</b> a ticket, <b>120</b> schoolmates will come, and every <b>$1</b> more means <b>20</b> fewer people.',
    talk: [
      { who: 'arjun', mood: 'happy', text: 'Charge more, get more money. Make it $8!' },
      { who: 'aisyah', mood: 'think', text: 'At $8 only 20 people come. That\'s only $160.' },
      { who: 'chloe', mood: 'think', text: 'So somewhere in between is best. Let\'s test some prices.' },
    ],
    try: { ask: 'Try whole-dollar prices. What is the most money the class can collect with a whole-dollar price?', template: '${0}', blanks: [{ answer: 400 }],
      nudge: v => { const s = num(v[0]); if (!isFinite(s)) return 'Type an amount of money, such as 360.'; return 'Whole-dollar prices give: $3 → $360, $4 → $400, $5 → $400, $6 → $360, $7 → $280. ' + (s === 400 ? '' : 'Which is the biggest?'); } },
    explorer: {
      title: 'Set the price',
      intro: 'Slide the ticket price $<i>p</i>. The curve shows the money collected at each price.',
      slider: { min: 3, max: 9, step: 0.5, value: 6, label: 'Ticket price ($)', unit: '' },
      view: p => {
        const t = 120 - 20 * (p - 3), m = rev(p);
        return {
          svg: plane({ x0: -1.2, x1: 10.6, y0: -30, y1: 470, sx: 40, sy: 0.55, xt: 1, yt: 100, xName: 'p', yName: '$', curves: [{ f: rev, from: 3, to: 9, color: '#4b4fc9' }], pts: [{ x: p, y: m, color: '#ff6b5b', label: '$' + r2(m), d: p > 6 ? 'w' : 'e' }], grid: false, drag: { min: 3, max: 9 }, maxw: 440, label: 'Money collected against ticket price' }),
          readout: `${money(p)} × ${t} people = <b>${money(m)}</b>`,
          note: p === 4.5 ? 'The top of the curve: halfway between $4 and $5, which tie at $400.' : p === 9 ? 'Nobody comes at $9.' : '',
        };
      },
    },
    build: {
      head: 'Now write the rule',
      intro: 'Let the price be $(3 + ' + N + '). Then 120 − 20' + N + ' people come. Expand the money collected, (3 + ' + N + ')(120 − 20' + N + ').',
      rows: [{ label: 'Money = ', answer: '360+60n-20n^2', show: '360 + 60n − 20n²' }],
      after: '−20' + N + '² + 60' + N + ' + 360 = −20(' + N + ' − 1.5)² + 405. The vertex is at ' + N + ' = 1.5: a price of <b>$4.50</b> collects <b>$405</b>. That is why $4 and $5 tied: they are equally far from the top.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'At the best price of $4.50, how many schoolmates are expected to come?', template: '{0} people', blanks: [{ answer: 90 }],
      hint: '$4.50 is $1.50 more than $3.', solution: ['120 − 20 × 1.5 = <b>90</b> people, paying $4.50 each: $405.'] },
    wrap: [
      { who: 'aisyah', mood: 'think', text: '$4 brings in only $5 less but lets 10 more people watch. For a charity screening I\'d pick $4.' },
      { who: 'chloe', mood: 'happy', text: 'Agreed. I\'ll show the class both numbers and we vote.' },
      { who: 'leo', mood: 'teach', text: 'The maths found the top; the class chose with their values. <b>Type 2</b> adds costs to the price problem.' },
    ],
  },
  types: [
    {
      title: 'Biggest area with a fixed fence', icon: '🌱', idea: 'Area as a quadratic',
      master: {
        prompt: 'The Green Club has 36 m of fencing for a rectangular vegetable plot against the school wall. The fence forms the other three sides and one divider down the middle, as shown. Find the width ' + X + ' that gives the biggest area, and that area.',
        art: () => geo({ P: { A: [0, 3.2], B: [6, 3.2], C: [6, 0], D: [0, 0], E: [3, 3.2], F: [3, 0] }, segs: 'AD DC CB EF', hide: 'ABCDEF', lens: [['DA', 'x m', 22], ['FE', 'x m', 22], ['CB', 'x m', -22], ['DC', '(36 − 3x) m', -16]], extra: px => { const a = px([-0.5, 3.2]), b = px([6.5, 3.2]); return `<rect x="${a[0]}" y="${a[1] - 12}" width="${b[0] - a[0]}" height="12" fill="#c9cfd9"/>` + T((a[0] + b[0]) / 2, a[1] - 18, 'school wall', { size: 13 }); }, scale: 34, pad: 48, maxw: 320, label: 'A rectangular plot against a wall with a divider; three widths x and one length' }),
        try: { ask: 'Have a go first. Try some widths.', template: X + ' = {0} m, area {1} m²', blanks: [{ answer: 6, label: 'width' }, { answer: 108, label: 'area' }],
          nudge: v => { const x = num(v[0]); if (!(x > 0 && x < 12)) return 'The width must be between 0 and 12 m (3 widths use at most 36 m).'; return `With x = ${r2(x)}: length 36 − 3 × ${r2(x)} = ${r2(36 - 3 * x)} m, area ${r2(x * (36 - 3 * x))} m². Can you do better?`; } },
        steps: [
          { why: 'Three widths use 3' + X + ' m, so the length is 36 − 3' + X + '.', text: 'Area <i>A</i> = ' + X + '(36 − 3' + X + ') = −3' + X + '² + 36' + X + ', for 0 &lt; ' + X + ' &lt; 12.' },
          { why: 'Complete the square.', text: '<i>A</i> = −3(' + X + '² − 12' + X + ') = −3(' + X + ' − 6)² + 108.' },
          { why: 'The vertex gives the biggest area.', text: '<b>' + X + ' = 6 m</b>, length 18 m, area <b>108 m²</b>.' },
        ],
        tip: 'Write the area in terms of one length, using the total fencing. The roots (here 0 and 12) are the "no area" cases; the best width is exactly halfway between them.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'With 60 m of fencing, Wei Ming\'s scout troop fences a rectangular campsite in an open field (no wall), with one divider parallel to the width. Find the biggest total area.', template: '{0} m²', blanks: [{ answer: 150 }],
          hint: 'Three widths ' + X + ' and two lengths: 3' + X + ' + 2<i>L</i> = 60.', solution: ['<i>L</i> = (60 − 3' + X + ')/2, so <i>A</i> = ' + X + '(60 − 3' + X + ')/2 = −1.5' + X + '² + 30' + X + '.', 'Roots 0 and 20, so the best width is ' + X + ' = 10: <i>A</i> = 10 × 15 = <b>150 m²</b>.'] },
        { id: '1b', level: 3, type: 'blanks', prompt: 'In the Green Club problem (36 m of fencing, three widths and one length), the school wall is only <b>10 m</b> long, so the length cannot be more than 10 m. Find the biggest area now, to 1 decimal place.', template: '{0} m²', blanks: [{ answer: 86.7 }],
          hint: '36 − 3' + X + ' ≤ 10 means ' + X + ' ≥ [[f:26/3]]. Is the vertex ' + X + ' = 6 still allowed?', solution: ['We need ' + X + ' ≥ [[f:26/3]] ≈ 8.67, but the vertex is at ' + X + ' = 6, outside this range.', 'For ' + X + ' &gt; 6 the area falls, so take the smallest allowed width: ' + X + ' = [[f:26/3]], length 10.', '<i>A</i> = [[f:26/3]] × 10 = [[f:260/3]] ≈ <b>86.7 m²</b>.'] },
      ],
    },
    {
      title: 'Best price', icon: '🏷️', idea: 'Profit as a quadratic',
      master: {
        prompt: 'The Enterprise Club makes stickers for the school fair at a cost of $2 each. At $4 each they expect to sell 300. Every $0.50 increase in price means 30 fewer sales. What price gives the biggest profit, and what is that profit?',
        try: { ask: 'Have a go first.', template: 'Price ${0}, profit ${1}', blanks: [{ answer: 5.5, label: 'price' }, { answer: 735, label: 'profit' }], hint: 'Let the price go up by ' + N + ' steps of $0.50. Profit = (profit per sticker) × (number sold).' },
        steps: [
          { why: 'After ' + N + ' increases: price 4 + 0.5' + N + ', profit per sticker 2 + 0.5' + N + ', sales 300 − 30' + N + '.', text: 'Profit <i>P</i> = (2 + 0.5' + N + ')(300 − 30' + N + ') = −15' + N + '² + 90' + N + ' + 600.' },
          { why: 'The roots are ' + N + ' = −4 and ' + N + ' = 10; the vertex is halfway.', text: N + ' = 3: <i>P</i> = 3.5 × 210 = 735.' },
          { why: 'Answer in the question\'s terms.', text: 'Price $4 + $1.50 = <b>$5.50</b>, profit <b>$735</b>.' },
        ],
        tip: 'Use profit (price − cost), not money collected. Choose the variable as the number of price steps, so the sales formula is simple. Then answer with a price, not with ' + N + '.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'Same stickers (cost $2, 300 sold at $4), but now every $0.50 increase means <b>50</b> fewer sales. Find the best price and the biggest profit.', template: 'Price ${0}, profit ${1}', blanks: [{ answer: 4.5, label: 'price' }, { answer: 625, label: 'profit' }],
          hint: '<i>P</i> = (2 + 0.5' + N + ')(300 − 50' + N + ').', solution: ['<i>P</i> = −25' + N + '² + 50' + N + ' + 600, with roots −4 and 6, so ' + N + ' = 1.', 'Price <b>$4.50</b>, profit 2.5 × 250 = <b>$625</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'The Robotics Club sells LED badges that cost $3 each to make. At $8 they sell 40 badges. Every $1 <b>decrease</b> in price sells 10 more. Find the best price and the biggest profit.', template: 'Price ${0}, profit ${1}', blanks: [{ answer: 7.5, label: 'price' }, { answer: 202.5, label: 'profit' }],
          hint: 'After a decrease of $' + N + ': profit per badge 5 − ' + N + ', sales 40 + 10' + N + '.', solution: ['<i>P</i> = (5 − ' + N + ')(40 + 10' + N + '), roots ' + N + ' = 5 and ' + N + ' = −4, vertex ' + N + ' = 0.5.', 'Price <b>$7.50</b>, profit 4.5 × 45 = <b>$202.50</b>.'] },
      ],
    },
    {
      title: 'Arches and tunnels', icon: '🌉', idea: 'Put axes in a smart place',
      master: {
        prompt: 'The entrance to the school\'s new garden is a parabolic arch 8 m wide at the ground and 6 m high in the middle. How high is the arch 2 m from the middle?',
        art: () => plane({ x0: -6.2, x1: 6.2, y0: -0.8, y1: 7.2, s: 26, xt: 1, yt: 1, curves: [{ f: x => 6 - 0.375 * x * x, from: -4, to: 4, color: '#4b4fc9' }], segs: [[2, 0, 2, 4.5, { color: '#ff6b5b', dash: true }]], pts: [{ x: -4, y: 0, label: '(−4, 0)', d: 'nw' }, { x: 4, y: 0, label: '(4, 0)', d: 'ne' }, { x: 0, y: 6, label: '(0, 6)', d: 'ne' }, { x: 2, y: 4.5, label: '?', d: 'e', color: '#ff6b5b' }], maxw: 300, label: 'A parabolic arch with feet at (−4, 0) and (4, 0) and top at (0, 6)' }),
        try: { ask: 'Have a go first.', template: '{0} m', blanks: [{ answer: 4.5 }], hint: 'Put the origin at the middle of the ground. Then the arch is <i>y</i> = <i>ax</i>² + 6.' },
        steps: [
          { why: 'With the origin in the middle, the top is (0, 6) and the feet are (±4, 0).', text: '<i>y</i> = <i>ax</i>² + 6. Through (4, 0): 16<i>a</i> + 6 = 0, <i>a</i> = −[[f:3/8]].' },
          { why: 'Substitute ' + X + ' = 2.', text: '<i>y</i> = −[[f:3/8]] × 4 + 6 = <b>4.5 m</b>.' },
        ],
        tip: 'Choose axes that make the equation simple: origin under the top for a symmetric arch, or at one foot if you prefer the form <i>y</i> = <i>ax</i>(<i>x</i> − <i>w</i>).',
      },
      practice: [
        { id: '3a', level: 1, type: 'mcq', prompt: 'For Founders\' Day, a float 3 m wide and 4.2 m tall must pass through the arch (8 m wide, 6 m high), keeping to the middle. Can it pass?', options: ['Yes, with about 0.96 m to spare at its edges', 'No, its edges hit the arch', 'Yes, but only if it is 4 m wide', 'There is not enough information'], answer: 0,
          hint: 'The edges are 1.5 m from the middle. How high is the arch there?', solution: ['<i>y</i> = 6 − [[f:3/8]] × 1.5² ≈ 5.16 m &gt; 4.2 m.', '<b>Yes</b>, with about 5.16 − 4.2 ≈ 0.96 m to spare.'] },
        { id: '3b', level: 2, type: 'blanks', prompt: 'Two lanterns hang from the arch, both 4.5 m above the ground. How far apart are they?', template: '{0} m', blanks: [{ answer: 4 }],
          hint: 'Solve 6 − [[f:3/8]]' + X + '² = 4.5.', solution: [X + '² = 4, ' + X + ' = ±2. They are <b>4 m</b> apart.'] },
        { id: '3c', level: 2, type: 'blanks', prompt: 'A tunnel at the bird park has a parabolic cross-section 10 m wide and 5 m high. A lorry 4 m wide drives through the middle. What is the greatest height it can have?', template: '{0} m', blanks: [{ answer: 4.2 }],
          hint: '<i>y</i> = 5 − <i>a</i>' + X + '² through (5, 0). The lorry\'s edges are at ' + X + ' = ±2.', solution: ['25<i>a</i> = 5, <i>a</i> = 0.2: <i>y</i> = 5 − 0.2' + X + '².', 'At ' + X + ' = 2: 5 − 0.8 = <b>4.2 m</b>.'] },
      ],
    },
    {
      title: 'Paths of balls', icon: '🏀', idea: 'Vertex form from the top',
      master: {
        prompt: 'Arjun shoots a basketball from 2 m above the ground. The ball reaches its highest point, 3.25 m, when it is 2.5 m in front of him (horizontally). The ring is 3.05 m high. How far in front of the ring (horizontally) must he stand so that the ball drops through the ring on the way down?',
        art: () => plane({ x0: -0.5, x1: 5.2, y0: -0.3, y1: 4, sx: 60, sy: 55, xt: 1, yt: 1, xName: 'x', yName: 'y', curves: [{ f: x => -0.2 * x * x + x + 2, from: 0, to: 4.6, color: '#f2a516' }], lines: [{ y: 3.05, color: '#ff6b5b', text: 'ring 3.05 m' }], pts: [{ x: 0, y: 2, label: '(0, 2)', d: 'e' }, { x: 2.5, y: 3.25, label: '(2.5, 3.25)', d: 'n' }], maxw: 340, label: 'The path of a basketball released at (0, 2) with its top at (2.5, 3.25)' }),
        try: { ask: 'Have a go first.', template: '{0} m', blanks: [{ answer: 3.5 }], hint: 'Start from the top: <i>y</i> = <i>a</i>(' + X + ' − 2.5)² + 3.25. Use the release point to find <i>a</i>.' },
        steps: [
          { why: 'Vertex form from the highest point, then the release point (0, 2).', text: '<i>y</i> = <i>a</i>(' + X + ' − 2.5)² + 3.25; 2 = 6.25<i>a</i> + 3.25, <i>a</i> = −0.2. So <i>y</i> = −0.2' + X + '² + ' + X + ' + 2.' },
          { why: 'Height of the ring.', text: '−0.2(' + X + ' − 2.5)² + 3.25 = 3.05 → (' + X + ' − 2.5)² = 1 → ' + X + ' = 1.5 or 3.5.' },
          { why: 'On the way down means after the top.', text: '<b>' + X + ' = 3.5 m</b>. (At 1.5 m the ball is still rising.)' },
        ],
        tip: 'Given the highest point, start from <i>y</i> = <i>a</i>(<i>x</i> − <i>p</i>)² + <i>q</i> and use one more point to find <i>a</i>. A height is usually reached twice: decide which one the story needs.',
      },
      practice: [
        { id: '4a', level: 1, type: 'blanks', prompt: 'With the same shot, <i>y</i> = −0.2' + X + '² + ' + X + ' + 2, how high is the ball 5 m in front of Arjun?', template: '{0} m', blanks: [{ answer: 2 }],
          hint: 'Substitute ' + X + ' = 5, or use symmetry about ' + X + ' = 2.5.', solution: ['−5 + 5 + 2 = <b>2 m</b>: the same height as at the release, as 5 is the mirror image of 0 in ' + X + ' = 2.5. Too low for the ring.'] },
        { id: '4b', level: 2, type: 'mcq', prompt: 'Which equations describe the same shot (released at (0, 2), highest point (2.5, 3.25))? Choose all that apply.', options: ['<i>y</i> = −0.2(' + X + ' − 2.5)² + 3.25', '<i>y</i> = −0.2' + X + '(' + X + ' − 5) + 2', '<i>y</i> = −0.2(' + X + ' + 2.5)² + 3.25', '<i>y</i> = 0.2' + X + '² − ' + X + ' + 2'], answer: [0, 1],
          hint: 'Expand each one and compare with −0.2' + X + '² + ' + X + ' + 2.', solution: ['−0.2(' + X + ' − 2.5)² + 3.25 and −0.2' + X + '(' + X + ' − 5) + 2 both expand to −0.2' + X + '² + ' + X + ' + 2 ✓', 'The third has its top at ' + X + ' = −2.5; the fourth opens upwards. <b>The first two</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Aisyah has 20 m of netting to fence three sides of a rectangular pen for the school\'s rescued tortoises, against a wall. Find the biggest area.', template: '{0} m²', blanks: [{ answer: 50 }],
      hint: 'Two widths ' + X + ' and one length 20 − 2' + X + '.', solution: ['<i>A</i> = ' + X + '(20 − 2' + X + '), roots 0 and 10, best ' + X + ' = 5.', '<i>A</i> = 5 × 10 = <b>50 m²</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'A water jet in the school pond follows <i>y</i> = −0.5' + X + '² + 2' + X + ' + 1, where ' + X + ' m is the distance from the nozzle and <i>y</i> m the height above the water. How high does the water go?', template: '{0} m', blanks: [{ answer: 3 }],
      hint: 'Complete the square.', solution: ['<i>y</i> = −0.5(' + X + ' − 2)² + 3. Highest <b>3 m</b>, 2 m from the nozzle.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Where does the water jet in (b) land in the pond? Give the exact distance from the nozzle.', template: '{0} m', blanks: [{ kind: 'exact', answer: '2+√6' }],
      hint: 'Solve −0.5(' + X + ' − 2)² + 3 = 0, and take the positive root.', solution: ['(' + X + ' − 2)² = 6, ' + X + ' = 2 ± √6.', 'The positive one: <b>2 + √6 ≈ 4.45 m</b>.'] },
    { id: 'w1', level: 2, think: 'world', type: 'mcq', prompt: 'In the opening story, $4.50 collects the most money for the charity screening ($405), but Aisyah prefers $4 ($400). Which are good reasons to choose $4? Choose all that apply.', options: ['10 more schoolmates get to watch, for only $5 less.', 'Whole-dollar prices make change easier at the door.', '$4 collects more money than $4.50.', 'The formula shows $4 is the vertex.'], answer: [0, 1],
      hint: 'The maths gives the top of the curve. Other things also matter in real life.', solution: ['$4: 100 people, $400. $4.50: 90 people, $405.', 'Reasons 1 and 2 are good; 3 and 4 are false. Mathematical models inform decisions, but people also weigh values and practicality.'] },
    { id: 'w2', level: 2, think: 'explain', type: 'mcq', prompt: 'Why is the best width in the Green Club problem, <i>A</i> = ' + X + '(36 − 3' + X + '), exactly halfway between ' + X + ' = 0 and ' + X + ' = 12?', options: ['The graph of <i>A</i> is a parabola, symmetric about its axis, and 0 and 12 are its roots, so the vertex is halfway between.', 'Because 36 ÷ 3 = 12 and 12 ÷ 2 = 6 is a rule for all fence problems.', 'Because a square always gives the biggest area.', 'It is a coincidence.'], answer: 0,
      hint: 'Where are the roots of a parabola, compared with the axis of symmetry?', solution: ['The roots of a parabola are mirror images in its axis, so the axis (and the vertex) is halfway between them. <b>The first explanation</b>.', 'The plot is not a square here: 6 m by 18 m.'] },
    { id: 'd', level: 2, exam: true, type: 'blanks', prompt: 'A water rocket\'s height after <i>t</i> s is <i>h</i> = 1 + 20<i>t</i> − 5<i>t</i>² metres. Find its greatest height, and for how long it is more than 16 m above the ground.', template: 'Greatest {0} m; above 16 m for {1} s', blanks: [{ answer: 21, label: 'greatest height' }, { answer: 2, label: 'time above 16 m' }],
      hint: 'Complete the square. Then solve 1 + 20<i>t</i> − 5<i>t</i>² &gt; 16.', solution: ['<i>h</i> = −5(<i>t</i> − 2)² + 21: greatest <b>21 m</b> at <i>t</i> = 2.', '−5(<i>t</i> − 2)² + 21 &gt; 16 → (<i>t</i> − 2)² &lt; 1 → 1 &lt; <i>t</i> &lt; 3: <b>2 s</b>.'] },
    { id: 'e', level: 3, exam: true, type: 'blanks', prompt: 'The school garden has a right-angled triangular corner with shorter sides 8 m and 6 m. A rectangular herb bed has two sides along the 8 m and 6 m sides and one corner on the long side. Find the biggest possible area of the bed.', template: '{0} m²', blanks: [{ answer: 12 }],
      art: plane({ x0: -0.6, x1: 9, y0: -0.6, y1: 7, s: 30, xt: 2, yt: 2, xName: '', yName: '', polys: [{ pts: [[0, 0], [8, 0], [0, 6]], fill: '#eef7ee' }, { pts: [[0, 0], [4, 0], [4, 3], [0, 3]], fill: '#cfe9cf' }], segs: [[8, 0, 0, 6, { color: '#3dbb6b' }]], pts: [{ x: 4, y: 3, label: '(x, y)', d: 'ne' }], maxw: 260, label: 'A rectangle inside a right-angled triangle with sides 8 m and 6 m' }),
      hint: 'If the bed is ' + X + ' m by <i>y</i> m, its corner lies on the long side, so [[f:x/8]] + [[f:y/6]] = 1.', solution: ['<i>y</i> = 6 − [[f:3/4]]' + X + ', so <i>A</i> = ' + X + '(6 − [[f:3/4]]' + X + ').', 'Roots 0 and 8, so ' + X + ' = 4, <i>y</i> = 3: <i>A</i> = <b>12 m²</b>, half the triangle\'s area.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics (Sec 3–4) uses quadratic functions in context and reads maximum and minimum points from graphs or by completing the square.<br><b>Common mistakes.</b> Using money collected instead of profit; answering with the number of price steps instead of the price; forgetting a domain limit (the 10 m wall in 1b, or "on the way down" in the basketball question); putting the origin in an awkward place for arches.<br><b>Tip.</b> The best value is halfway between the roots, which is often quicker than completing the square. <b>21st Century Competencies.</b> Pupils weigh a mathematical optimum against people and practicality (civic literacy, informed decisions) and explain why the vertex lies midway between the roots (communication). The opening story shows a class raising money for a children\'s home and deciding together (care, harmony).',
};

export default { s3t07 };
