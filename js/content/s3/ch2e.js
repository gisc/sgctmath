// S3 Chapter 2 · Investigation: are the traffic lights timed well? Original content, Singapore context.
import { plane, table } from './draw.js';

const Tt = '<i>t</i>';
const r1 = v => Math.round(v * 10) / 10;
const W = t => 0.1 * (90 - t) ** 2 + t * t / 15;

const s3E1 = {
  id: 's3E1',
  title: 'Investigation: Are the Traffic Lights Timed Well?',
  intro: 'On the way to school, Wei Ming and Aisyah wait at a junction where Jalan Bunga meets a quieter side road. Jalan Bunga seems to wait too long. For a Maths project they count cars from the overhead bridge (with a teacher, and with permission from the school) and ask: how should the 90 seconds of each traffic-light cycle be shared between the two roads?',
  skills: ['Sharing time fairly', 'Waiting time as an area', 'A quadratic to minimise', 'Time for people crossing'],
  practiceTitle: 'More to Explore',
  types: [
    {
      label: 'Task 1', title: 'Count the cars', icon: '🚗', idea: 'Share in proportion',
      master: {
        prompt: 'Over 10 minutes they count <b>120</b> cars arriving on Jalan Bunga and <b>80</b> on the side road. Each cycle lasts 90 s, and in this simple model one road has green while the other has red. If green time is shared in proportion to the traffic, how long is Jalan Bunga\'s green?',
        steps: [
          { why: 'Arrival rates.', text: 'Jalan Bunga: 12 cars a minute. Side road: 8 cars a minute.' },
          { why: 'Share 90 s in the ratio 12 : 8 = 3 : 2.', text: 'Jalan Bunga\'s green = 90 × [[f:3/5]] = <b>54 s</b>; side road 36 s.' },
        ],
        tip: 'Sharing in proportion feels fair, but is it the best choice? Task 3 tests it against a different goal: the least total waiting.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'At the evening peak they count 15 cars a minute on Jalan Bunga and 5 on the side road. Sharing the 90 s cycle in proportion, how long is Jalan Bunga\'s green?', template: '{0} s', blanks: [{ answer: 67.5 }],
          hint: 'Ratio 15 : 5 = 3 : 1.', solution: ['90 × [[f:3/4]] = <b>67.5 s</b>.'] },
      ],
    },
    {
      label: 'Task 2', title: 'Waiting as an area', icon: '⏳', idea: 'Triangle under a line',
      master: {
        prompt: 'During a red light lasting <i>r</i> seconds, cars arrive steadily at <i>a</i> cars per second and queue. Show that the total waiting time of all these cars is about [[f:1/2]]<i>ar</i>² car-seconds. (Ignore the time the queue takes to clear.)',
        steps: [
          { why: 'Draw the queue length against time.', text: 'The queue grows from 0 to <i>ar</i> cars in a straight line during the red (here <i>a</i> = 0.2 and <i>r</i> = 36, with <i>t</i> in seconds).', art: () => plane({ x0: -3, x1: 40, y0: -0.6, y1: 9, sx: 7, sy: 26, xt: 10, yt: 2, xName: 't', yName: 'cars', polys: [{ pts: [[0, 0], [36, 0], [36, 7.2]], fill: '#ffe0d9' }], curves: [{ f: x => 0.2 * x, from: 0, to: 36, color: '#ff6b5b' }], pts: [{ x: 36, y: 7.2, label: 'ar cars', d: 'w' }], maxw: 320, label: 'Queue length rising in a straight line during the red light; the area under it is a triangle' }) },
          { why: 'Each second, every car in the queue waits one second. So total waiting = area under the graph.', text: 'Triangle: [[f:1/2]] × <i>r</i> × <i>ar</i> = <b>[[f:1/2]]<i>ar</i>²</b> car-seconds.' },
        ],
        tip: 'The waiting grows with the <b>square</b> of the red time: doubling a red light makes the total waiting four times as long.',
      },
      practice: [
        { id: '2a', level: 1, type: 'blanks', prompt: 'With Jalan Bunga\'s green at 54 s, its red is 36 s. Cars arrive at 0.2 a second (12 a minute). What is the total waiting time on Jalan Bunga in one cycle?', template: '{0} car-seconds', blanks: [{ answer: 129.6 }],
          hint: '[[f:1/2]] × 0.2 × 36².', solution: ['[[f:1/2]] × 0.2 × 1296 = <b>129.6</b> car-seconds.'] },
        { id: '2b', level: 2, type: 'mcq', prompt: 'A red light is made 3 times as long. What happens to the total waiting during it?', options: ['It is 3 times as long', 'It is 6 times as long', 'It is 9 times as long', 'It stays the same'], answer: 2,
          hint: 'The waiting is [[f:1/2]]<i>ar</i>².', solution: ['(3<i>r</i>)² = 9<i>r</i>²: <b>9 times</b> as long.'] },
      ],
    },
    {
      label: 'Task 3', title: 'The least total waiting', icon: '📉', idea: 'Find the vertex',
      master: {
        prompt: 'Let Jalan Bunga\'s green be ' + Tt + ' s, so its red is (90 − ' + Tt + ') s, and the side road\'s red is ' + Tt + ' s. Arrival rates are 0.2 and [[f:2/15]] cars a second. Which ' + Tt + ' makes the total waiting on both roads smallest?',
        steps: [
          { why: 'Use Task 2 for each road.', text: '<i>W</i> = [[f:1/2]](0.2)(90 − ' + Tt + ')² + [[f:1/2]]([[f:2/15]])' + Tt + '² = 0.1(90 − ' + Tt + ')² + [[f:1/15]]' + Tt + '².' },
          { why: 'Expand: a quadratic in ' + Tt + ' with a positive ' + Tt + '² coefficient.', text: '<i>W</i> = [[f:1/6]]' + Tt + '² − 18' + Tt + ' + 810.' },
          { why: 'Vertex at ' + Tt + ' = −<i>b</i>/(2<i>a</i>).', text: Tt + ' = 18 ÷ [[f:1/3]] = <b>54 s</b>. Least waiting <i>W</i> = 324 car-seconds.' },
          { why: 'Compare with Task 1.', text: 'The same 54 s! Sharing in proportion to traffic also gives the least total waiting.' },
        ],
        tip: 'With rates <i>M</i> and <i>N</i> and cycle <i>T</i>, the same steps give ' + Tt + ' = [[f:MT/M + N]]: in proportion to the traffic. Real traffic engineers use more detailed models, but the idea that waiting grows like a square is a real one.',
      },
      explorer: {
        title: 'Try a green time',
        intro: 'Slide Jalan Bunga\'s green time and watch the total waiting.',
        slider: { min: 20, max: 80, step: 2, value: 40, label: 'Jalan Bunga green', unit: 's' },
        view: t => ({
          svg: plane({ x0: -12, x1: 92, y0: -40, y1: 640, sx: 4.2, sy: 0.4, xt: 10, yt: 100, xName: 't', yName: 'W', curves: [{ f: W, from: 15, to: 85, color: '#4b4fc9' }], pts: [{ x: t, y: W(t), color: '#ff6b5b', label: r1(W(t)), d: t > 54 ? 'w' : 'e' }], grid: false, drag: { min: 20, max: 80 }, maxw: 440, label: 'Total waiting time against Jalan Bunga\'s green time' }),
          readout: `Green ${t} s, red ${90 - t} s: total waiting <b>${r1(W(t))}</b> car-seconds per cycle.`,
          note: t === 54 ? 'The lowest point: 324 car-seconds.' : t === 44 || t === 46 ? 'Near an even split (45 s each), the waiting is about 337 car-seconds.' : '',
        }),
      },
      practice: [
        { id: '3a', level: 2, type: 'blanks', prompt: 'How many car-seconds per cycle does the 54 s green save compared with an even split of 45 s each?', template: '{0} car-seconds', blanks: [{ answer: 13.5 }],
          hint: 'Work out <i>W</i>(45).', solution: ['<i>W</i>(45) = 0.1 × 45² + 45²/15 = 202.5 + 135 = 337.5.', '337.5 − 324 = <b>13.5</b> car-seconds per cycle, which adds up over the many cycles in a day.'] },
        { id: '3b', level: 3, type: 'blanks', prompt: 'At the evening peak (15 and 5 cars a minute, cycle 90 s), which green time for Jalan Bunga gives the least total waiting?', template: '{0} s', blanks: [{ answer: 67.5 }],
          hint: '<i>W</i> = [[f:1/2]]([[f:1/4]])(90 − ' + Tt + ')² + [[f:1/2]]([[f:1/12]])' + Tt + '².', solution: ['<i>W</i> = [[f:1/8]](90 − ' + Tt + ')² + [[f:1/24]]' + Tt + '² = [[f:1/6]]' + Tt + '² − 22.5' + Tt + ' + 1012.5.', 'Vertex ' + Tt + ' = 22.5 ÷ [[f:1/3]] = <b>67.5 s</b>, the proportional share again.'] },
      ],
    },
    {
      label: 'Task 4', title: 'People cross too', icon: '🚶', idea: 'Time = distance ÷ speed',
      master: {
        prompt: 'The pedestrian crossing over Jalan Bunga is 25 m long. Wei Ming walks at about 1.2 m/s; his grandmother walks at about 0.8 m/s. The green man (steady plus flashing) lasts 22 s. Who can cross in time?',
        steps: [
          { why: 'Time = distance ÷ speed.', text: 'Wei Ming: 25 ÷ 1.2 ≈ 20.8 s ✓. Grandmother: 25 ÷ 0.8 = 31.25 s ✗.' },
          { why: 'How much more time does she need?', text: '31.25 − 22 = <b>9.25 s</b> more.' },
          { why: 'Singapore\'s Green Man+ scheme lets seniors and persons with disabilities tap their concession card to get more green man time: from 3 to 13 seconds, depending on how wide the crossing is.', text: 'Up to 13 s extra would be enough for her here.' },
        ],
        tip: 'A good timing plan is not only about cars. Giving pedestrians enough time takes some green away from the roads, and the waiting model from Task 3 can measure the cost.',
      },
      practice: [
        { id: '4a', level: 2, type: 'blanks', prompt: 'If the extra time for a crossing is 9 s, what is the slowest walking speed that still lets someone cross 25 m within 22 + 9 = 31 s? Give your answer to 2 decimal places.', template: '{0} m/s', blanks: [{ answer: 0.81 }],
          hint: 'Speed = distance ÷ time.', solution: ['25 ÷ 31 ≈ <b>0.81 m/s</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'w1', level: 2, think: 'data', type: 'mcq', prompt: 'Aisyah counts cars on the side road in five 1-minute blocks:' + table(['Minute', '1', '2', '3', '4', '5'], [['Cars', '6', '9', '7', '11', '7']]) + 'Which statements about this data are fair? Choose all that apply.', options: ['The mean, 8 cars a minute, matches the rate used in Task 1.', 'The counts vary, so the model\'s "steady arrivals" is only an approximation.', 'Five minutes at one time of day is enough to time the lights for the whole day.', 'The data proves that the 54 s green is the best possible plan.'], answer: [0, 1],
      hint: 'Work out the mean. What does the spread tell you about the model?', solution: ['Mean = 40 ÷ 5 = 8 ✓. The counts go from 6 to 11, so arrivals are not perfectly steady ✓.', 'Traffic changes during the day (Task 1\'s evening peak), and a model cannot prove a real plan is "best". <b>The first two</b>.'] },
    { id: 'w2', level: 3, think: 'team', type: 'proof', prompt: 'With a partner, show that for arrival rates <i>M</i> and <i>N</i> cars a second and a cycle of <i>T</i> seconds, the total waiting [[f:1/2]]<i>M</i>(<i>T</i> − ' + Tt + ')² + [[f:1/2]]<i>N</i>' + Tt + '² is smallest when ' + Tt + ' = [[f:MT/M + N]]. One of you expands, the other finds the vertex; then swap and check each other\'s work.',
      hint: 'Collect the ' + Tt + '² and ' + Tt + ' terms. The vertex is at −<i>b</i>/(2<i>a</i>).', solution: ['Expand: [[f:1/2]](<i>M</i> + <i>N</i>)' + Tt + '² − <i>MT</i>' + Tt + ' + [[f:1/2]]<i>MT</i>².', 'The ' + Tt + '² coefficient is positive, so there is a lowest point at ' + Tt + ' = <i>MT</i> ÷ (<i>M</i> + <i>N</i>).', 'Check with Task 3: <i>M</i> = 0.2, <i>N</i> = [[f:2/15]], <i>T</i> = 90 gives 18 ÷ [[f:1/3]] = 54 ✓'],
      checklist: ['I collected the ' + Tt + '² and ' + Tt + ' terms correctly.', 'I explained why the vertex is a lowest point.', 'I checked the formula against the numbers in Task 3.'] },
    { id: 'a', level: 2, type: 'blanks', prompt: 'A third road joins the junction. Keeping the same simple model (one road green at a time, 90 s cycle, shared in proportion), with 12, 8 and 4 cars a minute, how long is the busiest road\'s green?', template: '{0} s', blanks: [{ answer: 45 }],
      hint: 'Ratio 12 : 8 : 4 = 3 : 2 : 1.', solution: ['90 × [[f:3/6]] = <b>45 s</b> (then 30 s and 15 s).'] },
  ],
  adult: '<b>Syllabus link.</b> Uses O-level skills (ratio, area of a triangle, completing the square or the vertex of a quadratic) in a modelling task. The general result ' + Tt + ' = <i>MT</i>/(<i>M</i> + <i>N</i>) needs algebra with letters, which suits stronger pupils.<br><b>Modelling notes.</b> The model ignores amber and all-red times, how fast queues clear, and turning traffic; pupils should say so. Green Man+ is a real Land Transport Authority scheme: seniors and persons with disabilities tap a concession card to get 3 to 13 seconds more crossing time.<br><b>21st Century Competencies.</b> Pupils judge what real data can and cannot support (information literacy) and work in pairs on a general proof, checking each other\'s steps (collaboration). Counting from the overhead bridge with a teacher and the school\'s permission, and thinking about a grandmother\'s crossing time, show responsibility and care.',
};

export default { s3E1 };
