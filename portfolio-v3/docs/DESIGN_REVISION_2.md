# Design Revision 2 — Architectural & Visual Plan (TRB VOL.03)

> **Rollback Checkpoint**: Git branch `backup/pre-design-revision-2` and tag `v3-pre-revision-2` at commit `deab6a3` (`main`).
> **Reference Status**: No video file was attached in the prompt; this plan captures every visual, spatial, and motion specification provided in the Revision 2 brief.

---

## 1. Reference Layout Breakdown
- **Aesthetic Shift**: Luxury contemporary editorial × sportswear-inspired minimalist branding (replacing any residual dark/gothic framing with crisp studio surfaces and flat geometric marks).
- **Opening Homepage Composition (`/`)**:
  - Full-viewport (`100dvh`) warm vermilion (`#A33B30`) environment.
  - **Top Navigation**: Compact pill-shaped navigation (`HOME`, `PROJECTS`, `ABOUT`) balanced with `TRB` brand identity and `MENU` access.
  - **Editorial Title Block**: Oversized `Barlow Condensed` headline **`I ENGINEER.`** paired with supporting description **`Intelligent systems and digital experiences.`** and Tarun R. personal introduction (preserving `tarun-editorial.webp`).
  - **Central Interactive Gallery Preview**: Embedded curved gallery preview stage with a **`VIEW PROJECTS`** control that expands smoothly into the full-viewport curved 3D project gallery.
  - **Footer / Bottom Bar**: Minimal metadata, location (`Chennai, India`), and segmented progress indicator.

---

## 2. Gallery Geometry & Perspective Approach
- **Primary Engine**: CSS 3D Transforms + GSAP (no Three.js unless CSS 3D proves insufficient for smooth curvature/reflections).
- **3D Stage Setup**:
  - Outer stage: `perspective: 1400px` (`perspective-origin: 50% 48%`), `overflow: hidden`.
  - Track/cards: `transform-style: preserve-3d`, `backface-visibility: hidden`, `will-change: transform, opacity`.
- **Curved Arc Math (Circular across slides)**:
  - For circular offset `d` (`-3..+3`):
    - `d = 0` (active center panel): `translateX(0)`, `translateZ(0px)`, `rotateY(0deg)`, `scale(1)`, `opacity(1)`.
    - `d = ±1, ±2, ±3`: angled along a concave/cylindrical arc using `rotateY(d * -18deg)`, `translateX(d * spacing)`, `translateZ(-Math.abs(d) * 110px)`, and controlled `opacity` falloff.
- **Floor Reflections & Studio Lighting**:
  - Subtle CSS floor reflection beneath each panel (`scaleY(-1)` duplicate/pseudo-layer with low opacity `0.14` and vertical fade mask) tinted by the active theme colour.
  - Ambient radial studio lighting behind the active panel driven by the active theme hex.
- **Controls**: Mouse drag (with GSAP inertia), wheel horizontal/vertical-to-horizontal scroll, touch swipe (`touch-action: pan-y`), keyboard (`ArrowLeft`, `ArrowRight`, `Home`, `End`, `Enter`), and segmented progress indicator.

---

## 3. Animation Timeline (GSAP)
1. **Homepage → Gallery Expansion**:
   - `Home` headline/portrait metadata gently translates/fades out (`0.35s`, `power2.out`) while the central preview expands (`scale` / `clip` / `y`, `0.55s`, `power3.inOut`) into the full curved 3D gallery.
2. **Curved Gallery Navigation & Inertia**:
   - `gsap.to` with `overwrite: 'auto'` on `x`, `z`, `rotationY`, `scale`, `opacity` (`0.55s`, `power3.out`); pointer drag tracks velocity for smooth inertial snap to nearest slide.
3. **Synchronized Environmental Colour Transition**:
   - Active slide change triggers `gsap.to` on background/ambient CSS custom properties (`0.65s`, `power2.out`) so project colours transition smoothly without abrupt cuts.
4. **Panel → Case Study Expansion & Reverse Navigation**:
   - Selecting the active panel transitions smoothly into `/project/:slug`; navigating back restores the gallery state (via route state / URL query `?slide=<slug>`).
5. **Reduced Motion (`prefers-reduced-motion: reduce`)**:
   - Disables 3D rotation/parallax and inertial overshoot; uses instant opacity/position updates (`duration: 0`).

---

## 4. Dynamic Theme Architecture
Centralized registry in `src/data/themes.ts` (zero global red tint over project gallery):

| Slide / Entity | Background | Accent | Mode |
| :--- | :--- | :--- | :--- |
| **Personal Profile / Homepage** | `#A33B30` | `#F2EEE7` | `dark` |
| **VORTEX** | `#070B14` | `#1764FF` | `dark` |
| **PXT** | `#101010` | `#D52432` | `dark` |
| **PARALLAX** | `#102D40` | `#638D57` | `dark` |
| **AURA** | `#D7C0A8` | `#6B543E` | `light` |
| **CPI//X** | `#08130D` | `#38CE61` | `dark` |
| **ONE PLANET** | `#F7F7F5` | `#1F6E43` | `light` |
| **MEDREMIND** | `#06223E` | `#1CD9EF` | `dark` |

