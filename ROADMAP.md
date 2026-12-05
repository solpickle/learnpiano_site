# LearnPiano roadmap

Steps 01 and 02 are implemented or in review as noted below. Read [AGENTS.md](AGENTS.md) before working. Do not begin Step 03 without explicit user approval.

1. **Step 01 — Project foundation and homepage**: standalone project, destinations, 52 lesson outlines, progress data shape, docs, tests, Pages workflow. *(Complete; live.)*
2. **Step 02 — Reusable lesson structure and first lesson**: shared reader and first keyboard lesson, `keyboard-01`. *(Implemented on `feat/step-02-first-lesson`; open PR for review.)*
3. **Step 03 — Keyboard orientation and note names**
4. **Step 04 — Fingering and physical piano technique**
5. **Step 05 — Five-finger exercises and basic notation**
6. **Step 06 — First two-hand exercises and Chapter 1 completion**
7. **Step 07 — Semitones, whole tones and intervals**
8. **Step 08 — Major and minor scales**
9. **Step 09 — Rhythm and notation foundations**
10. **Step 10 — Introduction to chords**
11. **Step 11 — Chord construction and inversions**
12. **Step 12 — Two-hand coordination and accompaniment**
13. **Step 13 — Reading music**
14. **Step 14 — Harmony and chord progressions**
15. **Step 15 — Expression and musical independence**

These are planning milestones and may be split into smaller PRs. Future work remains subject to user approval.

## Step 01 status

The foundation, homepage, four primary destinations, curriculum metadata, expandable Learn page, Explore topic list, versioned browser progress utility, documentation, smoke tests, and GitHub Pages workflow are implemented and on `main`. Pages is live at [https://solpickle.github.io/learnpiano_site/](https://solpickle.github.io/learnpiano_site/). The latest successful deployment before Step 02 is [Actions run 47562587166](https://github.com/solpickle/learnpiano_site/actions/runs/47562587166).

## Step 02 status

The first lesson uses the existing `keyboard-01` curriculum ID and progress schema. The shared lesson reader, data module, accessible static keyboard diagram, optional self-check and reflection controls, bookmark, direct published lesson links, and supporting docs/tests are implemented on `feat/step-02-first-lesson`. The PR is open for review; this branch has not been merged or deployed. Step 03 remains planned and requires explicit approval.

Responsive scope is mobile and desktop only. Use shared styles and minimal breakpoints; no tablet-specific layout or dedicated iPad check is required. Step 02 will appear on the live site after review, merge, and a successful Pages workflow run.
