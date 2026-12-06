# LearnPiano

**Understand music. Play with freedom.**

LearnPiano is a calm, self-paced website for adults learning piano and the grammar of Western music. It is concept-first, connects ideas to physical piano practice, and makes room for busy lives. The guided course recommends a sequence while keeping published lessons and references open for unrestricted exploration.

## Current implementation — Steps 01 and 02; Step 03 in review

Step 01 provides responsive Home, Learn, Explore, and My Learning pages; seven chapters and 52 lesson outlines; local progress; and the GitHub Pages workflow. Step 02 publishes `keyboard-01` with a shared lesson reader, responsive keyboard diagram, self-checks, optional music connection, bookmark and learner-selected state. Published lessons link directly from Home, Learn, and My Learning; planned lesson titles are not links. The existing progress schema and core app architecture remain in use.

Steps 01 and 02 are merged and deployed. Step 03 adds `keyboard-02`, natural-note and octave diagrams, Middle C guidance, and optional note-recognition practice. It is on `feat/step-03-note-names-octaves` for review and is not yet deployed. No piano simulator, audio engine, notation renderer, metronome, MIDI, backend, or account system is included. See [ROADMAP.md](ROADMAP.md) for current status.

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
- `src/` — page controllers, progress utilities, reusable SVG keyboard diagrams, and note-recognition practice
- `styles/` — shared tokens and components plus page styles
- `tests/` — Node built-in test-runner coverage
- `docs/` — curriculum, design system, and architecture
- `.github/workflows/pages.yml` — static Pages deployment

## GitHub repository and Pages

The repository is [solpickle/learnpiano_site](https://github.com/solpickle/learnpiano_site). GitHub Pages is configured to publish via Actions. The latest main deployment before this feature branch succeeded (run [47567393546](https://github.com/solpickle/learnpiano_site/actions/runs/47567393546)). The live site is [https://solpickle.github.io/learnpiano_site/](https://solpickle.github.io/learnpiano_site/). Step 03 remains an open review change and has not been deployed.

For repository work, authenticate with GitHub CLI and inspect the repository before pushing:

```powershell
gh auth login --hostname github.com
gh repo view solpickle/learnpiano_site
git status --short --branch
git push -u origin main
gh run list --workflow pages.yml
```

GitHub Actions publishes `main` through `.github/workflows/pages.yml`. After merging reviewed changes, check the workflow run and live URL before reporting deployment.
