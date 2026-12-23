# STT 121 Statistics: plan

Source: a photographed page of the B.Sc. (Hon's) Physics syllabus, HSTU. Scope: **STT 121 only**.

## 1. Syllabus to chapters

| Syllabus unit | Chapter |
|---|---|
| Statistics | 1 Statistics and statistical data |
| Measures of Central Tendency | 2 Central tendency |
| Measures of Dispersion | 3 Dispersion, skewness, kurtosis |
| Regression and Correlation | 4 Regression and correlation |
| Theory of Probability | 5 Probability, 6 Random variables and distributions |
| Sampling Technique | 7 Sampling |
| Tests of Significance | 8 Tests of significance |

"Theory of Probability" is split in two because it is the longest unit.

## 2. What every chapter contains

1. Short explanation of every phrase listed in the syllabus
2. Definitions (these also feed the flashcards)
3. Formulas, with derivations where an honours paper asks for them (these also feed the formula sheet)
4. Worked examples with every step; one set of 40 marks runs through chapters 1 to 3
5. Interactive tools or figures
6. Written exam-style questions with hidden model answers
7. Unlimited random numerical practice
8. A scored 10-question quiz with explanations

## 3. Site-wide tools

Search, formula sheet, statistical tables (z, t, chi-square, F) with a p-value calculator, flashcards, timed mock exam, references.

## 4. Gamification (kept quiet and useful)

- XP comes from sections read, *best* quiz scores, practice and mock exams, so repeating a quiz cannot farm points
- Stars per quiz at 50 %, 70 % and 90 %; levels; daily goal and streak; badges
- Progress is stored in the browser, with a copy-and-paste backup code to move devices

## 5. Technical design

- Plain HTML, CSS and JavaScript. No build step or server: open `index.html`
- KaTeX is bundled in `vendor/` for the mathematics, so it works offline

| File | Role |
|---|---|
| `content/stats1.js`, `stats2.js` | the chapters, in light markup |
| `js/parse.js` | markup to HTML, quizzes, formulas and definitions |
| `js/stats.js` | distribution functions and descriptive statistics |
| `js/tools.js` | interactive tools and figures |
| `js/practice.js` | random numerical problems |
| `js/app.js` | pages, progress, quiz, exam, flashcards |
| `tests/check.js` | checks content structure and recomputes key numbers |

## 6. Accuracy

Key numbers are recomputed by `node tests/check.js`. Sources are on the site's References page.
