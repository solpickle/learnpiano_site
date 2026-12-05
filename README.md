# LearnPiano

**Understand music. Play with freedom.**

LearnPiano is a calm, self-paced website for adults learning piano and the grammar of Western music. It is concept-first, connects ideas to physical piano practice, and makes room for busy lives. The guided course recommends a sequence while keeping published lessons and references open for unrestricted exploration.

## Current implementation — Step 01

Implemented locally: responsive Home, Learn, Explore, and My Learning pages; a single-source curriculum manifest with all seven chapters and 52 planned lesson outlines; expandable chapter browsing; a concise Explore reference preview; a truthful My Learning empty state; versioned local progress utilities for lesson state, course position, and bookmarks; smoke tests; and a GitHub Pages Actions workflow.

No full lessons are published yet. Step 01 does not implement a piano simulator, audio engine, notation renderer, metronome, MIDI, backend, or account system. See [ROADMAP.md](ROADMAP.md) for planned milestones.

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
- `src/` — page controllers and progress utility
- `styles/` — shared tokens and components plus page styles
- `tests/` — Node built-in test-runner coverage
- `docs/` — curriculum, design system, and architecture
- `.github/workflows/pages.yml` — static Pages deployment

## GitHub repository and Pages

The repository is [solpickle/learnpiano_site](https://github.com/solpickle/learnpiano_site). Its intended Pages URL is `https://solpickle.github.io/learnpiano_site/`; verify Pages settings and a successful deployment before treating that URL as live. The local `origin` remote points to this repository.

To push the initial `main` commit after GitHub connectivity and CLI authentication are available:

```powershell
gh auth login --hostname github.com
gh repo view solpickle/learnpiano_site
git status --short --branch
git push -u origin main
gh run list --workflow pages.yml
```

GitHub Actions publishes `main` through `.github/workflows/pages.yml`. Enable GitHub Pages to use GitHub Actions in repository Settings → Pages, then verify the workflow run and public URL after the push.
