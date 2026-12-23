// Interactive tools and figures. TOOLS[name](host) and FIGS[name](host) fill an element.
let watchers = [];
const store = { get(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch {} } };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fx = (x, d = 3) => !isFinite(x) ? '–' : (Math.abs(x) >= 1e6 || (x && Math.abs(x) < 10 ** -d)) ? x.toExponential(2) : String(+x.toFixed(d));
// A field keeps what the reader typed for the length of the visit.
const val = (id, d) => store.get('f:' + id) ?? d;
const num = (id, label, d, extra = '') => `<label for="${id}">${label}<input type="number" step="any" id="${id}" value="${esc(val(id, d))}" ${extra}></label>`;
const range = (id, label, d, a, b, s) => `<label for="${id}">${label}: <output id="${id}-o"></output><input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${esc(val(id, d))}"></label>`;
const pick = (id, label, opts, d) => `<label for="${id}">${label}<select id="${id}">${opts.map(([v, t]) => `<option value="${v}" ${v === val(id, d) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
const V = id => parseFloat($('#' + id).value);
const facts = a => `<dl class="facts">${a.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

function plot(host, draw, h = 250) {
  const go = () => { const w = host.clientWidth; if (w) host.innerHTML = `<svg width="${w}" height="${h}" role="img" aria-label="${esc(host.dataset.label || 'Chart')}">${draw(w, h)}</svg>`; };
  const ro = new ResizeObserver(go); ro.observe(host); watchers.push(ro); go();
  return go;
}
const ticks = (a, b, n = 5) => { const r = (b - a) / n, p = 10 ** Math.floor(Math.log10(r)), s = [1, 2, 5, 10].map(k => k * p).find(k => k >= r * .999), o = []; for (let t = Math.ceil(a / s - 1e-9) * s; t <= b + s * 1e-6; t += s) o.push(+t.toPrecision(10)); return o; };
function axes(w, h, [x0, x1], [y0, y1], o = {}) {
  const L = o.left ?? 44, B = 40, T = o.top ?? 14, X = v => L + (v - x0) / (x1 - x0) * (w - L - 14), Y = v => h - B - (v - y0) / (y1 - y0) * (h - B - T);
  const yt = o.noY ? [] : ticks(y0, y1, 4), xt = o.xt || ticks(x0, x1, w < 460 ? 5 : 8);
  return { X, Y, L, B, base: h - B, svg: yt.map(t => `<path class="grid" d="M${L} ${Y(t)}H${w - 14}"/><text x="${L - 7}" y="${Y(t) + 4}" text-anchor="end">${t}</text>`).join('') +
    `<path class="axis" d="M${L} ${h - B}H${w - 14}"/>` + xt.map(t => `<text x="${X(t)}" y="${h - B + 17}" text-anchor="middle">${t}</text>`).join('') + (o.xl ? `<text x="${(L + w - 14) / 2}" y="${h - 5}" text-anchor="middle">${o.xl}</text>` : '') };
}
const curve = (f, a, b, X, Y, n = 160) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`; }).join('');
const area = (f, a, b, X, Y, base) => `${curve(f, a, b, X, Y)}L${X(b)} ${base}L${X(a)} ${base}Z`;
const bar = (x, y, w, base, c, t) => base - y < .3 ? '' : `<path class="${c}" data-t="${esc(t)}" d="M${x} ${base}V${y + Math.min(4, base - y)}q0-${Math.min(4, base - y)} ${Math.min(4, w / 2)}-${Math.min(4, base - y)}H${x + w - Math.min(4, w / 2)}q${Math.min(4, w / 2)} 0 ${Math.min(4, w / 2)} ${Math.min(4, base - y)}V${base}Z"/>`;
const MARKS = '32, 61, 57, 46, 70, 65, 81, 50, 59, 43, 66, 74, 55, 62, 39, 68, 51, 48, 60, 85, 54, 63, 35, 69, 58, 45, 76, 61, 52, 67, 41, 72, 56, 64, 88, 49, 37, 65, 55, 79';
const nums = s => (s.match(/-?\d+(\.\d+)?(e-?\d+)?/gi) || []).map(Number).slice(0, 2000);
const live = (host, go) => { host.addEventListener('input', go); host.addEventListener('change', go); go(); };
const bad = m => `<p class="warn">${m}</p>`;

