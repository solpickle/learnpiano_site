# LearnPiano roadmap

Steps 01–03 are complete. Step 04 is implemented on a review branch. Read [AGENTS.md](AGENTS.md) before working; do not begin Step 05 without explicit user approval.

1. **Step 01 — Project foundation and homepage**: standalone project, destinations, 52 lesson outlines, progress data shape, docs, tests, Pages workflow. *(Complete; live.)*
2. **Step 02 — Reusable lesson structure and first lesson**: shared reader and first keyboard lesson, `keyboard-01`. *(Complete; merged and live.)*
3. **Step 03 — Keyboard orientation and note names** *(Complete; merged and live.)*
4. **Step 04 — Fingering and physical piano technique** *(Implemented on `feat/step-04-fingering-posture`; open PR for review, not deployed.)*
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

The foundation, homepage, four primary destinations, curriculum metadata, expandable Learn page, Explore topic list, versioned browser progress utility, documentation, smoke tests, and GitHub Pages workflow are implemented and on `main`. Pages is live at [https://solpickle.github.io/learnpiano_site/](https://solpickle.github.io/learnpiano_site/). The latest successful deployment before Step 04 is [Actions run 47692404068](https://github.com/solpickle/learnpiano_site/actions/runs/47692404068).

## Step 02 status

The first lesson uses `keyboard-01` and the shared reader, keyboard diagram, self-check/reflection controls, bookmark, and local progress schema. It is merged and live.

Responsive scope is mobile and desktop only. Use shared styles and minimal breakpoints; no tablet-specific layout or dedicated iPad check is required. Step 03 is live.

## Step 03 status

`keyboard-02` is live with natural-note landmarks, pitch direction, octave labels, C4/Middle C guidance, optional swara context, five piano explorations, five self-checks, and optional note-recognition practice. It extends the shared SVG diagram and renderer.

## Step 04 status

keyboard-03 adds finger numbering, comfortable posture, relaxed technique, black-key and five-finger exercises, optional aligned two-hand patterns, a short Mary Had a Little Lamb phrase and static Practice & Homework. It extends the existing diagram and lesson-rendering patterns without changing navigation destinations or progress storage. The PR is open for review; this branch is not merged or deployed. Step 05 remains planned and requires approval.
