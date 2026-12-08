# Architecture

## Runtime

LearnPiano is a buildless static site: semantic HTML pages load CSS and vanilla JavaScript ES modules directly. Serve the project root over HTTP; there is no compile step, dependency installation, backend, or authentication.

## Project structure

- `index.html` — Home.
- `learn/index.html`, `explore/index.html`, `my-learning/index.html` — the three other destinations.
- `content/curriculum.js` — the single source for chapter/lesson identifiers, order, objectives, availability, and Explore topics.
- `content/lessons/` — lesson prose and teaching data keyed to existing curriculum IDs.
- `src/` — small page controllers, a reusable lesson renderer, keyboard diagram component, technique-diagram component, musical-exercise component, practice/homework renderer, optional note-recognition practice component, self-check helper, and versioned progress helpers.
- `lessons/<lesson-id>/` — stable, directly navigable lesson entry pages that load shared rendering code and styles via relative paths.
- `styles/` — shared design tokens and components, with page stylesheets.
- `tests/` — Node's built-in test-runner checks.
- `docs/` — product, curriculum, design, and architecture notes.
- `.github/workflows/pages.yml` — publish the repository root through GitHub Pages Actions.

Local asset and page links are relative, so the site works at the repository Pages subpath. Browser progress uses a versioned localStorage object: self-reported lesson states, guided-course position, and bookmarks. The reader validates stored fields and falls back to empty state when storage is unavailable or corrupt.

Only lessons marked `published` in the curriculum can be opened. Home, Learn, and My Learning link published lessons directly to their stable route; planned entries are plain text. Opening a lesson from a direct course link or reference does not change the guided course position. The Home learning-journey action records the selected lesson as the guided position; this keeps exploration independent from course resumption. Opening a lesson does not infer learning state. The lesson renderer reads/writes the existing progress schema through `src/progress.js`.

## Incremental extensions

Keep course data independent from page rendering. Lessons can refer to small, replaceable keyboard diagrams, notation views, short audio examples, or practice prompts when needed. Static keyboard diagrams are created by a shared SVG component; it uses labels and captions as well as color. Step 03 adds semantic natural-note and octave variants, plus standalone note-recognition practice. Step 04 adds finger markers, compact technique illustrations, semantic exercise tables and an untracked static practice plan. Step 05 keeps song events in `content/music.js`, renders short keyboard exercises with a reusable static component, and draws limited C4–G4 treble staves with a small SVG component. Step 06 extends the shared exercise renderer with independent RH/LH event streams, validated against common measure durations and expanded into simultaneous onsets, repeated presses, sustain continuations, and rests. Mary Had a Little Lamb and Hot Cross Buns remain sourced from the existing song data; accompaniment events stay in the lesson module. Align keyboard, staff and fingering representations with shared source data wherever practical. Do not create a general music engine in anticipation of future work.

## Validation and deployment

Run `node --test tests/*.test.mjs`, syntax-check JavaScript modules with `node --check`, and run `git diff --check`. Preview over local HTTP when allowed. Pages deploys from `main` through Actions; verify a successful run and public URL before reporting deployment.
