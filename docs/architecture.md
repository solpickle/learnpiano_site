# Architecture

## Runtime

LearnPiano is a buildless static site: semantic HTML pages load CSS and vanilla JavaScript ES modules directly. Serve the project root over HTTP; there is no compile step, dependency installation, backend, or authentication.

## Project structure

- `index.html` — Home.
- `learn/index.html`, `explore/index.html`, `my-learning/index.html` — the three other destinations.
- `content/curriculum.js` — the single source for chapter/lesson identifiers, order, objectives, availability, and Explore topics.
- `src/` — small page controllers and versioned progress helpers.
- `styles/` — shared design tokens and components, with page stylesheets.
- `tests/` — Node's built-in test-runner checks.
- `docs/` — product, curriculum, design, and architecture notes.
- `.github/workflows/pages.yml` — publish the repository root through GitHub Pages Actions.

Local asset and page links are relative, so the site works at the repository Pages subpath. Browser progress uses a versioned localStorage object: self-reported lesson states, guided-course position, and bookmarks. The reader validates stored fields and falls back to empty state when storage is unavailable or corrupt.

## Incremental extensions

Keep course data independent from page rendering. Future lessons can refer to small, replaceable keyboard diagrams, notation views, short audio examples, or practice prompts when an approved lesson requires them. Prefer simple SVG or HTML/CSS, highlight only relevant keys, show finger numbers when useful, use consistent left/right hand conventions without relying on color alone, and respect reduced motion. Do not create a general music engine in anticipation of future work.

## Validation and deployment

Run `node --test tests/*.test.mjs`, syntax-check JavaScript modules with `node --check`, and run `git diff --check`. Preview over local HTTP when allowed. Pages deploys from `main` through Actions; verify a successful run and public URL before reporting deployment.