- Ambient background, floor reflection tint, and active UI accents interpolate from this registry.
- Existing `tokens.css` variables remain intact for internal pages (`Obsidian`, `Charcoal`, `Warm Ivory`).

---

## 5. Logo Asset Specifications
- **Directory**: `public/logos/` (replaceable flat vector SVGs; existing `public/artwork/*.webp` & `.svg` retained as backups).
- **Style**: Minimalist, flat, monochrome (`currentColor` / `#F2EEE7`), sportswear-inspired geometric symbols — no gothic 3D sculptures, no blood-red textures, no embedded text.
- **Target Slots** (`viewBox="0 0 64 64"`):
  - `vortex.svg` — Rotational speed symbol
  - `pxt.svg` — Abstract mantis
  - `parallax.svg` — Orbital symbol
  - `aura.svg` — Connected intelligence symbol
  - `cpi-x.svg` — Progressive geometric mark
  - `one-planet.svg` — Planetary organic symbol
  - `medremind.svg` — Minimal healthcare symbol

---

## 6. Responsive Strategy
- **Desktop (`>= 1024px`)**: Full curved 3D arc (`±2` visible neighbours), subtle floor reflections, ambient studio lighting, pill nav (`HOME`, `PROJECTS`, `ABOUT`), drag + wheel + keyboard.
- **Tablet (`768px–1023px`)**: Tighter arc spacing, `±1`–`±2` neighbours, preserved `I ENGINEER.` hierarchy.
- **Mobile (`< 768px`)**: Dominant active panel with subtle angled edge-peeks (`±1`), touch-first swipe (`touch-action: pan-y`), compact pill nav, zero horizontal overflow, dynamic viewport units (`100dvh`).

---

## 7. Existing Components to Retain
- `src/components/ui/ErrorBoundary.tsx`
- `src/components/navigation/FullScreenMenu.tsx`
- `src/components/motion/Preloader.tsx`, `RouteTransition.tsx`, `ScrollReveal.tsx`, `CustomCursor.tsx`, `MagneticButton.tsx`
- `src/hooks/useDocumentMeta.ts`
- `src/lib/artwork.ts`
- `src/data/profile.ts` (email `tarunbanu2007@gmail.com`, GitHub `TRB-89`, no LinkedIn, `tarun-editorial.webp`)
- `src/pages/About.tsx`, `Archive.tsx`, `Contact.tsx`, `Project.tsx`, `NotFound.tsx` (verified case study content & benchmarks preserved)
- `vercel.json`, `public/robots.txt`, `public/favicon.svg`, `public/artwork/*`, `public/portraits/*`

---

## 8. Components Requiring Modification
- `src/data/themes.ts` *(new)* — Centralized dynamic theme registry.
- `src/data/projects.ts` — Add `themeColor` and replaceable `logo` slot metadata (without altering verified case study content).
- `src/styles/tokens.css` & `src/index.css` — Add dynamic theme transition variables and 3D gallery helper rules.
- `src/components/navigation/Navbar.tsx` — Compact pill-shaped `HOME`, `PROJECTS`, `ABOUT` navigation.
- `src/components/carousel/ProjectCarousel.tsx` — Curved 3D perspective panels, floor reflections, wheel + inertial drag, logo slot rendering.
- `src/components/motion/CinematicBackdrop.tsx` — Smooth GSAP environmental colour & ambient studio lighting transitions.
- `src/pages/Home.tsx` — Opening `I ENGINEER.` composition, Tarun R. intro, `VIEW PROJECTS` expansion into gallery.

---

## 9. Implementation Phases & Acceptance Criteria
- **Phase R2.1 — Theme Registry, Logo Slots & Pill Navigation**:
  - Create `src/data/themes.ts`, placeholder flat SVG logo slots in `public/logos/`, and update `Navbar.tsx` with pill nav (`HOME`, `PROJECTS`, `ABOUT`).
  - *Gate*: `tsc -b`, `oxlint`, `npm run build` pass; navigation works across all routes.
- **Phase R2.2 — Curved 3D Gallery & Ambient Lighting**:
  - Implement CSS 3D curved arc, floor reflections, wheel/inertial drag, and smooth GSAP theme interpolation in `ProjectCarousel.tsx` and `CinematicBackdrop.tsx`.
  - *Gate*: Smooth 8-slide / 7-project circular navigation, zero flicker, `prefers-reduced-motion` works.
- **Phase R2.3 — Homepage Opening Composition & Transitions**:
  - Implement `I ENGINEER.` opening view, `VIEW PROJECTS` gallery expansion, and panel-to-case-study / reverse-to-gallery transitions.
  - *Gate*: Desktop & mobile Playwright QA passes with zero overflow/errors.
- **Phase R2.4 — Final Verification & Visual QA**:
  - Full TypeScript, Oxlint, build, Playwright regression across viewports, and Lighthouse check (`90+ / 95+ / 95+ / 95+`).
