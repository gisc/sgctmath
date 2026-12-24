// Dump every S1 answer key as JSON so the Python verifiers can check them.
import { TOPICS } from '../../../js/content/s1/index.js';
import { parseNum } from '../../../js/format.js';
const val = a => Array.isArray(a) ? a.map(val) : typeof a === 'string' && /\d\/\d/.test(a) && isFinite(parseNum(a)) ? parseNum(a) : a; // fractions kept as text ('-4/3') are checked by value
const out = {};
for (const [tid, t] of Object.entries(TOPICS)) {
  for (const q of [...(t.types || []).flatMap(x => x.practice || []), ...(t.practice || [])]) {
    out[`${tid}/${q.id}`] = q.type === 'blanks' ? q.blanks.map(b => val(b.answer)) : q.type === 'mcq' ? q.answer : q.type === 'compare' ? q.pairs.map(p => p[2]) : null;
  }
  (t.types || []).forEach((ty, k) => { if (ty.master?.try) out[`${tid}/try${k + 1}`] = ty.master.try.blanks.map(b => val(b.answer)); });
  if (t.hook) { out[`${tid}/hook-try`] = t.hook.try.blanks.map(b => val(b.answer)); out[`${tid}/hook`] = t.hook.decide.blanks.map(b => val(b.answer)); }
}
console.log(JSON.stringify(out));
