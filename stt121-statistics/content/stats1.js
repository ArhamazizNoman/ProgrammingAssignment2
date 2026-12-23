chapter({id:'data',course:'stt',title:'Statistics and statistical data',short:'Statistical data',blurb:'What statistics is, kinds of data, how data are collected, tabulated and drawn.'},String.raw`
## Meaning and scope of statistics

The word *statistics* has two meanings. In the **plural** it means numerical facts, such as birth rates or marks. In the **singular** it means the science of handling such facts.

:::def Statistics
The science of collecting, organising, presenting, analysing and interpreting numerical data in order to draw valid conclusions and make decisions under uncertainty.
:::

It has two main branches.

- **Descriptive statistics** summarises the data in hand: tables, graphs, averages, dispersion.
- **Inferential statistics** uses a sample to draw conclusions about a population: estimation, tests of significance, prediction.

:::def Population
The complete set of all units or measurements about which we want to draw a conclusion. It may be finite (students of a university) or infinite (all possible repetitions of an experiment).
:::
:::def Sample
A finite part of the population selected for study.
:::
:::def Parameter
A numerical constant that describes a population, such as the mean $\mu$, standard deviation $\sigma$ or proportion $P$. It is usually unknown.
:::
:::def Statistic
A numerical quantity computed from sample observations, such as $\bar x$, $s$ or $p$. It varies from sample to sample.
:::

### Scope: where statistics is used

| Field | Typical use |
|---|---|
| Physics | Error analysis, radioactive counting (Poisson), statistical mechanics, curve fitting |
| Chemistry | Precision of an assay, calibration lines, rejecting outliers |
| Agriculture | Field trials, comparing yields of varieties |
| Medicine | Clinical trials, disease rates |
| Economics and planning | Index numbers, census, forecasting |
| Industry | Quality control, reliability |

### Functions and limitations

Statistics simplifies large data, compares groups, measures relationships, tests hypotheses and forecasts. It also has limits:

- It deals with **aggregates**, not with single individuals.
- It deals with quantities, or qualities converted into counts.
- Its laws are true **on average**, not exactly in each case.
- Results can mislead when data are biased or methods are misused.

## Nature of data: attributes and variables

:::def Variable
A characteristic that can be measured numerically and that varies from unit to unit, such as height, temperature or number of defects.
:::
:::def Attribute
A qualitative characteristic that cannot be measured but only classified as present, absent or belonging to a category, such as blood group, sex or religion.
:::
:::def Discrete variable
A variable that takes only isolated (countable) values, usually whole numbers from counting. Example: number of alpha particles detected per minute.
:::
:::def Continuous variable
A variable that can take any value within an interval, limited only by the instrument. Example: length, mass, time.
:::

| Feature | Discrete | Continuous |
|---|---|---|
| Origin | Counting | Measuring |
| Values | Isolated points | Any point in an interval |
| Graph | Bar diagram | Histogram |
| Probability | Mass function $p(x)$ | Density function $f(x)$ |

### Scales of measurement

| Scale | What is meaningful | Example |
|---|---|---|
| Nominal | Same or different | Blood group |
| Ordinal | Order | Letter grade, hardness on the Mohs scale |
| Interval | Differences, no true zero | Temperature in °C |
| Ratio | Differences and ratios, true zero | Temperature in kelvin, mass |

:::note Physics check
20 °C is not "twice as hot" as 10 °C, because the Celsius zero is arbitrary. In kelvin the ratio is $293/283 = 1.04$, and that ratio has physical meaning.
:::

## Methods of data collection

:::def Primary data
Data collected first-hand by the investigator for the present purpose.
:::
:::def Secondary data
Data already collected by someone else, for example from journals, census reports or databases.
:::

| Method | Strength | Weakness |
|---|---|---|
| Direct personal interview | Accurate, high response | Costly, interviewer bias |
| Indirect oral investigation | Useful when the subject is reluctant | Depends on witnesses |
| Mailed or online questionnaire | Cheap, wide coverage | Low response rate |
| Schedules filled by enumerators | Works with people who cannot read | Needs trained staff |
| Observation or experiment | Objective, controlled | Not possible for opinions |

A good questionnaire is short, clear, logically ordered, avoids leading or private questions, and is **pilot tested** first.

Before using secondary data, check its **reliability** (who collected it, and how), **suitability** (same definitions and units) and **adequacy** (coverage and date).

## Frequency distribution

:::def Frequency distribution
A table that shows how the observations are spread over different values or classes, giving the number (frequency) in each.
:::

### Steps to construct one

1. Find the **range** $R = x_{\max}-x_{\min}$.
2. Choose the number of classes $k$, usually 5 to 15. Sturges' rule gives a guide.
3. Class width $h \approx R/k$, rounded up to a convenient number.
4. Choose class limits so that every value falls in exactly one class.
5. Tally and count.

:::formula Sturges' rule
$$k = 1 + 3.322\,\log_{10} N$$
$N$ = number of observations, $k$ = suggested number of classes.
:::

:::ex Marks of 40 students
Marks: 32, 61, 57, 46, 70, 65, 81, 50, 59, 43, 66, 74, 55, 62, 39, 68, 51, 48, 60, 85, 54, 63, 35, 69, 58, 45, 76, 61, 52, 67, 41, 72, 56, 64, 88, 49, 37, 65, 55, 79.

**Range** $= 88-32 = 56$. **Sturges:** $k = 1+3.322\log_{10}40 = 6.3 \approx 6$. **Width** $h = 56/6 \approx 9.3$, take 10.

Using *exclusive* classes (the upper limit belongs to the next class):

| Class | Mid-value $x$ | Frequency $f$ | Relative $f$ | Cumulative $F$ |
|---|---|---|---|---|
| 30–40 | 35 | 4 | 0.100 | 4 |
| 40–50 | 45 | 6 | 0.150 | 10 |
| 50–60 | 55 | 10 | 0.250 | 20 |
| 60–70 | 65 | 12 | 0.300 | 32 |
| 70–80 | 75 | 5 | 0.125 | 37 |
| 80–90 | 85 | 3 | 0.075 | 40 |

This table is used again in the next two chapters.
:::

### Inclusive and exclusive classes

Classes such as 30–39, 40–49 are **inclusive**. For a continuous variable convert limits to **class boundaries** by subtracting and adding half the gap: 29.5–39.5, 39.5–49.5.

:::formula Frequency density
$$\text{frequency density} = \frac{f}{h}$$
Use it as the height of histogram bars when the class widths are unequal.
:::

{{tool:freq}}

## Graphs and diagrams

| Diagram | Use it for | Key point |
|---|---|---|
| Bar diagram | Categories, discrete data | Gaps between bars, height shows frequency |
| Pie chart | Parts of one whole | Angle $= 360^\circ \times f/N$ |
| Histogram | Continuous grouped data | No gaps, **area** proportional to frequency |
| Frequency polygon | Comparing distributions | Join mid-points of histogram tops |
| Ogive | Medians, quartiles, percentiles | Cumulative frequency against class boundary |
| Scatter diagram | Two variables | Shows relationship before computing $r$ |

- The **mode** can be read from a histogram: join the top corners of the tallest bar to the adjacent bars crosswise and drop a perpendicular.
- The **median** is the abscissa where the *less than* and *more than* ogives cross.

:::exam Distinguish between a histogram and a bar diagram. [4]
---
- A histogram represents a **continuous** grouped variable; a bar diagram represents **categories or discrete** values.
- Histogram bars touch, because classes are continuous. Bars in a bar diagram are separated.
- In a histogram the **area** of each rectangle is proportional to frequency; in a bar diagram only the **height** matters and widths are arbitrary but equal.
- Histogram bars have a fixed order on a numerical axis; bars of a bar diagram can be rearranged.
:::
:::exam Define statistics and discuss its limitations. Why is a statistic called a random variable? [6]
---
Give the definition above and any four limitations: it studies aggregates, needs quantitative data, holds only on average, and can be misused.

A statistic is a function of the sample observations. Since the sample is drawn at random, the value of the function changes from sample to sample with definite probabilities. It is therefore a random variable, and its probability distribution is called the **sampling distribution**.
:::

?? Which of these is an attribute?
* Blood group
- Body mass
- Number of children
- Boiling point
! Blood group can only be classified, not measured. The number of children is a discrete variable.
?? The number of radioactive counts recorded in one minute is
* a discrete variable
- a continuous variable
- an attribute
- a parameter
! Counts take only the values 0, 1, 2, …
?? A numerical value computed from a sample is called a
* statistic
- parameter
- population
- census
! Parameters describe populations; statistics describe samples.
?? In a histogram with unequal class widths, the height of each bar should be
* the frequency density
- the frequency
- the cumulative frequency
- the class mark
! Area must represent frequency, so height = frequency ÷ width.
?? By Sturges' rule, how many classes are suggested for $N=100$? Give the value before rounding.
= 7.644 ~0.05
! $k = 1+3.322\times 2 = 7.644$, so about 8 classes.
?? The two ogives (less than and more than) intersect at the
* median
- mean
- mode
- first quartile
! At the crossing point both cumulative frequencies equal $N/2$.
?? Temperature in degrees Celsius is measured on
* an interval scale
- a ratio scale
- an ordinal scale
- a nominal scale
! Its zero is arbitrary, so ratios are not meaningful.
?? A category has frequency 15 out of 60. Its angle in a pie chart, in degrees, is
= 90 ~0.1
! $360\times 15/60 = 90^\circ$.
?? Data taken by a researcher from a published census report are
* secondary data
- primary data
- experimental data
- continuous data
! They were originally collected by someone else.
?? The class boundaries of the inclusive class 20–29 are
* 19.5–29.5
- 20–30
- 20.5–28.5
- 19–30
! The gap between classes is 1, so subtract and add 0.5.
`);

