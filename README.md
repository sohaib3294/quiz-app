# Quiz App

A timed multiple-choice quiz built with vanilla HTML, CSS and JavaScript — no
frameworks, no build step. Three categories (JavaScript, HTML & CSS, SQA
Basics), eight questions each, twenty seconds per question, instant feedback,
a full answer review with explanations, and best-score tracking per category.

## Features

- **Three categories** — JavaScript, HTML & CSS, and SQA Basics (24 questions total)
- **Shuffled every run** — question order and option order are randomised, so
  the correct answer is never in the same place twice
- **20-second timer per question** — running out of time counts as unanswered
  and is flagged separately from a wrong answer in the review
- **Instant feedback** — the correct option is highlighted as soon as you answer
- **Results + review** — score, percentage, grade, and every question with your
  answer, the correct answer, and a one-line explanation
- **Best score per category** — saved in `localStorage`, only replaced by a
  better result
- **Keyboard support** — press `1`–`4` to answer
- **Accessible** — semantic HTML, focus-visible states, `aria-live` updates,
  and `prefers-reduced-motion` support
- **Safe rendering** — all text is inserted with `textContent`, never
  `innerHTML`, so question text can never inject markup

## Tech stack

| Layer | Choice |
|---|---|
| Markup | Semantic HTML5 |
| Styling | Hand-written CSS (custom properties, grid, responsive) |
| Logic | Vanilla JavaScript, split into pure logic + UI layers |
| Storage | `localStorage` for best scores |
| Tests | Node.js built-in test runner (`node --test`) |

## Project structure

```
quiz-app/
├── index.html      Page shell
├── styles.css      All styling
├── questions.js    Question bank (3 categories × 8 questions)
├── logic.js        Pure quiz logic: shuffle, session, scoring, review
├── app.js          UI layer: screens, timer, events
└── logic.test.js   Unit tests for logic.js and the question bank
```

The split is deliberate: `logic.js` has no DOM access, so the rules (scoring,
timeout handling, grade bands, best-score updates) can be tested in Node
without a browser. `app.js` only renders what the logic returns.

## How to run

Open `index.html` in any browser — that's it. Or serve it locally:

```bash
npx serve .
```

Run the tests (requires Node.js 18+):

```bash
node --test logic.test.js
```

## Concepts learned

- Modelling state as a session object instead of scattered global variables
- Fisher–Yates shuffle, and tracking the correct answer **by value** so
  shuffling options can't break scoring
- Making randomness injectable so shuffle-dependent code stays testable
- Separating pure logic from DOM code for unit testing without a framework
- Timer lifecycle: starting, clearing on answer/quit, and treating timeout as
  a distinct outcome from a wrong answer
- Defensive `localStorage` use (private-mode failures must not break the app)
- Validating content with tests: every question's answer must be one of its
  four unique options

## Author

**Sohaib bin Naseer** — Frontend Developer & Manual QA Tester, Lahore, Pakistan.
[GitHub](https://github.com/sohaib3294) · [Portfolio](https://sohaib3294.github.io)
