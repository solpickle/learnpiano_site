# LearnPiano

**Understand music. Practise deliberately. Play with freedom.**

LearnPiano is a calm, self-paced piano learning website for adults. It pairs musical understanding with physical practice on a piano or keyboard. Learners may follow the suggested course or explore available material independently.

## Current implementation

Steps 01–06 provide a buildless static site, shared lesson reader, six published Chapter 1 lessons, accessible keyboard and staff diagrams, self-checks, progress bookmarks and learner-selected states. Step 07 reshapes the active plan to 24 lessons across seven chapters and adds Practice Studio. Only the original six Chapter 1 lessons are published; the remaining 18 active V1 lessons are metadata outlines. The original 52-topic plan is retained in [the post-V1 expansion backlog](docs/post-v1-curriculum-backlog.md).

Practice Studio is a permanent, independent destination with 24 entries across Finger Gym, Two-Hand Practice, Sight-Reading, Songbook, Chords & Accompaniment, Create Music, and Homework. It reuses the lesson exercise renderer, staff component, Chapter 1 exercise material, and canonical song data. Optional note names and finger numbers can be shown independently on sight-reading entries. Practice visits do not modify guided course position or add stored homework progress.

The site remains buildless and has no external dependencies, account system, backend, virtual instrument, audio engine, MIDI input, or notation engine. Steps 01–06 are on the deployed main line. Step 07 is a review branch and is not live until merged.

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
- `content/lessons/` — structured lesson data keyed by the six published IDs.
- `content/music.js` — canonical beginner melody data shared by lesson and practice views.
- `content/practice.js` — Practice Studio entries, categories, and shared exercise references.
- `lessons/` — stable, directly navigable routes for published lesson IDs.
- `src/` — page controllers, existing progress utilities, and reusable keyboard, staff, and musical exercise components.
- `styles/` — shared tokens and components plus destination stylesheets.
- `tests/` — Node built-in test-runner coverage.
- `docs/` — curriculum, design, architecture, roadmap, and future backlog documentation.
- `.github/workflows/tests.yml` — pull-request and main-branch test, syntax, and whitespace validation.
- `.github/workflows/pages.yml` — static GitHub Pages publishing workflow.

## GitHub repository and deployment

Repository: [solpickle/learnpiano_site](https://github.com/solpickle/learnpiano_site)

Live site for merged changes: [https://solpickle.github.io/learnpiano_site/](https://solpickle.github.io/learnpiano_site/)

GitHub Pages publishes `main` through Actions. Step 07's PR branch is not deployed; verify the workflow and public URL after a reviewed merge before reporting deployment.
