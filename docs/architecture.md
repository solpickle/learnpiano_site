# Architecture

## Runtime

LearnPiano is a buildless static site. Semantic HTML pages load CSS and vanilla JavaScript ES modules directly. Serve the root over HTTP; there is no compile step, dependency installation, backend, or authentication.

## Project structure

- `index.html`, `learn/`, `practice/`, `explore/`, `my-learning/` — five primary destinations.
- `content/curriculum.js` — active 24-entry chapter/lesson manifest, availability, and Explore topics.
- `content/lessons/` — lesson teaching data keyed to stable identifiers.
- `content/music.js` — canonical note-and-duration data for shared beginner melodies.
- `content/practice.js` — Practice Studio category metadata and entries, including references to lessons and repertoire.
- `lessons/<id>/` — stable lesson routes for published entries.
- `src/practice.js` and existing page controllers — direct DOM-based view rendering.
- `src/components/` — reusable keyboard, staff, musical exercise, technique, homework and recognition components.
- `src/progress.js` — versioned localStorage progress helpers.
- `styles/` — shared design tokens/components and destination stylesheets.
- `tests/` — Node built-in test coverage.
- `docs/post-v1-curriculum-backlog.md` — archived expanded 52-topic curriculum, kept separate from active counts.
- `.github/workflows/tests.yml` — run tests, syntax checks, and whitespace checks on PRs and `main`.
- `.github/workflows/pages.yml` — deploy repository root through GitHub Pages Actions.

Relative links keep both application routes and assets working under the `/learnpiano_site/` Pages subpath. Browser progress remains the existing versioned object for lesson states, guided course position, and bookmarks. Practice browsing and recommendation links do not change it.

## Practice Studio data and rendering

`content/practice.js` is the single registry for the 24 initial practice entries and seven non-empty categories. An entry carries an ID, route, category, difficulty, suggested duration, objective, relevant lesson IDs, instructions, and a reusable exercise, staff phrase, song reference, creative prompt, or homework references as appropriate. The registry imports existing Chapter 1 exercise data and canonical songs instead of retranscribing them.

`practice/index.html` renders grouped catalogue cards. `practice/entry/index.html` reads a stable `id` query parameter and selects the matching renderer. Physical-practice visits do not set a course position, learning state, bookmark, or completion record. Sight-reading uses the existing C4–G4 treble SVG and two independent, initially hidden assistance toggles; no answer or performance quiz is required. Song entries use the shared song registry and the established musical exercise component. Homework references existing entries rather than duplicating their content; suggested minutes are not timed or tracked.

## Existing lesson and exercise rendering

Only lessons marked `published` are navigable. Home, Learn, and My Learning link to their stable routes; planned lessons remain plain text. Direct lesson exploration does not move guided course position; explicit home journey and next-lesson actions retain their established behavior.

Lessons use a shared data-driven renderer. Small visual modules remain replaceable and scoped: static keyboard diagrams, limited treble C4–G4 staff views, hand/posture SVGs, aligned beat tables, and optional homework suggestions. The exercise renderer distinguishes new onsets, repeated presses, holds and rests in both text and accessible markup. It is not a general notation or audio engine.

## Validation and deployment

Run `npm test`, `node --check` on JavaScript modules, and `git diff --check`. Preview over local HTTP where available. GitHub Pages deploys `main` through Actions; an open PR is not deployed. Verify the workflow and public URL after a reviewed merge.
