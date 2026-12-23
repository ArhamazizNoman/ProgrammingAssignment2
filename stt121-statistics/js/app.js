// Pages, progress, quiz, mock exam and flashcards.
{
  const main = $('#main'), KEY = 'stt121';
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const dayNo = s => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
  const FRESH = { read: {}, best: {}, prac: 0, exams: [], days: [], got: {}, know: {}, day: null, run: null, last: '' };
  let S = { ...FRESH }, pending = null, timer = null, pr = null;
  try { S = { ...FRESH, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

  /* ---------- progress ---------- */
  const LV = [[0, 'Observer'], [100, 'Collector'], [250, 'Tabulator'], [500, 'Estimator'], [850, 'Analyst'], [1250, 'Inference maker'], [1700, 'Statistician']];
  const secs = CH.flatMap(c => c.sections.map(s => c.id + '/' + s.id));
  const readN = c => c.sections.filter(s => S.read[c.id + '/' + s.id]).length;
  const xp = () => secs.filter(k => S.read[k]).length * 10 + CH.reduce((t, c) => t + (S.best[c.id] || 0) * 10, 0) + S.prac * 2 + S.exams.reduce((t, e) => t + e.c * 3, 0);
  const level = x => { let i = 0; while (LV[i + 1] && x >= LV[i + 1][0]) i++; return { i, name: LV[i][1], lo: LV[i][0], hi: LV[i + 1]?.[0] }; };
  const pct = c => (S.best[c.id] || 0) / c.quiz.length;
  const starN = p => p >= .9 ? 3 : p >= .7 ? 2 : p >= .5 ? 1 : 0;
  const stars = n => `<span class="stars" role="img" aria-label="${n} of 3 stars">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>`;
  const streak = () => { const D = new Set(S.days.map(dayNo)); let t = dayNo(today()); if (!D.has(t)) t--; let n = 0; while (D.has(t)) { n++; t--; } return n; };
  const BADGES = [
    ['first', 'First step', 'Read one section', () => secs.some(k => S.read[k])],
    ['quiz', 'Tested', 'Finish a chapter quiz', () => Object.keys(S.best).length > 0],
    ['full', 'Full marks', 'Score 100 % in a chapter quiz', () => CH.some(c => pct(c) === 1)],
    ['s3', 'Three in a row', 'Study on 3 consecutive days', () => streak() >= 3],
    ['s7', 'One full week', 'Study on 7 consecutive days', () => streak() >= 7],
    ['p25', 'Calculator', 'Solve 25 practice problems', () => S.prac >= 25],
    ['cards', 'Good memory', 'Mark 30 flashcards as known', () => Object.keys(S.know).length >= 30],
    ['read', 'Syllabus complete', 'Read every section', () => secs.every(k => S.read[k])],
    ['exam', 'Exam ready', 'Score 70 % or more in a mock exam of 20 or more questions', () => S.exams.some(e => e.n >= 20 && e.c / e.n >= .7)],
    ['all', 'Significant result', 'Earn 2 stars in all 8 chapters', () => CH.every(c => starN(pct(c)) >= 2)]
  ];
  const toast = t => { const p = document.createElement('p'); p.textContent = t; $('#toast').append(p); setTimeout(() => p.remove(), 3500); };
  function act(change) { // every scored action goes through here
    const a = xp(), l = level(a).i, d = today();
    if (S.day?.d !== d) S.day = { d, x: a };
    change();
    if (!S.days.includes(d)) S.days = [...S.days, d].slice(-400);
    const b = xp(), m = level(b);
    if (b > a) toast(`+${b - a} XP`);
    if (m.i > l) toast(`Level ${m.i + 1}: ${m.name}`);
    for (const [id, name, , ok] of BADGES) if (!S.got[id] && ok()) { S.got[id] = d; toast(`Badge earned: ${name}`); }
    keep();
  }
  const dayXP = () => S.day?.d === today() ? Math.max(0, xp() - S.day.x) : 0;

  /* ---------- pages ---------- */
  const PAGES = { home, formulas, tables, flashcards, exam, progress, references };
  function home() {
    const x = xp(), L = level(x), cur = CH.find(c => c.id === S.last) || CH[0];
    main.innerHTML = `<div class="band hero"><div class="in"><div><h1>Statistics for physics honours</h1><p>The full STT 121 syllabus in eight chapters, with derivations, worked examples and tools to try. Each chapter ends with a quiz.</p>
      <div class="acts"><a class="btn pri" href="#${cur.id}">${S.last ? 'Continue' : 'Start'}: ${cur.short}</a><a class="btn ghost" href="#exam">Take a mock exam</a></div>
      <div class="lv"><div><b>${L.name}</b><span>Level ${L.i + 1}, ${x} XP</span></div><div><b>${streak()}</b><span>day streak</span></div><div><b>${dayXP()} / 50</b><span>XP today</span></div></div></div>
      <div class="board"><canvas id="galton" role="img" aria-label="Galton board. Balls bounce through rows of pins and collect in bins that follow the binomial distribution."></canvas>
      <div class="row"><label for="ga-p">Chance of going right <output id="ga-p-o"></output><input type="range" id="ga-p" min="0.2" max="0.8" step="0.05" value="${esc(val('ga-p', .5))}"></label><button type="button" id="ga-go">Drop 100</button><button type="button" id="ga-x">Reset</button></div>
      <p class="cap">Galton board: 12 rows of pins. The line is the binomial distribution, chapter 6.</p></div></div></div>
      <div class="band"><div class="in"><h2>Chapters</h2><ol class="chaps">${CH.map(c => `<li><a href="#${c.id}"><span class="no">${c.n}</span><div><h3>${c.title}</h3><p>${c.blurb}</p><div class="meter" role="img" aria-label="${readN(c)} of ${c.sections.length} sections read"><i style="width:${readN(c) / c.sections.length * 100}%"></i></div></div>${stars(starN(pct(c)))}</a></li>`).join('')}</ol></div></div>
      <div class="band quick"><div class="in"><h2>Revise</h2><div class="trio"><div><h3>Formula sheet</h3><p>${CH.reduce((t, c) => t + c.formulas.length, 0)} formulas from all chapters, searchable.</p><a href="#formulas">Open formulas</a></div><div><h3>Statistical tables</h3><p>z, t, χ² and F, with a p-value calculator.</p><a href="#tables">Open tables</a></div><div><h3>Flashcards</h3><p>Definitions and formulas to test your memory.</p><a href="#flashcards">Open flashcards</a></div><div><h3>Mock exam</h3><p>Timed questions from any chapters you choose.</p><a href="#exam">Set up an exam</a></div></div></div></div>`;
    galton();
  }

  function galton() {
    const cv = $('#galton'), g = cv.getContext('2d'), R = 12, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let bins, balls, queue, W, H, raf, last = 0, acc = 0;
    const p = () => V('ga-p'), path = () => Array.from({ length: R }, () => +(Math.random() < p()));
    const size = () => { const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); draw(); };
    const reset = n => { bins = Array(R + 1).fill(0); balls = []; queue = 0; for (let i = 0; i < n; i++) bins[ST.sum(path())]++; };
    const top = 22, sx = () => W / (R + 1.4), pinH = () => H * .5, X = (row, k) => W / 2 + (k - row / 2) * sx(), Y = r => top + r * pinH() / R;
    function draw() {
      if (!W) return;
      g.clearRect(0, 0, W, H);
      const floor = H - 22, room = floor - pinH() - top - 26, n = ST.sum(bins), pk = Math.max(...bins.map((_, i) => ST.binom(i, R, p()))), scale = room * .84 / pk, bw = sx() * .78;
      g.fillStyle = '#c9d4ff';
      for (let r = 0; r < R; r++) for (let k = 0; k <= r; k++) { g.beginPath(); g.arc(X(r, k), Y(r), 2.6, 0, 7); g.fill(); }
      g.fillStyle = '#ff7a3d';
      bins.forEach((b, i) => { const h = n ? Math.min(room, b / n * scale) : 0; g.beginPath(); g.roundRect(X(R, i) - bw / 2, floor - h, bw, h, h > 4 ? [4, 4, 0, 0] : 0); g.fill(); });
      g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath();
      bins.forEach((_, i) => { const y = floor - ST.binom(i, R, p()) * scale; i ? g.lineTo(X(R, i), y) : g.moveTo(X(R, i), y); }); g.stroke();
      g.fillStyle = '#fff'; g.font = '13px "Source Sans 3",sans-serif'; g.textAlign = 'center';
      bins.forEach((_, i) => g.fillText(i, X(R, i), H - 6)); g.textAlign = 'left'; g.fillText(n + ' balls', 4, 15);
      g.fillStyle = '#ff7a3d';
      for (const b of balls) { const i = Math.min(R - 1, Math.floor(b.t)), f = b.t - i, k = ST.sum(b.p.slice(0, i)), x = X(i, k) + (b.p[i] - .5) * sx() * f, y = Y(i) - 6 + f * f * pinH() / R - Math.sin(f * Math.PI) * 5; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); }
    }
    function tick(t) {
      if (!cv.isConnected) return;
      const dt = Math.min(50, t - last); last = t; acc += dt;
      if (queue && acc > 45) { acc = 0; queue--; balls.push({ p: path(), t: 0 }); }
      for (const b of balls) b.t += dt / 85;
      balls = balls.filter(b => b.t < R || (bins[ST.sum(b.p)]++, false));
      draw();
      raf = queue || balls.length ? requestAnimationFrame(tick) : 0;
    }
    const drop = n => { if (still) { for (let i = 0; i < n; i++) bins[ST.sum(path())]++; draw(); } else { queue += n; if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } } };
    $('#ga-p-o').value = p(); reset(400);
    const ro = new ResizeObserver(size); ro.observe(cv); watchers.push(ro);
    $('#ga-go').onclick = () => drop(100); $('#ga-x').onclick = () => { reset(0); draw(); };
    $('#ga-p').oninput = () => { $('#ga-p-o').value = p(); reset(400); draw(); };
    drop(40);
  }

  function chapterPage(c) {
    S.last = c.id; keep();
    const extra = [['written', 'Written questions'], ['practice', 'Practice problems'], ['quiz', 'Chapter quiz']], done = s => S.read[c.id + '/' + s.id];
    const nav = [...c.sections.map(s => [s.id, s.title, done(s)]), ...extra].map(([i, t, d]) => `<button type="button" data-go="${i}" class="${d ? 'done' : ''}">${t}</button>`).join('');
    const prev = CH[c.n - 2], next = CH[c.n];
    main.innerHTML = `<div class="band chead"><div class="in"><p class="n">Chapter ${c.n} of ${CH.length}</p><h1>${c.title}</h1><p>${c.blurb}</p><div class="jump scroll">${nav}</div></div></div>
      <div class="band"><div class="in wrap"><nav class="side" aria-label="Sections">${nav}</nav><article>
      ${c.sections.map(s => `<section id="${s.id}"><h2>${s.title}</h2>${s.blocks.map(blockHTML).join('')}<button type="button" data-read="${s.id}" aria-pressed="${!!done(s)}">${done(s) ? 'Read' : 'Mark as read, +10 XP'}</button></section>`).join('')}
      <section id="written"><h2>Written questions</h2><p>Try each on paper first, then open the model answer.</p>${c.exams.map(e => `<details><summary>${mdi(e.q)} <small>(${e.marks} marks)</small></summary><div>${md(e.a)}</div></details>`).join('')}</section>
      <section id="practice"><h2>Practice problems</h2><p>New numbers every time. Answers within 1 % are accepted. Each correct answer earns 2 XP.</p><div class="quiz" id="pbox"></div></section>
      <section id="quiz"><h2>Chapter quiz</h2><div class="quiz" id="qbox"></div></section>
      <div class="nx">${prev ? `<a class="btn" href="#${prev.id}">Previous: ${prev.short}</a>` : '<span></span>'}${next ? `<a class="btn pri" href="#${next.id}">Next: ${next.short}</a>` : '<a class="btn pri" href="#exam">Take the mock exam</a>'}</div></article></div></div>`;
    $$('.tool[data-tool]').forEach(e => TOOLS[e.dataset.tool](e));
    $$('.fig[data-fig]').forEach(e => { e.classList.add('chart'); FIGS[e.dataset.fig](e); });
    main.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.go) $('#' + b.dataset.go)?.scrollIntoView();
      if (b.dataset.read) {
        const k = c.id + '/' + b.dataset.read;
        act(() => { S.read[k] ? delete S.read[k] : S.read[k] = 1; });
        b.setAttribute('aria-pressed', !!S.read[k]); b.textContent = S.read[k] ? 'Read' : 'Mark as read, +10 XP';
        $$(`[data-go="${b.dataset.read}"]`).forEach(n => n.classList.toggle('done', !!S.read[k]));
      }
    };
    newProblem(c);
    if (S.run?.kind === c.id) drawQ(); else quizIntro(c);
  }

  /* ---------- practice ---------- */
  const readNum = s => { s = s.trim().replace(/−/g, '-').replace(/,/g, '').replace(/%$/, '').trim(); const m = s.match(/^(-?[\d.]+)\s*\/\s*([\d.]+)$/); return m ? m[1] / m[2] : s === '' ? NaN : Number(s); };
  function newProblem(c) {
    const L = PR[c.id]; let g; do g = L[Math.random() * L.length | 0]; while (L.length > 1 && g === pr?.g);
    pr = { g, ...g(), done: false };
    const box = $('#pbox');
    box.innerHTML = `<p class="q">${mdi(pr.q)}</p><form class="ans"><input id="pans" inputmode="text" autocomplete="off" aria-label="Your answer"><button class="pri">Check</button></form><div id="pfb" aria-live="polite"></div><button type="button" id="pnew">New problem</button>`;
    $('#pnew').onclick = () => newProblem(c);
    $('form', box).onsubmit = e => {
      e.preventDefault(); const v = readNum($('#pans').value);
      if (isNaN(v)) { $('#pfb').innerHTML = bad('Type a number, such as 0.35 or 7/20.'); return; }
      const ok = Math.abs(v - pr.a) <= Math.max(Math.abs(pr.a) * .01, pr.tol || .0006);
      $('#pfb').innerHTML = `<div class="fb"><b class="${ok ? 'y' : 'n'}">${ok ? 'Correct.' : 'Not right.'}</b> ${mdi(pr.e)}</div>`;
      $('#pans').disabled = true; $('form button', box).disabled = true;
      if (ok && !pr.done) act(() => S.prac++);
      pr.done = true; $('#pnew').focus();
    };
  }

  /* ---------- quiz and exam ---------- */
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const item = r => CH.find(c => c.id === r[0]).quiz[r[1]];
  const start = (kind, refs, end) => { S.run = { kind, end, i: 0, qs: shuffle(refs).map(r => ({ r, o: shuffle(item(r).o.map((_, i) => i)), a: null })) }; keep(); drawQ(); };
  const right = q => { const t = item(q.r); return q.a !== null && (t.o.length ? q.a === 0 : Math.abs(q.a - t.n) <= (t.tol || 0) + Math.abs(t.n) * 1e-3 + 1e-9); };
  const box = () => $('#qbox');
  function quizIntro(c) {
    const b = S.best[c.id];
    box().innerHTML = `<p class="q">${c.quiz.length} questions on ${c.short.toLowerCase()}</p><p>${b === undefined ? 'Each correct answer earns 10 XP. Get 50 %, 70 % and 90 % for one, two and three stars.' : `Best score ${b} of ${c.quiz.length}. ${stars(starN(pct(c)))}<br>Only an improvement on your best score earns more XP.`}</p><button type="button" class="pri" id="qgo">${b === undefined ? 'Start quiz' : 'Try again'}</button>`;
    $('#qgo').onclick = () => start(c.id, c.quiz.map((_, i) => [c.id, i]));
  }
  function drawQ() {
    const run = S.run, ex = run.kind === 'exam', q = run.qs[run.i], t = item(q.r), n = run.qs.length, shown = !ex && q.a !== null, last = run.i === n - 1;
    const answered = run.qs.filter(k => k.a !== null).length;
    box().innerHTML = `<p class="hint">Question ${run.i + 1} of ${n}${ex ? `. ${answered} answered. Time left <b id="clock"></b>` : ''}</p>${ex ? `<div class="dots">${run.qs.map((k, i) => `<button type="button" data-i="${i}" class="${k.a !== null ? 'has' : ''}" aria-pressed="${i === run.i}" aria-label="Question ${i + 1}${k.a !== null ? ', answered' : ''}">${i + 1}</button>`).join('')}</div>` : `<div class="meter"><i style="width:${(run.i + (shown ? 1 : 0)) / n * 100}%"></i></div>`}
      <p class="q">${mdi(t.q)}</p>${t.o.length ? `<div class="opts">${q.o.map(i => `<button type="button" data-o="${i}" ${shown ? 'disabled' : ''} class="${shown ? i === 0 ? 'good' : i === q.a ? 'badx' : '' : ex && q.a === i ? 'sel' : ''}"><span>${mdi(t.o[i])}</span></button>`).join('')}</div>`
        : `<form class="ans"><input id="qans" inputmode="text" autocomplete="off" aria-label="Your answer" value="${q.a ?? ''}" ${shown ? `disabled class="${right(q) ? 'good' : 'badx'}"` : ''}>${shown ? '' : `<button class="${ex ? '' : 'pri'}">${ex ? 'Save' : 'Check'}</button>`}</form><div id="qerr"></div>`}
      <div aria-live="polite">${shown ? `<div class="fb"><b class="${right(q) ? 'y' : 'n'}">${right(q) ? 'Correct.' : t.o.length ? 'Not right.' : `Not right. The answer is ${t.n}.`}</b> ${mdi(t.e)}</div>` : ''}</div>
      <div class="acts">${ex ? `<button type="button" id="qprev" ${run.i ? '' : 'disabled'}>Previous</button>${last ? '' : '<button type="button" id="qnext">Next</button>'}<button type="button" class="pri" id="qend">Finish exam</button>` : shown ? `<button type="button" class="pri" id="qnext">${last ? 'See result' : 'Next question'}</button>` : ''}</div>`;
    const set = v => { q.a = v; keep(); drawQ(); (ex ? $('#qnext') : $('#qnext'))?.focus({ preventScroll: true }); };
    $$('[data-o]', box()).forEach(b => b.onclick = () => set(+b.dataset.o));
    $$('[data-i]', box()).forEach(b => b.onclick = () => { run.i = +b.dataset.i; keep(); drawQ(); });
    const f = $('form', box()); if (f) f.onsubmit = e => { e.preventDefault(); const v = readNum($('#qans').value); isNaN(v) ? $('#qerr').innerHTML = bad('Type a number, such as 0.35 or 7/20.') : set(v); };
    if ($('#qnext')) $('#qnext').onclick = () => { if (last) finish(); else { run.i++; keep(); drawQ(); } };
    if ($('#qprev')) $('#qprev').onclick = () => { run.i--; keep(); drawQ(); };
    if ($('#qend')) $('#qend').onclick = e => { const left = n - run.qs.filter(k => k.a !== null).length; if (left && !e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = `${left} unanswered. Finish anyway?`; } else finish(); };
    if (ex) clock();
  }
  function clock() {
    clearInterval(timer);
    const go = () => { const el = $('#clock'); if (!el || !S.run) return clearInterval(timer); const s = Math.round((S.run.end - Date.now()) / 1000); if (s <= 0) { toast('Time is up'); finish(); } else el.textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; };
    timer = setInterval(go, 1000); go();
  }
  function finish() {
    clearInterval(timer);
    const run = S.run, n = run.qs.length, c = run.qs.filter(right).length, ex = run.kind === 'exam', ch = CH.find(k => k.id === run.kind);
    act(() => { S.run = null; if (ex) S.exams = [...S.exams, { d: today(), n, c }].slice(-50); else S.best[ch.id] = Math.max(S.best[ch.id] || 0, c); });
    const weak = ex ? CH.map(k => { const q = run.qs.filter(a => a.r[0] === k.id); return q.length ? [k, q.filter(right).length, q.length] : null; }).filter(Boolean) : [];
    box().innerHTML = `<p class="score">${c} / ${n}</p>${stars(starN(c / n))}<p>${c / n >= .9 ? 'Excellent.' : c / n >= .7 ? 'Good. Review the questions you missed.' : c / n >= .5 ? 'A pass. Read the related sections again.' : 'Read the chapter again, then retry.'}</p>
      ${ex ? `<h3>By chapter</h3>${weak.map(([k, a, b]) => `<div class="hb"><a href="#${k.id}">${k.short}</a><b><i class="k1" style="width:${a / b * 100}%"></i></b><span>${a} / ${b}</span></div>`).join('')}` : ''}
      <h3>Review</h3>${run.qs.map(q => { const t = item(q.r), ok = right(q); return `<details><summary><span class="${ok ? '' : 'warn'}">${ok ? '✓' : '✗'}</span> ${mdi(t.q)}</summary><div><p>${ok ? '' : `Your answer: ${q.a === null ? 'none' : t.o.length ? mdi(t.o[q.a]) : q.a}. `}Correct answer: ${t.o.length ? mdi(t.o[0]) : t.n}.</p><p>${mdi(t.e)}</p></div></details>`; }).join('')}
      <div class="acts"><button type="button" class="pri" id="again">${ex ? 'New exam' : 'Try again'}</button></div>`;
    $('#again').onclick = () => ex ? exam() : start(ch.id, ch.quiz.map((_, i) => [ch.id, i]));
    (ex ? main : $('#quiz')).scrollIntoView();
  }

  const page = (t, intro, body) => `<div class="band pg"><div class="in"><h1>${t}</h1><p>${intro}</p>${body}</div></div>`;
  function exam() {
    if (S.run?.kind === 'exam') { main.innerHTML = page('Mock exam', 'Answers are marked when you finish.', '<div class="quiz" id="qbox"></div>'); return drawQ(); }
    main.innerHTML = page('Mock exam', 'Questions are drawn at random. You see the marking and a chapter breakdown at the end. Each correct answer earns 3 XP.', `<form id="ef"><fieldset style="border:0;padding:0;margin:0 0 20px"><legend style="font-weight:700;margin-bottom:8px">Chapters</legend><div class="cols">${CH.map(c => `<label for="ex-${c.id}" style="display:flex;align-items:center;gap:10px;font-weight:400;font-size:17px"><input type="checkbox" id="ex-${c.id}" checked style="width:22px;min-height:22px;margin:0;accent-color:var(--s1)">${c.short}</label>`).join('')}</div></fieldset>
      <div class="row" style="max-width:520px">${pick('ex-n', 'Questions', [['10', '10'], ['20', '20'], ['40', '40'], ['80', 'All 80']], '20')}${pick('ex-t', 'Time per question', [['60', '1 minute'], ['90', '1.5 minutes'], ['120', '2 minutes']], '90')}</div><div id="eerr"></div><button class="pri">Start exam</button></form><div class="quiz" id="qbox" hidden></div>
      ${S.exams.length ? `<h2>Your past exams</h2>${S.exams.slice(-8).reverse().map(e => `<div class="hb"><span>${e.d}</span><b><i class="k1" style="width:${e.c / e.n * 100}%"></i></b><span>${e.c} / ${e.n}</span></div>`).join('')}` : ''}`);
    $('#ef').onsubmit = e => {
      e.preventDefault(); const cs = CH.filter(c => $('#ex-' + c.id).checked);
      if (!cs.length) { $('#eerr').innerHTML = bad('Choose at least one chapter.'); return; }
      const refs = shuffle(cs.flatMap(c => c.quiz.map((_, i) => [c.id, i]))).slice(0, +$('#ex-n').value);
      $('#ef').hidden = true; $('#qbox').hidden = false; start('exam', refs, Date.now() + refs.length * +$('#ex-t').value * 1000);
    };
  }

  function formulas() {
    main.innerHTML = page('Formula sheet', 'Every formula in the course, by chapter.', `<label for="fq" style="max-width:420px">Filter formulas<input type="search" id="fq" placeholder="for example: variance" autocomplete="off"></label><div class="sheet">${CH.map(c => `<h2 data-c="${c.id}"><a href="#${c.id}">${c.title}</a></h2>${c.formulas.map(b => `<div class="box formula" data-c="${c.id}" data-s="${esc((b.title + ' ' + c.title + ' ' + b.s).toLowerCase())}"><h4>${mdi(b.title)}</h4>${md(b.s)}</div>`).join('')}`).join('')}</div><p id="fnone" hidden>No formula matches. Try a shorter word.</p>`);
    $('#fq').oninput = e => { const q = e.target.value.trim().toLowerCase(), on = new Set(); $$('.sheet .box').forEach(b => { b.hidden = !b.dataset.s.includes(q); if (!b.hidden) on.add(b.dataset.c); }); $$('.sheet h2').forEach(h => h.hidden = !on.has(h.dataset.c)); $('#fnone').hidden = on.size > 0; };
  }

  function tables() {
    const A = [.1, .05, .025, .01, .005], dfs = [...Array(30).keys()].map(i => i + 1), T = (h, rows, cap) => `<div class="scroll"><table class="dense"><caption style="text-align:left;padding-bottom:8px">${cap}</caption><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((x, i) => i ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const N1 = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30], N2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 18, 20, 25, 30, 40, 60, 120];
    const F = a => () => T(['ν₂ \\ ν₁', ...N1], N2.map(m => [m, ...N1.map(n => { const v = ST.invF(1 - a, n, m); return v >= 100 ? v.toFixed(1) : v.toFixed(2); })]), `Upper ${a * 100} % points of F. ν₁ belongs to the numerator.`);
    const K = { z: ['Normal', () => T(['z', ...Array.from({ length: 10 }, (_, i) => '.0' + i)], Array.from({ length: 35 }, (_, r) => [(r / 10).toFixed(1), ...Array.from({ length: 10 }, (_, c) => ST.N(r / 10 + c / 100).toFixed(4))]), 'Area to the left of z, that is P(Z ≤ z). For negative z use 1 − P(Z ≤ |z|).')],
      t: ['Student t', () => T(['ν', ...A], [...dfs, 40, 60, 120].map(v => [v, ...A.map(a => ST.invT(1 - a, v).toFixed(3))]).concat([['∞', ...A.map(a => ST.invN(1 - a).toFixed(3))]]), 'Values of t with the upper-tail area at the head of the column. For a two-tailed test at 5 % use 0.025.')],
      c: ['Chi-square', () => T(['ν', .995, .975, .95, ...A], [...dfs, 40, 50, 60, 100].map(v => [v, ...[.995, .975, .95, ...A].map(a => { const x = ST.invX2(1 - a, v); return x < .1 ? x.toFixed(5) : x.toFixed(3); })]), 'Values of χ² with the upper-tail area at the head of the column.')], f5: ['F, 5 %', F(.05)], f2: ['F, 2.5 %', F(.025)], f1: ['F, 1 %', F(.01)] };
    main.innerHTML = page('Statistical tables', 'Find a p-value or a critical value, or read the printed tables below.', `<div class="tool" id="pv"><h4>Probability calculator</h4><div class="row">${pick('ta-d', 'Distribution', [['z', 'Normal z'], ['t', 'Student t'], ['c', 'Chi-square'], ['f', 'F']], 'z')}${num('ta-a', 'ν₁', 10, 'min="1"')}${num('ta-b', 'ν₂', 12, 'min="1"')}</div><div class="row">${num('ta-x', 'Statistic', 1.96)}${num('ta-p', 'Upper-tail area for critical value', .05, 'min="0" max="1"')}</div><div class="out" aria-live="polite"></div></div><div class="row" id="tabs">${Object.entries(K).map(([k, v]) => `<button type="button" data-k="${k}">${v[0]}</button>`).join('')}</div><div id="tbl"></div>`);
    live($('#pv'), () => {
      const d = $('#ta-d').value, a = V('ta-a'), b = V('ta-b'), x = V('ta-x'), p = V('ta-p');
      $('#ta-a').parentNode.hidden = d === 'z'; $('#ta-b').parentNode.hidden = d !== 'f';
      if ((d !== 'z' && !(a >= 1)) || (d === 'f' && !(b >= 1)) || !isFinite(x) || !(p > 0 && p < 1)) { $('#pv .out').innerHTML = bad('Degrees of freedom must be at least 1 and the area between 0 and 1.'); return; }
      const L = { z: () => ST.N(x), t: () => ST.T(x, a), c: () => ST.X2(x, a), f: () => ST.F(x, a, b) }[d](), q = { z: () => ST.invN(1 - p), t: () => ST.invT(1 - p, a), c: () => ST.invX2(1 - p, a), f: () => ST.invF(1 - p, a, b) }[d]();
      $('#pv .out').innerHTML = facts([['Lower tail', fx(L, 5)], ['Upper tail', fx(1 - L, 5)], ['Two-tailed p', fx(2 * Math.min(L, 1 - L), 5)], ['Critical value', fx(q, 4)]]);
    });
    const show = k => { $('#tbl').innerHTML = K[k][1](); $$('#tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); };
    $('#tabs').onclick = e => e.target.dataset.k && show(e.target.dataset.k); show('z');
  }

  function flashcards() {
    const all = CH.flatMap(c => [...c.defs, ...c.formulas].map(b => ({ b, c, k: c.id + '/' + b.id })));
    let deck, i, open;
    main.innerHTML = page('Flashcards', 'Say the answer aloud, then turn the card. Cards you know leave the deck.', `<div class="row" style="max-width:680px">${pick('fc-c', 'Chapter', [['', 'All chapters'], ...CH.map(c => [c.id, c.short])], '')}${pick('fc-t', 'Type', [['', 'Definitions and formulas'], ['def', 'Definitions'], ['formula', 'Formulas']], '')}</div><div id="fc"></div>`);
    const draw = () => {
      const pool = all.filter(x => (!$('#fc-c').value || x.c.id === $('#fc-c').value) && (!$('#fc-t').value || x.b.t === $('#fc-t').value)), kn = pool.filter(x => S.know[x.k]).length, f = $('#fc');
      if (!deck) { deck = shuffle(pool.filter(x => !S.know[x.k])); i = 0; open = false; }
      const x = deck[i], bar = `<p class="hint">${kn} of ${pool.length} known</p><div class="meter" style="max-width:680px;margin:0 0 16px"><i style="width:${kn / pool.length * 100}%"></i></div>`;
      if (!x) { f.innerHTML = `${bar}<p class="big">Deck finished.</p><div class="acts">${kn < pool.length ? '<button type="button" class="pri" id="fr">Repeat the ones left</button>' : ''}<button type="button" id="fz">Reset these cards</button></div>`; if ($('#fr')) $('#fr').onclick = () => { deck = null; draw(); }; $('#fz').onclick = () => { pool.forEach(p => delete S.know[p.k]); keep(); deck = null; draw(); }; return; }
      f.innerHTML = `${bar}<button type="button" class="flip" id="ff" aria-expanded="${open}"><span class="hint">${x.c.short}, ${x.b.t === 'def' ? 'definition' : 'formula'}</span><b>${mdi(x.b.title)}</b>${open ? `<div>${md(x.b.s)}</div>` : '<span class="hint">Turn the card</span>'}</button><div class="acts" style="margin-top:14px">${open ? '<button type="button" id="fa">Study again</button><button type="button" class="pri" id="fk">I know it</button>' : '<button type="button" class="pri" id="fo">Show answer</button>'}</div>`;
      const turn = () => { open = !open; draw(); ($('#fk') || $('#fo')).focus({ preventScroll: true }); }, nextCard = () => { i++; open = false; draw(); $('#fo')?.focus({ preventScroll: true }); };
      $('#ff').onclick = turn; if ($('#fo')) $('#fo').onclick = turn;
      if ($('#fa')) $('#fa').onclick = () => { deck.push(x); nextCard(); };
      if ($('#fk')) $('#fk').onclick = () => { act(() => S.know[x.k] = 1); nextCard(); };
    };
    $('#fc-c').onchange = $('#fc-t').onchange = () => { deck = null; draw(); }; draw();
  }

  function progress() {
    const x = xp(), L = level(x), n = secs.filter(k => S.read[k]).length;
    main.innerHTML = page('Your progress', L.hi ? `${L.hi - x} XP to reach ${LV[L.i + 1][1]}.` : 'You have reached the highest level.', `<div class="meter" style="max-width:640px;height:12px"><i style="width:${L.hi ? (x - L.lo) / (L.hi - L.lo) * 100 : 100}%"></i></div>
      <div class="stat"><div><b>${x}</b><span>XP, level ${L.i + 1}, ${L.name}</span></div><div><b>${streak()}</b><span>day streak</span></div><div><b>${n} / ${secs.length}</b><span>sections read</span></div><div><b>${S.prac}</b><span>practice problems solved</span></div></div>
      <h2>Quiz results</h2>${CH.map(c => `<div class="hb"><a href="#${c.id}">${c.short}</a><b><i class="k1" style="width:${pct(c) * 100}%"></i></b><span>${S.best[c.id] ?? '–'} / ${c.quiz.length}</span></div>`).join('')}
      <h2>Badges</h2><ul class="badges">${BADGES.map(([id, a, b]) => `<li class="${S.got[id] ? 'got' : ''}"><b>${a}</b><span>${b}${S.got[id] ? `. Earned ${esc(S.got[id])}` : ''}</span></li>`).join('')}</ul>
      <h2>Move or back up progress</h2><p>Progress is saved only in this browser. Copy this code and paste it on another device to continue there.</p><label for="bk" style="max-width:640px">Backup code<textarea id="bk" rows="3" spellcheck="false">${btoa(JSON.stringify({ ...S, run: null }))}</textarea></label><div class="acts"><button type="button" id="bc">Copy code</button><button type="button" id="br">Restore from pasted code</button><button type="button" id="bz">Erase progress</button></div><p id="bm" role="status"></p>`);
    const say = t => $('#bm').textContent = t;
    $('#bc').onclick = async () => { try { await navigator.clipboard.writeText($('#bk').value); say('Copied.'); } catch { $('#bk').select(); say('Copy was blocked. The code is selected: press Ctrl+C or Cmd+C.'); } };
    $('#br').onclick = () => {
      try {
        const o = JSON.parse(atob($('#bk').value.trim())), obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, int = (v, m) => Math.max(0, Math.min(m, Math.floor(+v) || 0)), date = v => /^\d{4}-\d\d-\d\d$/.test(v);
        if (!o || !o.read || !o.best) throw 0;
        S = { ...FRESH, read: Object.fromEntries(secs.filter(k => obj(o.read)[k]).map(k => [k, 1])), best: Object.fromEntries(CH.filter(c => obj(o.best)[c.id] !== undefined).map(c => [c.id, int(o.best[c.id], c.quiz.length)])), prac: int(o.prac, 1e5), know: Object.fromEntries(Object.keys(obj(o.know)).map(k => [k, 1])),
          exams: (Array.isArray(o.exams) ? o.exams : []).filter(e => e && date(e.d)).map(e => { const n = int(e.n, 80) || 1; return { d: e.d, n, c: int(e.c, n) }; }).slice(-50), days: (Array.isArray(o.days) ? o.days : []).filter(date), got: Object.fromEntries(BADGES.filter(b => date(obj(o.got)[b[0]])).map(b => [b[0], o.got[b[0]]])), last: CH.some(c => c.id === o.last) ? o.last : '' };
        keep(); progress(); $('#bm').textContent = 'Progress restored.';
      } catch { say('That code is not valid. Paste the whole code and try again.'); }
    };
    $('#bz').onclick = e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Erase everything?'; } else { S = { ...FRESH, read: {}, best: {}, got: {}, know: {} }; keep(); progress(); } };
  }

  function references() {
    const books = [['Gupta, S. C. and Kapoor, V. K.', 'Fundamentals of Mathematical Statistics'], ['Gupta, S. C. and Kapoor, V. K.', 'Applied Statistics'], ['Devore, J. L.', 'Probability and Statistics for Engineering and the Sciences'], ['Chung, K. L.', 'Elementary Probability Theory with Stochastic Processes'], ['Mostafa, M. G.', 'Methods of Statistics'], ['Hines, W. W. and Montgomery, D. C.', 'Probability and Statistics in Engineering and Management Science'], ['Miller, I. R., Freund, J. E. and Johnson, R.', 'Probability and Statistics for Engineers']];
    const web = [['OpenStax, Introductory Statistics 2e', 'https://openstax.org/books/introductory-statistics-2e/pages/2-introduction', 'Free textbook. Quartiles, skewness and averages (chapters 2 and 3).'], ['NIST/SEMATECH e-Handbook of Statistical Methods', 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm', 'Skewness and kurtosis definitions (chapter 3).'], ['CEC, multiple correlation module', 'https://cec.nic.in/webpath/curriculum/Module/STAT/Paper04_T/14/downloads/faq.pdf', 'Multiple and partial correlation (chapter 4).'], ['Caltech Math 408, lectures 20 and 21', 'https://www.its.caltech.edu/~zuev/teaching/2013Spring/Math408-Lecture-20-21.pdf', 'Stratified sampling and Neyman allocation (chapter 7).'], ['CEC, systematic sampling module', 'https://cec.nic.in/webpath/curriculum/Module/STAT/Paper09_T/21/downloads/script.pdf', 'Variance with intraclass correlation (chapter 7).'], ['Penn State STAT 506, lesson 8', 'https://online.stat.psu.edu/stat506/Lesson08', 'Further reading on systematic sampling (chapter 7).']];
    main.innerHTML = page('References', 'Use the syllabus books for full proofs and more exercises. The text and examples on this site were written for it and are not copied from these books.', `<h2>Books recommended in the syllabus</h2><div class="scroll"><table><thead><tr><th>Author</th><th>Title</th></tr></thead><tbody>${books.map(b => `<tr><td>${b[0]}</td><td>${b[1]}</td></tr>`).join('')}</tbody></table></div><p class="hint">Some names and titles on the printed syllabus are misspelled; the usual published forms are given here.</p><h2>Free online reading</h2><ul>${web.map(w => `<li><a href="${w[1]}">${w[0]}</a>. ${w[2]}</li>`).join('')}</ul><h2>How the numbers were checked</h2><p>The site computes z, t, χ² and F values itself. These, and the main worked examples, were compared with an independent calculation in Python (SciPy).</p>`);
  }

  /* ---------- router, search, tooltip ---------- */
  function route() {
    const h = location.hash.slice(1) || 'home', c = CH.find(k => k.id === h);
    watchers.forEach(w => w.disconnect()); watchers = []; clearInterval(timer); main.onclick = null; $('#tip').hidden = true;
    if (S.run && S.run.kind === 'exam' && S.run.end < Date.now() && h === 'exam') { exam(); return; }
    c ? chapterPage(c) : (PAGES[h] || home)();
    $$('.top nav a').forEach(a => { const on = a.hash === '#' + h || (c && a.hash === '#home'); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    const t = pending && document.getElementById(pending); pending = null;
    if (t) t.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' });
  }
  const index = CH.flatMap(c => [{ t: c.title, s: 'Chapter ' + c.n, c: c.id }, ...c.sections.map(s => ({ t: s.title, s: c.short, c: c.id, id: s.id })), ...c.sections.flatMap(s => s.blocks.filter(b => b.title).map(b => ({ t: b.title, s: c.short + ', ' + ({ def: 'definition', formula: 'formula', ex: 'example', note: 'note' })[b.t], c: c.id, id: b.id })))]);
  const F = $('#find'), hits = $('#hits');
  F.oninput = () => {
    const q = F.value.trim().toLowerCase(); hits.hidden = !q; if (!q) return;
    const r = index.filter(x => x.t.toLowerCase().includes(q)).sort((a, b) => a.t.toLowerCase().indexOf(q) - b.t.toLowerCase().indexOf(q)).slice(0, 12);
    hits.innerHTML = r.length ? r.map(x => `<button type="button" data-c="${x.c}" data-id="${x.id || ''}">${mdi(x.t)}<small>${x.s}</small></button>`).join('') : '<p>Nothing found. Try one word, such as median.</p>';
  };
  hits.onclick = e => { const b = e.target.closest('button'); if (!b) return; hits.hidden = true; F.value = ''; pending = b.dataset.id; if (location.hash === '#' + b.dataset.c) route(); else location.hash = b.dataset.c; };
  F.onkeydown = e => { if (e.key === 'Enter') $('button', hits)?.click(); if (e.key === 'Escape') hits.hidden = true; };
  document.addEventListener('click', e => { if (!e.target.closest('.find')) hits.hidden = true; });
  $('#skip').onclick = e => { e.preventDefault(); main.focus(); };
  document.addEventListener('pointermove', e => { const t = e.target.dataset?.t, tip = $('#tip'); tip.hidden = !t; if (t) { tip.textContent = t; tip.style.left = Math.min(e.clientX + 12, innerWidth - 200) + 'px'; tip.style.top = e.clientY + 16 + 'px'; } });
  document.addEventListener('input', e => { if (e.target.id && e.target.closest('.tool,.board')) store.set('f:' + e.target.id, e.target.value); });
  addEventListener('hashchange', route);
  route();
}
