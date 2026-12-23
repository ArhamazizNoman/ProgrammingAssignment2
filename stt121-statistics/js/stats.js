// Distribution functions and descriptive statistics.
const ST = (() => {
  const lg = x => { // log gamma, Lanczos
    const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
    let y = x, t = x + 5.5, s = 1.000000000190015;
    t -= (x + 0.5) * Math.log(t);
    for (const k of c) s += k / ++y;
    return -t + Math.log(2.5066282746310005 * s / x);
  };
  const gammaP = (a, x) => { // regularised lower incomplete gamma
    if (x <= 0) return 0;
    const f = Math.exp(-x + a * Math.log(x) - lg(a));
    if (x < a + 1) { let s = 1 / a, d = s, n = a; for (let i = 0; i < 500; i++) { d *= x / ++n; s += d; if (d < s * 1e-14) break; } return s * f; }
    let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
    for (let i = 1; i < 500; i++) { const an = -i * (i - a); b += 2; d = 1 / (an * d + b); c = b + an / c; const e = d * c; h *= e; if (Math.abs(e - 1) < 1e-14) break; }
    return 1 - f * h;
  };
  const cf = (a, b, x) => {
    let c = 1, d = 1 / (1 - (a + b) * x / (a + 1)), h = d;
    for (let m = 1; m < 500; m++) {
      let k = m * (b - m) * x / ((a + 2 * m - 1) * (a + 2 * m));
      d = 1 / (1 + k * d); c = 1 + k / c; h *= d * c;
      k = -(a + m) * (a + b + m) * x / ((a + 2 * m) * (a + 2 * m + 1));
      d = 1 / (1 + k * d); c = 1 + k / c; h *= d * c;
      if (Math.abs(d * c - 1) < 1e-14) break;
    }
    return h;
  };
  const betaI = (a, b, x) => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    const f = Math.exp(lg(a + b) - lg(a) - lg(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? f * cf(a, b, x) / a : 1 - f * cf(b, a, 1 - x) / b;
  };
  const N = z => z < 0 ? (1 - gammaP(0.5, z * z / 2)) / 2 : (1 + gammaP(0.5, z * z / 2)) / 2;
  const T = (t, v) => { const p = betaI(v / 2, 0.5, v / (v + t * t)) / 2; return t > 0 ? 1 - p : p; };
  const X2 = (x, v) => gammaP(v / 2, x / 2);
  const F = (x, a, b) => x <= 0 ? 0 : betaI(a / 2, b / 2, a * x / (a * x + b));
  const inv = (f, p, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; f(m) < p ? lo = m : hi = m; } return (lo + hi) / 2; };
  const invN = p => inv(N, p, -9, 9);
  const invT = (p, v) => inv(t => T(t, v), p, -1000, 1000);
  const invX2 = (p, v) => inv(x => X2(x, v), p, 0, 2000);
  const invF = (p, a, b) => inv(x => F(x, a, b), p, 0, 100000);
  const binom = (x, n, p) => p <= 0 ? +(x === 0) : p >= 1 ? +(x === n) : Math.exp(lg(n + 1) - lg(x + 1) - lg(n - x + 1) + x * Math.log(p) + (n - x) * Math.log(1 - p));
  const pois = (x, l) => Math.exp(x * Math.log(l) - l - lg(x + 1));
  const phi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  const sum = a => a.reduce((s, x) => s + x, 0);
  const mean = a => sum(a) / a.length;
  const quant = (s, p) => { // position p(n+1), linear interpolation, on sorted data
    const k = p * (s.length + 1), i = Math.floor(k);
    return i < 1 ? s[0] : i >= s.length ? s[s.length - 1] : s[i - 1] + (k - i) * (s[i] - s[i - 1]);
  };
  const describe = a => {
    const s = [...a].sort((x, y) => x - y), n = s.length, m = mean(s), mu = r => sum(s.map(x => (x - m) ** r)) / n;
    const v = mu(2), sd = Math.sqrt(v), pos = s[0] > 0, cnt = new Map();
    s.forEach(x => cnt.set(x, (cnt.get(x) || 0) + 1));
    const top = Math.max(...cnt.values()), modes = [...cnt].filter(e => e[1] === top).map(e => e[0]);
    const med = quant(s, .5), q1 = quant(s, .25), q3 = quant(s, .75);
    return { s, n, sum: sum(s), mean: m, gm: pos ? Math.exp(mean(s.map(Math.log))) : NaN, hm: pos ? n / sum(s.map(x => 1 / x)) : NaN,
      med, mode: top > 1 && modes.length < cnt.size ? modes : [], q1, q3, min: s[0], max: s[n - 1], range: s[n - 1] - s[0], md: mean(s.map(x => Math.abs(x - m))),
      v, sd, s1: n > 1 ? Math.sqrt(v * n / (n - 1)) : NaN, cv: sd / m * 100, qd: (q3 - q1) / 2, g1: mu(3) / sd ** 3, b2: mu(4) / v ** 2, bow: (q3 + q1 - 2 * med) / (q3 - q1) };
  };
  const linreg = pts => {
    const n = pts.length, mx = mean(pts.map(p => p[0])), my = mean(pts.map(p => p[1]));
    const sxx = sum(pts.map(p => (p[0] - mx) ** 2)), syy = sum(pts.map(p => (p[1] - my) ** 2)), sxy = sum(pts.map(p => (p[0] - mx) * (p[1] - my)));
    const b = sxy / sxx; return { n, mx, my, sxx, syy, sxy, b, a: my - b * mx, bxy: sxy / syy, r: sxy / Math.sqrt(sxx * syy) };
  };
  return { N, T, X2, F, invN, invT, invX2, invF, binom, pois, phi, sum, mean, quant, describe, linreg };
})();
if (typeof module !== 'undefined') globalThis.ST = ST;
