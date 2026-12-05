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

The expected repository is `solpickle/learn_piano` and the intended Pages URL is `https://solpickle.github.io/learn_piano/`. Neither is reported as operational until verified. No remote is configured in this local project, and the available GitHub CLI token needs reauthentication.

After reauthenticating GitHub CLI, configure the local commit author and check the repository. If it exists, inspect it and its default branch before adding a remote; never overwrite it. If it does not exist, create a blank repository (without a generated README), then establish an empty `main` base commit so the implementation can remain in a reviewable feature PR. The empty tree hash below is Git's standard empty-tree object.

```powershell
gh auth login --hostname github.com
gh repo view solpickle/learn_piano
# Only if the command confirms it does not exist:
gh repo create solpickle/learn_piano --public
git remote add origin https://github.com/solpickle/learn_piano.git
git config user.name "Your name"
git config user.email "Your GitHub commit email"
$base = git commit-tree 4b825dc642cb6eb9a060e54bf8d69288fbee4904 -m "Initialize LearnPiano repository"
git update-ref refs/heads/main $base
git update-ref refs/heads/feat/step-01-foundation $base
git push -u origin main
git add -A
git commit -m "Build LearnPiano Step 01 foundation"
git push -u origin feat/step-01-foundation
gh pr create --base main --head feat/step-01-foundation --title "Build LearnPiano foundation" --body "Adds the Step 01 site foundation, 52 planned lesson outlines, progress utilities, docs, checks, and Pages workflow."
```

Git author name and email must be configured before committing. Enable GitHub Pages to use GitHub Actions in repository Settings → Pages. Merge only after review; then verify the workflow run and `https://solpickle.github.io/learn_piano/`.

If the repository already exists, inspect it first and add its verified URL as `origin`; do not run repository creation. Establish `main` and push a reviewed foundation there only as needed, then create `feat/step-01-foundation` for the implementation PR. GitHub Actions deploys `main` to Pages; check repository Pages settings and workflow runs before reporting a live site.
