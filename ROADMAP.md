# LearnPiano roadmap

Steps 01–07 are merged. Step 08 implements all four Chapter 2 lessons and matching Practice Studio exercises; it is under review and not deployed yet. Read [AGENTS.md](AGENTS.md) before work. Do not start Step 09 until Step 08 is reviewed and the next scope approved.

1. **Step 01 — Project foundation and homepage** — Complete; deployed.
2. **Step 02 — Reusable lesson structure and first lesson** — Complete; deployed.
3. **Step 03 — Keyboard orientation and note names** — Complete; deployed.
4. **Step 04 — Fingering and physical piano technique** — Complete; deployed.
5. **Step 05 — Five-finger exercises and basic notation** — Complete; deployed.
6. **Step 06 — First two-hand exercises and Chapter 1 completion** — Complete; merged; six Chapter 1 lessons deployed.
7. **Step 07 — Practice Studio and V1 curriculum restructuring** — Complete; merged and deployed. The 24 active V1 lessons are separate from the preserved post-V1 backlog; Practice Studio is live.
8. **Step 08 — Chapter 2: The Language of Notes, with matching practice** — Implemented on the current review branch: semitones and whole tones, accidentals and intervals; major and minor scales; rhythm and musical time. Adds matching interval, scale, sight-reading, song, transposition and rhythm exercises.
9. **Step 09 — Chapter 3: Discover Chords, with matching practice** — Major/minor triads, chord families and inversions, block chords and arpeggios. Add chord construction, inversion, and arpeggio exercises.
10. **Step 10 — Chapter 4: Two Hands, One Music, with matching practice** — Melody and accompaniment, accompaniment patterns, independent hands. Add aligned two-hand and accompaniment exercises.
11. **Step 11 — Chapter 5: Reading Music, with matching practice** — Both clefs, the grand staff, written-music symbols, and a complete score. Add bass-clef and grand-staff sight-reading.
12. **Step 12 — Chapter 6: Understanding Harmony, with matching practice** — Chords within a key, harmonic roles and cadences, harmonising and transposing melodies. Add progressions and harmonisation assignments.
13. **Step 13 — Chapter 7: Play with Expression, with matching practice** — Dynamics, articulation, phrasing, listening, ear training, improvisation, composition, and arrangement. Add expressive and creative practice.
14. **Step 14 — V1 final review, consolidation and release** — Check educational accuracy, accessibility, responsive behavior, navigation, progress compatibility, documentation, and deployment.

Future milestones normally implement one compact chapter and its corresponding physical practice in one focused PR. Do not split every small musical idea into a separate milestone. The aim is a balanced, useful V1, not exhaustive coverage. Approximately 60–65 practice entries by V1 is a quality-dependent guide, not a quota.

## Current V1 structure

The active curriculum manifest contains 24 entries across the original seven chapters. Six Chapter 1 lessons and all four Chapter 2 lessons are published; 14 active outlines remain planned. Existing IDs, routes, and progress behavior are preserved. The original 52-topic detailed outline is in [docs/post-v1-curriculum-backlog.md](docs/post-v1-curriculum-backlog.md), outside the active course denominator.

Practice Studio is a permanent destination rather than an eighth chapter. It now has 36 entries: Finger Gym (8), Two-Hand Practice (4), Sight-Reading (8), Songbook (4), Chords & Accompaniment (2), Create Music (6), and Homework (4). Later chapter milestones should extend its exercises alongside course content.

## Publication and review

Only changes merged to `main` are published by GitHub Actions. A feature branch or open PR is not live. Leave implementation PRs open for review and unmerged unless the user explicitly authorizes a merge.
