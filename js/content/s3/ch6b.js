// S3 Chapter 6 · Similarity — topic 16 (shadows and heights). Original content, Singapore context.
import { parseNum } from '../../format.js';
import { geo } from './draw.js';

const num = v => { const n = parseNum(v); return typeof n === 'number' ? n : NaN; };
const r2 = v => Math.round(v * 100) / 100;

const s3t16 = {
  id: 's3t16',
  title: 'Shadows and Heights',
  intro: 'Sunlight arrives in parallel rays, so at one moment every upright object\'s height and shadow are in the same ratio. A lamp sends rays out from one point, so a person and the lamp post make similar triangles that share the tip of the shadow. Mirrors, cards and sighting poles give similar triangles too.',
  skills: ['Sun shadows (parallel rays)', 'Lamp shadows (rays from a point)', 'Sighting with mirrors and cards'],
  hook: {
    kicker: 'Start here',
    title: 'How tall is the school flagpole?',
    story: 'For National Day, the Student Council wants a banner as tall as the flagpole. Nobody can climb it. At 4 pm, Aisyah (<b>1.5 m</b> tall) has a shadow <b>1.2 m</b> long, and the flagpole\'s shadow is <b>9.6 m</b>.',
    talk: [
      { who: 'aisyah', mood: 'think', text: 'The sun\'s rays are parallel, so my shadow triangle and the pole\'s are the same shape.' },
      { who: 'weiming', mood: 'happy', text: 'So height ÷ shadow is the same for both of us.' },
      { who: 'arjun', mood: 'think', text: 'Measure quickly: by 5 pm all the shadows will be longer.' },
    ],
    try: { ask: 'How tall is the flagpole?', template: '{0} m', blanks: [{ answer: 12 }],
      nudge: v => { const h = num(v[0]); if (!(h > 0)) return 'Type a height in metres.'; return `${h} ÷ 9.6 = ${r2(h / 9.6)}, but Aisyah's ratio is 1.5 ÷ 1.2 = 1.25. Make them equal.`; } },
    explorer: {
      title: 'Later in the afternoon',
      intro: 'Slide the length of Aisyah\'s shadow as the sun gets lower. The flagpole\'s shadow changes too.',
      slider: { min: 0.6, max: 3, step: 0.1, value: 1.2, label: 'Aisyah\'s shadow (m)', unit: '' },
      view: s => {
        const k = s / 1.5, ps = 12 * k;
        return {
          svg: geo({ P: { F: [0, 12], G: [0, 0], T: [ps, 0], H: [ps + 4, 1.5], K: [ps + 4, 0], U: [ps + 4 + s, 0] }, segs: 'FG GT HK KU', dash: 'FT HU', hide: 'FGTHKU', dots: false, scale: Math.min(14, 300 / (ps + 6 + s)), maxw: 340, label: 'The flagpole and Aisyah with their shadows; the sun\'s rays are parallel' }),
          readout: `Aisyah: 1.5 ÷ ${r2(s)}. Flagpole shadow ${r2(ps)} m. Height = ${r2(ps)} × [[f:1.5/${r2(s)}]] = <b>12 m</b>.`,
          note: 'The shadows change, but the height you work out does not.',
        };
      },
    },
    build: {
      head: 'Any object, any time',
      intro: 'A person <i>a</i> m tall has a shadow <i>b</i> m long. At the same moment, a pole has a shadow <i>p</i> m long. Type its height.',
      rows: [{ label: 'height = ', answer: 'ap/b', show: 'ap/b' }],
      after: '[[f:height/p]] = [[f:a/b]], because the two shadow triangles are similar.',
    },
    decide: { id: 'hook', level: 1, type: 'blanks', prompt: 'At the same moment (Aisyah 1.5 m, shadow 1.2 m), the school block\'s shadow is 20 m long. How tall is the block?', template: '{0} m', blanks: [{ answer: 25 }],
      hint: '20 × [[f:1.5/1.2]].', solution: ['20 × 1.25 = <b>25 m</b>.'] },
    wrap: [
      { who: 'aisyah', mood: 'happy', text: 'We asked the caretaker before measuring near the flagpole, and he lent us his long tape. The banner fits!' },
      { who: 'leo', mood: 'teach', text: 'Sun: parallel rays, one ratio for everything. Lamp: rays from a point, so set up the triangles from the lamp.' },
    ],
  },
  types: [
    {
      title: 'Sun shadows', icon: '☀', idea: 'Same ratio everywhere',
      master: {
        prompt: 'At one moment, a 1 m stick has a shadow 0.6 m long. A tree\'s shadow falls partly on the ground (OC = 15 m) and partly up a wall (CD = 1.8 m). How tall is the tree?',
        art: () => geo({ P: { O: [0, 0], B: [0, 26.8], C: [15, 0], D: [15, 1.8], W: [15, 6] }, segs: 'OB OC CW', dash: 'BD', hide: 'W', lab: { O: 'sw', B: 'w', C: 'se', D: 'e' }, scale: 9, label: 'A tree OB whose shadow runs along the ground to the wall at C and then up the wall to D' }),
        try: { ask: 'Have a go first.', template: '{0} m', blanks: [{ answer: 26.8 }], hint: 'Draw the horizontal line from D to the tree. Above it, the tree\'s "shadow" is 15 m long.' },
        steps: [
          { why: 'Draw DE horizontal, with E on the tree, so OE = CD = 1.8 m.', text: 'The ray through B ends at D, so BE and ED = 15 m make a shadow triangle.' },
          { why: 'Same ratio as the stick:', text: 'BE = 15 ÷ 0.6 = 25 m.' },
          { why: 'Add the part below E:', text: 'OB = 25 + 1.8 = <b>26.8 m</b>.' },
        ],
        tip: 'A shadow on a wall is "already height": cut the object at that level and use the ratio only for the part above.',
      },
      practice: [
        { id: '1a', level: 1, type: 'blanks', prompt: 'A 3 m bus-stop sign has a 2.4 m shadow. At the same moment, a tree\'s shadow is 10 m. How tall is the tree?', template: '{0} m', blanks: [{ answer: 12.5 }],
          hint: '10 × [[f:3/2.4]].', solution: ['10 × 1.25 = <b>12.5 m</b>.'] },
        { id: '1b', level: 3, type: 'blanks', prompt: 'A person 1.6 m tall has a 4 m shadow. At the same moment, a tower\'s shadow runs 100 m along level ground and then 20 m up a straight slope that rises at 30° to the ground. How tall is the tower, to the nearest metre?', template: '{0} m', blanks: [{ answer: 57 }],
          hint: 'The tip of the shadow, C, is 20 sin 30° = 10 m up and 20 cos 30° = 10√3 m along.', solution: ['C is 10 m above the ground and 100 + 10√3 m from the foot of the tower.', 'Above C\'s level, the tower\'s "shadow" is 100 + 10√3 m, so that part of the tower is 0.4 × (100 + 10√3) ≈ 46.9 m.', 'Height ≈ 46.9 + 10 ≈ <b>57 m</b>.'] },
      ],
    },
    {
      title: 'Lamp shadows', icon: '💡', idea: 'Rays from one point',
      master: {
        prompt: 'Aisyah (1.5 m tall) stands under a street lamp. At D her shadow is 1 m long, reaching M. She walks straight on, away from the lamp, to F, which is 1.5 m beyond M. Now her shadow is 1.5 m long. How tall is the lamp?',
        art: () => geo({ P: { A: [9, 9], B: [9, 0], C: [4, 1.5], D: [4, 0], M: [3, 0], E: [1.5, 1.5], F: [1.5, 0], N: [0, 0] }, segs: 'AB CD EF NB', dash: 'AM AN', lab: { A: 'n', B: 's', C: 'n', D: 's', M: 's', E: 'n', F: 's', N: 's' }, scale: 26, label: 'Lamp post AB; Aisyah at D with shadow to M; then at F with shadow to N' }),
        try: { ask: 'Have a go first.', template: '{0} m', blanks: [{ answer: 9 }], hint: 'Let BD = <i>x</i>. Write [[f:1.5/h]] using each of the two shadows.' },
        steps: [
          { why: 'At D: triangle MDC ∼ triangle MBA.', text: '[[f:1.5/h]] = [[f:1/x + 1]].' },
          { why: 'At F: BF = <i>x</i> + 2.5 and the shadow tip N is <i>x</i> + 4 from B.', text: '[[f:1.5/h]] = [[f:1.5/x + 4]].' },
          { why: 'So <i>x</i> + 4 = 1.5(<i>x</i> + 1):', text: '<i>x</i> = 5, and <i>h</i> = 1.5 × 6 = <b>9 m</b>.' },
        ],
        tip: 'For a lamp, use the triangle from the lamp to the tip of the shadow. Two positions give two equations, and the unknown distance cancels out.',
      },
      practice: [
        { id: '2a', level: 2, type: 'blanks', prompt: 'A lamp is 6 m up a pole. Ming (1.5 m tall) starts 4 m from the foot of the pole and walks 6 m straight away from it. By how much has the tip of his shadow moved?', template: '{0} m', blanks: [{ answer: 8 }],
          hint: 'Shadow length <i>s</i>: [[f:1.5/6]] = [[f:s/d + s]], so <i>s</i> = [[f:d/3]].', solution: ['At 4 m the tip is 4 + [[f:4/3]] = [[f:16/3]] m away; at 10 m it is 10 + [[f:10/3]] = [[f:40/3]] m away.', 'It moves <b>8 m</b>.'] },
        { id: '2b', level: 2, type: 'blanks', prompt: 'Daniel (1.6 m tall) walks 20 m towards a street lamp, and his shadow gets 5 m shorter. It was 15 m long at the start. How tall is the lamp?', template: '{0} m', blanks: [{ answer: 8 }],
          hint: 'Let his starting distance from the lamp be <i>d</i>. Then [[f:15/d + 15]] = [[f:10/d − 10]].', solution: ['15(<i>d</i> − 10) = 10(<i>d</i> + 15) → <i>d</i> = 60.', 'Lamp height = 1.6 × [[f:75/15]] = <b>8 m</b>.'] },
        { id: '2c', level: 3, type: 'blanks', prompt: 'A lamp S is high on a wall. A table 2 m long and 1 m high stands in front of the wall. Its near end casts a shadow 1.5 m long on the floor (beyond the leg), and its far end casts a shadow 2.5 m long. How high is the lamp?', template: '{0} m', blanks: [{ answer: 3 }],
          hint: 'Let the near leg be <i>g</i> m from the wall. Then [[f:1/H]] = [[f:1.5/1.5 + g]] = [[f:2.5/4.5 + g]].', solution: ['1.5(4.5 + <i>g</i>) = 2.5(1.5 + <i>g</i>) → <i>g</i> = 3.', '<i>H</i> = [[f:4.5/1.5]] = <b>3 m</b>.'] },
      ],
    },
    {
      title: 'Sighting', icon: '👁', idea: 'Your eye, a card, a mirror',
      master: {
        prompt: 'Wei Ming holds a right-angled card DEF with legs DE = 80 cm and EF = 40 cm, keeping the long side DF level at 1.6 m above the ground. He looks along DE and sees the top B of a tree. He is 12 m from the tree. How tall is the tree?',
        art: () => geo({ P: { D: [0, 1.6], C: [12, 1.6], B: [12, 7.6], A: [12, 0], G: [0, 0] }, segs: 'AB GA DG', dash: 'DB DC', right: ['DCB'], hide: 'G', lab: { D: 'w', C: 'e', B: 'n', A: 's' }, scale: 22, label: 'Wei Ming\'s eye at D, level line DC to the tree, sight line DB to the top' }),
        try: { ask: 'Have a go first.', template: '{0} m', blanks: [{ answer: 7.6 }], hint: 'Triangle DCB ∼ triangle DEF, so [[f:BC/DC]] = [[f:EF/DE]].' },
        steps: [
          { why: 'The angle at D is the same in the card and in the big triangle.', text: '[[f:BC/12]] = [[f:40/80]] → BC = 6 m.' },
          { why: 'Add his eye height:', text: '6 + 1.6 = <b>7.6 m</b>.' },
        ],
        tip: 'Sighting always gives a small triangle you hold and a big one you can\'t reach, with the same shape. Don\'t forget to add the eye height.',
      },
      practice: [
        { id: '3a', level: 1, type: 'blanks', prompt: 'Chloe puts a small mirror on the ground 8 m from a lamp post and walks back 2 m from the mirror until she sees the top of the post in it. Her eyes are 1.6 m up. How tall is the post?', template: '{0} m', blanks: [{ answer: 6.4 }],
          hint: 'The mirror makes equal angles, so the two triangles are similar.', solution: ['[[f:h/8]] = [[f:1.6/2]] → <b><i>h</i> = 6.4 m</b>.'] },
        { id: '3b', level: 3, type: 'blanks', prompt: 'On level ground B, C, D, F, H are in a line. A building AB and posts ED = 1.5 m and GF = 1.8 m stand upright. A mirror at C reflects the top A to an eye at E, with CD = 2 m. A, G and H are in a line, with DF = 3.5 m and FH = 2.6 m. Find AB.', template: '{0} m', blanks: [{ answer: 72.9 }],
          hint: 'Mirror: [[f:AB/BC]] = [[f:1.5/2]]. Line AGH: [[f:AB/BH]] = [[f:1.8/2.6]], with BH = BC + 8.1.', solution: ['AB = 0.75 BC and 2.6 AB = 1.8(BC + 8.1).', '1.95 BC = 1.8 BC + 14.58 → BC = 97.2.', 'AB = 0.75 × 97.2 = <b>72.9 m</b>.'] },
      ],
    },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Arjun walks in a straight line along a path, passing directly under a street lamp. How does the length of his shadow change?', options: ['It gets shorter at a steady rate until it is zero under the lamp, then gets longer at a steady rate.', 'It stays the same.', 'It gets longer, then shorter.', 'It keeps getting shorter.'], answer: 0,
      hint: 'His shadow length is proportional to his distance from the foot of the lamp.', solution: ['<i>s</i> = [[f:a/h − a]] × distance, a straight line in the distance. <b>The first option</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'In Science, a candle 12 cm tall stands in front of a convex lens, at three times the focal length (OB = 3 OF). A ray from the top A parallel to the axis passes through the focus F; a ray through the centre O goes straight on. Where they meet is the top of the image. How tall is the image?', template: '{0} cm', blanks: [{ answer: 6 }],
      hint: 'Let OF = <i>f</i> and the image be <i>v</i> from O. The ray through O gives [[f:image/12]] = [[f:v/3f]]; the ray through F gives [[f:image/12]] = [[f:v − f/f]].', solution: ['[[f:v/3f]] = [[f:v − f/f]] → <i>v</i> = 1.5<i>f</i>.', 'Image height = 12 × [[f:1.5/3]] = <b>6 cm</b> (upside down).'] },
    { id: 'w1', level: 2, think: 'explain', type: 'mcq', prompt: 'Why can we use one height-to-shadow ratio for everything in sunlight, but not under a street lamp?', options: ['The sun is so far away that its rays are parallel; a lamp\'s rays spread out from one point, so the angle depends on where you stand.', 'The sun is brighter.', 'Lamp shadows are always shorter.', 'We can use one ratio for a lamp too.'], answer: 0,
      hint: 'Draw rays from a far sun and from a nearby lamp.', solution: ['Parallel rays make every shadow triangle similar. Rays from a point make different angles at different places. <b>The first option</b>.'] },
    { id: 'w2', level: 2, think: 'check', type: 'mcq', prompt: 'Three groups measure the flagpole with shadows and get 11.8 m, 12.1 m and 14.5 m. Which is the most sensible next step?', options: ['Check how the 14.5 m group measured (for example, whether their stick and the pole shadows were measured at the same time), then re-measure.', 'Take the mean of the three, 12.8 m.', 'Choose the biggest, to be safe.', 'Ignore the two smaller ones.'], answer: 0,
      hint: 'One value is far from the others. Is it more likely to be a mistake?', solution: ['Two results agree closely; one is far off. Look for the cause before combining results. <b>The first option</b>.'] },
    { id: 'c', level: 2, exam: true, type: 'blanks', prompt: 'A monument AB stands on a platform, with C on the ground directly below A. The sun casts the shadow of A to D on the ground. At the same moment, a 2.1 m pole DE at D has a shadow DF = 2.1 m. An observer at M, 1 m from D on the side away from C, has eyes N 1.2 m up; N, E and A are in a line, and the foot B of the monument is level with N. Find AB.', template: '{0} m', blanks: [{ answer: 19.8 }],
      hint: 'The shadow equals the pole, so the sun is at 45° and CA = CD. Put D at 0 and use the line through N and E.', solution: ['CA = CD = <i>c</i> (45° sun).', 'The line NE rises 0.9 m per metre: <i>c</i> = 1.2 + 0.9(<i>c</i> + 1) → <i>c</i> = 21.', 'AB = 21 − 1.2 = <b>19.8 m</b>.'] },
  ],
  adult: '<b>Syllabus link.</b> O-level Mathematics: applications of similar triangles (Sec 2), in real measuring contexts.<br><b>Common mistakes.</b> Using one ratio for lamp shadows; forgetting the eye height or the part of a shadow on a wall; measuring stick and object shadows at different times.<br><b>Tip.</b> Draw the light rays first, then mark the two similar triangles. <b>21st Century Competencies.</b> Pupils explain parallel and point light (communication) and judge a set of class measurements (critical thinking). In the story the group asks the caretaker before measuring (respect).',
};

export default { s3t16 };
