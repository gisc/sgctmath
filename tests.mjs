// Verifies every practice question: answer keys parse, MCQ indexes valid, compare symbols valid,
// and the stored answers pass the same checker the site uses.
import { TOPICS } from './js/content/index.js';
import { checkQuestion, checkBlank, answerText, rightButUnreduced, THINK } from './js/engine.js';
let n = 0, bad = 0;
const fail = (t, q, m) => { bad++; console.log(`FAIL ${t}/${q.id}: ${m}`); };
for (const [tid, t] of Object.entries(TOPICS)) {
  const ids = new Set();
  const all = [...(t.types || []).flatMap(x => x.practice || []), ...(t.practice || [])];
  if (t.types) for (const ty of t.types) { const m = ty.master; if (!m || !m.prompt || !m.steps?.length) console.log(`FAIL ${tid}: type "${ty.title}" has no worked master problem`), bad++; }
  for (const q of all) {
    n++;
    if (ids.has(q.id)) fail(tid, q, 'duplicate id'); ids.add(q.id);
    if (q.think !== undefined && !THINK[q.think]) fail(tid, q, 'unknown think label ' + q.think);
    if (!q.hint) fail(tid, q, 'no hint'); if (!q.solution) fail(tid, q, 'no solution');
    if (q.type === 'mcq') {
      const ans = [].concat(q.answer);
      if (ans.some(a => a < 0 || a >= q.options.length)) fail(tid, q, 'answer index out of range');
      if (!checkQuestion(q, ans)) fail(tid, q, 'own answer fails');
      if (new Set(q.options).size !== q.options.length) fail(tid, q, 'duplicate options');
    } else if (q.type === 'compare') {
      if (q.pairs.some(p => !['<', '=', '>'].includes(p[2]))) fail(tid, q, 'bad symbol');
      if (!checkQuestion(q, q.pairs.map(p => p[2]))) fail(tid, q, 'own answer fails');
    } else if (q.type === 'blanks') {
      const slots = new Set([...q.template.matchAll(/\{(?:[mf]:)?([\d,]+)\}/g)].flatMap(m => m[1].split(',').map(Number)));
      if (slots.size !== q.blanks.length) fail(tid, q, `template has ${slots.size} slots, ${q.blanks.length} blanks`);
      if (!checkQuestion(q, q.blanks.map(b => answerText(b)))) fail(tid, q, 'own answer fails');
      // "Show me how" types the answer into the box, so it must not be a raw decimal like -1.3333333333333333
      for (const b of q.blanks) if (/\d\.\d{6}/.test(answerText(b))) fail(tid, q, `shows ${answerText(b)}: store the fraction as text, e.g. '-4/3'`);
      if (/^\{0\} (and|or) \{1\}$/.test(q.template) && /two numbers/i.test(q.prompt)) fail(tid, q, 'say which number goes in which box');
    } else if (q.type === 'proof') {
      if (!q.checklist || q.checklist.length < 2) fail(tid, q, 'proof needs a checklist');
    } else fail(tid, q, 'unknown type ' + q.type);
  }
}
// Pilot features: try-first answers, the opening puzzle, and its expression checks.
for (const [tid, t] of Object.entries(TOPICS)) {
  const tries = (t.types || []).map((ty, k) => [`try${k + 1}`, ty.master?.try]).filter(x => x[1]);
  if (t.hook) {
    tries.push(['hook-try', t.hook.try]);
    for (const r of t.hook.build?.rows || []) { n++; if (!checkBlank({ kind: 'expr', answer: r.answer }, r.show || r.answer)) { bad++; console.log(`FAIL ${tid}/hook build: ${r.answer}`); } }
    const q = t.hook.decide;
    if (q) { n++; if (!q.hint || !q.solution) fail(tid, q, 'hook question needs hint and solution'); if (!checkQuestion(q, q.type === 'mcq' ? [].concat(q.answer) : q.blanks.map(b => answerText(b)))) fail(tid, q, 'own answer fails'); }
  }
  for (const [name, spec] of tries) {
    n++;
    const slots = new Set([...spec.template.matchAll(/\{(?:[mf]:)?([\d,]+)\}/g)].flatMap(m => m[1].split(',').map(Number)));
    if (slots.size !== spec.blanks.length) { bad++; console.log(`FAIL ${tid}/${name}: template slots`); }
    if (!spec.blanks.every(b => checkBlank(b, answerText(b)))) { bad++; console.log(`FAIL ${tid}/${name}: own answer fails`); }
    if (spec.nudge && typeof spec.nudge(spec.blanks.map(() => '1')) !== 'string') { bad++; console.log(`FAIL ${tid}/${name}: nudge`); }
  }
}
// parser sanity
const pc = [[{ answer: 0.625 }, '.625', true], [{ answer: 0.625 }, '5/8', true], [{ answer: 2.75 }, '2 3/4', true], [{ answer: 30 }, '30 cm', true], [{ answer: 30 }, '$30', true], [{ answer: 30 }, '3O', false], [{ answer: 7 }, '', false], [{ answer: -5 }, '-5', true], [{ answer: -5 }, '−5', true], [{ answer: -5 }, '5', false], [{ answer: -1.75 }, '-1 3/4', true], [{ answer: -0.75 }, '-3/4', true]];
pc.push([{ kind: 'set', answer: [3, 5] }, '5 or 3', true], [{ kind: 'set', answer: [3, 5] }, '3', false], [{ kind: 'set', answer: [-0.5, 4] }, 'x=-1/2, x=4', true],
  [{ kind: 'pair', answer: [2, -1] }, '(2, −1)', true], [{ kind: 'pair', answer: [2, -1] }, '(-1, 2)', false],
  [{ kind: 'ineq', answer: 'm<2' }, '2>m', true], [{ kind: 'ineq', answer: 'm<2' }, 'm<=2', false], [{ kind: 'ineq', answer: '-1<=x<3' }, '-1 ≤ x < 3', true],
  [{ kind: 'expr', answer: '3x-4' }, '-(4-3x)', true], [{ kind: 'expr', answer: '3x-4', simplified: true }, '-(4-3x)', false], [{ kind: 'expr', answer: '3x-4' }, '3x+4', false],
  [{ kind: 'exact', answer: '2√6' }, '2sqrt6', true], [{ kind: 'exact', answer: '2√6' }, '√24', true], [{ kind: 'exact', answer: '2√6' }, '4.9', false], [{ kind: 'exact', answer: '2√6' }, '2x', false],
  [{ kind: 'exact', answer: '2-√3' }, '2 − √3', true], [{ kind: 'exact', answer: '3π' }, '3pi', true], [{ kind: 'set', answer: ['1+√2', '1-√2'] }, '1-sqrt2 or 1+sqrt2', true],
  [{ kind: 'pair', answer: ['√3', 1] }, '(sqrt3, 1)', true], [{ kind: 'ineq', answer: 'k>-9/4' }, 'k > -2.25', true]);
