chapter({id:'probability',course:'stt',title:'Theory of probability',short:'Probability',blurb:'Definitions, sample space, theorems of total and compound probability, conditional probability and Bayes.'},String.raw`
## Basic terms

:::def Random experiment
An experiment that can be repeated under the same conditions, whose possible outcomes are known but whose actual outcome cannot be predicted.
:::
:::def Sample space
The set $S$ of all possible outcomes of a random experiment. For two coins $S=\{HH,HT,TH,TT\}$.
:::
:::def Event
Any subset of the sample space. A single outcome is a simple event; a set of several outcomes is a compound event.
:::

| Term | Meaning | Condition |
|---|---|---|
| Mutually exclusive | Cannot occur together | $A\cap B=\varnothing$ |
| Exhaustive | At least one must occur | $A\cup B=S$ |
| Equally likely | No reason to prefer any | $P(A)=P(B)$ |
| Complementary | One occurs if and only if the other does not | $P(\bar A)=1-P(A)$ |
| Independent | One does not affect the other | $P(A\cap B)=P(A)P(B)$ |

:::note Do not confuse these
Mutually exclusive events with non-zero probability are **never** independent. If $A$ occurs, $B$ cannot, so knowing about $A$ changes the probability of $B$.
:::

### Counting tools

$$^nP_r=\frac{n!}{(n-r)!},\qquad {}^nC_r=\binom nr=\frac{n!}{r!\,(n-r)!}$$

## Definitions of probability

:::def A priori (classical) probability
If an experiment has $n$ mutually exclusive, exhaustive and equally likely outcomes, $m$ of which favour $A$, then $P(A)=m/n$. It is found by reasoning before any trial.
:::
:::def A posteriori (empirical) probability
If $A$ occurs $m$ times in $n$ trials under identical conditions, $P(A)=\lim_{n\to\infty} m/n$. It is found from experience after trials.
:::

| | A priori | A posteriori |
|---|---|---|
| Basis | Logic and symmetry | Observed frequency |
| Needs | Equally likely, finite outcomes | Many identical trials |
| Example | Fair die: $P(6)=1/6$ | 520 heads in 1000 tosses: 0.52 |
| Weakness | Circular, fails if outcomes are not equally likely | Limit can never be reached exactly |

:::formula Axioms of probability (Kolmogorov)
$$P(A)\ge0,\qquad P(S)=1,\qquad P(A_1\cup A_2\cup\cdots)=\sum P(A_i)\ \text{ for disjoint } A_i$$
:::

## Theorem of total probability (addition law)

Older texts, including Gupta and Kapoor, call the addition law the *theorem of total probability*.

:::formula Addition theorem
$$P(A\cup B)=P(A)+P(B)-P(A\cap B)$$
$$P(A\cup B\cup C)=\sum P(A)-\sum P(A\cap B)+P(A\cap B\cap C)$$
For mutually exclusive events $P(A\cup B)=P(A)+P(B)$.
:::

**Proof.** Write $A\cup B=A\cup(\bar A\cap B)$, two disjoint parts, so $P(A\cup B)=P(A)+P(\bar A\cap B)$. Also $B=(A\cap B)\cup(\bar A\cap B)$, disjoint, so $P(\bar A\cap B)=P(B)-P(A\cap B)$. Substitute.

:::ex King or heart
One card from 52: $P(K\cup H)=\frac4{52}+\frac{13}{52}-\frac1{52}=\frac{16}{52}=\frac4{13}$.
:::

## Conditional and compound probability

:::formula Conditional probability
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)},\qquad P(B)>0$$
:::
:::formula Multiplication theorem (compound probability)
$$P(A\cap B)=P(A)\,P(B\mid A)=P(B)\,P(A\mid B)$$
If $A$ and $B$ are independent, $P(A\cap B)=P(A)\,P(B)$.
:::
:::formula At least one success
$$P(\text{at least one})=1-\prod_i\big(1-p_i\big)$$
for independent events.
:::

:::ex Drawing two balls without replacement
A bag holds 5 red and 3 blue balls. Both red: $\frac58\times\frac47=\frac{20}{56}=\frac5{14}$. With replacement it would be $\frac{25}{64}$.
:::
:::ex Solving a problem
Three students solve a problem independently with probabilities $\frac12,\frac13,\frac14$. The problem is solved with probability $1-\frac12\cdot\frac23\cdot\frac34=\frac34$.
:::

## Bayes' theorem

:::formula Total probability over a partition
$$P(A)=\sum_i P(B_i)\,P(A\mid B_i)$$
$B_1,B_2,\dots$ are mutually exclusive and exhaustive.
:::
:::formula Bayes' theorem
$$P(B_k\mid A)=\frac{P(B_k)\,P(A\mid B_k)}{\sum_iP(B_i)\,P(A\mid B_i)}$$
$P(B_k)$ is the *prior* and $P(B_k\mid A)$ the *posterior* probability.
:::

:::ex Three machines
Machines I, II, III make 50 %, 30 %, 20 % of the output, with 2 %, 3 %, 5 % defective. A defective item is found. Which machine made it?

$P(D)=0.5(0.02)+0.3(0.03)+0.2(0.05)=0.010+0.009+0.010=0.029$.

$P(\text I\mid D)=\frac{0.010}{0.029}=0.345$, $\;P(\text{II}\mid D)=0.310$, $\;P(\text{III}\mid D)=0.345$.
:::

{{tool:bayes}}

:::note Why rare events surprise us
A test with 95 % sensitivity and 95 % specificity for a condition with 1 % prevalence gives $P(\text{condition}\mid+)=\frac{0.0095}{0.0095+0.0495}=0.161$. Most positives are false, because healthy people are far more numerous.
:::

:::exam If $A$ and $B$ are independent, prove that $\bar A$ and $\bar B$ are also independent. [4]
---
$$P(\bar A\cap\bar B)=1-P(A\cup B)=1-P(A)-P(B)+P(A)P(B)$$
$$=[1-P(A)][1-P(B)]=P(\bar A)P(\bar B)$$
:::
:::exam Two dice are thrown. Find the probability that the sum is 8, given that the first die is even. [3]
---
First die even: 18 outcomes. Sum 8 with an even first die: (2,6), (4,4), (6,2), 3 outcomes. $P=3/18=1/6$.
:::

?? One card is drawn from 52. The probability of a king or a heart is
= 0.3077 ~0.002
! $16/52=0.308$. The king of hearts must not be counted twice.
?? $P(A)=0.5,\ P(B)=0.4,\ P(A\cap B)=0.2$. Then $A$ and $B$ are
* independent
- mutually exclusive
- exhaustive
- complementary
! $P(A)P(B)=0.2=P(A\cap B)$.
?? With the same values, $P(A\cup B)$ is
= 0.7 ~0.001
! $0.5+0.4-0.2$.
?? A probability estimated from 1000 recorded trials is
* a posteriori
- a priori
- axiomatic
- subjective
! It comes after experience.
?? $P(A\cap B)=0.12$ and $P(B)=0.4$. Find $P(A\mid B)$.
= 0.3 ~0.001
! $0.12/0.4$.
?? A fair coin is tossed 3 times. The probability of at least one head is
= 0.875 ~0.001
! $1-(1/2)^3=7/8$.
?? The number of sample points when two dice are thrown is
* 36
- 12
- 6
- 18
! $6\times6$.
?? Two mutually exclusive events each have probability 0.3. They are
* dependent
- independent
- exhaustive
- equally likely and independent
! $P(A\cap B)=0\ne0.09$.
?? Bayes' theorem converts prior probabilities into
* posterior probabilities
- marginal frequencies
- joint densities
- parameters
! It updates the prior using the observed event.
?? 60 % of parts come from A (1 % bad) and 40 % from B (4 % bad). A part is bad. The probability it came from B is
= 0.727 ~0.003
! $0.016/(0.006+0.016)=0.727$.
`);

