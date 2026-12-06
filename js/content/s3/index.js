import ch1a from './ch1a.js';
import ch1b from './ch1b.js';
import ch1c from './ch1c.js';
import ch2a from './ch2a.js';
import ch2b from './ch2b.js';
import ch2c from './ch2c.js';
import ch2d from './ch2d.js';
import ch2e from './ch2e.js';
const RAW = { ...ch1a, ...ch1b, ...ch1c, ...ch2a, ...ch2b, ...ch2c, ...ch2d, ...ch2e };

// Pictures (AI-generated, no text). Chapter banners go on each chapter's topic and method pages; investigations and the Challenge have their own scenes.
const BANNER = {};
const CHAPTER = {
  ch1: ['s3t01', 's3t02', 's3t03'],
  ch2: ['s3t04', 's3t05', 's3t06', 's3t07'],
};
const SCENE = {};
for (const [ch, ids] of Object.entries(CHAPTER)) for (const id of ids) if (BANNER[ch] && RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s3/${ch}.webp`, alt: BANNER[ch] };
for (const [id, [f, alt]] of Object.entries(SCENE)) if (RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s3/${f}.webp`, alt };

// Keep each list in rising difficulty (stable), with the exam-style band last.
const byLevel = list => list.map((q, i) => [q, i]).sort((a, b) => (!!a[0].exam - !!b[0].exam) || (a[0].level - b[0].level) || (a[1] - b[1])).map(x => x[0]);
for (const t of Object.values(RAW)) {
  (t.types || []).forEach(ty => { ty.practice = byLevel(ty.practice || []); });
  t.practice = byLevel(t.practice || []);
}
export const TOPICS = RAW;
