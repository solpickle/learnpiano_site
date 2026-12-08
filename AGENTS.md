# LearnPiano project guide

Read this file and `ROADMAP.md` before changing the project. Steps 01–07 are merged; Chapter 1 and the Practice Studio are live. Step 08 adds all four Chapter 2 lessons and matching exercises. Implement only the approved scope of the active milestone; do not begin Step 09 until Step 08 has been reviewed and the next scope approved.

## Permanent product principles

- Teach musical understanding, not only song reproduction. Explain relationships simply and connect ideas to physical piano practice.
- LearnPiano is a teacher beside the piano, not a replacement for it. Keep lessons self-paced and suitable for adults with limited practice time.
- No deadlines, daily targets, streaks, leaderboards, scoring pressure, or forced homework.
- Teach through understanding, seeing, listening, and playing. Introduce notation and two-hand coordination early, then revisit both progressively.
- Optional references to Sa Re Ga Ma, swaras, taal, laya, and harmonium may help when accurate. Never assume Indian music knowledge. Sa is a movable tonic; C is a fixed Western note name.
- Verify musical claims and examples. Do not invent lesson content or mark drafts published.

## Learning model and progress

- Use Guided Learning with Unrestricted Exploration: offer a suggested sequence while every published lesson and practice resource remains openly browsable.
- Preserve the guided-course position during independent exploration and Practice Studio visits.
- Learning states are learner-selected, not automated assessment. Keep bookmarks and learning states revisitable.
- Preserve the existing versioned localStorage schema. Do not add persistent practice completion or homework tracking without a separately approved need.

## Practice Studio requirement

- Practice Studio is a permanent destination, not another course chapter. Keep physical keyboard exercises, short arrangements, sight-reading, creative prompts, and optional practice plans easy to find independently of lessons.
- **Every future chapter milestone must add corresponding physical practice exercises to Practice Studio.** Chapter 2 should add interval, scale, and rhythm practice; Chapter 3 chord construction, inversions, and arpeggios; Chapter 4 accompaniment and hand independence; Chapter 5 bass-clef and grand-staff reading; Chapter 6 harmonisation and progressions; Chapter 7 expressive playing, ear training, and composition.
- Aim for roughly 60–65 useful entries by the end of V1 only when content quality supports them; this is not a quota.
- Reuse shared song data and exercise components. Clearly distinguish note onset, repeated press, continuation, and rest. A single bass note is not a chord.
- Give RH/LH finger assignments and note octaves accurately. Teach sectional practice and offer optional challenges without speed pressure.

## Architecture and dependencies

- Keep the site buildless: semantic HTML, modern CSS, vanilla JavaScript ES modules, structured content, browser localStorage, GitHub Pages, and Node's built-in test runner.
- Keep curriculum, lesson data, practice data, shared music data, and rendering separate. Prefer small, reusable replaceable components.
- Avoid unnecessary dependencies, frameworks, build pipelines, backend services, authentication, virtual piano, audio/MIDI engines, microphone input, automated scoring, and runtime AI generation.
- Use relative paths that work under `/learnpiano_site/`. Preserve existing lesson URLs and IDs when their meaning still applies; document remapped planned IDs.
- Keep exercise and notation systems small and scoped to instructional needs. No full notation engine.

## Design and accessibility

- Preserve Ivory & Sage tokens in `styles/tokens.css`: warm ivory, white surfaces, charcoal text, sage accents, and restrained powder-blue, amber, and lavender highlights.
- Target two primary experiences: a compact, touch-friendly, vertically stacked mobile layout and a clean, centered desktop layout with comfortable reading width. Intermediate sizes should adapt naturally. No tablet-specific layouts.
- Reuse components and CSS across screen sizes. Keep breakpoints minimal and prevent horizontal overflow.
- Use semantic heading order and landmarks, visible keyboard focus, skip links, accessible labels and SVG descriptions, practical touch targets, readable contrast, and text cues in addition to color.
- When a browser is available, review 360, 390, 430, 1280, and 1440px viewports. Report viewport checks separately from device testing.

## Curriculum and publication

- `content/curriculum.js` is the active 24-lesson V1 manifest. The detailed original 52-topic outline belongs in `docs/post-v1-curriculum-backlog.md`; it is a future expansion reference, not the current course denominator.
- Only entries with `status: "published"` are lesson links. Keep all ten published IDs, URLs, content, bookmarks, states, and guided-position behavior intact.
- Keep lesson prose in `content/lessons/` and use the shared data-driven reader. Omit visual or interactive sections when they do not support the teaching point.
- Future lessons normally include matching physical exercises in Practice Studio as required above.

## Scope boundaries

Step 08 publishes the four existing Chapter 2 lesson IDs and adds matching Practice Studio exercises while preserving the 24-lesson manifest and original 52-topic backlog. Small static diagrams support pitch distances, scales, intervals, transposition, staff notation, and rhythm. No full notation engine, virtual instrument, audio/MIDI, accounts, backend, timers, scoring, or persistent homework tracking is in scope.

## Workflow and validation

- Work on a focused feature branch and review the final diff.
- Run `npm test`, `node --check` for changed JavaScript modules, and `git diff --check`.
- Serve over local HTTP for browser preview when available. Be explicit about any viewport or screenshot checks that could not be completed; never claim physical-device testing without doing it.
- Push the feature branch and open a focused PR against `main` when GitHub access is available. Leave it open and unmerged unless the user separately asks to merge.
- `.github/workflows/tests.yml` validates tests, JavaScript syntax, and whitespace on PRs and `main`. Pages publishes `main` through `.github/workflows/pages.yml`; a PR branch is not a production deployment.
- Update README, ROADMAP, and relevant docs to distinguish implemented work from plans.
