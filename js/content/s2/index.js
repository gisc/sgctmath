import ch1a from './ch1a.js';
import ch1b from './ch1b.js';
import ch1c from './ch1c.js';
import ch1d from './ch1d.js';
import ch2a from './ch2a.js';
import ch2b from './ch2b.js';
import ch2c from './ch2c.js';
import ch3a from './ch3a.js';
import ch3b from './ch3b.js';
import ch3c from './ch3c.js';
import ch3d from './ch3d.js';
import ch4a from './ch4a.js';
import ch4b from './ch4b.js';
import ch5a from './ch5a.js';
import ch5b from './ch5b.js';
import ch6 from './ch6.js';
import ch7a from './ch7a.js';
import ch7b from './ch7b.js';
import ch8a from './ch8a.js';
import ch8b from './ch8b.js';
import cz from './cz.js';
const RAW = { ...ch1a, ...ch1b, ...ch1c, ...ch1d, ...ch2a, ...ch2b, ...ch2c, ...ch3a, ...ch3b, ...ch3c, ...ch3d, ...ch4a, ...ch4b, ...ch5a, ...ch5b, ...ch6, ...ch7a, ...ch7b, ...ch8a, ...ch8b, ...cz };

// Pictures (AI-generated, no text). Chapter banners go on each chapter's topic and method pages; investigations and the Challenge have their own scenes.
const BANNER = {
  ch1: 'Four Sec 2 Scouts lash long bamboo poles into a triangular A-frame on a field, one holding a pole steady and one measuring with a tape, a pavilion and palm trees behind',
  ch2: 'Four Sec 2 classmates bend wire into triangle frames on an art-room table and pin them on a Racial Harmony Day board decorated with ketupat, rangoli and lanterns',
  ch3: 'Four Sec 2 classmates arrange coloured algebra tiles into a rectangle at a Maths Week booth in the school hall while friends gather to watch',
  ch4: 'Four Sec 2 classmates run a Charity Day stall selling printed T-shirts in the school foyer, one counting cash into a tin and one writing in a notebook',
  ch5: 'Four Sec 2 classmates at an orienteering session in a park study a map with two marked routes, one holding a compass, trees and a lake behind',
  ch6: 'Four Sec 2 classmates measure a large right-angled triangle chalked on the school court with a measuring tape, one holding a set square at the corner',
  ch7: 'Sec 2 students fold coloured origami squares and paper rectangles at a classroom table, comparing the creases with a ruler',
  ch8: 'Sec 2 students plot two straight-line graphs on a large grid on the classroom whiteboard, one pointing at where the lines cross',
};
const CHAPTER = {
  ch1: ['s2t01', 's2t02', 's2t03', 's2M1', 's2M2', 's2M3'],
  ch2: ['s2t04', 's2t05'],
  ch3: ['s2t06', 's2t07', 's2t08', 's2t09', 's2t10', 's2M4', 's2M5'],
  ch4: ['s2t11', 's2t12', 's2t13'],
  ch5: ['s2t14', 's2t15'],
  ch6: ['s2t16', 's2t17'],
  ch7: ['s2t18', 's2t19', 's2t20', 's2M6', 's2M7'],
  ch8: ['s2t21', 's2t22', 's2t23', 's2t24', 's2t25', 's2t26', 's2M8'],
};
const SCENE = {
  s2E1: ['e1', 'A teacher in 1840 writes a letter by candlelight beside a sketch of a triangle with two angle bisectors drawn in red'],
  s2E2: ['e2', 'Coloured wooden blocks stacked like a staircase on a sunny desk, with paper strips, a ruler and a notebook of rectangles'],
  s2E3: ['e3', 'Two classmates in the school library: one writes a factorised expression on a mini whiteboard, the other holds up a padlock card beside a laptop login screen'],
  s2E4: ['e4', 'A symmetrical paper cut-out pattern and a mirror on a classroom table, with number cards reading the same forwards and backwards'],
  s2E5: ['e5', 'Orange and blue rectangular tiles fitted around a small yellow square inside a wooden frame on a desk, with a pencil, a ruler and a notebook'],
};
for (const [ch, ids] of Object.entries(CHAPTER)) for (const id of ids) if (BANNER[ch] && RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s2/${ch}.webp`, alt: BANNER[ch] };
for (const [id, [f, alt]] of Object.entries(SCENE)) if (RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s2/${f}.webp`, alt };

// Keep each list in rising difficulty (stable), with the exam-style band last.
const byLevel = list => list.map((q, i) => [q, i]).sort((a, b) => (!!a[0].exam - !!b[0].exam) || (a[0].level - b[0].level) || (a[1] - b[1])).map(x => x[0]);
for (const t of Object.values(RAW)) {
  (t.types || []).forEach(ty => { ty.practice = byLevel(ty.practice || []); });
  t.practice = byLevel(t.practice || []);
}
export const TOPICS = RAW;