chapter({id:'distributions',course:'stt',title:'Random variables and probability distributions',short:'Distributions',blurb:'Probability functions, expectation, and the binomial, Poisson and normal distributions.'},String.raw`
## Random variables and probability functions

:::def Random variable
A function $X$ that assigns a real number to every outcome of a random experiment. It is discrete if its values are countable and continuous if they fill an interval.
:::
:::formula Probability mass function (discrete)
$$p(x)=P(X=x),\qquad p(x)\ge0,\qquad \sum_x p(x)=1$$
:::
:::formula Probability density function (continuous)
$$f(x)\ge0,\qquad \int_{-\infty}^{\infty}f(x)\,dx=1,\qquad P(a<X<b)=\int_a^bf(x)\,dx$$
For a continuous variable $P(X=x)=0$ at any single point.
:::
:::formula Distribution function
$$F(x)=P(X\le x),\qquad f(x)=\frac{dF}{dx}$$
$F$ never decreases, $F(-\infty)=0$, $F(\infty)=1$.
:::

:::ex Finding a constant
$f(x)=cx^2$ for $0<x<3$, zero elsewhere. $\int_0^3cx^2dx=9c=1$, so $c=\frac19$. Then $P(1<X<2)=\frac19\cdot\frac{8-1}{3}=\frac7{27}=0.259$.
:::

## Expectation

:::def Expectation
The long-run average value of a random variable, weighted by probability.
:::
:::formula Expectation
$$E(X)=\sum x\,p(x)\quad\text{or}\quad\int_{-\infty}^{\infty}x\,f(x)\,dx$$
:::
:::formula Laws of expectation and variance
$$E(aX+b)=aE(X)+b,\qquad E(X+Y)=E(X)+E(Y)$$
$$E(XY)=E(X)E(Y)\quad\text{if independent}$$
$$V(X)=E(X^2)-[E(X)]^2,\qquad V(aX+b)=a^2V(X)$$
$$V(X\pm Y)=V(X)+V(Y)\pm2\operatorname{Cov}(X,Y)$$
:::

:::ex One fair die
$E(X)=\frac{1+2+3+4+5+6}{6}=3.5$, $\;E(X^2)=\frac{91}{6}$, $\;V(X)=\frac{91}{6}-3.5^2=\frac{35}{12}=2.917$.
:::
:::ex Quantum link
In quantum mechanics $|\psi(x)|^2$ is a probability density, so $\langle x\rangle=\int x|\psi|^2dx$ is an expectation and $\Delta x=\sqrt{\langle x^2\rangle-\langle x\rangle^2}$ is a standard deviation.
:::

## Binomial distribution

It arises from $n$ **Bernoulli trials**: fixed number of trials, two outcomes, constant $p$, independent trials.

:::formula Binomial distribution
$$P(X=x)=\binom nx p^xq^{\,n-x},\qquad x=0,1,\dots,n,\quad q=1-p$$
$$\text{mean}=np,\qquad \text{variance}=npq$$
$$\beta_1=\frac{(q-p)^2}{npq},\qquad \beta_2=3+\frac{1-6pq}{npq}$$
:::

**Mean, derived.** Using $x\binom nx=n\binom{n-1}{x-1}$,
$$E(X)=\sum_{x=1}^{n}n\binom{n-1}{x-1}p^xq^{n-x}=np(q+p)^{n-1}=np$$
Similarly $E[X(X-1)]=n(n-1)p^2$, so $V=n(n-1)p^2+np-n^2p^2=npq$.

The variance is always **less than** the mean, because $q<1$.

:::ex Defective items
10 % of items are defective. In a sample of 8, $P(\text{at least one})=1-0.9^8=0.570$.
:::

## Poisson distribution

:::formula Poisson distribution
$$P(X=x)=\frac{e^{-\lambda}\lambda^x}{x!},\qquad x=0,1,2,\dots$$
$$\text{mean}=\text{variance}=\lambda,\qquad \beta_1=\frac1\lambda,\quad\beta_2=3+\frac1\lambda$$
:::

**As the limit of the binomial.** Let $n\to\infty$, $p\to0$ with $np=\lambda$ fixed:
$$\binom nx p^xq^{n-x}=\frac{n(n-1)\cdots(n-x+1)}{n^x}\cdot\frac{\lambda^x}{x!}\left(1-\frac\lambda n\right)^{n}\left(1-\frac\lambda n\right)^{-x}\to\frac{\lambda^xe^{-\lambda}}{x!}$$

Uses: radioactive decay counts, photon arrivals, telephone calls, misprints per page.

:::ex Radioactive counts
A source averages 2 counts per second. $P(0)=e^{-2}=0.135$ and $P(X\ge3)=1-e^{-2}(1+2+2)=0.323$. The standard deviation of a count is $\sqrt\lambda=\sqrt2$; this is why counting error is $\sqrt N$.
:::

## Normal distribution

:::formula Normal distribution
$$f(x)=\frac{1}{\sigma\sqrt{2\pi}}\;e^{-\frac{(x-\mu)^2}{2\sigma^2}},\qquad -\infty<x<\infty$$
:::
:::formula Standard normal variate
$$Z=\frac{X-\mu}{\sigma}\sim N(0,1),\qquad \varphi(z)=\frac1{\sqrt{2\pi}}e^{-z^2/2}$$
:::

{{fig:normal}}

### Properties

- Bell-shaped and symmetric about $x=\mu$; mean = median = mode.
- Points of inflexion at $\mu\pm\sigma$; the curve approaches the axis without touching it.
- $\beta_1=0,\ \beta_2=3$. Odd central moments vanish; $\mu_4=3\sigma^4$.
- $\text{MD}=\sigma\sqrt{2/\pi}\approx0.798\sigma$, $\text{QD}\approx0.6745\sigma$.
- A sum of independent normal variables is normal.
- **Central limit theorem:** for large $n$ the sample mean is approximately $N(\mu,\sigma^2/n)$, whatever the parent distribution (with finite variance).

:::ex Using the z table
Marks are $N(60,10^2)$.

$P(X>75)=P(Z>1.5)=1-0.9332=0.0668$: about 6.7 % score above 75.

The top 10 % begin where $P(Z>z)=0.10$, $z=1.2816$, so $x=60+12.8=72.8$.
:::

:::note Continuity correction
For a normal approximation to a discrete variable, extend each limit by 0.5. For 100 fair tosses, $P(45\le X\le60)\approx P(44.5<Y<60.5)=P(-1.1<Z<2.1)=0.846$; the exact binomial value is 0.847.
:::

{{tool:dist}}

### Comparison

| | Binomial | Poisson | Normal |
|---|---|---|---|
| Type | Discrete | Discrete | Continuous |
| Parameters | $n,p$ | $\lambda$ | $\mu,\sigma$ |
| Mean | $np$ | $\lambda$ | $\mu$ |
| Variance | $npq$ | $\lambda$ | $\sigma^2$ |
| Limits to | Poisson ($p\to0$), normal ($n$ large) | Normal ($\lambda$ large) | |

:::exam The mean and variance of a binomial variate are 4 and 3. Find $n$, $p$ and $P(X=0)$. [4]
---
$q=\frac{npq}{np}=\frac34$, $p=\frac14$, $n=16$. $P(X=0)=(3/4)^{16}=0.0100$.
:::
:::exam For a Poisson variate $P(X=1)=P(X=2)$. Find the mean and $P(X=0)$. [3]
---
$\lambda=\lambda^2/2$, so $\lambda=2$. $P(0)=e^{-2}=0.135$.
:::
:::exam In a normal distribution 31 % of items are under 45 and 8 % are over 64. Find the mean and SD. [5]
---
$P(Z<z_1)=0.31\Rightarrow z_1=-0.496$; $P(Z>z_2)=0.08\Rightarrow z_2=1.405$.

$45=\mu-0.496\sigma$ and $64=\mu+1.405\sigma$. Subtract: $19=1.901\sigma$, so $\sigma\approx10$ and $\mu\approx50$.
:::

?? $X\sim B(10,0.4)$. Find $P(X=3)$.
= 0.215 ~0.002
! $\binom{10}{3}0.4^30.6^7=0.215$.
?? For a binomial distribution the variance is
* less than the mean
- equal to the mean
- greater than the mean
- unrelated to the mean
! $npq<np$ since $q<1$.
?? A Poisson variate has $\lambda=3$. Find $P(X=0)$.
= 0.0498 ~0.001
! $e^{-3}$.
?? For which distribution are mean and variance equal?
* Poisson
- Binomial
- Standard normal
- Uniform
! Both equal $\lambda$. For the standard normal they are 0 and 1.
?? $E(X)=5$. Find $E(3X-2)$.
= 13 ~0.001
! $3(5)-2$.
?? $V(X)=4$. Find $V(3-2X)$.
= 16 ~0.001
! $(-2)^2\times4$.
?? About what percentage of a normal population lies within $\mu\pm2\sigma$?
* 95.45 %
- 68.27 %
- 99.73 %
- 90 %
! Within 1, 2, 3 SD: 68.27 %, 95.45 %, 99.73 %.
?? $X\sim N(50,5^2)$. The standard score of $x=62$ is
= 2.4 ~0.001
! $(62-50)/5$.
?? $f(x)=kx$ for $0<x<2$. Then $k$ is
= 0.5 ~0.001
! $\int_0^2kx\,dx=2k=1$.
?? The Poisson distribution is a limit of the binomial when
* $n\to\infty,\ p\to0,\ np$ finite
- $n\to\infty,\ p=\frac12$
- $n\to0,\ p\to1$
- $np\to0$
! It is the law of rare events.
`);

