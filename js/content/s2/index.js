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
const RAW = { ...ch1a, ...ch1b, ...ch1c, ...ch1d, ...ch2a, ...ch2b, ...ch2c, ...ch3a, ...ch3b, ...ch3c, ...ch3d };

// Pictures (AI-generated, no text). Chapter banners go on each chapter's topic and method pages; investigations and the Challenge have their own scenes.
const BANNER = {
  ch1: 'Four Sec 2 Scouts lash long bamboo poles into a triangular A-frame on a field, one holding a pole steady and one measuring with a tape, a pavilion and palm trees behind',
  ch2: 'Four Sec 2 classmates bend wire into triangle frames on an art-room table and pin them on a Racial Harmony Day board decorated with ketupat, rangoli and lanterns',
};
const CHAPTER = {
  ch1: ['s2t01', 's2t02', 's2t03', 's2M1', 's2M2', 's2M3'],
  ch2: ['s2t04', 's2t05'],
  ch3: ['s2t06', 's2t07', 's2t08', 's2t09', 's2t10', 's2M4', 's2M5'],
};
const SCENE = {
  s2E1: ['e1', 'A teacher in 1840 writes a letter by candlelight beside a sketch of a triangle with two angle bisectors drawn in red'],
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
