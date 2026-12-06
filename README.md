# LearnPiano

**Understand music. Play with freedom.**

LearnPiano is a calm, self-paced website for adults learning piano and the grammar of Western music. It is concept-first, connects ideas to physical piano practice, and makes room for busy lives. The guided course recommends a sequence while keeping published lessons and references open for unrestricted exploration.

## Current implementation — Steps 01–04 deployed; Step 05 in review

Steps 01–03 provide responsive Home, Learn, Explore, and My Learning pages; seven chapters and 52 lesson outlines; local progress; and three published lessons. The shared lesson reader uses reusable SVG keyboard diagrams, lesson-specific self-checks, optional note-recognition practice, bookmarks and learner-selected states. Published lessons link directly from Home, Learn, and My Learning; planned lesson titles are not links. The existing progress schema and core app architecture remain in use.

Steps 01–04 are merged and deployed. Step 05 adds `keyboard-04` and `keyboard-05`: five-finger patterns, two shared beginner melody arrangements, and a minimal static treble-staff component for C4–G4. It is on `feat/step-05-five-finger-notation` for review and is not yet deployed. The five published lessons retain the existing progress schema and navigation. No piano simulator, audio engine, general notation engine, metronome, MIDI, backend, or account system is included. See [ROADMAP.md](ROADMAP.md) for current status.

## Responsive scope

The current design targets two experiences: compact, touch-friendly mobile and clean, centered desktop. Shared components and CSS serve both; intermediate widths adapt naturally without a tablet-specific layout. When browser preview is available, check 360px, 390px, and 430px mobile widths plus 1280px and 1440px desktop widths. Dedicated iPad testing is not required.

## Run locally

Requires Python 3 and Node.js. From this project directory, serve over HTTP so ES modules work:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/`. Run automated checks in another terminal:

```sh
node --test tests/*.test.mjs
```

There is no dependency installation or build step. Browser progress stays on that browser and device.

## Project structure

- `index.html` — home page
- `learn/`, `explore/`, `my-learning/` — primary destinations
- `content/curriculum.js` — source of truth for all course and reference metadata
- `content/lessons/` — structured lesson teaching content keyed by curriculum ID
- `lessons/` — stable lesson URLs
- `src/` — page controllers, progress utilities, reusable SVG keyboard and technique diagrams, musical exercise presentation and practice components
- `styles/` — shared tokens and components plus page styles
- `tests/` — Node built-in test-runner coverage
- `docs/` — curriculum, design system, and architecture
- `.github/workflows/pages.yml` — static Pages deployment

## GitHub repository and Pages

The repository is [solpickle/learnpiano_site](https://github.com/solpickle/learnpiano_site). GitHub Pages is configured to publish via Actions. Step 04 deployed successfully (run [47697650068](https://github.com/solpickle/learnpiano_site/actions/runs/47697650068)). The live site is [https://solpickle.github.io/learnpiano_site/](https://solpickle.github.io/learnpiano_site/). Step 05 remains an open review change and has not been deployed.

For repository work, authenticate with GitHub CLI and inspect the repository before pushing:

```powershell
gh auth login --hostname github.com
gh repo view solpickle/learnpiano_site
git status --short --branch
git push -u origin main
gh run list --workflow pages.yml
```

GitHub Actions publishes `main` through `.github/workflows/pages.yml`. After merging reviewed changes, check the workflow run and live URL before reporting deployment.
