export interface ArtworkSlot {
  readonly src: string
  readonly fallbackSrc: string
  readonly avifSrc?: string
  readonly webpSrc?: string
  readonly objectPosition: string
}

export interface BenchmarkEntry {
  readonly label: string
  readonly value: string
  readonly context?: string
}

export interface ArchitectureLayer {
  readonly layer: string
  readonly detail: string
}

export interface ProjectCaseStudy {
  readonly status?: string
  readonly overview?: string
  readonly problem?: string
  readonly audience?: string
  readonly solution?: string
  readonly techStack?: readonly string[]
  readonly architecture?: readonly string[]
  readonly architectureDiagram?: readonly ArchitectureLayer[]
  readonly capabilities?: readonly string[]
  readonly benchmarks?: readonly BenchmarkEntry[]
  readonly challenges?: readonly string[]
  readonly contribution?: string
  readonly roadmap?: readonly string[]
  readonly links?: {
    readonly github?: string
    readonly live?: string
  }
}

export interface ProjectItem {
  readonly id: string
  readonly index: string
  readonly slug: string
  readonly title: string
  readonly summary: string
  readonly domain: string
  readonly isFlagship?: boolean
  readonly artDirection: string
  readonly tone: string
  readonly accentColor: string
  readonly background: ArtworkSlot
  readonly carousel: ArtworkSlot
  readonly cover: ArtworkSlot
  readonly isPlaceholderArtwork: boolean
  readonly caseStudy?: ProjectCaseStudy
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'vortex',
    index: '01',
    slug: 'vortex',
    title: 'VORTEX',
    summary: 'GPU-accelerated mathematical optimization engine.',
    domain: 'High-Performance Computing',
    isFlagship: true,
    artDirection: 'Deep cobalt blue rotational speed symbol with studio reflection.',
    tone: '#09111E',
    accentColor: '#253F65',
    background: {
      src: '/artwork/vortex-bg.webp',
      webpSrc: '/artwork/vortex-bg.webp',
      fallbackSrc: '/artwork/vortex.svg',
      objectPosition: '50% 48%',
    },
    carousel: {
      src: '/artwork/vortex-card.webp',
      webpSrc: '/artwork/vortex-card.webp',
      fallbackSrc: '/artwork/vortex.svg',
      objectPosition: '50% 48%',
    },
    cover: {
      src: '/artwork/vortex-cover.webp',
      webpSrc: '/artwork/vortex-cover.webp',
      fallbackSrc: '/artwork/vortex.svg',
      objectPosition: '50% 48%',
    },
    isPlaceholderArtwork: false,
    caseStudy: {
      status: 'Research Prototype (v1.0.0)',
      overview:
        'VØRTEX (SIH26119) is an indigenous, GPU-accelerated mathematical optimization solver for Linear Programming (LP), Mixed-Integer Linear Programming (MILP), and Convex Quadratic Programming (QP). It bridges optimization theory and heterogeneous computing across a C++20 core, native CUDA pipelines, a FastAPI adapter, and a React/TypeScript workspace.',
      problem:
        'Large-scale LP, MILP, and QP workloads often bottleneck on CPU-bound simplex pricing and dense matrix operations, while naive GPU offloading degrades performance on small matrices due to PCIe host-device transfer overhead.',
      audience:
        'Operations research engineers, quantitative analysts, and scientific computing teams solving constrained optimization problems.',
      solution:
        'Implemented a hybrid CPU/GPU solver with an AUTO scheduler that routes large pricing and sparse matrix workloads to CUDA (cuBLAS FP64 GEMV and cuSPARSE CSR SpMV) while keeping small matrices (< 256×256) and branch-and-bound search on CPU cache.',
      techStack: [
        'C++20',
        'CUDA (cuBLAS / cuSPARSE)',
        'CMake / Ninja',
        'Python / FastAPI',
        'React 19 / TypeScript',
      ],
      architectureDiagram: [
        { layer: '01 // WEB WORKSPACE', detail: 'React 19 / TypeScript / Vite / GSAP' },
        { layer: '02 // API ADAPTER', detail: 'FastAPI Python Backend (HTTP / JSON / FP64)' },
        { layer: '03 // SOLVER RUNNER', detail: 'Native CLI Subprocess (vortex_solver_runner)' },
        { layer: '04 // HYBRID ENGINE', detail: 'CPU Simplex/MILP/IPM  ⇄  CUDA cuBLAS & cuSPARSE' },
      ],
      architecture: [
        'Two-Phase Primal Simplex, Revised Simplex with LU Partial Pivoting, and Sparse CSR Simplex Pricing.',
        'MILP Branch-and-Bound tree search with continuous, integer, and binary variables.',
        'Mehrotra Predictor-Corrector Interior-Point Method for Convex QP with Jacobi PSD verification.',
        'Persistent GPU device memory pool and cudaEvent high-resolution timing.',
      ],
      capabilities: [
        'LP, MILP, and Convex QP formulation solving across CPU, GPU, and AUTO backends.',
        'Sparse CSR Matrix-Vector operations and warp-level pricing reductions.',
        'Dynamic KKT system regularization and machine-readable JSON CLI interface.',
      ],
      benchmarks: [
        {
          label: 'Column Pricing Speedup',
          value: '904.88×',
          context: '1024×4096 matrix (226.66 ms CPU → 0.25 ms GPU) on RTX 3050 Laptop GPU',
        },
        {
          label: 'Buffer Reuse Speedup',
          value: '31.19×',
          context: 'Persistent GPU memory buffers across iterations',
        },
        {
          label: 'FP64 Precision Bound',
          value: '< 10⁻¹¹',
          context: 'Elementwise numerical error across 33 empirical records',
        },
        {
          label: 'Automated Test Suites',
          value: '14/14 + 64/64',
          context: '14/14 native CTest suites & 64/64 Python integration tests passed',
        },
      ],
      challenges: [
        'MILP Branch-and-Bound remains CPU-bound due to warp divergence and irregular stack access.',
        'Single isolated SpMV calls are PCIe-transfer-bound; GPU gains require persistent iterative residence.',
        'Non-convex QP with indefinite or concave Hessians is rejected by eigenvalue checks.',
      ],
      contribution:
        'Designed and built the C++20/CUDA optimization engine, hybrid AUTO scheduler, FastAPI execution layer, and empirical benchmark suite.',
      roadmap: [
        'Multi-iteration GPU-resident sparse pipelines to further amortize PCIe latency.',
        'Expanded cloud deployment profiles beyond CPU-only Render constraints.',
      ],
      links: {
        github: 'https://github.com/TRB-89/V-RTEX',
      },
    },
  },
  {
    id: 'pxt',
    index: '02',
    slug: 'pxt',
    title: 'PXT',
    summary: 'Cybersecurity platform combining NØX and Resurrection.',
    domain: 'Cybersecurity',
    artDirection: 'Minimalist abstract mantis emblem with crimson highlights and studio reflection.',
    tone: '#120808',
    accentColor: '#A33B30',
    background: {
      src: '/artwork/pxt-bg.webp',
      webpSrc: '/artwork/pxt-bg.webp',
      fallbackSrc: '/artwork/pxt.svg',
      objectPosition: '50% 48%',
    },
    carousel: {
      src: '/artwork/pxt-card.webp',
      webpSrc: '/artwork/pxt-card.webp',
      fallbackSrc: '/artwork/pxt.svg',
      objectPosition: '50% 48%',
    },
    cover: {
      src: '/artwork/pxt-cover.webp',
      webpSrc: '/artwork/pxt-cover.webp',
      fallbackSrc: '/artwork/pxt.svg',
      objectPosition: '50% 48%',
    },
    isPlaceholderArtwork: false,
    caseStudy: {
      overview:
        'PXT is a unified cybersecurity platform combining NØX intrusion detection with Resurrection decision intelligence to connect threat telemetry with structured incident response.',
      problem:
        'Security teams often operate fragmented detection alerts and manual response playbooks, slowing triage when anomalies escalate.',
      audience:
        'Security analysts, SOC operators, and infrastructure teams monitoring network and host-level threats.',
      solution:
        'Pairs NØX intrusion detection signals with Resurrection decision-support workflows to surface actionable threat analytics in a single operational model.',
      architectureDiagram: [
        { layer: '01 // TELEMETRY INGEST', detail: 'Host & network signal collection' },
        { layer: '02 // NØX ENGINE', detail: 'Intrusion detection & anomaly classification' },
        { layer: '03 // RESURRECTION', detail: 'Decision intelligence & response prioritization' },
      ],
      capabilities: [
        'Implemented scope: Core NØX intrusion detection and Resurrection decision-support concept architecture.',
        'Planned scope: Automated containment playbooks and expanded multi-node telemetry correlation.',
      ],
      challenges: [
        'Distinguishing high-signal intrusion events from benign operational noise without excessive false positives.',
      ],
      contribution:
        'Architected the NØX + Resurrection system concept, threat analytics workflow, and interface direction.',
      roadmap: [
        'Real-time streaming telemetry pipelines and automated response verification.',
      ],
    },
  },
  {
    id: 'parallax',
    index: '03',
    slug: 'parallax',
    title: 'PARALLAX',
    summary: 'Satellite-based geospatial intelligence.',
    domain: 'Geospatial Intelligence',
    artDirection: 'Orbital geospatial sphere with silver and teal-green trajectories and studio reflection.',
    tone: '#091822',
    accentColor: '#2B5367',
    background: {
      src: '/artwork/parallax-bg.webp',
      webpSrc: '/artwork/parallax-bg.webp',
      fallbackSrc: '/artwork/parallax.svg',
      objectPosition: '50% 48%',
    },
    carousel: {
      src: '/artwork/parallax-card.webp',
      webpSrc: '/artwork/parallax-card.webp',
      fallbackSrc: '/artwork/parallax.svg',
      objectPosition: '50% 48%',
    },
    cover: {
      src: '/artwork/parallax-cover.webp',
      webpSrc: '/artwork/parallax-cover.webp',
      fallbackSrc: '/artwork/parallax.svg',
      objectPosition: '50% 48%',
    },
    isPlaceholderArtwork: false,
    caseStudy: {
      overview:
        'PARALLAX is a NASA Space Apps geospatial intelligence project built around NISAR L-band Synthetic Aperture Radar (SAR) and NASA OPERA surface-water analysis for flooded vegetation detection and interactive mapping.',
      problem:
        'Optical satellite imagery is frequently obstructed by cloud cover and dense canopy during flood events, obscuring inundated vegetation zones.',
      audience:
        'Disaster response teams, hydrologists, and environmental researchers tracking surface-water dynamics.',
      solution:
        'Combines L-band SAR penetration concepts and NASA OPERA surface-water products with an interactive MapLibre geospatial interface backed by FastAPI.',
      techStack: ['FastAPI', 'React', 'MapLibre', 'NISAR L-Band SAR', 'NASA OPERA'],
      architectureDiagram: [
        { layer: '01 // SATELLITE DATA', detail: 'NISAR L-band SAR & NASA OPERA surface-water layers' },
        { layer: '02 // GEOSPATIAL API', detail: 'FastAPI spatial processing & tile endpoints' },
        { layer: '03 // MAP CLIENT', detail: 'React + MapLibre interactive terrain & flood visualization' },
      ],
      capabilities: [
        'Flooded vegetation detection workflow using L-band SAR and OPERA water products.',
        'Interactive geospatial layer inspection via MapLibre.',
      ],
      challenges: [
        'Handling large multi-temporal SAR raster tiles while keeping client map rendering responsive.',
      ],
      contribution:
        'Designed the geospatial analysis pipeline, FastAPI integration, and MapLibre visualization interface.',
      roadmap: [
        'Automated change-detection alerts across recurring orbital passes.',
      ],
    },
  },
  {
    id: 'aura',
    index: '04',
    slug: 'aura',
    title: 'AURA',
    summary: 'AI wellness and assistant systems.',
    domain: 'Applied AI',
    artDirection: 'Warm champagne sculptural consciousness spiral with studio reflection.',
    tone: '#2A221B',
    accentColor: '#C2A88B',
    background: {
      src: '/artwork/aura-bg.webp',
      webpSrc: '/artwork/aura-bg.webp',
      fallbackSrc: '/artwork/aura.svg',
      objectPosition: '50% 48%',
    },
    carousel: {
      src: '/artwork/aura-card.webp',
      webpSrc: '/artwork/aura-card.webp',
      fallbackSrc: '/artwork/aura.svg',
      objectPosition: '50% 48%',
    },
    cover: {
      src: '/artwork/aura-cover.webp',
      webpSrc: '/artwork/aura-cover.webp',
      fallbackSrc: '/artwork/aura.svg',
      objectPosition: '50% 48%',
    },
    isPlaceholderArtwork: false,
    caseStudy: {
      status: 'Live Demo',
      overview:
        'AURA is an AI-powered mental wellness application offering conversational voice and text interactions, structured journaling, and safety-oriented support workflows.',
      problem:
        'Everyday mental wellness tools often feel rigid or clinical, creating friction for users who need low-barrier, empathetic reflection.',
      audience:
        'Individuals seeking accessible daily reflection, guided journaling, and conversational support.',
      solution:
        'Pairs natural voice and text conversational flows with reflective journaling and explicit safety-oriented guardrails.',
      capabilities: [
        'Conversational voice and text interaction modes.',
        'Guided journaling and reflection tracking.',
        'Safety-oriented response boundaries.',
      ],
      challenges: [
        'Maintaining calm, supportive conversational tone while enforcing strict safety boundaries in sensitive contexts.',
      ],
      contribution:
        'Built the conversational interface, journaling experience, and deployment pipeline.',
      roadmap: [
        'Longitudinal mood pattern summaries with user-controlled privacy.',
      ],
      links: {
        live: 'https://aura-umber-eight-10.vercel.app/',
      },
    },
  },
  {
    id: 'cpix',
    index: '05',
    slug: 'cpi-x',
    title: 'CPI//X',
    summary: 'Personal economic intelligence.',
    domain: 'Economic Systems',
    artDirection: 'Progressive emerald-lit ascending financial geometry mark with studio reflection.',
    tone: '#07140C',
    accentColor: '#3A9A58',
    background: {
      src: '/artwork/cpi-x-bg.webp',
      webpSrc: '/artwork/cpi-x-bg.webp',
      fallbackSrc: '/artwork/cpi-x.svg',
      objectPosition: '50% 48%',
    },
    carousel: {
      src: '/artwork/cpi-x-card.webp',
      webpSrc: '/artwork/cpi-x-card.webp',
      fallbackSrc: '/artwork/cpi-x.svg',
      objectPosition: '50% 48%',
    },
    cover: {
      src: '/artwork/cpi-x-cover.webp',
      webpSrc: '/artwork/cpi-x-cover.webp',
      fallbackSrc: '/artwork/cpi-x.svg',
      objectPosition: '50% 48%',
    },
    isPlaceholderArtwork: false,
    caseStudy: {
      overview:
        'CPI//X is a Personal Economic Intelligence Engine focused on personalized inflation tracking and household financial analytics.',
      problem:
        'Headline national Consumer Price Index (CPI) figures rarely reflect an individual household’s actual spending basket and regional cost shifts.',
      audience:
        'Individuals and households seeking personalized purchasing-power and expense-inflation visibility.',
      solution:
        'Models personal expenditure categories against inflation indices to surface real purchasing-power trends.',
      capabilities: [
        'Implemented scope: Personalized inflation tracking model and core financial analytics interface.',
        'Planned scope: Automated receipt categorization and multi-currency purchasing-power forecasting.',
      ],
      challenges: [
        'Normalizing irregular personal spending categories against standardized macro price indices.',
      ],
      contribution:
        'Designed the personal inflation indexing concept and financial analytics experience.',
      roadmap: [
        'Automated bank/CSV ingestion and scenario simulation.',
      ],
    },
  },
  {
    id: 'one-planet',
    index: '06',
    slug: 'one-planet',
    title: 'ONE PLANET',
    summary: 'SDG action platform.',
    domain: 'Sustainability',
    artDirection: 'Organic planetary emblem combining leaf, mountain, water, and sky on clean white studio canvas.',
    tone: '#F7F7F5',
    accentColor: '#1F6E43',
    background: {
      src: '/artwork/one-planet-bg.webp',
      webpSrc: '/artwork/one-planet-bg.webp',
      fallbackSrc: '/artwork/one-planet.svg',
      objectPosition: '50% 48%',
    },
    carousel: {
      src: '/artwork/one-planet-card.webp',
      webpSrc: '/artwork/one-planet-card.webp',
      fallbackSrc: '/artwork/one-planet.svg',
      objectPosition: '50% 48%',
    },
    cover: {
      src: '/artwork/one-planet-cover.webp',
      webpSrc: '/artwork/one-planet-cover.webp',
      fallbackSrc: '/artwork/one-planet.svg',
      objectPosition: '50% 48%',
    },
    isPlaceholderArtwork: false,
    caseStudy: {
      status: 'Live Demo',
      overview:
        'ONE PLANET is an SDG Action Hub built for environmental reporting, sustainability solution discovery, and community engagement.',
      problem:
        'Local environmental issues and actionable sustainability initiatives are often scattered across disconnected portals, limiting civic participation.',
      audience:
        'Students, community organizers, and citizens participating in Sustainable Development Goal (SDG) initiatives.',
      solution:
        'Centralizes environmental issue reporting, curated solution discovery, and SDG-aligned engagement workflows in a single web platform.',
      capabilities: [
        'Environmental issue reporting workflows.',
        'SDG-aligned solution discovery directory.',
        'Community sustainability engagement.',
      ],
      challenges: [
        'Structuring diverse environmental actions clearly across all 17 UN Sustainable Development Goals.',
      ],
      contribution:
        'Designed and deployed the SDG Action Hub web application.',
      roadmap: [
        'Verified local impact tracking and regional community chapters.',
      ],
      links: {
        live: 'https://one-planet-nine.vercel.app/',
      },
    },
  },
  {
    id: 'medremind',
    index: '07',
    slug: 'medremind',
    title: 'MEDREMIND',
    summary: 'Medication management application.',
    domain: 'Digital Health',
    artDirection: 'Minimalist cyan and steel-blue healthcare ribbon symbol with studio reflection.',
    tone: '#071521',
    accentColor: '#5B929A',
    background: {
      src: '/artwork/medremind-bg.webp',
      webpSrc: '/artwork/medremind-bg.webp',
      fallbackSrc: '/artwork/medremind.svg',
      objectPosition: '50% 48%',
    },
    carousel: {
      src: '/artwork/medremind-card.webp',
      webpSrc: '/artwork/medremind-card.webp',
      fallbackSrc: '/artwork/medremind.svg',
      objectPosition: '50% 48%',
    },
    cover: {
      src: '/artwork/medremind-cover.webp',
      webpSrc: '/artwork/medremind-cover.webp',
      fallbackSrc: '/artwork/medremind.svg',
      objectPosition: '50% 48%',
    },
    isPlaceholderArtwork: false,
    caseStudy: {
      overview:
        'MEDREMIND is a mobile medication management and reminder application built with React Native, Expo, and TypeScript for reliable dosage scheduling and adherence history tracking.',
      problem:
        'Complex multi-dose medication schedules lead to missed doses and inconsistent adherence tracking, particularly for recurring prescriptions.',
      audience:
        'Patients and caregivers managing daily medication schedules and dosage logs.',
      solution:
        'Provides a focused mobile interface for configuring recurring medication schedules, triggering reminder workflows, and reviewing intake history.',
      techStack: ['React Native', 'Expo', 'TypeScript'],
      capabilities: [
        'Flexible medication scheduling and dosage configuration.',
        'Reminder notification workflows.',
        'Chronological adherence and intake history management.',
      ],
      challenges: [
        'Ensuring reliable local scheduling and clear, low-friction mobile interactions for daily adherence.',
      ],
      contribution:
        'Built the React Native + Expo TypeScript application, scheduling logic, and history views.',
      roadmap: [
        'Caregiver summary exports and refill threshold alerts.',
      ],
    },
  },
] as const

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  if (!slug) return undefined
  return PROJECTS.find((project) => project.slug === slug)
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem
  next: ProjectItem
} {
  const index = PROJECTS.findIndex((project) => project.slug === slug)
  const safeIndex = index === -1 ? 0 : index
  const total = PROJECTS.length
  return {
    prev: PROJECTS[(safeIndex - 1 + total) % total],
    next: PROJECTS[(safeIndex + 1) % total],
  }
}