chapter({id:'sampling',course:'stt',title:'Sampling techniques',short:'Sampling',blurb:'Simple random, stratified and systematic sampling, their estimators and when each is best.'},String.raw`
## Why sample?

:::def Census
Complete enumeration of every unit in the population.
:::
:::def Sampling frame
A complete, up-to-date list of all sampling units from which the sample is drawn.
:::

A sample costs less, is faster, can be measured more carefully, and is the only choice when testing destroys the item or the population is infinite.

| Sampling error | Non-sampling error |
|---|---|
| Arises because only a part is observed | Arises from faulty measurement, non-response, recording |
| Decreases as $n$ increases | Often increases with the size of the survey |
| Absent in a census | Present in a census too |

:::formula Standard error of the mean
$$\text{SE}(\bar x)=\frac{\sigma}{\sqrt n}$$
To halve the standard error, take four times as many units.
:::

Move between the three designs below. The same 100 fields are sampled each time; watch how the estimate behaves.

{{tool:sampler}}

## Simple random sampling

:::def Simple random sampling
A method in which every possible sample of size $n$ has the same chance of being selected, so each unit has equal probability $n/N$ of being included. It can be done with (SRSWR) or without (SRSWOR) replacement.
:::

Selection: **lottery method**, **random number tables**, or a computer generator.

| | With replacement | Without replacement |
|---|---|---|
| Number of samples | $N^n$ | $\binom Nn$ |
| Repeats possible | Yes | No |
| $V(\bar x)$ | $\sigma^2/n$ | $\dfrac{S^2}{n}\left(1-\dfrac nN\right)$ |

:::formula Variance of the mean, SRSWOR
$$V(\bar x)=\frac{S^2}{n}\left(1-\frac nN\right)=\frac{\sigma^2}{n}\cdot\frac{N-n}{N-1},\qquad S^2=\frac{1}{N-1}\sum_{i=1}^{N}(X_i-\bar X)^2$$
$(1-n/N)$ is the finite population correction.
:::

:::ex Every sample of size 2
Population 2, 4, 6, 8, 10: $\mu=6$, $\sigma^2=8$, $S^2=10$. The $\binom52=10$ samples have means 3, 4, 5, 6, 5, 6, 7, 7, 8, 9.

Mean of these means $=6=\mu$, so $\bar x$ is **unbiased**. Their variance is 3. Formula: $\frac{10}{2}\left(1-\frac25\right)=3$. They agree.
:::

:::formula Sample size
$$n_0=\frac{z^2\,p\,q}{d^2}\ \text{(proportion)},\qquad n_0=\frac{z^2\sigma^2}{d^2}\ \text{(mean)},\qquad n=\frac{n_0}{1+\frac{n_0-1}{N}}$$
$d$ = margin of error, $z=1.96$ for 95 % confidence. The last form corrects for a finite population.
:::
:::ex How many students to survey?
Worst case $p=0.5$, $d=0.05$: $n_0=\frac{1.96^2(0.25)}{0.0025}=384.2\to385$. For $N=2000$: $n=\frac{384.16}{1+383.16/2000}=322.4\to323$.
:::

## Stratified random sampling

:::def Stratified random sampling
The population is divided into non-overlapping groups (strata) that are homogeneous within and different between, and a simple random sample is drawn from every stratum.
:::

:::formula Stratified estimate of the mean
$$\bar x_{st}=\sum_hW_h\bar x_h,\quad W_h=\frac{N_h}{N},\qquad V(\bar x_{st})=\sum_hW_h^2\frac{S_h^2}{n_h}\left(1-\frac{n_h}{N_h}\right)$$
:::
:::formula Allocation of the sample
$$n_h=n\frac{N_h}{N}\ \text{(proportional)},\qquad n_h=n\frac{N_hS_h}{\sum N_hS_h}\ \text{(Neyman)}$$
Neyman allocation gives the least variance for a fixed total $n$.
:::

:::ex Allocating 100 units
| Stratum | $N_h$ | $S_h$ | $N_hS_h$ | Proportional | Neyman |
|---|---|---|---|---|---|
| 1 | 500 | 10 | 5000 | 50 | 30 |
| 2 | 300 | 20 | 6000 | 30 | 35 |
| 3 | 200 | 30 | 6000 | 20 | 35 |

The exact Neyman values are 29.4, 35.3 and 35.3, rounded here so that they total 100. $V(\bar x_{st})$ is 3.15 with proportional and 2.54 with Neyman allocation. Neyman puts more units where the spread is larger.
:::

**Advantages:** higher precision, every group represented, separate estimates for strata. **Limits:** needs stratum sizes in advance and a good stratifying variable.

## Systematic sampling

:::def Systematic sampling
Units are numbered 1 to $N$; one unit is chosen at random from the first $k=N/n$ and then every $k$-th unit is taken.
:::
:::formula Systematic selection
$$k=\frac Nn,\qquad \text{units } r,\ r+k,\ r+2k,\dots,\ r+(n-1)k,\qquad 1\le r\le k$$
:::
:::formula Variance of a systematic mean
$$V(\bar x_{sy})=\frac{\sigma^2}{n}\big[1+(n-1)\rho\big]$$
$\rho$ = intraclass correlation between units of the same systematic sample. It is more precise than SRS with replacement when $\rho<0$.
:::

:::ex Choosing 10 from 200
$k=200/10=20$. If the random start is $r=7$, the sample is units 7, 27, 47, 67, 87, 107, 127, 147, 167, 187.
:::

:::note Hidden periodicity
If the list has a cycle whose length matches $k$, the sample is badly biased in effect. Sampling daily temperature every 24 hours always records the same time of day.
:::

### Which design?

| Design | Best when | Main risk |
|---|---|---|
| Simple random | Population is homogeneous and a frame exists | Poor spread by chance |
| Stratified | Clear groups differ from each other | Wrong or unknown strata |
| Systematic | Long ordered list or production line | Periodicity; no valid variance estimate from one sample |

:::exam Show that the sample mean of an SRS is an unbiased estimator of the population mean. [4]
---
Let $a_i=1$ if unit $i$ is in the sample, else 0. Then $\bar x=\frac1n\sum_{i=1}^Na_iX_i$ and $E(a_i)=P(\text{unit }i\text{ included})=\frac nN$. So
$$E(\bar x)=\frac1n\sum_{i=1}^N\frac nN X_i=\frac1N\sum X_i=\bar X$$
:::
:::exam A college has 600 first-year, 400 second-year and 200 third-year students. Allocate a sample of 60 proportionally. [3]
---
$N=1200$, sampling fraction $=60/1200=0.05$. Allocation: 30, 20, 10.
:::

?? $N=500$, $n=25$. The systematic sampling interval $k$ is
= 20 ~0
! $k=N/n$.
?? How many samples of size 2 can be drawn from 6 units without replacement?
= 15 ~0
! $\binom62=15$.
?? Strata should be
* homogeneous within and heterogeneous between
- heterogeneous within and homogeneous between
- of equal size always
- chosen at random
! The gain in precision comes from removing between-strata variation.
?? $\sigma=12$, $n=36$. The standard error of the mean is
= 2 ~0.001
! $12/\sqrt{36}$.
?? To reduce the standard error to one third, the sample size must be multiplied by
= 9 ~0
! SE varies as $1/\sqrt n$.
?? Neyman allocation takes $n_h$ proportional to
* $N_hS_h$
- $N_h$
- $S_h^2$
- $1/N_h$
! It weighs both size and variability of the stratum.
?? The main danger in systematic sampling is
* hidden periodicity in the list
- unequal probabilities
- the need for strata
- replacement of units
! A cycle in step with $k$ makes the sample unrepresentative.
?? Which error can exist even in a census?
* Non-sampling error
- Sampling error
- Standard error
- None
! Measurement and recording mistakes occur in any survey.
?? $N_1=300,\ N_2=700,\ n=50$. The proportional allocation $n_1$ is
= 15 ~0
! $50\times0.3$.
?? A complete list of sampling units is called a
* sampling frame
- stratum
- census
- parameter
! The sample is drawn from this list.
`);

