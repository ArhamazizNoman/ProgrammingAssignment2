// Random numerical problems. Each returns {q, a, e}: question, answer, worked solution (markup).
const PR = (() => {
  const R = (a, b, s = 1) => +(a + s * Math.floor(Math.random() * ((b - a) / s + 1))).toFixed(4);
  const f = (x, d = 3) => String(+x.toFixed(d));
  const T = String.raw;
  return {
    data: [
      () => { const N = R(30, 900, 10), a = 1 + 3.322 * Math.log10(N); return { q: `Use Sturges' rule to find $k$ for $N=${N}$ (before rounding).`, a, e: T`$k=1+3.322\log_{10}${N}=${f(a)}$` }; },
      () => { const n = R(5, 40), t = R(60, 200, 10), a = 360 * n / t; return { q: `A category has frequency ${n} out of ${t}. Find its pie chart angle in degrees.`, a, e: T`$360\times\frac{${n}}{${t}}=${f(a)}^\circ$` }; },
      () => { const n = R(6, 48), h = R(5, 25, 5), a = n / h; return { q: `A class of width ${h} has frequency ${n}. Find the frequency density.`, a, e: T`$${n}\div${h}=${f(a)}$` }; }
    ],
    central: [
      () => { const x = Array.from({ length: 6 }, () => R(10, 60)), a = ST.mean(x); return { q: `Find the arithmetic mean of ${x.join(', ')}.`, a, e: T`$\bar x=\frac{${ST.sum(x)}}{6}=${f(a)}$` }; },
      () => { const u = R(20, 60, 5), v = R(65, 100, 5), a = 2 * u * v / (u + v); return { q: `A bus covers equal distances at ${u} km/h and ${v} km/h. Find the average speed in km/h.`, a, e: T`Harmonic mean: $\frac{2(${u})(${v})}{${u}+${v}}=${f(a)}$` }; },
      () => { const L = R(20, 60, 10), F = R(12, 22), w = R(10, 18), N = 2 * (F + R(2, w - 2)), a = L + (N / 2 - F) / w * 10; return { q: `The median class is ${L}–${L + 10} with frequency ${w}. The cumulative frequency before it is ${F} and $N=${N}$. Find the median.`, a, e: T`$${L}+\frac{${N / 2}-${F}}{${w}}\times10=${f(a)}$` }; },
      () => { const L = R(20, 60, 10), f0 = R(4, 10), f2 = R(4, 10), f1 = R(13, 22), a = L + (f1 - f0) / (2 * f1 - f0 - f2) * 10; return { q: `The modal class is ${L}–${L + 10} with $f_1=${f1}$, $f_0=${f0}$, $f_2=${f2}$. Find the mode.`, a, e: T`$${L}+\frac{${f1}-${f0}}{${2 * f1}-${f0}-${f2}}\times10=${f(a)}$` }; },
      () => { const n = R(20, 50, 5), m = R(30, 70), w = R(80, 95), c = R(20, 60), a = (n * m - w + c) / n; return { q: `The mean of ${n} values is ${m}, but ${c} was copied as ${w}. Find the correct mean.`, a, e: T`$\frac{${n * m}-${w}+${c}}{${n}}=${f(a)}$` }; }
    ],
    dispersion: [
      () => { const m = R(40, 90), s = R(4, 15), a = s / m * 100; return { q: `Mean ${m}, standard deviation ${s}. Find the coefficient of variation in percent.`, a, e: T`$\frac{${s}}{${m}}\times100=${f(a)}\,\%$` }; },
      () => { const x = Array.from({ length: 5 }, () => R(2, 20)), d = ST.describe(x); if (d.sd < 1) return PR.dispersion[1](); return { q: `Find the population standard deviation (divide by $n$) of ${x.join(', ')}.`, a: d.sd, e: T`$\bar x=${f(d.mean)}$, $\sigma^2=\frac{${ST.sum(x.map(v => v * v))}}{5}-${f(d.mean)}^2=${f(d.v)}$, $\sigma=${f(d.sd)}$` }; },
      () => { const n = R(20, 80, 10), m = R(10, 50), s = R(2, 9), a = n * (s * s + m * m); return { q: `$N=${n}$, mean ${m}, SD ${s}. Find $\\sum x^2$.`, a, e: T`$${n}(${s}^2+${m}^2)=${a}$` }; },
      () => { const q1 = R(20, 35), q2 = q1 + R(4, 12), q3 = q2 + R(5, 16), a = (q3 + q1 - 2 * q2) / (q3 - q1); return { q: `$Q_1=${q1}$, $Q_2=${q2}$, $Q_3=${q3}$. Find Bowley's coefficient of skewness.`, a, e: T`$\frac{${q3}+${q1}-${2 * q2}}{${q3}-${q1}}=${f(a)}$` }; },
      () => { const s = R(3, 9), b2 = R(20, 45) / 10, a = b2; const m4 = +(b2 * s ** 4).toFixed(1); return { q: `$\\mu_2=${s * s}$ and $\\mu_4=${m4}$. Find $\\beta_2$.`, a, e: T`$\frac{${m4}}{${s * s}^2}=${f(a)}$, ${b2 > 3 ? 'leptokurtic' : b2 < 3 ? 'platykurtic' : 'mesokurtic'}` }; }
    ],
    regression: [
      () => { const n = R(5, 10), mx = R(3, 9), my = R(10, 40), sxx = R(20, 60), sxy = R(30, 150), X = n * mx, Y = n * my, X2 = sxx + n * mx * mx, XY = sxy + n * mx * my, a = sxy / sxx; return { q: `$n=${n}$, $\\sum x=${X}$, $\\sum y=${Y}$, $\\sum xy=${XY}$, $\\sum x^2=${X2}$. Find the slope $b_{yx}$.`, a, e: T`$S_{xy}=${XY}-\frac{${X}\times${Y}}{${n}}=${sxy}$, $S_{xx}=${X2}-\frac{${X}^2}{${n}}=${sxx}$, $b=${f(a)}$` }; },
      () => { const b1 = R(3, 12) / 10, r = R(3, 9) / 10, b2 = +(r * r / b1).toFixed(3), a = Math.sqrt(b1 * b2); return { q: `$b_{yx}=${b1}$ and $b_{xy}=${b2}$. Find $r$.`, a, e: T`$\sqrt{${b1}\times${b2}}=${f(a)}$, positive like the coefficients` }; },
      () => { const n = R(5, 10), d = 2 * R(2, 12), a = 1 - 6 * d / (n * (n * n - 1)); return { q: `For $n=${n}$ pairs of ranks $\\sum d^2=${d}$. Find Spearman's $\\rho$.`, a, e: T`$1-\frac{6(${d})}{${n}(${n * n}-1)}=${f(a)}$` }; },
      () => { const a1 = R(5, 8) / 10, b = R(3, 6) / 10, c = R(1, 4) / 10, a = Math.sqrt((a1 * a1 + b * b - 2 * a1 * b * c) / (1 - c * c)); return { q: `$r_{12}=${a1}$, $r_{13}=${b}$, $r_{23}=${c}$. Find $R_{1.23}$.`, a, e: T`$\sqrt{\frac{${f(a1 * a1)}+${f(b * b)}-2(${a1})(${b})(${c})}{1-${f(c * c)}}}=${f(a)}$` }; },
      () => { const a1 = R(5, 8) / 10, b = R(3, 6) / 10, c = R(1, 4) / 10, a = (a1 - b * c) / Math.sqrt((1 - b * b) * (1 - c * c)); return { q: `$r_{12}=${a1}$, $r_{13}=${b}$, $r_{23}=${c}$. Find the partial correlation $r_{12.3}$.`, a, e: T`$\frac{${a1}-(${b})(${c})}{\sqrt{(1-${f(b * b)})(1-${f(c * c)})}}=${f(a)}$` }; }
    ],
    probability: [
      () => { const p = R(3, 6) / 10, q = R(2, 5) / 10, c = +(p * q).toFixed(2), a = p + q - c; return { q: `$P(A)=${p}$, $P(B)=${q}$, $P(A\\cap B)=${c}$. Find $P(A\\cup B)$.`, a, e: T`$${p}+${q}-${c}=${f(a)}$` }; },
      () => { const r = R(3, 8), b = R(3, 8), n = r + b, a = r / n * (r - 1) / (n - 1); return { q: `A bag has ${r} red and ${b} blue balls. Two are drawn without replacement. Find the probability that both are red.`, a, e: T`$\frac{${r}}{${n}}\times\frac{${r - 1}}{${n - 1}}=${f(a)}$` }; },
      () => { const w = R(50, 80, 5) / 100, d1 = R(1, 4) / 100, d2 = R(5, 9) / 100, v = +(1 - w).toFixed(2), t = w * d1 + v * d2, a = v * d2 / t; return { q: `Machine A makes ${w * 100 | 0} % of items (${d1 * 100} % defective), B makes the rest (${f(d2 * 100, 0)} % defective). A defective item is found. Find the probability it came from B.`, a, e: T`$\frac{${v}\times${d2}}{${w}\times${d1}+${v}\times${d2}}=${f(a)}$` }; },
      () => { const n = R(3, 6), p = R(1, 4) / 10, a = 1 - (1 - p) ** n; return { q: `Each of ${n} independent components fails with probability ${p}. Find the probability that at least one fails.`, a, e: T`$1-${f(1 - p)}^{${n}}=${f(a)}$` }; }
    ],
    distributions: [
      () => { const n = R(5, 12), x = R(1, 4), p = R(2, 6) / 10, a = ST.binom(x, n, p); return { q: `$X\\sim B(${n},${p})$. Find $P(X=${x})$.`, a, e: T`$\binom{${n}}{${x}}${p}^{${x}}\,${f(1 - p)}^{${n - x}}=${f(a, 4)}$` }; },
      () => { const l = R(2, 10) / 2, x = R(0, 4), a = ST.pois(x, l); return { q: `A detector records on average ${l} counts per second. Find $P(X=${x})$ for a Poisson variate.`, a, e: T`$\frac{e^{-${l}}\,${l}^{${x}}}{${x}!}=${f(a, 4)}$` }; },
      () => { const m = R(40, 70), s = R(4, 12), z = R(5, 20) / 10, x = +(m + z * s).toFixed(1), a = 1 - ST.N(z); return { q: `$X\\sim N(${m},${s}^2)$. Find $P(X>${x})$.`, a, tol: .003, e: T`$z=\frac{${x}-${m}}{${s}}=${z}$, so $P=1-${f(ST.N(z), 4)}=${f(a, 4)}$` }; },
      () => { const E = R(2, 9), V = R(1, 6), a0 = R(2, 5), b = R(1, 9), a = a0 * a0 * V; return { q: `$E(X)=${E}$, $V(X)=${V}$. Find $V(${a0}X-${b})$.`, a, e: T`$${a0}^2\times${V}=${a}$. The constant has no effect.` }; },
      () => { const n = R(10, 60, 5), p = R(1, 8) / 10, a = Math.sqrt(n * p * (1 - p)); return { q: `$X\\sim B(${n},${p})$. Find the standard deviation.`, a, e: T`$\sqrt{${n}(${p})(${f(1 - p)})}=${f(a)}$` }; }
    ],
    sampling: [
      () => { const s = R(5, 30), n = R(4, 12) ** 2, a = s / Math.sqrt(n); return { q: `$\\sigma=${s}$, $n=${n}$. Find the standard error of the mean.`, a, e: T`$\frac{${s}}{\sqrt{${n}}}=${f(a)}$` }; },
      () => { const N = R(100, 500, 50), n = R(10, 40, 5), S = R(16, 90), a = S / n * (1 - n / N); return { q: `SRSWOR with $N=${N}$, $n=${n}$, $S^2=${S}$. Find $V(\\bar x)$.`, a, e: T`$\frac{${S}}{${n}}\left(1-\frac{${n}}{${N}}\right)=${f(a, 4)}$` }; },
      () => { const s = R(8, 25), d = R(1, 4), a = (1.96 * s / d) ** 2; return { q: `Find $n_0$ (before rounding up) to estimate a mean within ${d} at 95 % confidence when $\\sigma=${s}$.`, a, e: T`$\frac{1.96^2\times${s}^2}{${d}^2}=${f(a, 1)}$, so take ${Math.ceil(a)}` }; },
      () => { const N1 = R(200, 600, 100), N2 = R(200, 600, 100), S1 = R(5, 15), S2 = R(16, 30), n = R(50, 120, 10), a = n * N1 * S1 / (N1 * S1 + N2 * S2); return { q: `$N_1=${N1}$, $S_1=${S1}$; $N_2=${N2}$, $S_2=${S2}$; $n=${n}$. Find the Neyman allocation $n_1$ (unrounded).`, a, e: T`$${n}\times\frac{${N1 * S1}}{${N1 * S1}+${N2 * S2}}=${f(a, 2)}$` }; }
    ],
    tests: [
      () => { const m = R(50, 90), d = R(1, 6), s = R(8, 20), n = R(5, 10) ** 2, a = d / (s / Math.sqrt(n)); return { q: `$\\bar x=${m + d}$, $\\mu_0=${m}$, $\\sigma=${s}$, $n=${n}$. Find $z$.`, a, e: T`$\frac{${d}}{${s}/${Math.sqrt(n)}}=${f(a)}$: ${Math.abs(a) > 1.96 ? 'significant' : 'not significant'} at 5 % (two-tailed)` }; },
      () => { const n = R(8, 25), s = R(10, 40), v = R(8, 25), a = (n - 1) * s / v; return { q: `$n=${n}$, $s^2=${s}$, $H_0:\\sigma^2=${v}$. Find $\\chi^2$.`, a, e: T`$\frac{${n - 1}\times${s}}{${v}}=${f(a)}$ with ${n - 1} degrees of freedom` }; },
      () => { const r = R(3, 8) / 10, n = R(10, 40), a = r * Math.sqrt((n - 2) / (1 - r * r)), c = ST.invT(.975, n - 2); return { q: `$r=${r}$ from $n=${n}$ pairs. Find $t$ for $H_0:\\rho=0$.`, a, e: T`$${r}\sqrt{\frac{${n - 2}}{1-${f(r * r)}}}=${f(a)}$. Critical value $t_{0.025,${n - 2}}=${f(c)}$: ${a > c ? 'significant' : 'not significant'}` }; },
      () => { const d = R(10, 40) / 10, s = R(10, 40) / 10, n = R(6, 16), a = d / (s / Math.sqrt(n)); return { q: `Paired data: $\\bar d=${d}$, $s_d=${s}$, $n=${n}$. Find $t$.`, a, e: T`$\frac{${d}}{${s}/\sqrt{${n}}}=${f(a)}$ with ${n - 1} degrees of freedom` }; },
      () => { const n1 = R(6, 14), n2 = R(6, 14), v1 = R(10, 40), v2 = R(10, 40), a = ((n1 - 1) * v1 + (n2 - 1) * v2) / (n1 + n2 - 2); return { q: `$n_1=${n1}$, $s_1^2=${v1}$; $n_2=${n2}$, $s_2^2=${v2}$. Find the pooled variance $s_p^2$.`, a, e: T`$\frac{${n1 - 1}(${v1})+${n2 - 1}(${v2})}{${n1 + n2 - 2}}=${f(a)}$` }; }
    ]
  };
})();
if (typeof module !== 'undefined') globalThis.PR = PR;
