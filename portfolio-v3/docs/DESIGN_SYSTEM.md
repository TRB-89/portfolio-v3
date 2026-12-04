# Design System — TRB VOL.03

Visual specifications for **TRB — PORTFOLIO V3** (*Engineering the Unconventional.*).

## 1. Aesthetic Direction
- **Style**: Cinematic Editorial × Opium × Swiss Brutalism.
- **Principles**:
  - High-contrast dark editorial surfaces with sharp geometric edges (no rounded cards).
  - Asymmetrical Swiss grid discipline paired with cinematic full-bleed imagery.
  - Minimal 1px hairline borders; zero glassmorphism, zero SaaS card shadows, zero excessive gradients.

## 2. Color Palette
| Token | Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| `--color-bg` / `--color-primary` | Warm Vermilion | `#A33B30` | Homepage primary canvas |
| `--color-primary-deep` | Deep Vermilion | `#84312B` | Homepage studio depth |
| `--color-surface` | Charcoal | `#191817` | Homepage card grounding & secondary surfaces |
| `--color-text` | Warm Ivory | `#F2EEE7` | Primary typography & active indicators |
| `--color-obsidian` | Obsidian | `#090909` | Internal page canvas |
| `--color-carbon` | Charcoal | `#191817` | Internal secondary surfaces |
| `--color-crimson` | Warm Vermilion | `#A33B30` | Internal accent & Contact primary surface |
| `--color-chrome` | Chrome | `#B7B9BD` | Secondary metadata |
| `--color-ivory` | Warm Ivory | `#F2EEE7` | Internal primary typography |

## 3. Typography
- **Display / Editorial Headlines**: `Barlow Condensed` (tight tracking, uppercase/editorial scale)
- **Body / UI Copy**: `Inter` (clean Swiss legibility)
- **Technical / Metadata / Indices**: `JetBrains Mono` (project codes, `VOL.03`, coordinates, timestamps)
- Custom font files (if self-hosted) reside in `public/fonts/`.

## 4. Layout & Homepage Direction
- **Homepage Hero**:
  - Immersive full-viewport background responding to the active project.
  - Horizontal image carousel with an enlarged active card and crisp non-rounded framing.
  - Editorial navigation (minimal top/edge chrome with brand `TRB`, `VOL.03`, and route links).

## 5. Motion & Choreography
- **Primary Engine**: `GSAP` for timeline choreography, carousel transitions, scroll triggers, and editorial reveals.
- **Secondary Engine**: `Motion` only where GSAP is unsuitable (e.g., React mount/unmount layout transitions).
- **Accessibility**: Respect `prefers-reduced-motion: reduce` across all animations.