chapter({id:'central',course:'stt',title:'Measures of central tendency',short:'Central tendency',blurb:'Arithmetic, geometric and harmonic means, median, mode, quartiles, deciles and percentiles.'},String.raw`
## The idea of an average

:::def Central tendency
The tendency of observations to cluster around a central value. A single value that represents this centre is called a measure of central tendency, or an average.
:::

A good average (Yule's criteria) should be rigidly defined, easy to understand and compute, based on all observations, suitable for further algebra, little affected by sampling fluctuation, and not unduly affected by extreme values. No single average meets all of these; the arithmetic mean meets the most.

## Arithmetic mean

:::formula Arithmetic mean
$$\bar x=\frac{1}{n}\sum_{i=1}^{n}x_i \qquad\text{(raw)}\qquad\quad \bar x=\frac{\sum f_i x_i}{\sum f_i}\qquad\text{(grouped)}$$
For grouped data $x_i$ is the mid-value of the class.
:::
:::formula Mean by step deviation
$$\bar x = A + h\,\frac{\sum f u}{N},\qquad u=\frac{x-A}{h}$$
$A$ = assumed mean, $h$ = class width.
:::
:::formula Combined mean
$$\bar x_c = \frac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$$
:::
:::formula Weighted mean
$$\bar x_w = \frac{\sum w_i x_i}{\sum w_i}$$
:::

### Properties with proofs

**1. The sum of deviations from the mean is zero.**
$$\sum (x_i-\bar x)=\sum x_i - n\bar x = n\bar x-n\bar x = 0$$

**2. The sum of squared deviations is least about the mean.** For any $A$,
$$\sum (x_i-A)^2=\sum\big[(x_i-\bar x)+(\bar x-A)\big]^2=\sum (x_i-\bar x)^2+n(\bar x-A)^2$$
The cross term vanishes by property 1. The last term is never negative and is zero only when $A=\bar x$.

**3. Change of origin and scale.** If $y=a+bx$ then $\bar y=a+b\bar x$.

:::ex Mean of the 40 marks
Use $A=55$, $h=10$.

| Class | $x$ | $f$ | $u$ | $fu$ |
|---|---|---|---|---|
| 30–40 | 35 | 4 | −2 | −8 |
| 40–50 | 45 | 6 | −1 | −6 |
| 50–60 | 55 | 10 | 0 | 0 |
| 60–70 | 65 | 12 | 1 | 12 |
| 70–80 | 75 | 5 | 2 | 10 |
| 80–90 | 85 | 3 | 3 | 9 |
| Total |  | 40 |  | 17 |

$$\bar x = 55+10\times\frac{17}{40}=59.25$$
The raw data give 58.95. The small difference is the **grouping error**.
:::

## Geometric and harmonic means

:::formula Geometric mean
$$G=(x_1x_2\cdots x_n)^{1/n}=\operatorname{antilog}\left(\frac{1}{n}\sum\log x_i\right)$$
For positive values only. Use for ratios, growth rates and index numbers.
:::
:::formula Harmonic mean
$$H=\frac{n}{\sum \dfrac{1}{x_i}}$$
For non-zero values. Use for rates, such as speed over equal distances.
:::

:::ex The three means of 2, 4, 8
$A = 14/3 = 4.667$, $\;G=(64)^{1/3}=4$, $\;H=\dfrac{3}{\frac12+\frac14+\frac18}=\dfrac{3}{0.875}=3.429$.

So $A>G>H$.
:::

:::formula Relation between the means
$$A \ge G \ge H$$
Equality holds only when all values are equal. For **two** positive numbers, $G^2=A\,H$.
:::

**Proof for two numbers $a,b>0$.** $(\sqrt a-\sqrt b)^2\ge0$ gives $\frac{a+b}{2}\ge\sqrt{ab}$, that is $A\ge G$. Also $H=\frac{2ab}{a+b}=\frac{G^2}{A}$, so $G^2=AH$. Because $A\ge G$, $H = G\cdot\frac{G}{A}\le G$.

:::ex Average speed
A car goes 60 km at 30 km/h and returns 60 km at 60 km/h. Equal distances, so use the harmonic mean:
$$H=\frac{2}{\frac1{30}+\frac1{60}}=40\ \text{km/h}$$
Check: 120 km in $2+1=3$ h is 40 km/h. The arithmetic mean, 45, is wrong.
:::

## Median and mode

:::def Median
The value that divides the ordered data into two equal halves. It is a positional average and is not affected by extreme values.
:::
:::formula Median of grouped data
$$\text{Me}=L+\frac{\frac N2-F}{f}\times h$$
$L$ = lower boundary of the median class, $F$ = cumulative frequency before it, $f$ = its frequency, $h$ = its width.
:::
For raw data: the middle value if $n$ is odd; the mean of the two middle values if $n$ is even.

**Derivation.** Assume the $f$ items are spread evenly over the median class of width $h$. We need $\frac N2-F$ of them, which occupy a length $\frac{N/2-F}{f}\,h$ beyond $L$.

:::def Mode
The value that occurs most often. A distribution can have one mode, two (bimodal) or none.
:::
:::formula Mode of grouped data
$$\text{Mo}=L+\frac{f_1-f_0}{2f_1-f_0-f_2}\times h$$
$f_1$ = frequency of the modal class, $f_0$ = class before, $f_2$ = class after.
:::

:::ex Median and mode of the 40 marks
**Median.** $N/2=20$. The cumulative frequency reaches 20 exactly at the end of 50–60:
$$\text{Me}=50+\frac{20-10}{10}\times10=60$$
**Mode.** The modal class is 60–70 with $f_1=12,\ f_0=10,\ f_2=5$:
$$\text{Mo}=60+\frac{12-10}{24-10-5}\times10=62.22$$
:::

:::formula Empirical relation
$$\text{Mean}-\text{Mode}\approx 3\,(\text{Mean}-\text{Median})$$
Karl Pearson's rule for moderately skewed, single-peaked distributions.
:::

{{fig:skew}}

## Quartiles, deciles, percentiles

:::def Quartiles
Three values $Q_1,Q_2,Q_3$ that divide ordered data into four equal parts. $Q_2$ is the median.
:::
:::def Percentiles
Ninety-nine values $P_1,\dots,P_{99}$ that divide ordered data into 100 equal parts. The nine deciles are $D_k=P_{10k}$.
:::
:::formula Partition values, grouped data
$$Q_i=L+\frac{\frac{iN}{4}-F}{f}h,\qquad D_i=L+\frac{\frac{iN}{10}-F}{f}h,\qquad P_i=L+\frac{\frac{iN}{100}-F}{f}h$$
:::

:::ex Partition values of the 40 marks
$Q_1$: $N/4=10$ falls at the end of 40–50, so $Q_1=40+\frac{10-4}{6}\times10=50$.

$Q_3$: $3N/4=30$ falls in 60–70, so $Q_3=60+\frac{30-20}{12}\times10=68.33$.

$D_3$: $3N/10=12$ falls in 50–60, so $D_3=50+\frac{12-10}{10}\times10=52$.

$P_{90}$: $36$ falls in 70–80, so $P_{90}=70+\frac{36-32}{5}\times10=78$.
:::

:::note Different books, different quartiles
For raw data, books and software use several slightly different rules. State the rule you use. The calculator below uses position $i(n+1)/4$ with linear interpolation, which most honours texts follow.
:::

{{tool:describe}}

## Which average should I use?

| Average | Best for | Avoid when |
|---|---|---|
| Arithmetic mean | Symmetric data, further algebra | Extreme values, open-ended classes |
| Geometric mean | Ratios, percentages, growth | Any zero or negative value |
| Harmonic mean | Speeds and rates | Any zero value |
| Median | Skewed data, open-ended classes, ranks | Further algebra is needed |
| Mode | Most common size, categories | Few data or no clear peak |

:::exam The mean of 20 observations is 15. One value was wrongly copied as 25 instead of 15. Find the correct mean. [3]
---
Wrong total $=20\times15=300$. Correct total $=300-25+15=290$. Correct mean $=290/20=14.5$.
:::
:::exam Show that for two positive numbers $G^2=AH$, and find the numbers if $A=10$ and $G=8$. [5]
---
$A=\frac{a+b}2,\ G=\sqrt{ab},\ H=\frac{2ab}{a+b}$, so $AH=ab=G^2$.

With $a+b=20$ and $ab=64$: $t^2-20t+64=0$, so $t=16$ or $4$. The numbers are 16 and 4, and $H=64/10=6.4$.
:::
:::exam A population grows by 10 %, 20 % and 30 % in three successive years. Find the average growth rate. [4]
---
Growth factors are 1.10, 1.20, 1.30. $G=(1.716)^{1/3}=1.1972$. The average growth is **19.7 % per year**, not 20 %.
:::

?? Which average is most affected by one extreme value?
* Arithmetic mean
- Median
- Mode
- All equally
! It uses the size of every observation.
?? For the values 2, 4, 8, find the harmonic mean.
= 3.4286 ~0.01
! $3/(0.5+0.25+0.125)=3.43$.
?? The sum of deviations of observations from their arithmetic mean is
* always zero
- always positive
- equal to the variance
- minimum but not zero
! $\sum(x_i-\bar x)=n\bar x-n\bar x=0$.
?? For two positive numbers with $A=10$ and $H=6.4$, the geometric mean is
= 8 ~0.01
! $G=\sqrt{AH}=\sqrt{64}=8$.
?? Which average can be found for a distribution with an open-ended last class without extra assumptions?
* Median
- Arithmetic mean
- Geometric mean
- Harmonic mean
! The median depends only on position, not on the unknown mid-value.
?? A car covers equal distances at 40 km/h and 60 km/h. Average speed in km/h?
= 48 ~0.05
! Harmonic mean: $2/(1/40+1/60)=48$.
?? For a moderately skewed distribution mean = 30 and median = 28. Estimate the mode.
= 24 ~0.05
! Mode ≈ 3 Median − 2 Mean $=84-60=24$.
?? Which correct ordering holds for unequal positive values?
* $A>G>H$
- $H>G>A$
- $G>A>H$
- $A>H>G$
! Arithmetic mean ≥ geometric mean ≥ harmonic mean.
?? The 5th decile equals the
* median
- mean
- first quartile
- mode
! $D_5=P_{50}=Q_2$.
?? Group 1: $n=30$, mean 50. Group 2: $n=20$, mean 60. The combined mean is
= 54 ~0.01
! $(1500+1200)/50=54$.
`);

