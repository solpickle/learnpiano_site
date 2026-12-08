# LearnPiano

**Understand music. Practise deliberately. Play with freedom.**

LearnPiano is a calm, self-paced piano learning website for adults. It pairs musical understanding with physical practice on a piano or keyboard. Learners may follow the suggested course or explore available material independently.

## Current implementation

Steps 01–07 provide the buildless site, shared lesson reader, progress tools, six Chapter 1 lessons, a 24-lesson V1 outline, and Practice Studio. Step 08 adds the four Chapter 2 lessons—Distance between notes, Major scales, Minor scales, and Rhythm and musical time—plus matching physical exercises. Ten lessons are published and 14 active V1 lessons remain planned. The original 52-topic plan remains in [the post-V1 expansion backlog](docs/post-v1-curriculum-backlog.md).

Practice Studio is a permanent, independent destination with 36 entries across Finger Gym, Two-Hand Practice, Sight-Reading, Songbook, Chords & Accompaniment, Create Music, and Homework. Step 08 adds interval, scale, sight-reading, rhythm, song, transposition and practice-plan entries. Practice visits do not modify guided course position or add stored homework progress.

The site remains buildless and has no external dependencies, account system, backend, virtual instrument, audio engine, MIDI input, or full notation engine. Small static components support Chapter 2 teaching. Step 08 is under review and is not live until merged.

## Responsive scope

The design serves two experiences: compact, touch-friendly mobile and clean, centered desktop. Shared components and CSS adapt naturally between them; there is no tablet-specific layout. Browser checks target 360, 390, 430, 1280, and 1440px when available. Dedicated iPad testing is not required.

## Run locally

Requires Python 3 and Node.js. From this directory, serve the site over HTTP so ES modules work:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/`. To run automated checks:

```sh
npm test
```

There is no dependency installation or build step. Learning progress remains in the browser's existing versioned localStorage data.

## Project structure

- `index.html`, `learn/`, `practice/`, `explore/`, `my-learning/` — primary destinations.
- `content/curriculum.js` — active 24-lesson manifest and chapter metadata.
- `docs/post-v1-curriculum-backlog.md` — preserved original 52-topic expansion outline.
- `content/lessons/` — structured lesson data keyed by published lesson IDs.
- `content/music.js` — canonical beginner melody data shared by lesson and practice views.
- `content/practice.js` — Practice Studio entries, categories, and shared exercise references.
- `lessons/` — stable, directly navigable routes for published lesson IDs.
- `src/` — page controllers, unchanged progress utilities, and reusable keyboard, staff, pitch-theory, rhythm, transposition and musical exercise components.
- `styles/` — shared tokens and components plus destination stylesheets.
- `tests/` — Node built-in test-runner coverage.
- `docs/` — curriculum, design, architecture, roadmap, and future backlog documentation.
- `.github/workflows/tests.yml` — pull-request and main-branch test, syntax, and whitespace validation.
- `.github/workflows/pages.yml` — static GitHub Pages publishing workflow.

## GitHub repository and deployment

Repository: [solpickle/learnpiano_site](https://github.com/solpickle/learnpiano_site)

Live site for merged changes: [https://solpickle.github.io/learnpiano_site/](https://solpickle.github.io/learnpiano_site/)

GitHub Pages publishes `main` through Actions. Step 08's PR branch is not deployed; verify the workflow and public URL after a reviewed merge before reporting deployment.
