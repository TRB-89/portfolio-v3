# AGENTS.md — TRB Portfolio V3

Permanent development instructions for AI agents working in `portfolio-v3/`.

## Identity & Direction
- **Brand**: TRB (`VOL.03` — *Engineering the Unconventional.*)
- **Aesthetic**: Cinematic Editorial × Opium × Swiss Brutalism.
- **Visual Guardrails**:
  - Use the defined palette: Obsidian `#090909`, Carbon `#191919`, Crimson `#A32120`, Chrome `#B7B9BD`, Ivory `#F1EFE9`.
  - Use the defined typography: `Inter`, `Barlow Condensed`, `JetBrains Mono`.
  - Prioritize strong typography, cinematic imagery, asymmetrical layouts, and minimal borders.
  - **Forbidden**: Generic SaaS layouts, excessive gradients, rounded cards, and glassmorphism.

## Credit Conservation Mode
1. Inspect the existing repository once; do not repeatedly scan the entire repository.
2. Read `docs/PROJECT_STATE.md` at the beginning of each phase.
3. Reuse existing dependencies and components; do not install redundant packages or regenerate working components.
4. Modify only files relevant to the current task.
5. Avoid unnecessary reasoning summaries and repeated explanations.
6. Run targeted verification after each phase; run comprehensive verification only at major milestones.
7. Update `docs/PROJECT_STATE.md` after each phase.
8. Report only changed files, verification results, blockers, and the next step.
9. Never sacrifice functionality, accessibility, or code quality to conserve credits.
10. Do not proceed to another phase automatically.

## Engineering Rules
- **Stack**: React, TypeScript, Vite, Oxlint, Tailwind CSS, GSAP, React Router, Motion (only where GSAP is unsuitable), Vercel.
- **Data Integrity**: Never invent project metrics, achievements, or deployment statuses for the 7 portfolio projects (`VORTEX`, `PXT`, `PARALLAX`, `AURA`, `CPI//X`, `ONE PLANET`, `MEDREMIND`).
- **Accessibility**: Maintain keyboard navigation, semantic landmarks, focus visibility, and `prefers-reduced-motion` support across all GSAP/Motion choreography.
