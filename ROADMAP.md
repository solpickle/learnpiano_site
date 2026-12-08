# LearnPiano roadmap

Steps 01–05 are complete and deployed. Step 06 is the current approved implementation and review scope. Read [AGENTS.md](AGENTS.md) before working; do not begin Step 07.

1. **Step 01 — Project foundation and homepage**: standalone project, destinations, 52 lesson outlines, progress data shape, docs, tests, Pages workflow. *(Complete; live.)*
2. **Step 02 — Reusable lesson structure and first lesson**: shared reader and first keyboard lesson, `keyboard-01`. *(Complete; merged and live.)*
3. **Step 03 — Keyboard orientation and note names** *(Complete; merged and live.)*
4. **Step 04 — Fingering and physical piano technique** *(Merged and deployed.)*
5. **Step 05 — Five-finger exercises and basic notation** *(Merged and deployed.)*
6. **Step 06 — First two-hand exercises and Chapter 1 completion** *(Implemented on `feat/step-06-two-hand-exercises`; open PR for review, not deployed.)*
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

The foundation and first five lessons are merged and deployed on `main`. Step 06 adds `keyboard-06`, bringing the review branch to six published lessons and leaving 46 manifest entries planned. Pages is live at [https://solpickle.github.io/learnpiano_site/](https://solpickle.github.io/learnpiano_site/). The successful Step 05 deploy is [Actions run 47701045230](https://github.com/solpickle/learnpiano_site/actions/runs/47701045230).

## Step 02 status

The first lesson uses `keyboard-01` and the shared reader, keyboard diagram, self-check/reflection controls, bookmark, and local progress schema. It is merged and live.

Responsive scope is mobile and desktop only. Use shared styles and minimal breakpoints; no tablet-specific layout or dedicated iPad check is required. Step 03 is live.

## Step 03 status

`keyboard-02` is live with natural-note landmarks, pitch direction, octave labels, C4/Middle C guidance, optional swara context, five piano explorations, five self-checks, and optional note-recognition practice. It extends the shared SVG diagram and renderer.

## Step 04 status

keyboard-03 adds finger numbering, comfortable posture, relaxed technique, black-key and five-finger exercises, optional aligned two-hand patterns, a short Mary Had a Little Lamb phrase and static Practice & Homework. It is merged and deployed; see the deployment link above.

## Step 05 status

Step 05 added keyboard-04 (five-finger patterns and two beginner songs) and keyboard-05 (first C4–G4 treble staff reading), with shared song data and static diagrams. It is merged and deployed.

## Step 06 status

This review branch adds `keyboard-06` (two-hand positions, parallel and contrary motion, clear onset/hold/rest semantics, simple bass patterns, aligned versions of the existing Mary Had a Little Lamb and Hot Cross Buns material, a voluntary practice plan, and Chapter 1 readiness review links). It preserves the shared song data and progress schema, does not auto-complete lessons, and leaves Chapter 2 lessons planned. PR review is pending; this branch is not merged or deployed.