chapter({id:'dispersion',course:'stt',title:'Measures of dispersion',short:'Dispersion',blurb:'Range, quartile, mean and standard deviation, coefficients of dispersion, skewness and kurtosis.'},String.raw`
## Meaning of dispersion

Two sets can have the same mean and still be very different: 49, 50, 51 and 0, 50, 100 both average 50.

:::def Dispersion
The degree to which observations are scattered or spread about a central value.
:::
:::def Absolute measure of dispersion
A measure expressed in the same unit as the data (or its square), such as range, quartile deviation, mean deviation or standard deviation.
:::
:::def Relative measure of dispersion
A pure number, the ratio of an absolute measure to an average. It is used to compare series with different units or very different means.
:::

| Absolute | Relative (coefficient) |
|---|---|
| Range $x_{\max}-x_{\min}$ | $\dfrac{x_{\max}-x_{\min}}{x_{\max}+x_{\min}}$ |
| Quartile deviation $\dfrac{Q_3-Q_1}{2}$ | $\dfrac{Q_3-Q_1}{Q_3+Q_1}$ |
| Mean deviation MD | $\dfrac{\text{MD}}{\text{mean or median}}$ |
| Standard deviation $\sigma$ | $\dfrac{\sigma}{\bar x}$, and CV $=\dfrac{\sigma}{\bar x}\times100$ |

### Bivariate data

:::def Bivariate data
Data in which two variables are measured on each unit, giving pairs $(x_i,y_i)$, such as height and weight. Each variable has its own dispersion, and the way they vary together is measured by the covariance.
:::
:::formula Covariance
$$\operatorname{Cov}(x,y)=\frac1n\sum(x_i-\bar x)(y_i-\bar y)=\frac{\sum x_iy_i}{n}-\bar x\,\bar y$$
:::
Bivariate data are taken up fully in the next chapter.

## Range, quartile deviation and mean deviation

:::formula Quartile deviation
$$\text{QD}=\frac{Q_3-Q_1}{2}$$
Half the interquartile range. It ignores the outer 50 % of data, so it suits open-ended classes.
:::
:::formula Mean deviation
$$\text{MD}=\frac{1}{N}\sum f\,|x-A|$$
$A$ is the mean or the median. MD is **least when taken about the median**.
:::

:::ex Mean and quartile deviation of the 40 marks
From before $\bar x=59.25$, $Q_1=50$, $Q_3=68.33$.

$\text{QD}=\frac{68.33-50}{2}=9.17$, coefficient $=\frac{18.33}{118.33}=0.155$.

$\sum f|x-\bar x| = 97+85.5+42.5+69+78.75+77.25=450$, so $\text{MD}=450/40=11.25$.
:::

## Variance and standard deviation

:::def Variance
The arithmetic mean of the squared deviations of observations from their mean.
:::
:::formula Variance and standard deviation
$$\sigma^2=\frac{1}{N}\sum f(x-\bar x)^2=\frac{\sum fx^2}{N}-\left(\frac{\sum fx}{N}\right)^2,\qquad \sigma=+\sqrt{\sigma^2}$$
:::
:::formula Sample variance (unbiased)
$$s^2=\frac{1}{n-1}\sum (x_i-\bar x)^2$$
Divide by $n-1$ when a sample is used to estimate the population variance.
:::

**Derivation of the short form.**
$$\frac1N\sum(x-\bar x)^2=\frac1N\sum x^2-2\bar x\cdot\frac{\sum x}{N}+\bar x^2=\frac{\sum x^2}{N}-\bar x^2$$

### Properties

- Adding a constant does not change it: independent of **origin**.
- If $y=a+bx$, then $\sigma_y=|b|\,\sigma_x$: depends on **scale**.
- $\sigma\ge \text{MD}$ about the mean. For a normal curve $\text{MD}\approx\frac45\sigma$ and $\text{QD}\approx\frac23\sigma$.

:::formula Combined standard deviation
$$\sigma_c^2=\frac{n_1(\sigma_1^2+d_1^2)+n_2(\sigma_2^2+d_2^2)}{n_1+n_2},\qquad d_i=\bar x_i-\bar x_c$$
:::

:::ex Standard deviation of the 40 marks
With $u=(x-55)/10$: $\sum fu=17$ and $\sum fu^2=4(4)+6(1)+0+12(1)+5(4)+3(9)=81$.
$$\sigma=h\sqrt{\frac{\sum fu^2}{N}-\left(\frac{\sum fu}{N}\right)^2}=10\sqrt{2.025-0.1806}=13.58$$
:::

## Coefficient of variation

:::formula Coefficient of variation
$$\text{CV}=\frac{\sigma}{\bar x}\times100\ \%$$
The series with the smaller CV is more **consistent** (uniform, stable).
:::

:::ex Which balance is more precise?
Balance A: mean 50 g, SD 5 g. Balance B: mean 80 g, SD 6 g.

$\text{CV}_A=10\,\%$ and $\text{CV}_B=7.5\,\%$. B has the larger SD but the smaller relative spread, so **B is more consistent**.
:::

For the 40 marks $\text{CV}=13.58/59.25\times100=22.9\,\%$.

{{tool:describe}}

## Moments, skewness and kurtosis

:::formula Central moments
$$\mu_r=\frac1N\sum f(x-\bar x)^r,\qquad \mu_0=1,\quad \mu_1=0,\quad \mu_2=\sigma^2$$
:::
:::formula Central moments from raw moments
$$\mu_2=\mu_2'-\mu_1'^2$$
$$\mu_3=\mu_3'-3\mu_2'\mu_1'+2\mu_1'^3$$
$$\mu_4=\mu_4'-4\mu_3'\mu_1'+6\mu_2'\mu_1'^2-3\mu_1'^4$$
where $\mu_r'=\frac1N\sum f(x-A)^r$.
:::

:::def Skewness
The lack of symmetry of a distribution. Positive skew has a longer right tail (usually mean > median > mode); negative skew has a longer left tail (usually mean < median < mode).
:::
:::formula Measures of skewness
$$S_k=\frac{\bar x-\text{Mo}}{\sigma}\approx\frac{3(\bar x-\text{Me})}{\sigma}\quad\text{(Pearson)}$$
$$S_B=\frac{Q_3+Q_1-2Q_2}{Q_3-Q_1}\quad\text{(Bowley)}$$
$$\beta_1=\frac{\mu_3^2}{\mu_2^3},\qquad \gamma_1=\frac{\mu_3}{\mu_2^{3/2}}\quad\text{(moments)}$$
Bowley's coefficient lies between −1 and +1.
:::

:::def Kurtosis
The degree of peakedness and heaviness of tails of a distribution compared with the normal curve.
:::
:::formula Kurtosis
$$\beta_2=\frac{\mu_4}{\mu_2^2},\qquad \gamma_2=\beta_2-3$$
:::

| Type | $\beta_2$ | Shape |
|---|---|---|
| Leptokurtic | > 3 | Sharp peak, heavy tails |
| Mesokurtic | = 3 | Normal curve |
| Platykurtic | < 3 | Flat top, light tails |

{{fig:kurt}}

:::ex Shape of the marks distribution
The central moments are $\mu_2=184.44$, $\mu_3=-53.34$, $\mu_4=81842$.

$\gamma_1=\dfrac{-53.34}{184.44^{1.5}}=-0.021$: almost symmetric.

$\beta_2=\dfrac{81842}{184.44^2}=2.41<3$: platykurtic.

Pearson: $3(59.25-60)/13.58=-0.17$, a slight negative skew.
:::

:::exam The mean and SD of 100 observations are 50 and 5. Find $\sum x$ and $\sum x^2$. [3]
---
$\sum x=100\times50=5000$. $\sum x^2=N(\sigma^2+\bar x^2)=100(25+2500)=252500$.
:::
:::exam Prove that the standard deviation is independent of change of origin but not of scale. [4]
---
Let $u=\frac{x-A}{h}$, so $x=A+hu$ and $\bar x=A+h\bar u$. Then $x-\bar x=h(u-\bar u)$ and
$$\sigma_x^2=\frac1N\sum(x-\bar x)^2=h^2\sigma_u^2\;\Rightarrow\;\sigma_x=|h|\sigma_u$$
$A$ does not appear, so origin has no effect; $h$ does, so scale matters.
:::
:::exam The first three moments about $A=2$ are 1, 16 and −40. Find the mean, variance and $\mu_3$. [5]
---
Mean $=A+\mu_1'=3$. Variance $\mu_2=16-1=15$. $\mu_3=-40-3(16)(1)+2(1)^3=-86$. The distribution is negatively skewed.
:::

?? Find the population standard deviation of 4, 7, 8, 9, 12.
= 2.608 ~0.01
! Mean 8, squared deviations 16+1+0+1+16 = 34, variance 6.8, SD 2.61.
?? If every observation is increased by 10, the variance
* does not change
- increases by 10
- increases by 100
- is multiplied by 10
! Variance is independent of origin.
?? If every observation is multiplied by 3, the variance is multiplied by
= 9 ~0
! $\sigma_y^2=b^2\sigma_x^2$.
?? Mean deviation is least when measured from the
* median
- mean
- mode
- origin
! This is the minimal property of the median.
?? Series A has mean 200 and SD 10; series B has mean 50 and SD 5. The more consistent series is
* A, because CV is 5 %
- B, because its SD is smaller
- both the same
- B, because CV is 10 %
! Compare CV, not SD: 5 % against 10 %.
?? A distribution has $\mu_2=4$ and $\mu_4=48$. Then $\beta_2$ is
= 3 ~0.001
! $48/16=3$, so it is mesokurtic.
?? A long tail on the right with mean > median > mode indicates
* positive skewness
- negative skewness
- symmetry
- leptokurtosis
! The large values pull the mean to the right.
?? $Q_1=20$, $Q_2=28$, $Q_3=40$. Bowley's coefficient of skewness is
= 0.2 ~0.005
! $(40+20-56)/(40-20)=0.2$.
?? Which measure is free of units?
* Coefficient of variation
- Standard deviation
- Variance
- Mean deviation
! It is a ratio of two quantities in the same unit.
?? The unbiased estimate of population variance divides the sum of squares by
* $n-1$
- $n$
- $n+1$
- $n-2$
! One degree of freedom is lost in estimating the mean.
`);

