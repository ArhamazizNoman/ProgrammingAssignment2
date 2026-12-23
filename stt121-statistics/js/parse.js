// Turns the light markup in content/*.js into HTML, quizzes, formulas and definitions.
const CH = [];
const tex = (s, d) => katex.renderToString(s, { displayMode: d, throwOnError: false, strict: false });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function md(src) {
  const math = [];
  const hold = (s, d) => `\u0001${math.push(tex(s, d)) - 1}\u0002`;
  src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => '\n\n' + hold(m, true) + '\n\n').replace(/\$([^$]+?)\$/g, (_, m) => hold(m, false));
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
  const out = src.split(/\n\s*\n/).map(b => {
    b = b.trim();
    if (!b) return '';
    if (/^\{\{(\w+):(\w+)\}\}$/.test(b)) return b.replace(/\{\{(\w+):(\w+)\}\}/, '<div class="$1" data-$1="$2"></div>');
    if (/^### /.test(b)) return `<h3>${inl(b.slice(4))}</h3>`;
    const L = b.split('\n');
    if (L[0].startsWith('|')) {
      const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => inl(c.trim()));
      return `<div class="scroll"><table><thead><tr>${cells(L[0]).map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${L.slice(2).map(l => `<tr>${cells(l).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    if (/^- /.test(b)) return `<ul>${b.split(/\n?^- /m).filter(Boolean).map(l => `<li>${inl(l)}</li>`).join('')}</ul>`;
    if (/^1\. /.test(b)) return `<ol>${b.split(/\n?^\d+\. /m).filter(Boolean).map(l => `<li>${inl(l)}</li>`).join('')}</ol>`;
    if (/^\u0001\d+\u0002$/.test(b) && math[+b.slice(1, -1)].startsWith('<span class="katex-display"')) return `<div class="scroll eq">${b}</div>`;
    return `<p>${inl(b)}</p>`;
  }).join('\n');
  return out.replace(/\u0001(\d+)\u0002/g, (_, i) => math[i]);
}
const mdi = s => md(s).replace(/^<p>|<\/p>$/g, '');

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function chapter(meta, src) {
  const c = { ...meta, n: CH.length + 1, sections: [], exams: [], quiz: [], defs: [], formulas: [] };
  const cut = src.search(/^\?\? /m);
  for (const raw of src.slice(cut).split(/^\?\? /m).slice(1)) {
    const L = raw.trim().split('\n'), q = { q: L[0], o: [], e: '' };
    for (const l of L.slice(1)) {
      const t = l.slice(2);
      if (l[0] === '*') q.o.unshift(t);
      else if (l[0] === '-') q.o.push(t);
      else if (l[0] === '=') { const [v, tol] = t.split('~'); q.n = parseFloat(v); q.tol = parseFloat(tol); }
      else if (l[0] === '!') q.e = t;
    }
    c.quiz.push(q);
  }
  const body = src.slice(0, cut).replace(/^:::exam (.+)\n---\n([\s\S]*?)\n:::$/gm, (_, q, a) => {
    const m = q.match(/\[(\d+)\]\s*$/);
    c.exams.push({ q: q.replace(/\[\d+\]\s*$/, '').trim(), marks: m ? +m[1] : 0, a });
    return '';
  });
  for (const part of body.split(/^## /m).slice(1)) {
    const nl = part.indexOf('\n'), title = part.slice(0, nl).trim(), id = slug(title), blocks = [];
    let rest = part.slice(nl + 1), m;
    const re = /^:::(\w+) (.+)\n([\s\S]*?)\n:::$/m;
    while ((m = re.exec(rest))) {
      if (m.index) blocks.push({ t: 'md', s: rest.slice(0, m.index) });
      const b = { t: m[1], title: m[2].trim(), s: m[3], id: m[1] + '-' + slug(m[2]), ch: meta.id };
      blocks.push(b);
      if (b.t === 'def') c.defs.push(b);
      if (b.t === 'formula') c.formulas.push(b);
      rest = rest.slice(m.index + m[0].length);
    }
    if (rest.trim()) blocks.push({ t: 'md', s: rest });
    c.sections.push({ id, title, blocks });
  }
  CH.push(c);
}

const blockHTML = b => b.t === 'md' ? md(b.s)
  : b.t === 'def' ? `<p class="def" id="${b.id}"><dfn>${mdi(b.title)}.</dfn> ${mdi(b.s)}</p>`
  : `<div class="box ${b.t}" id="${b.id}"><h4>${b.t === 'ex' ? 'Example: ' : ''}${mdi(b.title)}</h4>${md(b.s)}</div>`;
if (typeof module !== 'undefined') Object.assign(globalThis, { CH, chapter, md, mdi, blockHTML });