const TOOLS = {
  freq(el) {
    el.innerHTML = `<h4>Build a frequency distribution</h4><label for="fr-d">Data, separated by commas or spaces<textarea id="fr-d" rows="3">${esc(val('fr-d', MARKS))}</textarea></label>
      <div class="row">${num('fr-s', 'First class starts at', 30)}${num('fr-h', 'Class width', 10, 'min="0"')}${pick('fr-t', 'Diagram', [['hist', 'Histogram and polygon'], ['ogive', 'Less than and more than ogives']], 'hist')}</div><div class="chart" data-label="Frequency diagram"></div><div class="out"></div>`;
    let D = null;
    const redraw = plot($('.chart', el), (w, h) => {
      if (!D) return '';
      const { cl, s, H, n } = D, og = $('#fr-t').value === 'ogive', e = s + cl.length * H, xt = cl.length < 12 ? [...cl.map(c => c.a), e] : undefined;
      if (og) {
        const A = axes(w, h, [s, e], [0, n], { xl: 'Class boundary', xt }), up = [[s, 0], ...cl.map(c => [c.b, c.F])], P = q => q.map((p, i) => `${i ? 'L' : 'M'}${A.X(p[0])} ${A.Y(p[1])}`).join(''), dn = up.map(p => [p[0], n - p[1]]);
        return A.svg + `<path class="l1" d="${P(up)}"/><path class="l2" d="${P(dn)}"/>` + up.map(p => `<circle class="d1" r="4.5" cx="${A.X(p[0])}" cy="${A.Y(p[1])}" data-t="${p[1]} values below ${p[0]}"/>`).join('') + dn.map(p => `<circle class="d2" r="4.5" cx="${A.X(p[0])}" cy="${A.Y(p[1])}" data-t="${p[1]} values at or above ${p[0]}"/>`).join('') + `<text x="${A.X(e) - 4}" y="${A.Y(n) + 20}" text-anchor="end">Less than</text><text x="${A.X(s) + 8}" y="${A.Y(n) + 20}">More than</text>`;
      }
      const A = axes(w, h, [s - H / 2, e + H / 2], [0, Math.max(...cl.map(c => c.f)) * 1.1], { xl: 'Class', xt }), pts = [[s - H / 2, 0], ...cl.map(c => [(c.a + c.b) / 2, c.f]), [e + H / 2, 0]];
      return A.svg + cl.map(c => `<rect class="b1" x="${A.X(c.a) + 1}" width="${Math.max(1, A.X(c.b) - A.X(c.a) - 2)}" y="${A.Y(c.f)}" height="${A.base - A.Y(c.f)}" data-t="${c.a} to ${c.b}: ${c.f}"/>`).join('') + `<path class="l2" d="${pts.map((p, i) => `${i ? 'L' : 'M'}${A.X(p[0])} ${A.Y(p[1])}`).join('')}"/>`;
    });
    live(el, () => {
      const x = nums($('#fr-d').value), s = V('fr-s'), H = V('fr-h'), n = x.length, k = Math.ceil((Math.max(...x) - s) / H + 1e-9), o = $('.out', el);
      D = null;
      if (n < 2 || !(H > 0) || !isFinite(s) || k > 40) o.innerHTML = bad(k > 40 ? 'That makes more than 40 classes. Use a larger width.' : 'Enter at least two numbers and a positive class width.');
      else if (Math.min(...x) < s) o.innerHTML = bad(`The smallest value is ${Math.min(...x)}. Start the first class at or below it.`);
      else {
        let F = 0; const cl = Array.from({ length: k }, (_, i) => { const a = +(s + i * H).toFixed(6), b = +(a + H).toFixed(6), f = x.filter(v => v >= a && v < b).length; F += f; return { a, b, f, F }; });
        if (F < n) { const m = Math.max(...x), a = cl[k - 1].b; F = n; cl.push({ a, b: +(a + H).toFixed(6), f: x.filter(v => v >= a).length, F }); }
        D = { cl, s, H, n };
        o.innerHTML = `<p>${n} values. Sturges' rule suggests about ${Math.round(1 + 3.322 * Math.log10(n))} classes; this table has ${cl.length}.</p><div class="scroll"><table><thead><tr><th>Class</th><th>f</th><th>Relative f</th><th>Cumulative</th></tr></thead><tbody>${cl.map(c => `<tr><td>${c.a}–${c.b}</td><td>${c.f}</td><td>${fx(c.f / n)}</td><td>${c.F}</td></tr>`).join('')}</tbody></table></div>`;
      }
      redraw();
    });
  },

  describe(el) {
    el.innerHTML = `<h4>Descriptive statistics calculator</h4><p class="hint">Works on the raw values, so results differ slightly from those of the grouped table.</p><label for="de-d">Your data<textarea id="de-d" rows="3">${esc(val('de-d', MARKS))}</textarea></label>
      <div class="chart" data-label="Box plot with data points"></div><div class="out"></div>`;
    let d = null;
    const redraw = plot($('.chart', el), (w, h) => {
      if (!d) return '';
      const p = d.range * .06 || 1, A = axes(w, h, [d.min - p, d.max + p], [0, 1], { noY: true, left: 14 }), y = 46, seen = {};
      return A.svg + `<path class="axis" d="M${A.X(d.min)} ${y}H${A.X(d.q1)}M${A.X(d.q3)} ${y}H${A.X(d.max)}"/><rect class="b1" rx="4" x="${A.X(d.q1)}" y="${y - 16}" width="${Math.max(1, A.X(d.q3) - A.X(d.q1))}" height="32" data-t="Middle half: ${fx(d.q1)} to ${fx(d.q3)}"/><path class="med" d="M${A.X(d.med)} ${y - 16}v32"/><text x="${A.X(d.med)}" y="${y - 24}" text-anchor="middle">median ${fx(d.med, 2)}</text>` +
        d.s.map(v => { const k = Math.round(A.X(v) / 8); seen[k] = (seen[k] || 0) + 1; return seen[k] > 9 ? '' : `<circle class="d2" r="4" cx="${k * 8}" cy="${A.base - seen[k] * 9 + 3}" data-t="${v}"/>`; }).join('');
    }, 210);
    live(el, () => {
      const x = nums($('#de-d').value); d = x.length > 1 ? ST.describe(x) : null;
      $('.out', el).innerHTML = d ? `<div class="cols"><div><h5>Centre</h5>${facts([['Count', d.n], ['Sum', fx(d.sum)], ['Mean', fx(d.mean)], ['Median', fx(d.med)], ['Mode', d.mode.length ? d.mode.slice(0, 6).join(', ') : 'none'], ['Geometric mean', fx(d.gm)], ['Harmonic mean', fx(d.hm)]])}</div>
        <div><h5>Spread</h5>${facts([['Range', fx(d.range)], ['Q₁ and Q₃', fx(d.q1) + ' and ' + fx(d.q3)], ['Quartile deviation', fx(d.qd)], ['Mean deviation', fx(d.md)], ['SD, σ (÷ n)', fx(d.sd)], ['SD, s (÷ n−1)', fx(d.s1)], ['CV', fx(d.cv, 2) + ' %']])}</div>
        <div><h5>Shape</h5>${facts([['Skewness γ₁', fx(d.g1)], ['Bowley skewness', fx(d.bow)], ['Kurtosis β₂', fx(d.b2)], ['Type', d.b2 > 3.05 ? 'leptokurtic' : d.b2 < 2.95 ? 'platykurtic' : 'near mesokurtic']])}</div></div>` : bad('Enter at least two numbers.');
      redraw();
    });
  },

  scatter(el) {
    const first = [[1, 45], [2, 50], [3, 53], [4, 60], [5, 62], [6, 68], [7, 74], [8, 76]];
    let P = JSON.parse(store.get('sc') || 'null') || first;
    el.innerHTML = `<h4>Correlation and regression plotter</h4><p class="hint">Click the plot to add a point. Click a point to remove it.</p><div class="chart pad" data-label="Scatter diagram with both regression lines"></div>
      <div class="key"><span><i class="k1"></i>y on x</span><span><i class="k2"></i>x on y</span></div><div class="row"><button type="button" data-p="a">Study hours</button><button type="button" data-p="b">Negative</button><button type="button" data-p="c">Curved, r near 0</button><button type="button" data-p="d">Outlier</button><button type="button" data-p="x">Clear</button></div>
      <div class="row">${num('sc-x', 'x', '')}${num('sc-y', 'y', '')}<button type="button" data-p="add">Add point</button></div><div class="out" aria-live="polite"></div>`;
    let A, dom;
    const c = $('.chart', el), redraw = plot(c, (w, h) => {
      const xs = P.map(p => p[0]), ys = P.map(p => p[1]), lo = (a, d) => a.length ? Math.min(...a) : d, hi = (a, d) => a.length ? Math.max(...a) : d;
      const pad = (a, b) => { const g = (b - a) * .15 || 2; return [a - g, b + g]; };
      dom = [pad(lo(xs, 0), hi(xs, 10)), pad(lo(ys, 0), hi(ys, 100))]; A = axes(w, h, dom[0], dom[1], { xl: 'x' });
      let s = A.svg;
      if (P.length > 1) {
        const m = ST.linreg(P), clip = `<clipPath id="cp"><rect x="${A.L}" y="10" width="${w - A.L - 14}" height="${A.base - 10}"/></clipPath>`;
        s += clip + '<g clip-path="url(#cp)">';
        if (isFinite(m.b)) s += `<path class="l1" d="M${A.X(dom[0][0])} ${A.Y(m.a + m.b * dom[0][0])}L${A.X(dom[0][1])} ${A.Y(m.a + m.b * dom[0][1])}"/>`;
        if (isFinite(m.bxy)) { const g = y => m.mx + m.bxy * (y - m.my); s += `<path class="l2" d="M${A.X(g(dom[1][0]))} ${A.Y(dom[1][0])}L${A.X(g(dom[1][1]))} ${A.Y(dom[1][1])}"/>`; }
        s += '</g>';
      }
      return s + P.map((p, i) => `<circle class="dk" r="6" data-i="${i}" cx="${A.X(p[0])}" cy="${A.Y(p[1])}" data-t="(${fx(p[0], 2)}, ${fx(p[1], 2)})"/>`).join('');
    }, 300);
    const go = () => {
      store.set('sc', JSON.stringify(P)); redraw();
      const m = P.length > 1 ? ST.linreg(P) : {};
      $('.out', el).innerHTML = P.length < 2 ? bad('Add at least two points.') : facts([['n', m.n], ['r', fx(m.r, 4)], ['r²', fx(m.r ** 2, 4)], ['b (y on x)', fx(m.b)], ['b (x on y)', fx(m.bxy)], ['Mean point', `(${fx(m.mx, 2)}, ${fx(m.my, 2)})`]]) + (isFinite(m.b) ? `<p class="big">y = ${fx(m.a)} ${m.b < 0 ? '−' : '+'} ${fx(Math.abs(m.b))}x</p>` : bad('All x values are equal, so the slope is undefined.'));
    };
    c.addEventListener('click', e => {
      if (e.target.dataset.i) P = P.filter((_, i) => i !== +e.target.dataset.i);
      else {
        const r = $('svg', c).getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        if (x < A.L || y > A.base) return;
        P = [...P, [+(dom[0][0] + (x - A.L) / (r.width - A.L - 14) * (dom[0][1] - dom[0][0])).toFixed(2), +(dom[1][0] + (A.base - y) / (A.base - 14) * (dom[1][1] - dom[1][0])).toFixed(2)]];
      }
      go();
    });
    el.addEventListener('click', e => {
      const p = e.target.dataset.p; if (!p) return;
      if (p === 'add') { const x = V('sc-x'), y = V('sc-y'); if (isFinite(x) && isFinite(y)) P = [...P, [x, y]]; }
      else P = { a: first, b: [[1, 9.2], [2, 8.1], [3, 7.4], [4, 6.3], [5, 5.6], [6, 4.1], [7, 3.5]], c: [[-3, 9], [-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4], [3, 9]], d: [[1, 2], [2, 2.4], [2.5, 1.8], [3, 2.2], [3.5, 1.9], [9, 9]], x: [] }[p];
      go();
    });
    go();
  },

  bayes(el) {
    el.innerHTML = `<h4>Bayes' theorem on 1000 people</h4>${range('by-p', 'Prevalence (prior), %', 1, .5, 50, .5)}${range('by-s', 'Sensitivity, %', 95, 50, 100, 1)}${range('by-c', 'Specificity, %', 95, 50, 100, 1)}<div class="out" aria-live="polite"></div>`;
    live(el, () => {
      const p = V('by-p') / 100, s = V('by-s') / 100, c = V('by-c') / 100, tp = p * s * 1000, fp = (1 - p) * (1 - c) * 1000, post = tp / (tp + fp);
      for (const i of ['by-p', 'by-s', 'by-c']) $(`#${i}-o`).value = V(i);
      const B = (n, v, k) => `<div class="hb"><span>${n}</span><b><i class="${k}" style="width:${v / Math.max(tp, fp, 1) * 100}%"></i></b><span>${fx(v, 1)}</span></div>`;
      $('.out', el).innerHTML = `<p>Of 1000 people, ${fx(tp + fp, 1)} test positive:</p>${B('Have the condition', tp, 'k1')}${B('Do not have it', fp, 'k2')}<p class="big">P(condition | positive) = ${fx(post)}</p>`;
    });
  },

  dist(el) {
    el.innerHTML = `<h4>Distribution explorer</h4><div class="row">${pick('di-t', 'Distribution', [['binom', 'Binomial'], ['pois', 'Poisson'], ['norm', 'Normal']], 'binom')}</div><div class="row prm"></div><div class="row">${num('di-a', 'From a', 3)}${num('di-b', 'to b', 5)}</div><div class="chart" data-label="Probability distribution with the chosen range shaded"></div><div class="out" aria-live="polite"></div>`;
    let t = '';
    const prm = () => { t = $('#di-t').value; $('.prm', el).innerHTML = t === 'binom' ? num('di-n', 'n', 10, 'min="1" max="200"') + num('di-p', 'p', .4, 'min="0" max="1"') : t === 'pois' ? num('di-l', 'λ', 4, 'min="0"') : num('di-m', 'μ', 0) + num('di-s', 'σ', 1, 'min="0"'); };
    prm();
    const get = () => {
      const a = V('di-a'), b = V('di-b');
      if (t === 'norm') { const m = V('di-m'), s = V('di-s'); return s > 0 ? { f: x => ST.phi((x - m) / s) / s, m, s, a, b, p: ST.N((b - m) / s) - ST.N((a - m) / s), lo: m - 4 * s, hi: m + 4 * s } : null; }
      if (t === 'pois') { const l = V('di-l'); if (!(l > 0 && l <= 200)) return null; const s = Math.sqrt(l); return mk(x => ST.pois(x, l), l, s, Math.max(0, Math.floor(l - 5 * s)), Math.ceil(l + 5 * s + 2)); }
      const N = Math.round(V('di-n')), p = V('di-p'); if (!(N >= 1 && N <= 200 && p >= 0 && p <= 1)) return null;
      const s = Math.sqrt(N * p * (1 - p)); return mk(x => ST.binom(x, N, p), N * p, s, Math.max(0, Math.floor(N * p - 5 * s - 2)), Math.min(N, Math.ceil(N * p + 5 * s + 2)));
      function mk(f, m, s, lo, hi) { let q = 0; for (let x = Math.max(lo, Math.ceil(a)); x <= Math.min(hi, b); x++) q += f(x); return { d: 1, f, m, s, a, b, p: q, lo, hi }; }
    };
    const redraw = plot($('.chart', el), (w, h) => {
      const g = get(); if (!g) return '';
      if (g.d) {
        const xs = Array.from({ length: g.hi - g.lo + 1 }, (_, i) => g.lo + i), top = Math.max(...xs.map(g.f)), A = axes(w, h, [g.lo - .6, g.hi + .6], [0, top * 1.08], { xl: 'x', left: 50, xt: ticks(g.lo, g.hi, 8).filter(Number.isInteger) }), bw = Math.max(1, Math.min(24, (A.X(1) - A.X(0)) - 2));
        return A.svg + xs.map(x => bar(A.X(x) - bw / 2, A.Y(g.f(x)), bw, A.base, x >= g.a && x <= g.b ? 'b2' : 'b1', `P(X = ${x}) = ${fx(g.f(x), 4)}`)).join('');
      }
      const A = axes(w, h, [g.lo, g.hi], [0, g.f(g.m) * 1.08], { xl: 'x', left: 50 }), a = Math.max(g.lo, g.a), b = Math.min(g.hi, g.b);
      return A.svg + (b > a ? `<path class="a2" d="${area(g.f, a, b, A.X, A.Y, A.base)}"/>` : '') + `<path class="l1" d="${curve(g.f, g.lo, g.hi, A.X, A.Y)}"/>`;
    });
    live(el, e => {
      if ($('#di-t').value !== t) { prm(); if (t === 'norm') { $('#di-a').value = -1; $('#di-b').value = 1; } else { $('#di-a').value = 3; $('#di-b').value = 5; } }
      const g = get(); redraw();
      $('.out', el).innerHTML = g && isFinite(g.a) && isFinite(g.b) ? `<p class="big">P(${g.a} ≤ X ≤ ${g.b}) = ${fx(Math.max(0, g.p), 4)}</p>` + facts([['Mean', fx(g.m)], ['Variance', fx(g.s ** 2)], ['SD', fx(g.s)]]) : bad('Check the values: n from 1 to 200, p from 0 to 1, λ from 0 to 200, σ above 0.');
    });
  },

  sampler(el) {
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, base = r => r < 4 ? 40 : r < 7 ? 60 : 85;
    const pop = Array.from({ length: 100 }, (_, i) => Math.round(base(i / 10 | 0) + (rnd() + rnd() + rnd() - 1.5) * 16)), mu = ST.mean(pop);
    const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }, all = pop.map((_, i) => i);
    const D = { srs: n => shuf(all).slice(0, n), str: n => [[0, 40], [40, 70], [70, 100]].flatMap(([a, b]) => shuf(all.slice(a, b)).slice(0, n * (b - a) / 100)), sys: n => { const k = 100 / n, r = Math.random() * k | 0; return Array.from({ length: n }, (_, i) => r + i * k); } };
    const est = s => ST.mean(s.map(i => pop[i]));
    const spread = Object.fromEntries(Object.keys(D).map(k => [k, ST.describe(Array.from({ length: 1000 }, () => est(D[k](10)))).sd]));
    el.innerHTML = `<h4>Compare three sampling designs</h4><p class="hint">Yield of 100 fields (simulated data). The three shades are strata. Each design draws 10 fields.</p><div class="row"><button type="button" data-d="srs">Simple random</button><button type="button" data-d="str">Stratified</button><button type="button" data-d="sys">Systematic</button></div>
      <div class="cols two"><div class="fields">${pop.map((v, i) => `<span class="s${i < 40 ? 1 : i < 70 ? 2 : 3}">${v}</span>`).join('')}</div><div><div class="out" aria-live="polite"></div><h5>Spread (SD) of the estimate over 1000 repeats</h5>${[['srs', 'Simple random'], ['str', 'Stratified'], ['sys', 'Systematic']].map(([k, n]) => `<div class="hb"><span>${n}</span><b><i class="k1" style="width:${spread[k] / Math.max(...Object.values(spread)) * 100}%"></i></b><span>${fx(spread[k], 2)}</span></div>`).join('')}<p class="hint">Smaller is better. Stratifying removes the variation between shades. Here the systematic sample runs down the list and so passes through every stratum too.</p></div></div>`;
    const go = k => { const s = D[k](10); $$('.fields span', el).forEach((n, i) => n.classList.toggle('on', s.includes(i))); $$('[data-d]', el).forEach(b => b.setAttribute('aria-pressed', b.dataset.d === k)); $('.out', el).innerHTML = facts([['Sample mean', fx(est(s), 1)], ['True mean', fx(mu, 1)], ['Error', fx(est(s) - mu, 1)]]); };
    el.addEventListener('click', e => e.target.dataset.d && go(e.target.dataset.d)); go('srs');
  },

  power(el) {
    el.innerHTML = `<h4>See α, β and power</h4><p class="hint">Test of H₀: μ = 50 against H₁: μ > 50, σ = 4.</p>${range('po-m', 'True mean μ₁', 51, 50.2, 53, .1)}${range('po-n', 'Sample size n', 64, 4, 200, 4)}${range('po-a', 'Significance level α, %', 5, 1, 20, 1)}<div class="chart" data-label="Sampling distributions of the mean under both hypotheses"></div><div class="key"><span><i class="k1"></i>H₀ true, α shaded</span><span><i class="k2"></i>H₁ true, β shaded</span></div><div class="out" aria-live="polite"></div>`;
    const g = () => { const m = V('po-m'), n = V('po-n'), a = V('po-a') / 100, se = 4 / Math.sqrt(n), c = 50 + ST.invN(1 - a) * se; return { m, n, a, se, c, b: ST.N((c - m) / se) }; };
    const redraw = plot($('.chart', el), (w, h) => {
      const { m, se, c } = g(), lo = 50 - 3.6 * se, hi = m + 3.6 * se, f = u => x => ST.phi((x - u) / se), A = axes(w, h, [lo, hi], [0, .44], { noY: true, left: 14, xl: 'Sample mean', top: 26 });
      return A.svg + `<path class="a2" d="${area(f(m), lo, c, A.X, A.Y, A.base)}"/><path class="a1" d="${area(f(50), c, hi, A.X, A.Y, A.base)}"/><path class="l1" d="${curve(f(50), lo, hi, A.X, A.Y)}"/><path class="l2" d="${curve(f(m), lo, hi, A.X, A.Y)}"/><path class="ref" d="M${A.X(c)} 20V${A.base}"/><text x="${A.X(c)}" y="14" text-anchor="middle">Critical value ${fx(c, 2)}</text>`;
    });
    live(el, () => { const r = g(); $('#po-m-o').value = r.m; $('#po-n-o').value = r.n; $('#po-a-o').value = V('po-a'); redraw(); $('.out', el).innerHTML = facts([['α, Type I', fx(r.a)], ['β, Type II', fx(r.b)], ['Power 1 − β', fx(1 - r.b)]]); });
  },

  test(el) {
    const T = {
      z1: ['One mean, z', [['x̄', 51.2], ['μ₀', 50], ['σ', 4], ['n', 64]], ([x, m, s, n]) => ({ s: (x - m) / (s / Math.sqrt(n)), d: 'z' })],
      t1: ['One mean, t', [['x̄', 12.2], ['μ₀', 12], ['s', .27386], ['n', 9]], ([x, m, s, n]) => ({ s: (x - m) / (s / Math.sqrt(n)), d: 't', v: [n - 1] })],
      t2: ['Two means, pooled t', [['x̄₁', 78], ['s₁', 6], ['n₁', 10], ['x̄₂', 72], ['s₂', 7], ['n₂', 12]], ([a, s, n, b, u, m]) => { const v = n + m - 2, p = ((n - 1) * s * s + (m - 1) * u * u) / v; return { s: (a - b) / Math.sqrt(p * (1 / n + 1 / m)), d: 't', v: [v] }; }],
      tp: ['Paired t', [['Mean difference', 3.1667], ['s of differences', 1.602], ['n pairs', 6]], ([d, s, n]) => ({ s: d / (s / Math.sqrt(n)), d: 't', v: [n - 1] })],
      p1: ['One proportion, z', [['p', .62], ['P₀', .5], ['n', 100]], ([p, q, n]) => ({ s: (p - q) / Math.sqrt(q * (1 - q) / n), d: 'z' })],
      c1: ['One variance, χ²', [['s²', 25], ['σ₀²', 16], ['n', 20]], ([s, v, n]) => ({ s: (n - 1) * s / v, d: 'c', v: [n - 1] })],
      f2: ['Two variances, F', [['s₁²', 50], ['n₁', 10], ['s₂²', 20], ['n₂', 12]], ([a, n, b, m]) => ({ s: a / b, d: 'f', v: [n - 1, m - 1] })],
      r0: ['Correlation, ρ = 0', [['r', .6], ['n', 18]], ([r, n]) => ({ s: r * Math.sqrt((n - 2) / (1 - r * r)), d: 't', v: [n - 2] })],
      rz: ['Correlation, ρ = ρ₀', [['r', .7], ['ρ₀', .5], ['n', 28]], ([r, q, n]) => ({ s: (Math.atanh(r) - Math.atanh(q)) * Math.sqrt(n - 3), d: 'z' })],
      b0: ['Regression slope', [['b', 4.5714], ['β₀', 0], ['SE(b)', .18133], ['n', 8]], ([b, q, s, n]) => ({ s: (b - q) / s, d: 't', v: [n - 2] })]
    };
    el.innerHTML = `<h4>Significance test calculator</h4><div class="row">${pick('te-k', 'Test', Object.entries(T).map(([k, v]) => [k, v[0]]), 'z1')}${pick('te-t', 'Alternative', [['2', 'Two-tailed'], ['g', 'Greater than'], ['l', 'Less than']], '2')}${pick('te-a', 'Level α', [['0.1', '10 %'], ['0.05', '5 %'], ['0.01', '1 %']], '0.05')}</div><div class="row prm"></div><div class="out" aria-live="polite"></div>`;
    let k = '';
    live(el, () => {
      if ($('#te-k').value !== k) { k = $('#te-k').value; $('.prm', el).innerHTML = T[k][1].map(([l, d], i) => num(`te-${k}${i}`, l, d)).join(''); }
      const r = T[k][2](T[k][1].map((_, i) => V(`te-${k}${i}`))), v = r.v || [], tail = $('#te-t').value, a = +$('#te-a').value, o = $('.out', el);
      if (!isFinite(r.s) || v.some(x => !(x >= 1))) { o.innerHTML = bad('Check the values. The sample size is too small or a value is out of range.'); return; }
      const cdf = { z: x => ST.N(x), t: x => ST.T(x, v[0]), c: x => ST.X2(x, v[0]), f: x => ST.F(x, ...v) }[r.d], q = { z: p => ST.invN(p), t: p => ST.invT(p, v[0]), c: p => ST.invX2(p, v[0]), f: p => ST.invF(p, ...v) }[r.d], L = cdf(r.s), p = tail === 'g' ? 1 - L : tail === 'l' ? L : 2 * Math.min(L, 1 - L), sym = r.d === 'z' || r.d === 't';
      const crit = tail === 'g' ? '> ' + fx(q(1 - a)) : tail === 'l' ? '< ' + fx(q(a)) : sym ? '± ' + fx(q(1 - a / 2)) : `< ${fx(q(a / 2))} or > ${fx(q(1 - a / 2))}`;
      o.innerHTML = facts([[{ z: 'z', t: 't', c: 'χ²', f: 'F' }[r.d], fx(r.s)], ...(v.length ? [['Degrees of freedom', v.join(', ')]] : []), ['Critical value', crit], ['p-value', p < .0001 ? '< 0.0001' : fx(p, 4)]]) + `<p class="big">${p <= a ? 'Reject' : 'Do not reject'} H₀ at the ${fx(a * 100)} % level</p>`;
    });
  }
};

