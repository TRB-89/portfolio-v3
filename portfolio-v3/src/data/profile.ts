import type { ArtworkSlot } from './projects'

export interface ExpertiseDomain {
  readonly index: string
  readonly domain: string
  readonly focus: string
}

export interface ProfileData {
  readonly name: string
  readonly displayLines: readonly [string, string]
  readonly subtitle: string
  readonly homeMetadata: string
  readonly location: string
  readonly bio: string
  readonly education: {
    readonly degree: string
    readonly institution: string
  }
  readonly interests: readonly string[]
  readonly expertiseDomains: readonly ExpertiseDomain[]
  readonly portraitSlot: ArtworkSlot
  readonly portraitAlt: string
  readonly isPlaceholderPortrait: boolean
  readonly resumeUrl?: string
  readonly achievements: readonly string[]
  readonly githubUrl: string
  readonly githubHandle: string
  readonly email: string
}

export const PROFILE: ProfileData = {
  name: 'Tarun R.',
  displayLines: ['TARUN', 'R.'],
  subtitle: 'COMPUTER SCIENCE & BUSINESS SYSTEMS',
  homeMetadata: 'AI / CYBERSECURITY / COMPUTATIONAL ENGINEERING',
  location: 'CHENNAI, INDIA',
  bio: "I'm Tarun R., a Computer Science and Business Systems student at Rajalakshmi Institute of Technology, Chennai. I build intelligent systems across artificial intelligence, cybersecurity, high-performance computing and financial technology, focusing on practical engineering solutions through experimentation and research.",
  education: {
    degree: 'Computer Science and Business Systems',
    institution: 'Rajalakshmi Institute of Technology',
  },
  interests: [
    'AI',
    'Cybersecurity',
    'High-Performance Computing',
    'Financial Technology',
  ],
  expertiseDomains: [
    {
      index: '01',
      domain: 'Artificial Intelligence',
      focus: 'Applied AI systems, intelligent assistants, and decision tooling.',
    },
    {
      index: '02',
      domain: 'Cybersecurity',
      focus: 'Defensive security platforms, resilience, and system hardening.',
    },
    {
      index: '03',
      domain: 'High-Performance Computing',
      focus: 'GPU-accelerated computation and optimization engines.',
    },
    {
      index: '04',
      domain: 'Financial Technology',
      focus: 'Personal economic intelligence and quantitative analysis systems.',
    },
  ],
  portraitSlot: {
    src: '/portraits/tarun-editorial.webp',
    webpSrc: '/portraits/tarun-editorial.webp',
    fallbackSrc: '/portraits/tarun-editorial.png',
    objectPosition: '50% 18%',
  },
  portraitAlt: 'Editorial portrait of Tarun R.',
  isPlaceholderPortrait: false,
  achievements: [],
  githubUrl: 'https://github.com/TRB-89',
  githubHandle: 'TRB-89',
  email: 'tarunbanu2007@gmail.com',
} as const
