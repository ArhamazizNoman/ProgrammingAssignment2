// node tests/check.js : checks content structure and recomputes key numbers.
const path = require('path'), root = path.join(__dirname, '..');
globalThis.katex = require(path.join(root, 'vendor/katex/katex.min.js'));
for (const f of ['js/parse.js', 'js/stats.js', 'js/practice.js', 'content/stats1.js', 'content/stats2.js']) require(path.join(root, f));
let bad = 0;
const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
const near = (a, b, t, m) => ok(Math.abs(a - b) <= t, `${m}: ${a} vs ${b}`);
const tex = (s, m) => { const h = md(s); ok(!h.includes('katex-error'), 'math in ' + m); ok(!/:::|\{\{|\$/.test(h.replace(/<annotation[\s\S]*?<\/annotation>/g, '')), 'leftover markup in ' + m); };
ok(CH.length === 8, 'eight chapters');
for (const c of CH) {
  ok(c.quiz.length === 10, c.id + ' has 10 quiz questions'); ok(c.exams.length >= 2, c.id + ' written questions');
  c.quiz.forEach((q, i) => { ok(q.e && (q.o.length === 4 ? new Set(q.o).size === 4 : isFinite(q.n) && isFinite(q.tol)), `${c.id} quiz ${i + 1}`); [q.q, q.e, ...q.o].forEach(s => tex(s, `${c.id} quiz ${i + 1}`)); });
  c.sections.forEach(s => s.blocks.forEach(b => { if (!/^\s*\{\{/.test(b.s)) tex(b.s.replace(/\{\{.*?\}\}/g, ''), `${c.id}/${s.id}/${b.title || ''}`); }));
  c.exams.forEach(e => { tex(e.q, c.id + ' exam'); tex(e.a, c.id + ' exam'); });
  for (const g of PR[c.id]) for (let i = 0; i < 200; i++) { const p = g(); ok(isFinite(p.a), c.id + ' practice finite'); if (i < 3) { tex(p.q, c.id + ' practice'); tex(p.e, c.id + ' practice: ' + p.e); } }
  const ids = c.sections.flatMap(s => [s.id, ...s.blocks.filter(b => b.id).map(b => b.id)]); ok(new Set(ids).size === ids.length, c.id + ' unique ids');
}
// distribution functions against SciPy values
near(ST.N(1.5), .9331928, 1e-6, 'N'); near(ST.invN(.975), 1.959964, 1e-5, 'invN'); near(ST.invT(.975, 8), 2.306004, 1e-5, 't8'); near(ST.invT(.975, 20), 2.085963, 1e-5, 't20');
near(ST.invX2(.95, 19), 30.143527, 1e-4, 'chi19'); near(ST.invX2(.025, 19), 8.906516, 1e-4, 'chi19 lower'); near(ST.invF(.975, 9, 11), 3.587899, 1e-4, 'F'); near(1 - ST.F(2.5, 9, 11), .077099, 1e-5, 'F p'); near(ST.binom(3, 10, .4), .2149908, 1e-6, 'binom'); near(ST.pois(3, 2), .1804470, 1e-6, 'pois');
// worked examples
const raw = '32, 61, 57, 46, 70, 65, 81, 50, 59, 43, 66, 74, 55, 62, 39, 68, 51, 48, 60, 85, 54, 63, 35, 69, 58, 45, 76, 61, 52, 67, 41, 72, 56, 64, 88, 49, 37, 65, 55, 79'.split(', ').map(Number);
ok(raw.length === 40, '40 marks'); near(ST.mean(raw), 58.95, 1e-9, 'raw mean');
[4, 6, 10, 12, 5, 3].forEach((f, i) => near(raw.filter(x => x >= 30 + 10 * i && x < 40 + 10 * i).length, f, 0, 'class ' + i));
const m = ST.linreg([45, 50, 53, 60, 62, 68, 74, 76].map((y, i) => [i + 1, y])); near(m.b, 4.571, .001, 'slope'); near(m.a, 40.43, .01, 'intercept'); near(m.r, .995, .001, 'r');
const h = [[500, 10, 30], [300, 20, 35], [200, 30, 35]]; near(h.reduce((t, [N, S, n]) => t + (N / 1000) ** 2 * S * S / n * (1 - n / N), 0), 2.54, .005, 'Neyman');
console.log(bad ? bad + ' problems' : `All checks passed: ${CH.length} chapters, ${CH.reduce((t, c) => t + c.sections.length, 0)} sections, ${CH.reduce((t, c) => t + c.quiz.length, 0)} quiz questions, ${CH.reduce((t, c) => t + c.exams.length, 0)} written questions, ${CH.reduce((t, c) => t + c.formulas.length, 0)} formulas, ${CH.reduce((t, c) => t + c.defs.length, 0)} definitions`);
process.exit(bad ? 1 : 0);
