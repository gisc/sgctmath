import ch1a from './ch1a.js';
import ch1b from './ch1b.js';
import ch1c from './ch1c.js';
import ch2a from './ch2a.js';
import ch2b from './ch2b.js';
import ch2c from './ch2c.js';
import ch2d from './ch2d.js';
import ch2e from './ch2e.js';
import ch3a from './ch3a.js';
import ch3b from './ch3b.js';
import ch3c from './ch3c.js';
import ch3d from './ch3d.js';
import ch4 from './ch4.js';
import ch5a from './ch5a.js';
import ch5b from './ch5b.js';
import ch5c from './ch5c.js';
import ch5d from './ch5d.js';
import ch5e from './ch5e.js';
import ch6a from './ch6a.js';
import ch6b from './ch6b.js';
import ch6c from './ch6c.js';
import ch6d from './ch6d.js';
import ch6e from './ch6e.js';
import ch6f from './ch6f.js';
import ch6g from './ch6g.js';
import ch7a from './ch7a.js';
import ch7b from './ch7b.js';
import ch7c from './ch7c.js';
import ch7d from './ch7d.js';
import ch7e from './ch7e.js';
import ch8a from './ch8a.js';
import ch8b from './ch8b.js';
import ch8c from './ch8c.js';
import ch8d from './ch8d.js';
import ch8e from './ch8e.js';
import cz from './cz.js';
const RAW = { ...ch1a, ...ch1b, ...ch1c, ...ch2a, ...ch2b, ...ch2c, ...ch2d, ...ch2e, ...ch3a, ...ch3b, ...ch3c, ...ch3d, ...ch4, ...ch5a, ...ch5b, ...ch5c, ...ch5d, ...ch5e, ...ch6a, ...ch6b, ...ch6c, ...ch6d, ...ch6e, ...ch6f, ...ch6g, ...ch7a, ...ch7b, ...ch7c, ...ch7d, ...ch7e, ...ch8a, ...ch8b, ...ch8c, ...ch8d, ...ch8e, ...cz };

// Pictures (AI-generated, no text). Chapter banners go on each chapter's topic and method pages; investigations and the Challenge have their own scenes.
const BANNER = {
  ch1: 'Four Sec 3 Green Club members mark out a rectangular vegetable bed with stakes and string in a community garden beside HDB blocks, seedling trays and a watering can nearby',
  ch2: 'Sec 3 Science Club members launch a bottle water rocket on the school field; it rises in a curved arc while classmates watch',
  ch3: 'Sec 3 classmates pack a Teachers\' Day hamper of fruit and snacks together on a classroom desk, with handmade cards beside it',
  ch4: 'Two Sec 3 pupils turn a wooden triangle about one corner on a pegboard, tracing its positions with coloured string',
  ch5: 'Sec 3 Art Club members build a large round moon gate from bamboo and painted cloth on the school hall stage',
  ch6: 'Movie night in a classroom: Sec 3 pupils move a projector trolley back from the screen and measure the floor with a tape',
  ch7: 'A Sec 3 pupil on a grassy field sights the top of an HDB block while classmates measure the distance and take notes',
  ch8: 'Sec 3 pupils at a CCA camp study a map beside a first-aid tent, with an abseiling tower and kayaks by a reservoir behind',
};
const CHAPTER = {
  ch1: ['s3t01', 's3t02', 's3t03'],
  ch2: ['s3t04', 's3t05', 's3t06', 's3t07'],
  ch3: ['s3t08', 's3t09', 's3t10', 's3M1'],
  ch4: ['s3M2', 's3M3'],
  ch5: ['s3t11', 's3t12', 's3t13', 's3t14'],
  ch6: ['s3t15', 's3t16', 's3t17', 's3M4', 's3M5', 's3M6'],
  ch7: ['s3t18', 's3t19', 's3t20'],
  ch8: ['s3t21', 's3t22', 's3t23', 's3t24', 's3t25'],
};
const SCENE = {
  s3E1: ['e1', 'Two Sec 3 pupils wait on the pavement at a signalised pedestrian crossing near school while cars stop at the red light'],
  s3E2: ['e2', 'A Sec 3 pupil runs down the wing of the school football field and lines up a shot at the goal from an angle'],
  s3E3: ['e3', 'A circle drawn with compasses on paper, with a four-sided shape whose corners all touch the circle and its two diagonals, beside a ruler and compasses'],
  s3E4: ['e4', 'Two Sec 3 pupils on the school field look up at the sunshade ledges above the classroom windows, one sketching on a clipboard'],
  s3E5: ['e5', 'Coloured card triangles pinned inside a large paper circle on a desk, with compasses, a ruler and a notebook'],
  s3CZ: ['cz', 'A Sec 3 pupil works on geometry puzzles at a desk by a window at night: a card pentagon, overlapping paper circles and a model ladder, city lights outside'],
};
for (const [ch, ids] of Object.entries(CHAPTER)) for (const id of ids) if (BANNER[ch] && RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s3/${ch}.webp`, alt: BANNER[ch] };
for (const [id, [f, alt]] of Object.entries(SCENE)) if (RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s3/${f}.webp`, alt };

// Keep each list in rising difficulty (stable), with the exam-style band last.
const byLevel = list => list.map((q, i) => [q, i]).sort((a, b) => (!!a[0].exam - !!b[0].exam) || (a[0].level - b[0].level) || (a[1] - b[1])).map(x => x[0]);
for (const t of Object.values(RAW)) {
  (t.types || []).forEach(ty => { ty.practice = byLevel(ty.practice || []); });
  t.practice = byLevel(t.practice || []);
}
export const TOPICS = RAW;