chapter({id:'tests',course:'stt',title:'Tests of significance',short:'Significance tests',blurb:'Type I and II errors, level, size and power, and tests of means, variances, correlation and regression.'},String.raw`
## The logic of a test

:::def Null hypothesis
The statement $H_0$ of no difference or no effect, assumed true until the data give strong evidence against it.
:::
:::def Alternative hypothesis
The statement $H_1$ accepted when $H_0$ is rejected. It may be two-tailed ($\mu\ne\mu_0$) or one-tailed ($\mu>\mu_0$ or $\mu<\mu_0$).
:::
:::def Critical region
The set of values of the test statistic for which $H_0$ is rejected.
:::
:::def p-value
The probability, computed assuming $H_0$ is true, of a test statistic at least as extreme as the one observed.
:::

### Seven steps

1. State $H_0$ and $H_1$.
2. Choose the level of significance $\alpha$, usually 5 % or 1 %.
3. Choose the test statistic and check its assumptions.
4. Find the critical value from its distribution.
5. Compute the statistic from the sample.
6. Compare: reject $H_0$ if the statistic is in the critical region (equivalently $p\le\alpha$).
7. State the conclusion in the words of the problem.

:::note Wording
Say "there is not enough evidence to reject $H_0$", not "$H_0$ is proved". A test can never prove $H_0$.
:::

## Type I and Type II errors, size and power

| Decision | $H_0$ true | $H_0$ false |
|---|---|---|
| Reject $H_0$ | **Type I error**, probability $\alpha$ | Correct, probability $1-\beta$ (power) |
| Do not reject $H_0$ | Correct, probability $1-\alpha$ | **Type II error**, probability $\beta$ |

:::def Type I error
Rejecting a null hypothesis that is true. Its probability is $\alpha$.
:::
:::def Type II error
Failing to reject a null hypothesis that is false. Its probability is $\beta$.
:::
:::def Level of significance
The maximum probability of a Type I error that we are willing to accept, fixed before looking at the data.
:::
:::def Size of a test
The actual probability of a Type I error, that is, the probability that the statistic falls in the critical region when $H_0$ is true (the largest such probability if $H_0$ is composite).
:::
:::def Power of a test
The probability $1-\beta$ of rejecting $H_0$ when it is false.
:::

For fixed $n$, making $\alpha$ smaller makes $\beta$ larger. Power rises with larger $n$, larger true difference, smaller $\sigma$, or larger $\alpha$. Try it:

{{tool:power}}

:::ex Computing power
Test $H_0:\mu=50$ against $H_1:\mu>50$ with $\sigma=4$, $n=64$, $\alpha=0.05$. $\text{SE}=0.5$.

Reject if $\bar x>50+1.645(0.5)=50.82$. If really $\mu=51$:
$$\beta=P\left(Z<\frac{50.82-51}{0.5}\right)=P(Z<-0.355)=0.361,\qquad \text{power}=0.639$$
:::

## Tests of means

:::formula One-sample z test
$$z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}$$
$\sigma$ known, or $n\ge30$ with $s$ in place of $\sigma$.
:::
:::formula One-sample t test
$$t=\frac{\bar x-\mu_0}{s/\sqrt n},\qquad \nu=n-1$$
Normal population, $\sigma$ unknown, small $n$.
:::
:::formula Two-sample t test (equal variances)
$$t=\frac{\bar x_1-\bar x_2}{s_p\sqrt{\frac1{n_1}+\frac1{n_2}}},\qquad s_p^2=\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\qquad \nu=n_1+n_2-2$$
:::
:::formula Paired t test
$$t=\frac{\bar d}{s_d/\sqrt n},\qquad \nu=n-1$$
$d$ = difference within each pair.
:::
:::formula Two-sample z test
$$z=\frac{\bar x_1-\bar x_2}{\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}}$$
:::
:::formula Confidence interval for a mean
$$\bar x\pm z_{\alpha/2}\frac{\sigma}{\sqrt n}\qquad\text{or}\qquad\bar x\pm t_{\alpha/2,\,n-1}\frac{s}{\sqrt n}$$
:::

| Tail | 10 % | 5 % | 1 % |
|---|---|---|---|
| Two-tailed $\lvert z\rvert$ | 1.645 | 1.960 | 2.576 |
| One-tailed $z$ | 1.282 | 1.645 | 2.326 |

:::ex z test
$n=64,\ \bar x=51.2,\ \sigma=4$. Test $\mu=50$. $z=\frac{51.2-50}{4/8}=2.40$. $|z|>1.96$, $p=0.016$: reject $H_0$ at 5 %, but not at 1 %. The 95 % interval is $51.2\pm0.98=(50.22,\,52.18)$, which excludes 50.
:::
:::ex One-sample t test
Nine measured resistances (Ω): 12.1, 11.8, 12.4, 12.3, 11.9, 12.6, 12.2, 12.5, 12.0. Is the true value 12.0?

$\bar x=12.2,\ s=0.274$. $t=\frac{0.2}{0.274/3}=2.19$ with $\nu=8$. $t_{0.025,8}=2.306$. Since $2.19<2.306$, do not reject $H_0$ ($p=0.060$).
:::
:::ex Two-sample t test
Group 1: $n=10$, mean 78, $s=6$. Group 2: $n=12$, mean 72, $s=7$.
$$s_p^2=\frac{9(36)+11(49)}{20}=43.15,\qquad t=\frac{6}{6.569\sqrt{\frac1{10}+\frac1{12}}}=2.13$$
$t_{0.025,20}=2.086$, so the difference is significant at 5 % ($p=0.045$).
:::
:::ex Paired t test
Scores before 70, 65, 80, 72, 68, 75 and after 74, 68, 82, 78, 70, 77. Differences 4, 3, 2, 6, 2, 2: $\bar d=3.167$, $s_d=1.602$.
$$t=\frac{3.167}{1.602/\sqrt6}=4.84>t_{0.025,5}=2.571$$
The improvement is significant ($p=0.005$).
:::

## Tests of variance

:::formula Chi-square test for one variance
$$\chi^2=\frac{(n-1)s^2}{\sigma_0^2},\qquad \nu=n-1$$
Requires a normal population.
:::
:::formula F test for two variances
$$F=\frac{s_1^2}{s_2^2}\ (s_1^2\ge s_2^2),\qquad \nu_1=n_1-1,\ \nu_2=n_2-1$$
With the larger variance on top, use the upper $\alpha/2$ point for a two-tailed test.
:::

:::ex Has the variance increased?
$n=20,\ s^2=25$; test $H_0:\sigma^2=16$ against $\sigma^2>16$. $\chi^2=\frac{19\times25}{16}=29.69$. $\chi^2_{0.05,19}=30.14$. Not quite significant ($p=0.056$).
:::
:::ex Equality of variances
$s_1^2=50\ (n_1=10)$, $s_2^2=20\ (n_2=12)$. $F=2.5$ with (9, 11) degrees of freedom. Two-tailed 5 % point $F_{0.025}=3.59$. Not significant; the pooled t test is justified.
:::

## Tests of correlation and regression coefficients

:::formula Test of a correlation coefficient
$$t=r\sqrt{\frac{n-2}{1-r^2}},\qquad \nu=n-2,\qquad H_0:\rho=0$$
:::
:::formula Fisher's z transformation
$$z'=\tfrac12\ln\frac{1+r}{1-r},\quad \text{SE}=\frac1{\sqrt{n-3}},\qquad z=(z'-z'_0)\sqrt{n-3}$$
Use for $H_0:\rho=\rho_0\neq0$. For two samples $z=\dfrac{z'_1-z'_2}{\sqrt{\frac1{n_1-3}+\frac1{n_2-3}}}$.
:::
:::formula Test of a regression coefficient
$$t=\frac{b-\beta_0}{\text{SE}(b)},\qquad \text{SE}(b)=\frac{s_e}{\sqrt{S_{xx}}},\qquad s_e^2=\frac{\text{SSE}}{n-2}=\frac{S_{yy}-b\,S_{xy}}{n-2},\qquad \nu=n-2$$
:::

:::ex Is r significant?
$r=0.6,\ n=18$: $t=0.6\sqrt{\frac{16}{0.64}}=3.00>t_{0.025,16}=2.120$. Significant.
:::
:::ex Slope of the study-hours line
From chapter 4: $b=4.571,\ S_{xx}=42,\ S_{yy}=886,\ S_{xy}=192$. $\text{SSE}=886-877.71=8.286$, $s_e=\sqrt{8.286/6}=1.175$, $\text{SE}(b)=1.175/\sqrt{42}=0.1813$.
$$t=\frac{4.571}{0.1813}=25.2\gg t_{0.025,6}=2.447$$
The test of $r$ gives the same $t$; testing $\beta=0$ and $\rho=0$ are equivalent.
:::

{{tool:test}}

### Choosing a test

| Question | Test | Degrees of freedom |
|---|---|---|
| One mean, $\sigma$ known or $n$ large | z | |
| One mean, $\sigma$ unknown, $n$ small | t | $n-1$ |
| Two independent means, equal variances | t (pooled) | $n_1+n_2-2$ |
| Before and after on the same units | t (paired) | $n-1$ |
| One variance | $\chi^2$ | $n-1$ |
| Two variances | F | $n_1-1,\ n_2-1$ |
| $\rho=0$ or $\beta=0$ | t | $n-2$ |
| $\rho=\rho_0\ne0$ | Fisher's z | |

:::exam Distinguish between level of significance and size of a test. [3]
---
The **level** $\alpha$ is an upper bound for the Type I error probability chosen in advance. The **size** is the Type I error probability the test really has. For continuous statistics they can be made equal. For discrete ones (such as a binomial test) the size is usually less than the level.
:::
:::exam A coin is tossed 100 times and shows 62 heads. Is it fair at the 5 % level? [4]
---
$H_0:p=0.5$. $z=\frac{0.62-0.5}{\sqrt{0.25/100}}=2.4>1.96$. Reject $H_0$; the coin appears biased.
:::
:::exam $r=0.7$ in a sample of 28. Test $H_0:\rho=0.5$. [4]
---
$z'=\frac12\ln\frac{1.7}{0.3}=0.867$ and $z'_0=\frac12\ln\frac{1.5}{0.5}=0.549$. $z=(0.867-0.549)\sqrt{25}=1.59<1.96$. Do not reject $H_0$.
:::

?? Rejecting a true null hypothesis is a
* Type I error
- Type II error
- correct decision
- standard error
! Its probability is $\alpha$.
?? If $\beta=0.2$, the power of the test is
= 0.8 ~0.001
! Power $=1-\beta$.
?? $\bar x=105,\ \mu_0=100,\ \sigma=15,\ n=36$. The value of $z$ is
= 2 ~0.001
! $5/(15/6)=2$.
?? Degrees of freedom for a pooled two-sample t test with $n_1=8$, $n_2=10$?
= 16 ~0
! $n_1+n_2-2$.
?? Which statistic tests a single variance?
* $\chi^2=(n-1)s^2/\sigma_0^2$
- $t=\bar d/(s_d/\sqrt n)$
- $F=s_1^2/s_2^2$
- $z=(\bar x-\mu_0)/(\sigma/\sqrt n)$
! It follows chi-square with $n-1$ degrees of freedom.
?? $r=0.6,\ n=18$. The t statistic for $\rho=0$ is
= 3 ~0.01
! $0.6\sqrt{16/0.64}=3$.
?? Keeping $n$ fixed and lowering $\alpha$ from 5 % to 1 % will
* increase $\beta$
- decrease $\beta$
- increase power
- leave power unchanged
! A stricter test misses more real effects.
?? The same patients are measured before and after a treatment. The right test is the
* paired t test
- pooled t test
- F test
- chi-square test
! The two sets of readings are not independent.
?? $n=10$, $s^2=12$, $\sigma_0^2=9$. Then $\chi^2$ is
= 12 ~0.01
! $9\times12/9$.
?? $p=0.03$. The correct conclusion is
* reject $H_0$ at 5 % but not at 1 %
- reject $H_0$ at 1 % but not at 5 %
- $H_0$ is true with probability 3 %
- never reject $H_0$
! Reject when $p\le\alpha$. The p-value is not the probability that $H_0$ is true.
`);
