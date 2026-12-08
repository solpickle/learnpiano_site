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
- `src/components/` — reusable keyboard, staff, theory, rhythm, transposition, musical exercise, technique, homework and recognition components.
- `src/progress.js` — versioned localStorage progress helpers.
- `styles/` — shared design tokens/components and destination stylesheets.
- `tests/` — Node built-in test coverage.
- `docs/post-v1-curriculum-backlog.md` — archived expanded 52-topic curriculum, kept separate from active counts.
- `.github/workflows/tests.yml` — run tests, syntax checks, and whitespace checks on PRs and `main`.
- `.github/workflows/pages.yml` — deploy repository root through GitHub Pages Actions.

Relative links keep both application routes and assets working under the `/learnpiano_site/` Pages subpath. Browser progress remains the existing versioned object for lesson states, guided course position, and bookmarks. Practice browsing and recommendation links do not change it.

## Practice Studio data and rendering

`content/practice.js` is the single registry for 36 practice entries across seven non-empty categories. An entry carries an ID, route, category, difficulty, suggested duration, objective, relevant lesson IDs, instructions, and reusable exercise, staff phrase, rhythm, theory diagram, transposition, song reference, creative prompt, or homework references as appropriate. The registry reuses canonical song data instead of retranscribing it.

`practice/index.html` renders grouped catalogue cards. `practice/entry/index.html` reads a stable `id` query parameter and selects the matching renderer. Physical-practice visits do not set a course position, learning state, bookmark, or completion record. Sight-reading uses the static treble SVG, supports natural and single accidental spellings from C4 through F5, and keeps its note-name and finger-number controls independent and initially hidden. Rhythm grids use eighth-note units and validate complete 2/4, 3/4, or 4/4 measures. Song entries use the shared canonical song registry. Homework references existing entries rather than duplicating their content; suggested minutes are not timed or tracked.

## Existing lesson and exercise rendering

Only lessons marked `published` are navigable. Home, Learn, and My Learning link to their stable routes; planned lessons remain plain text. Direct lesson exploration does not move guided course position; explicit home journey and next-lesson actions retain their established behavior.

Lessons use a shared data-driven renderer. Small visual modules remain replaceable and scoped: keyboard diagrams; static pitch-distance, scale, interval and enharmonic illustrations; pitch-class and scale-degree helpers; treble staff examples; transposition tables; rhythm grids; hand/posture SVGs; aligned beat tables; and optional homework suggestions. Scale keyboards are labeled C–C reference ranges and highlight the actual tonic. Staff examples validate note-value symbols against duration units and use a limited per-measure accidental policy for sharp, flat and natural return signs. The existing versioned local progress schema remains unchanged. The exercise renderer distinguishes new onsets, repeated presses, holds and rests in both text and accessible markup. These components are instructional examples, not a general notation or audio engine.

## Validation and deployment

Run `npm test`, `node --check` on JavaScript modules, and `git diff --check`. Preview over local HTTP where available. GitHub Pages deploys `main` through Actions; an open PR is not deployed. Verify the workflow and public URL after a reviewed merge.
