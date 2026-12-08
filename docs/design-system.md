# Design system — Ivory & Sage

## Tokens

| Purpose | Token | Value |
|---|---|---|
| Page background | `--color-page` | `#FAF9F6` |
| Primary surface | `--color-surface` | `#FFFFFF` |
| Primary text | `--color-ink` | `#28332F` |
| Secondary text | `--color-muted` | `#68746D` |
| Primary action | `--color-sage` | `#527C68` |
| Border | `--color-line` | `#E2E5E1` |
| Soft blue | `--color-blue-soft` | `#DFEAF7` |
| Soft green | `--color-sage-soft` | `#E2EFE4` |
| Soft amber | `--color-amber-soft` | `#FAEDD7` |
| Soft lavender | `--color-lavender-soft` | `#EEE6F5` |

Tokens live in `styles/tokens.css`. Semantic text colors and accents are tuned where needed for contrast. Use system fonts initially; no network font is required.

## Components and spacing

`styles/components.css` provides the shared page shell, skip link, header navigation, brand, buttons, footer, and learning section surfaces. Keep page-specific styles close to their pages. Spacing, typography, radii, content width, and shadow are centralized as CSS variables.

Favor compact lists and meaningful sections. Keep borders subtle, radii modest, and shadows rare. Avoid saturated blocks, heavy gradients, oversized cards, excess empty space, or decorative icons without a learning purpose.

## Responsive and accessible behavior

Design mobile-first for two primary experiences: compact, touch-friendly, vertically stacked mobile; and clean, centered desktop with a comfortable reading width. Reuse the same components and CSS across both. Intermediate widths should adapt naturally through responsive CSS; avoid tablet-specific layouts, navigation, or components and keep breakpoints minimal. Check mobile widths of 360, 390, and 430px and desktop widths of 1280 and 1440px when browser preview is available. No dedicated iPad testing is required. Avoid horizontal overflow.

Use semantic landmarks and heading order, keyboard access, visible focus, skip navigation, practical touch targets, reduced-motion behavior, adequate contrast, and text labels in addition to color for status. Record browser viewport review separately from physical-device checks.

## Lesson reader

The shared lesson reader uses a compact, centered column with a chapter breadcrumb and bookmark above the lesson title. Keep paragraphs short and group numbered demonstrations in white, lightly bordered sections. Use a warm amber recap and restrained sage practice cue. Optional cultural context and self-checks can be expanded; reflection choices remain native, labeled form controls. Finish with the lesson position and a clearly marked next item; planned lessons stay plain text. The keyboard diagram is a responsive SVG with a text alternative and caption. Its dark keys, outline labels, arrows, and highlighted C keys remain distinguishable without color perception. Use the same reader and controls on mobile and desktop.

## Home and navigation

Keep Home compact and course-centered: a short welcome, a clear learning-journey feature with a simple keyboard illustration, seven vertically stacked chapter rows, and a small Explore music preview. Treat the keyboard illustration as a static orientation cue, not an interactive widget. Planned lessons and references must be labelled clearly.

Use one shared five-destination navigation component: Home, Learn, Practice, Explore, and My Learning. On desktop it sits in the header; on mobile the same navigation adapts to a compact bottom bar with an icon and visible text label for each destination. Keep the five touch targets comfortably sized at 360px. Do not introduce a separate tablet navigation pattern.

## Step 03 diagram and practice additions

The shared keyboard SVG can show natural-note labels, black-key landmark groups, pitch direction, octave brackets, absolute octave labels, and a C4 highlight. Diagram descriptions and captions state the concept without relying on the pastel blue/sage fills. Octave indices used to lay out repeated keys are relative; scientific pitch labels are absolute and configured with a starting octave. The optional Find the note practice uses touch-sized Reveal answer and Next note controls, with no score, timer, or stored state. Keep the natural-note label size legible at the agreed mobile and desktop widths.

## Step 04 illustrations and exercise layout

