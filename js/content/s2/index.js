import ch1a from './ch1a.js';
import ch1b from './ch1b.js';
import ch1c from './ch1c.js';
import ch1d from './ch1d.js';
const RAW = { ...ch1a, ...ch1b, ...ch1c, ...ch1d };

// Pictures (AI-generated, no text). Chapter banners go on each chapter's topic and method pages; investigations and the Challenge have their own scenes.
const BANNER = {
  ch1: 'Four Sec 2 Scouts lash long bamboo poles into a triangular A-frame on a field, one holding a pole steady and one measuring with a tape, a pavilion and palm trees behind',
};
const CHAPTER = {
  ch1: ['s2t01', 's2t02', 's2t03', 's2M1', 's2M2', 's2M3'],
};
const SCENE = {};
for (const [ch, ids] of Object.entries(CHAPTER)) for (const id of ids) if (BANNER[ch] && RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s2/${ch}.webp`, alt: BANNER[ch] };
for (const [id, [f, alt]] of Object.entries(SCENE)) if (RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s2/${f}.webp`, alt };

// Keep each list in rising difficulty (stable), with the exam-style band last.
const byLevel = list => list.map((q, i) => [q, i]).sort((a, b) => (!!a[0].exam - !!b[0].exam) || (a[0].level - b[0].level) || (a[1] - b[1])).map(x => x[0]);
for (const t of Object.values(RAW)) {
  (t.types || []).forEach(ty => { ty.practice = byLevel(ty.practice || []); });
  t.practice = byLevel(t.practice || []);
}
export const TOPICS = RAW;