const FIGS = {
  skew(el) {
    el.dataset.label = 'Negative skew, symmetric and positive skew curves with mean, median and mode';
    plot(el, (w, h) => {
      const small = w < 520, cw = small ? w : w / 3, ch = small ? h / 3 : h, g = (x, a) => x ** (a - 1) * Math.exp(-x), pk = 2 ** 2 * Math.exp(-2);
      return [['Negative skew', 1], ['Symmetric', 0], ['Positive skew', 2]].map(([n, t], i) => {
        const ox = small ? 0 : i * cw, oy = small ? i * ch : 0, X = u => ox + 14 + u * (cw - 28), b = oy + ch - 44, Y = v => b - v * (ch - 74), f = u => t ? g(8.5 * (t === 2 ? u : 1 - u), 3) / pk : Math.exp(-(((u - .5) / .15) ** 2) / 2);
        const at = t ? [['Mo', 2], ['Me', 2.674], ['M', 3]].map(([l, v]) => [l, t === 2 ? v / 8.5 : 1 - v / 8.5]) : [['M = Me = Mo', .5]];
        return `<path class="a1" d="${area(f, 0, 1, X, Y, b)}"/><path class="l1" d="${curve(f, 0, 1, X, Y)}"/><path class="axis" d="M${X(0)} ${b}H${X(1)}"/>` + at.map(([l, v], j) => `<path class="ref" d="M${X(v)} ${b}V${Y(f(v))}"/><text x="${X(v) + (t ? (j - 1) * (t === 2 ? 13 : -13) : 0)}" y="${b + 16}" text-anchor="middle">${l}</text>`).join('') + `<text class="ttl" x="${ox + cw / 2}" y="${b + 36}" text-anchor="middle">${n}</text>`;
      }).join('');
    }, innerWidth < 700 ? 420 : 210);
    el.insertAdjacentHTML('afterend', '<p class="cap">M = mean, Me = median, Mo = mode. The mean is pulled towards the long tail.</p>');
  },
  kurt(el) {
    el.dataset.label = 'Leptokurtic, mesokurtic and platykurtic curves';
    plot(el, (w, h) => {
      const A = axes(w, h, [-4, 4], [0, .75], { noY: true, left: 14, xl: 'Standard deviations from the mean' }), r2 = Math.SQRT2, lep = x => Math.exp(-r2 * Math.abs(x)) / r2, pla = x => { const a = Math.sqrt(5); return Math.abs(x) < a ? .75 / a * (1 - x * x / 5) : 0; };
      return A.svg + `<path class="l2" d="${curve(lep, -4, 4, A.X, A.Y, 240)}"/><path class="l1" d="${curve(ST.phi, -4, 4, A.X, A.Y)}"/><path class="l3" d="${curve(pla, -4, 4, A.X, A.Y, 240)}"/><text x="${A.X(.2)}" y="${A.Y(.64)}">Leptokurtic, β₂ = 6</text><text x="${A.X(1)}" y="${A.Y(.45)}">Mesokurtic (normal), β₂ = 3</text><path class="axis" d="M${A.X(.98)} ${A.Y(.44)}L${A.X(.35)} ${A.Y(ST.phi(.35))}"/><text x="${A.X(-1.75)}" y="${A.Y(.45)}" text-anchor="middle">Platykurtic, β₂ = 2.14</text><path class="axis" d="M${A.X(-1.6)} ${A.Y(.43)}L${A.X(-1.15)} ${A.Y(pla(-1.15))}"/>`;
    }, 260);
    el.insertAdjacentHTML('afterend', '<p class="cap">All three curves have the same mean and the same variance.</p>');
  },
  normal(el) {
    el.dataset.label = 'Normal curve: 68.27 percent within one, 95.45 within two, 99.73 within three standard deviations';
    plot(el, (w, h) => {
      const A = axes(w, h, [-3.8, 3.8], [0, .42], { noY: true, left: 14, xt: [] }), f = ST.phi;
      return A.svg + [3, 2, 1].map(k => `<path class="z${k}" d="${area(f, -k, k, A.X, A.Y, A.base)}"/>`).join('') + `<path class="l1" d="${curve(f, -3.8, 3.8, A.X, A.Y)}"/>` + [-3, -2, -1, 0, 1, 2, 3].map(k => `<text x="${A.X(k)}" y="${A.base + 17}" text-anchor="middle">${k ? `μ${k < 0 ? '−' : '+'}${Math.abs(k) > 1 ? Math.abs(k) : ''}σ` : 'μ'}</text>`).join('') + [[1, .14, '68.27 %'], [2, .035, '95.45 %'], [3, .008, '99.73 %']].map(([k, , t], i) => `<path class="axis" d="M${A.X(-k)} ${A.Y(.30 - i * .105)}H${A.X(k)}"/><text class="halo" x="${A.X(0)}" y="${A.Y(.30 - i * .105) + 5}" text-anchor="middle">${t}</text>`).join('');
    }, 270);
  }
};
