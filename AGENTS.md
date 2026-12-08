# LearnPiano project guide

Future agents must read this file and `ROADMAP.md` before making changes. Implement only the currently approved step. Steps 01–05 are complete and deployed. Step 06 adds `keyboard-06`, the first two-hand exercise, and a Chapter 1 readiness review. Step 06 is the current approved scope; stop before Step 07.

## Permanent product principles

### Learning philosophy

- Teach musical understanding, not only song reproduction. Explain relationships intuitively and connect ideas to physical piano practice.
- Introduce one manageable concept at a time. Prefer simple examples to long theoretical explanations.
- Teach through understanding, seeing, hearing, and playing. Introduce notation and two-hand coordination early, then revisit both progressively.
- Optional connections to Sa Re Ga Ma, swaras, taal, laya, and harmonium may help when accurate. Never assume Indian music knowledge. Sa is a movable tonic; C is a fixed Western note name. Never imply Sa always equals C.
- Verify musical claims and keep learner-facing language accessible. Do not invent lesson content or mark draft material as published.

### Learning model

Use **Guided Learning with Unrestricted Exploration**:

- Offer a recommended sequence while allowing access to every published lesson at any time.
- Do not lock lessons behind assessments or prerequisites. Recommend background lessons when useful.
- Preserve the guided-course position when a learner explores unrelated material.
- Allow unlimited revisits. No deadlines, daily targets, streaks, leaderboards, competition, or pressure to finish.
- Learning states are self-reported: not explored yet, learning and practising, and comfortable. They are not automated performance assessments.

### Simplicity

This is a lightweight educational website, not a DAW, piano simulator, or music-production tool. Prefer simple diagrams, short audio demonstrations, clear notation, highlighted keys, small exercises, restrained educational animation, and physical-piano practice. Add a technical component only when an approved lesson needs it. Avoid speculative abstractions, complex music engines, and unnecessary dependencies.

### Physical practice, homework and musical repertoire

- LearnPiano is a practical piano course, not merely a music-theory reference. Include meaningful physical practice in applicable lessons, with optional homework and clear, achievable musical objectives.
- Introduce familiar melodies early. Use original exercises and public-domain or appropriately licensed compositions; revisit familiar melodies with increasing musical complexity.
- Include right-hand-only, left-hand-only and two-hand exercises, and develop hand independence progressively. Introduce bass notes, sustained chords, changing chords and broken-chord accompaniment as the curriculum advances.
- Give accurate note names, octave numbers, finger numbers and rhythms where useful. Introduce staff notation progressively alongside letter names.
- Teach sectional practice: practise manageable passages separately, then combine them. Offer optional challenges and musical variations.
- In two-hand material, align each hand to a shared beat grid. Distinguish new onsets, repeated presses, held continuations, and rests in both text and accessible markup; a hold is not a rest or a new press.
- Suggest reasonable practice durations without deadlines or speed targets. Encourage relaxed movement; discourage forceful, painful or forced practice.
- Where relevant, provide alternatives for keyboards without touch sensitivity or weighted keys. Prioritise physical-instrument practice and keep practice material easy to revisit.
- Do not implement virtual instruments, simulators or unnecessary musical software. Help learners understand music, play familiar pieces, accompany melodies and eventually create arrangements independently.

## Technical architecture

- Use semantic HTML, modern CSS, vanilla JavaScript ES modules, structured data modules, browser localStorage, GitHub Actions, GitHub Pages, and Node's built-in test runner.
- Do not add React, Vue, Angular, TypeScript build pipelines, backend services, authentication, or third-party dependencies without explicit need and approval.
- Keep curriculum and lesson content separate from rendering. Use relative paths that work under the `/learnpiano_site/` Pages subpath.
- Version and validate localStorage data. Gracefully handle unavailable or corrupted storage. Do not add accounts, cloud sync, analytics, or fake activity.
- Keep the guided-course resume position separate from temporary exploration. Support lesson states and bookmarks in the small progress utility.
- Build keyboard, audio, notation, and practice visuals as simple replaceable components only when an approved lesson requires them. Keyboard diagrams are static, accessible SVG components. The note-recognition practice is a short optional prompt only; do not add a piano engine, audio engine, MIDI, notation renderer, or unnecessary dependencies.

## Design system and responsive requirements

