# Architecture — TRB VOL.03

Technical architecture and module boundaries for `portfolio-v3`.

## 1. Technology Stack
- **Core**: React 19, TypeScript, Vite 8
- **Styling**: Tailwind CSS (planned)
- **Routing**: React Router (planned)
- **Animation**: GSAP (primary), Motion (only where GSAP is unsuitable) (planned)
- **Linting**: Oxlint (planned) + ESLint (currently configured in template)
- **Deployment**: Vercel

## 2. Directory Structure
```text
portfolio-v3/
├── public/
│   ├── artwork/      # Editorial visuals & background imagery
│   ├── portraits/    # About/profile photography
│   ├── projects/     # Project showcase media
│   ├── fonts/        # Self-hosted font assets
│   └── resume/       # Downloadable CV/resume PDF
├── src/
│   ├── components/
│   │   ├── navigation/  # Editorial header, route links, menu overlay
│   │   ├── carousel/    # Horizontal project carousel & active card
│   │   ├── motion/      # GSAP / Motion wrappers & reduced-motion utilities
│   │   ├── layout/      # Page shells, Swiss grid wrappers, footer
│   │   └── ui/          # Low-level primitives (buttons, tags, dividers)
│   ├── pages/
│   │   ├── Home.tsx     # Immersive hero + horizontal project carousel
│   │   ├── About.tsx    # Biography, capabilities, resume access
│   │   ├── Project.tsx  # Case study detail view
│   │   ├── Archive.tsx  # Index / archive of works
│   │   └── Contact.tsx  # Direct contact & links
│   ├── data/            # Typed project records & editorial copy
│   ├── hooks/           # Custom hooks (carousel state, keyboard nav, media)
│   ├── styles/          # Design tokens, Tailwind entry, font-face rules
│   ├── lib/             # Utilities and helpers
│   └── App.tsx          # Router & top-level shell
├── docs/
│   ├── DESIGN_SYSTEM.md
│   ├── ARCHITECTURE.md
│   └── PROJECT_STATE.md
├── tests/               # Unit and integration tests
├── AGENTS.md
└── README.md
```

## 3. Portfolio Projects (Canonical Data Scope)
1. **VORTEX** — GPU-accelerated optimization engine.
2. **PXT** — Cybersecurity platform combining NØX and Resurrection.
3. **PARALLAX** — Satellite-based geospatial intelligence.
4. **AURA** — AI wellness and assistant systems.
5. **CPI//X** — Personal economic intelligence.
6. **ONE PLANET** — SDG action platform.
7. **MEDREMIND** — Medication management application.

*Rule: All project data in `src/data/` must strictly reflect verified facts; never invent metrics, achievements, or deployment statuses.*
