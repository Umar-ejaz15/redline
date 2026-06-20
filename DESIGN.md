# Design

A red-on-dark performance brand for mouse pads. One saturated red carries every meaningful accent; deep red-tinted near-blacks carry the surface. Built for the dim-bias-lamp desk.

## Color

All values OKLCH. Tinted neutrals lean toward the brand hue (~27, red), never toward warm-yellow.

### Brand red
- `--color-red: oklch(0.62 0.24 27)` — primary accent (CTAs, price, active state, brand mark)
- `--color-red-bright: oklch(0.70 0.25 27)` — hover / highlight
- `--color-red-deep: oklch(0.50 0.22 27)` — pressed / depth
- `--color-red-soft: oklch(0.62 0.24 27 / 0.12)` — tint backgrounds (badges, chips, focus rings)

### Dark surfaces (primary theme)
- `--color-ink: oklch(0.155 0.012 27)` — page base, deepest
- `--color-ink-2: oklch(0.195 0.014 27)` — section / panel
- `--color-ink-3: oklch(0.245 0.016 27)` — card / raised surface
- `--color-line: oklch(0.32 0.018 27)` — borders + dividers on dark

### Light contrast surfaces (used sparingly, for rhythm)
- `--color-bone: oklch(0.965 0.004 27)` — near-white, faint red tint (NOT warm beige)
- `--color-mist: oklch(0.93 0.006 27)` — secondary light surface
- `--color-line-light: oklch(0.86 0.006 27)` — borders on light

### Text
On dark:
- `--color-text: oklch(0.96 0.005 27)` — primary (~16:1 on ink)
- `--color-text-dim: oklch(0.74 0.012 27)` — secondary (passes 4.5:1 on ink)
- `--color-text-mute: oklch(0.56 0.014 27)` — muted, non-essential only

On light:
- `--color-ink` for primary, `oklch(0.42 0.02 27)` for secondary

### Rule
Red never carries small body text — it fails 4.5:1 on both dark and light at body size. Red is reserved for large text, CTAs, price, icons, and active/non-text affordances. Status badges always pair color with a word.

## Typography

Three voices, paired on a contrast axis.

- **Display** — `Space Grotesk` (600 / 700). Geometric grotesk. Headings, hero, brand mark. Tight but never cramped: `letter-spacing: -0.03em` on display sizes. Ceiling `clamp(..., 5.5rem)`.
- **Body** — `Inter` (400 / 500 / 600). Neo-grotesque, highly legible. All running text and UI labels. Body line-length capped 65–75ch.
- **Mono** — `JetBrains Mono` (400 / 500). Technical readouts only: dimensions, thickness, weave, SKU, price in spec contexts. The "instrument cluster" voice.

`text-wrap: balance` on h1–h3; `text-wrap: pretty` on prose. No gradient text. No decorative letter-spacing on eyebrows (eyebrows are banned as default scaffolding).

## Layout

- Dark base, full-bleed sections. Spacing varies for rhythm: section padding `py-20`–`py-32`; tight clusters `gap-3`, loose `gap-12`.
- Product grid: `repeat(auto-fit, minmax(280px, 1fr))` on listing pages. Cards are rectangular (mouse pads are rectangular — `aspect-ratio: 4/3`, not the 3/4 fashion portrait).
- Flexbox for 1D, Grid for 2D. No nested cards.
- z-index scale: `--z-dropdown: 50`, `--z-sticky: 40`, `--z-drawer-backdrop: 60`, `--z-drawer: 70`, `--z-overlay: 80`, `--z-toast: 200`.

## Motion

Bold + fast = snappy. Ease-out-quart / quint / expo. Durations 0.18–0.4s. No bounce, no elastic.

- Card hover: image scale 1.04 over 0.5s ease-out; a red 1px ring fades in; quick-add bar slides up 0.25s.
- Reveal on scroll: `translateY(16px) + opacity 0 → 1`, 0.5s ease-out-quart, staggered 40ms. Content is visible by default; the reveal enhances, never gates.
- Hero: a single red horizontal "redline" sweep on load (clip-path, 0.8s ease-out-quint), not a fade-up of every element.
- `@media (prefers-reduced-motion: reduce)`: all transforms → opacity-only or instant.

## Components

- **Button** — solid red primary (`red → red-deep` on hover, no gradient), outline (transparent + red border + red text → red fill on hover), ghost (text + red underline grow). Sharp 8px radius. Uppercase tracked label in mono for the "engineered" voice. No glow default; hover gets a soft red shadow.
- **ProductCard** — rectangular 4/3 image, dark `ink-3` surface, red price, mono spec line (e.g. `450×400×4mm`), quick-add on hover. Badges top-left (NEW / SALE / RESTOCK) pair color + word.
- **SpecGuide** (replaces SizeGuide) — a dimensions + thickness + weave + base table in mono. The mouse-pad equivalent of a fit guide.
- **Announcement** — single thin red-on-ink marquee, mono, tracked. One message at a time conceptually; no diamond separators.
- **Footer** — ink base, red brand mark, mono section labels, minimal link columns.

## Icons

Custom inline SVG, 1.5px stroke, currentColor. No icon library, no emoji. Stroke caps round.

## What this is not

No gradient text. No glassmorphism. No side-stripe borders. No identical icon-card grids. No numbered `01/02/03` eyebrows on every section. No cream/sand/paper backgrounds. No RGB rainbow. No Shopify feature-card stack.