// commas only as thousands separators
pc.push([{ answer: 25 }, '2,5', false], [{ answer: 25 }, '25', true], [{ answer: 1200 }, '1,200', true], [{ answer: 1200 }, '1 200', true], [{ answer: 1200 }, '12,00', false], [{ answer: 1200 }, '1,2,00', false],
  [{ answer: 1234567.5 }, '$1,234,567.5', true], [{ answer: 2.5 }, '2,5', false], [{ answer: 500 }, '0,500', false], [{ kind: 'exact', answer: '10' }, '2,5', false],
  [{ kind: 'set', answer: [2, 5] }, '2,5', true], [{ kind: 'set', answer: [2026, 2027] }, '2,026 or 2,027', true], [{ kind: 'pair', answer: [2, 5] }, '(2,5)', true]);
// two numbers side by side are not multiplied; mixed numbers work in every kind of box
pc.push([{ kind: 'exact', answer: '10' }, '2 5', false], [{ kind: 'exact', answer: '7/4+√3' }, '1 3/4 + √3', true], [{ kind: 'expr', answer: '3x/2' }, '1 1/2x', true], [{ kind: 'expr', answer: 'x/2' }, '1 1/2x', false],
  [{ kind: 'pair', answer: ['11/4', '11/4'] }, '(2 3/4, 2 3/4)', true], [{ kind: 'pair', answer: [2, -1] }, '2 -1', true],
  [{ kind: 'ineq', answer: 'x<3/2' }, 'x < 1 1/2', true], [{ kind: 'ineq', answer: 'x<11/2' }, 'x < 1 1/2', false], [{ kind: 'ineq', answer: 'x>=3' }, 'x > = 3', true]);
// signs, units, near misses
pc.push([{ answer: 5 }, '+5', true], [{ answer: -5 }, '- 5', true], [{ answer: 785 }, '785 cm³', true], [{ answer: 20 }, '20%', true], [{ answer: 12.5 }, 'S$12.50', true],
  [{ answer: '5/12' }, '10/24 m', false], [{ answer: '1 1/4102650' }, '1 1/4102650', true], [{ answer: '1 1/4102650' }, '1 1/4104675', false], [{ answer: '2/3' }, '0.6666666667', true]);
// "Nearly there! Your fraction has the right value" is only for a fraction that does
for (const [b, v, exp] of [[{ answer: 0.75 }, '6/8', true], [{ answer: 0.75 }, '4/8', false], [{ answer: 0.75 }, '3/4', false], [{ answer: '-4/3' }, '-8/6', true]]) if (rightButUnreduced(b, v) !== exp) { bad++; console.log('NUDGE FAIL', b, v); }
for (const [b, v, exp] of pc) if (checkBlank(b, v) !== exp) { bad++; console.log('PARSER FAIL', b, v); }
console.log(`${n} questions checked, ${bad} problems`);
process.exit(bad ? 1 : 0);