- Follow **Ivory & Sage**: `#FAF9F6` page, `#FFFFFF` surfaces, `#28332F` primary text, `#68746D` secondary text, `#527C68` primary action, `#E2E5E1` border, and soft blue `#DFEAF7`, green `#E2EFE4`, amber `#FAEDD7`, lavender `#EEE6F5` highlights. Adjust for readable contrast as needed.
- Keep a bright, calm, adult-appropriate visual style with system fonts, compact but comfortable spacing, subtle borders, modest radii, and restrained decoration. Avoid large saturated sections, heavy gradients, excess whitespace, oversized cards, and game-like decoration.
- Centralize visual tokens. Prefer compact lists and short paragraphs over dashboard layouts.
- Focus on two primary experiences: compact, touch-friendly, vertically stacked mobile; and clean, centered desktop with a comfortable reading width. Intermediate widths should adapt naturally.
- Use shared components and CSS across mobile and desktop. Do not add tablet-specific layouts, navigation patterns, or components. Keep responsive breakpoints minimal and avoid horizontal overflow.
- Use semantic headings, labels, keyboard-operable controls, visible focus, skip links, reduced-motion support, and state cues that do not rely on color alone.
- When browser preview is available, inspect mobile widths of 360, 390, and 430px and desktop widths of 1280 and 1440px. No dedicated iPad testing is required. Report browser viewport checks separately from physical-device testing.

## Curriculum and teaching structure

- The curriculum has seven chapters and 52 lesson outlines. Titles, objectives, order, and availability in `content/curriculum.js` are the single source of truth. Lesson prose belongs in separate `content/lessons/` modules.
- Only published lessons are navigable. Planned lesson titles remain plain text and are labelled planned; do not create dead or locked links.
- Share one data-driven lesson renderer. A lesson may use an optional diagram, listening prompt, practice, self-check, reflection, bookmark, and next-lesson cue; omit sections that do not help teach the idea.
- Future lessons generally follow Discover, Understand, See and Hear, Try on Piano, Reflect, Continue. This is a flexible teaching guide, not a required UI template.
- Target about 5–15 minutes of reading and exploration for most lessons; physical practice can take as long as the learner wishes.
- Use original or appropriately licensed examples. Introduce notation gradually. Keep left/right hand visuals consistent and never rely on color alone to distinguish hands. Keep future SVG/HTML diagrams readable on mobile and support reduced motion.

## Scope boundaries

Step 01 provides the standalone foundation, homepage, four destinations, seven-chapter/52-lesson manifest, Explore introduction, My Learning state, versioned progress utility, documentation, tests, and Pages workflow. Step 02 adds the first lesson and shared reader. Step 03 adds the second lesson, reusable SVG diagram extensions and optional natural-note practice. Step 04 adds the third lesson, finger annotations, simple musical-exercise presentation, posture illustration and static practice plan. Step 05 adds two lessons on five-finger patterns and first staff reading, plus static beginner arrangements for Mary Had a Little Lamb and Hot Cross Buns. Step 06 adds `keyboard-06`: aligned independent-hand events, parallel/contrary patterns, sustained and changing bass, accompaniment variations for the existing two melodies, optional physical practice and Chapter 1 readiness links. Preserve the existing progress schema; do not auto-mark the lesson complete. Keep letter-note, staff, fingering and accompaniment representations aligned from shared song data wherever practical. Do not implement later curriculum lessons or speculative music systems without approval.

Out of scope through Step 06: lessons beyond `keyboard-06`, complete scale fingering or thumb-under technique, new notation beyond the current C4–G4 treble-staff scope, notation libraries/engines, large song collections, Practice Library, interactive piano simulator, Web Audio or sampled piano, complex animation, MIDI, microphone input, metronome, performance scoring, persistent homework tracking, chord/scale engine, authentication, backend/cloud database, AI tutor, gamification, offline PWA, and unnecessary libraries.

## Workflow

- Use focused feature branches and commits. Review the final diff and run relevant checks.
- Run `node --test tests/*.test.mjs`, syntax-check changed JavaScript with `node --check`, and run `git diff --check`.
- Preview over local HTTP when the environment allows it. Record unavailable checks honestly; never claim physical-device testing unless it happened.
- Push a feature branch and open a descriptive PR with GitHub CLI when a verified remote and authentication are available. Do not overwrite an existing repository. Do not merge the implementation PR automatically.
- GitHub Pages deploys from `main` via Actions. Verify the workflow and public URL before calling deployment complete.
- Update README, ROADMAP, and relevant docs to match what is actually implemented versus planned.
