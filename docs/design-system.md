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

The shared lesson reader uses a centered, readable text column with clear headings, short paragraphs, and modest section spacing. Practice instructions receive a restrained sage cue; optional cultural context can be expanded; self-check choices and learning-state controls remain native, labeled form controls. The keyboard diagram is a responsive SVG with a text alternative and caption. Its dark keys, outline labels, and highlighted C keys remain distinguishable without color perception. Use the same reader and controls on mobile and desktop.

## Home and navigation

Keep Home compact and course-centered: a short welcome, a clear learning-journey feature with a simple keyboard illustration, seven vertically stacked chapter rows, and a small Explore music preview. Treat the keyboard illustration as a static orientation cue, not an interactive widget. Planned lessons and references must be labelled clearly.

Use one shared four-destination navigation component. On desktop it sits in the header; on mobile the same navigation adapts to a compact bottom bar with an icon and visible text label for each destination. Do not introduce a separate tablet navigation pattern.