Use the existing centered lesson column for hand, posture and keyboard illustrations. Finger markers are numbered, carry RH/LH text context in captions and descriptions, and use restrained blue and sage accents. Keep single-hand musical examples compact and align RH/LH notes in semantic tables for simultaneous patterns. Present Practice & Homework as a static list with a suggested, optional duration; do not add tracking controls, progress indicators or sidebars. Keep the same layout and components on mobile and desktop.

## Step 05 notation and practice diagrams

Five-finger patterns and melody cells use the existing powder-blue and sage surfaces, concise labels, and compact spacing that can wrap naturally at phone widths. Static staff diagrams use the same charcoal ink and sage noteheads. The reusable staff component is intentionally limited to a small treble range for beginner phrases, a ledger line for Middle C, basic note values, bar lines, and optional note/finger labels. Keep each score measure on its own diagram so notes and labels remain legible on mobile; the score can flow in two columns on wider screens. Pair staff phrases with their familiar keyboard positions; do not add a second visual system or a full notation library for this step.

## Step 06 two-hand exercises


Keep left-hand events sage and right-hand events powder blue, with explicit text labels for each hand. Align the hands in a semantic beat table. A new or repeated note shows its pitch and finger; repeated notes also say “Press again.” A held continuation uses a dash plus “Hold” and accessible text explaining that no new press occurs. A rest is labelled “Rest” distinctly. Use native disclosure controls for optional variations and full song measures so long assignments stay easy to scan on mobile. The combined keyboard diagram uses note/octave labels and finger markers in addition to color. Practice & Homework remains a static optional suggestion; do not add stored checklists or completion tracking.

## Step 07 Practice Studio and active V1 curriculum

Practice Studio is a clean musical workbook and an independent destination, not an eighth chapter or progress dashboard. Use compact cards with a clear objective, suggested difficulty and time, then open an individual exercise in the centered reading column. Keep all seven categories useful and non-empty. Avoid timers, scores, checklists, completion indicators, sidebars, or stored practice state.

Reuse the Chapter 1 keyboard and aligned exercise renderers, the static treble staff component, and canonical song data. Sight-reading assistance is optional and independent: note names and finger numbers begin hidden and can be revealed separately. Keep staff phrases short, measures valid, and all labels legible at narrow mobile widths. For songs, offer only variations that fit the learner's current notes and rhythms; label simplified arrangements and original bass support clearly. Creative prompts are invitations with examples, not questions with one correct answer. Suggested homework sessions link existing practice entries and have no countdown or completion tracking.

Keep the active course manifest at 24 entries while the existing six Chapter 1 lessons and all four Chapter 2 lessons are published. The expanded 52-topic outline belongs in a clearly labelled post-V1 backlog and must not affect active denominators. Every future chapter milestone should contribute corresponding physical practice entries.

## Step 08 pitch, scales and rhythm diagrams

Use restrained sage, powder blue, amber and lavender fills to identify a concept while keeping note names and labels in charcoal text. Static keyboard distance diagrams place black keys between the correct white keys. Scale strips show all eight positions, including the repeated tonic, degree numbers, and W/H steps; scale comparisons label their major/minor context. Interval examples state both the written interval and semitone distance. Enharmonic examples identify the paired spellings and explain that they use one physical key in equal temperament.

The C–C keyboard under a scale strip is a labeled reference view; highlight the selected scale's actual tonic pitch class rather than treating its C endpoints as the tonic for every scale. The small treble staff supports the Chapter 2 examples, accidentals and rhythmic values without attempting a complete notation engine. Preserve the established C4–G4 staff vertical mapping when extending pitch range. In these examples, show an altered pitch's accidental at first use in each measure, show a natural sign when it returns to natural, and reset accidental state at each bar line. Enforce the standard duration-to-symbol mapping, with a whole rest allowed to fill an empty 2/4 or 3/4 measure. Use aligned static note-duration grids for simple 2/4, 3/4 and 4/4. A newly pressed note, a repeated press, a held continuation and silence must have distinct labels and text descriptions in addition to their soft colors. Keep phrase labels legible at the mobile content width; use short phrases and natural wrapping instead of shrinking text excessively.