chapter({id:'regression',course:'stt',title:'Regression and correlation',short:'Regression',blurb:'Relationship between variables, least squares lines, simple and multiple correlation and regression.'},String.raw`
## Relationship between variables

A relationship is **functional** when $x$ fixes $y$ exactly ($V=IR$), and **statistical** when $y$ only follows $x$ on average (height and weight). Correlation and regression deal with the second kind.

:::def Correlation
The degree of linear association between two variables that vary together.
:::
:::def Regression
The average relationship between variables, expressed as an equation, that lets us estimate a dependent variable from one or more independent variables.
:::

| Correlation | Regression |
|---|---|
| Measures strength and direction | Gives an equation for prediction |
| Symmetric: $r_{xy}=r_{yx}$ | Not symmetric: $b_{yx}\ne b_{xy}$ in general |
| Pure number | Has units of $y$ per unit $x$ |
| Independent of origin and scale | Independent of origin only |

Always draw a **scatter diagram** first. Click on the plot below to add points.

{{tool:scatter}}

## Simple correlation

:::formula Pearson's correlation coefficient
$$r=\frac{\operatorname{Cov}(x,y)}{\sigma_x\sigma_y}=\frac{\sum xy-\frac{\sum x\sum y}{n}}{\sqrt{\left(\sum x^2-\frac{(\sum x)^2}{n}\right)\left(\sum y^2-\frac{(\sum y)^2}{n}\right)}}=\frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$$
:::

### Properties

- $-1\le r\le 1$.
- $r$ does not change if origin or (positive) scale changes.
- $r$ is the geometric mean of the regression coefficients: $r=\pm\sqrt{b_{yx}b_{xy}}$.
- Independent variables have $r=0$, but **$r=0$ does not imply independence**. For $y=x^2$ on a symmetric range $r=0$ although $y$ depends entirely on $x$.
- Correlation is not proof of causation.

**Proof that $|r|\le1$.** Let $u=\frac{x-\bar x}{\sigma_x}$, $v=\frac{y-\bar y}{\sigma_y}$. Then
$$\frac1n\sum(u\pm v)^2=1+1\pm2r\ge0\;\Rightarrow\;-1\le r\le1$$

:::formula Spearman's rank correlation
$$\rho=1-\frac{6\sum d^2}{n(n^2-1)}$$
$d$ = difference of ranks. Use for ranked or ordinal data.
:::

:::ex Rank correlation
Two judges rank six projects: (1,2), (2,1), (3,4), (4,3), (5,6), (6,5). Each $d^2=1$, so $\sum d^2=6$ and $\rho=1-\frac{36}{210}=0.829$.
:::

## Fitting a simple linear regression

Fit $y=a+bx$ by the **principle of least squares**: choose $a$ and $b$ to minimise
$$E=\sum(y_i-a-bx_i)^2$$

Setting $\partial E/\partial a=0$ and $\partial E/\partial b=0$ gives the **normal equations**:
$$\sum y=na+b\sum x,\qquad \sum xy=a\sum x+b\sum x^2$$

:::formula Regression line of y on x
$$b_{yx}=\frac{S_{xy}}{S_{xx}}=r\frac{\sigma_y}{\sigma_x},\qquad a=\bar y-b\bar x,\qquad y-\bar y=b_{yx}(x-\bar x)$$
:::
:::formula Regression line of x on y
$$b_{xy}=\frac{S_{xy}}{S_{yy}}=r\frac{\sigma_x}{\sigma_y},\qquad x-\bar x=b_{xy}(y-\bar y)$$
:::
:::formula Coefficient of determination
$$R^2=r^2=\frac{\text{explained variation}}{\text{total variation}}=1-\frac{\text{SSE}}{S_{yy}}$$
:::
:::formula Angle between the regression lines
$$\tan\theta=\frac{1-r^2}{|r|}\cdot\frac{\sigma_x\sigma_y}{\sigma_x^2+\sigma_y^2}$$
$r=\pm1$: the lines coincide. $r=0$: they are perpendicular.
:::

Both lines pass through $(\bar x,\bar y)$. If one regression coefficient is greater than 1, the other must be less than 1, since $b_{yx}b_{xy}=r^2\le1$.

:::ex Study hours and marks
| $x$ (hours) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| $y$ (marks) | 45 | 50 | 53 | 60 | 62 | 68 | 74 | 76 |

$n=8,\ \sum x=36,\ \sum y=488,\ \sum xy=2388,\ \sum x^2=204,\ \sum y^2=30654$.

$S_{xy}=2388-\frac{36\times488}{8}=192$, $\;S_{xx}=204-162=42$, $\;S_{yy}=30654-29768=886$.

$$b=\frac{192}{42}=4.571,\qquad a=61-4.571(4.5)=40.43$$
$$\hat y=40.43+4.571x,\qquad r=\frac{192}{\sqrt{42\times886}}=0.995$$
$r^2=0.991$: the line explains 99.1 % of the variation in marks. At $x=5.5$ the prediction is $\hat y=65.6$.
:::

:::note Extrapolation
The line is supported only inside the observed range of $x$. At $x=20$ this one predicts 131.9 marks out of 100.
:::

### Curves that become straight lines

| Law | Plot | Slope | Intercept |
|---|---|---|---|
| $y=ae^{bx}$ | $\ln y$ against $x$ | $b$ | $\ln a$ |
| $y=ax^b$ | $\ln y$ against $\ln x$ | $b$ | $\ln a$ |
| $k=Ae^{-E_a/RT}$ | $\ln k$ against $1/T$ | $-E_a/R$ | $\ln A$ |

## Multiple regression

:::def Multiple regression
Regression of one dependent variable on two or more independent variables, for example $y=a+b_1x_1+b_2x_2$. Each $b_i$ is a partial regression coefficient: the change in $y$ per unit change of $x_i$ with the others held fixed.
:::

The normal equations are
$$\sum y=na+b_1\sum x_1+b_2\sum x_2$$
$$\sum x_1y=a\sum x_1+b_1\sum x_1^2+b_2\sum x_1x_2$$
$$\sum x_2y=a\sum x_2+b_1\sum x_1x_2+b_2\sum x_2^2$$

:::formula Multiple regression with two predictors
$$b_1=\frac{S_{1y}S_{22}-S_{2y}S_{12}}{S_{11}S_{22}-S_{12}^2},\qquad b_2=\frac{S_{2y}S_{11}-S_{1y}S_{12}}{S_{11}S_{22}-S_{12}^2},\qquad a=\bar y-b_1\bar x_1-b_2\bar x_2$$
In matrix form $\hat{\boldsymbol\beta}=(X^{T}X)^{-1}X^{T}\mathbf y$.
:::

:::ex Two predictors
| $x_1$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $x_2$ | 2 | 1 | 4 | 3 | 5 |
| $y$ | 7 | 8 | 14 | 15 | 20 |

Means: $\bar x_1=3,\ \bar x_2=3,\ \bar y=12.8$. Corrected sums: $S_{11}=10,\ S_{22}=10,\ S_{12}=8,\ S_{1y}=33,\ S_{2y}=31$.
$$b_1=\frac{33(10)-31(8)}{100-64}=\frac{82}{36}=2.278,\qquad b_2=\frac{31(10)-33(8)}{36}=\frac{46}{36}=1.278$$
$$a=12.8-3(2.278)-3(1.278)=2.133$$
So $\hat y=2.133+2.278x_1+1.278x_2$, with $R^2=0.9998$.
:::

## Multiple and partial correlation

:::formula Multiple correlation coefficient
$$R_{1.23}=\sqrt{\frac{r_{12}^2+r_{13}^2-2r_{12}r_{13}r_{23}}{1-r_{23}^2}}$$
Correlation between $x_1$ and its best linear estimate from $x_2$ and $x_3$. Always $0\le R\le1$.
:::
:::formula Partial correlation coefficient
$$r_{12.3}=\frac{r_{12}-r_{13}r_{23}}{\sqrt{(1-r_{13}^2)(1-r_{23}^2)}}$$
Correlation of $x_1$ and $x_2$ after removing the linear effect of $x_3$.
:::
:::formula Link between multiple and partial correlation
$$1-R_{1.23}^2=(1-r_{12}^2)(1-r_{13.2}^2)$$
:::

:::ex From simple correlations
$r_{12}=0.8,\ r_{13}=0.6,\ r_{23}=0.5$.
$$R_{1.23}=\sqrt{\frac{0.64+0.36-2(0.8)(0.6)(0.5)}{1-0.25}}=\sqrt{\frac{0.52}{0.75}}=0.833$$
$$r_{12.3}=\frac{0.8-0.30}{\sqrt{0.64\times0.75}}=0.722$$
Note $R_{1.23}\ge|r_{12}|$: a second predictor never lowers the fit.
:::

:::exam The regression lines are $8x-10y+66=0$ and $40x-18y=214$. Find the means, $r$, and $\sigma_y$ if $\sigma_x=3$. [6]
---
Solving together: $\bar x=13,\ \bar y=17$.

Take the first as $y$ on $x$: $y=0.8x+6.6$, $b_{yx}=0.8$. The second as $x$ on $y$: $x=0.45y+5.35$, $b_{xy}=0.45$. Product $=0.36\le1$, so the choice is valid. $r=+0.6$ (both coefficients positive).

$b_{yx}=r\sigma_y/\sigma_x\Rightarrow\sigma_y=0.8\times3/0.6=4$.
:::
:::exam Derive the normal equations for fitting $y=a+bx$ by least squares. [5]
---
Minimise $E=\sum(y-a-bx)^2$.
$$\frac{\partial E}{\partial a}=-2\sum(y-a-bx)=0\Rightarrow\sum y=na+b\sum x$$
$$\frac{\partial E}{\partial b}=-2\sum x(y-a-bx)=0\Rightarrow\sum xy=a\sum x+b\sum x^2$$
The second derivatives $2n$ and $2\sum x^2$ are positive and the Hessian determinant $4(n\sum x^2-(\sum x)^2)$ is positive, so this is a minimum.
:::

?? If $b_{yx}=0.8$ and $b_{xy}=0.45$, then $r$ equals
= 0.6 ~0.005
! $r=\sqrt{0.8\times0.45}=\sqrt{0.36}$, positive as both are positive.
?? Both regression lines always pass through
* $(\bar x,\bar y)$
- the origin
- $(\sigma_x,\sigma_y)$
- the median point
! Put $x=\bar x$ in either line and $y=\bar y$ results.
?? If $r=0$, the two regression lines are
* perpendicular
- coincident
- parallel
- both through the origin
! They become $y=\bar y$ and $x=\bar x$.
?? $S_{xy}=60$, $S_{xx}=30$. The slope of $y$ on $x$ is
= 2 ~0.001
! $b=S_{xy}/S_{xx}$.
?? If $x$ is replaced by $2x+5$ then $r$
* does not change
- doubles
- becomes $2r+5$
- is halved
! $r$ is independent of origin and positive scale.
?? For $y=x^2$ with $x=-2,-1,0,1,2$ the value of $r$ is
= 0 ~0.001
! $\sum xy=0$ and $\bar x=0$. There is perfect dependence but no linear correlation.
?? $r=0.9$. The percentage of variation in $y$ explained by the line is
= 81 ~0.1
! $r^2=0.81$.
?? $n=5$, $\sum d^2=4$. Spearman's $\rho$ is
= 0.8 ~0.005
! $1-24/120=0.8$.
?? The multiple correlation coefficient $R_{1.23}$ lies between
* 0 and 1
- −1 and 1
- −1 and 0
- 0 and ∞
! It is the correlation with a fitted value, so it cannot be negative.
?? $r_{12}=0.6,\ r_{13}=0.8,\ r_{23}=0$. Find $R_{1.23}$.
= 1 ~0.005
! $\sqrt{0.36+0.64}=1$: $x_2$ and $x_3$ together determine $x_1$.
`);
