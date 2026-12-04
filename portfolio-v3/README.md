# TRB — VOL.03

**Engineering the Unconventional.**
Cinematic editorial engineering portfolio of Tarun R, built with React, TypeScript, Vite, Tailwind CSS, and GSAP.

## Technology Stack
- **Framework**: React 19, TypeScript, Vite 8
- **Routing**: React Router
- **Styling**: Tailwind CSS (`@tailwindcss/vite`) with Swiss editorial CSS tokens
- **Motion**: GSAP (preloader, carousel, route transitions, scroll reveals, custom cursor, parallax)
- **Linting**: Oxlint + ESLint
- **Hosting**: Vercel (`dist/` output, SPA rewrites via `vercel.json`)

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Verification
```bash
npx tsc -b
npx oxlint .
npm run build
npm run preview
```

## Repository Structure
```text
portfolio-v3/
├── public/
│   ├── artwork/      # Project backgrounds, carousel cards, and covers
│   ├── portraits/    # Personal portrait image
│   ├── projects/     # Additional project media
│   ├── fonts/        # Optional self-hosted fonts
│   ├── resume/       # Resume PDF
│   └── favicon.svg   # Monochrome TRB favicon
├── src/
│   ├── components/
│   │   ├── navigation/  # Navbar & accessible FullScreenMenu
│   │   ├── carousel/    # Circular ProjectCarousel
│   │   ├── motion/      # Preloader, CinematicBackdrop, RouteTransition, ScrollReveal, CustomCursor, MagneticButton
│   │   ├── layout/      # LayoutShell & footer
│   │   └── ui/          # ErrorBoundary
│   ├── pages/           # Home, About, Project, Archive, Contact, NotFound
│   ├── data/            # projects.ts & profile.ts
│   ├── hooks/           # useDocumentMeta.ts
│   ├── styles/          # tokens.css
│   ├── lib/             # artwork.ts
│   └── App.tsx
├── docs/
│   ├── ARTWORK_MANIFEST.md
│   ├── ARCHITECTURE.md
│   ├── DESIGN_SYSTEM.md
│   └── PROJECT_STATE.md
├── tests/
├── AGENTS.md
└── vercel.json
```

## Artwork Integration
1. Prepare optimized `.webp` (and optional `.avif`) assets matching the dimensions and art direction in `docs/ARTWORK_MANIFEST.md`.
2. Place files in `public/artwork/` (and portrait/resume in `public/portraits/` and `public/resume/`).
3. Update `src/data/projects.ts` (`background`, `carousel`, `cover`, and `isPlaceholderArtwork: false`) and `src/data/profile.ts` (`portraitSrc`, `resumeUrl`).

## Vercel Deployment
- `vercel.json` configures `npm run build`, output directory `dist`, and SPA rewrites to `/index.html`.
- Connect the repository to Vercel with Root Directory set to `portfolio-v3` (if deploying from the parent repo), or deploy directly from `portfolio-v3/`.
