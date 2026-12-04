import { PROFILE } from './profile'
import { PROJECTS, type ArtworkSlot, type ProjectItem } from './projects'

export type CarouselSlide =
  | {
      readonly kind: 'profile'
      readonly id: string
      readonly index: string
      readonly title: string
      readonly titleLines: readonly [string, string]
      readonly subtitle: string
      readonly metadata: string
      readonly location: string
      readonly route: '/about'
      readonly background: ArtworkSlot
      readonly carousel: ArtworkSlot
      readonly tone: string
    }
  | {
      readonly kind: 'project'
      readonly id: string
      readonly index: string
      readonly title: string
      readonly subtitle: string
      readonly metadata: string
      readonly location: string
      readonly route: string
      readonly background: ArtworkSlot
      readonly carousel: ArtworkSlot
      readonly tone: string
      readonly project: ProjectItem
    }

const PROFILE_SLIDE: CarouselSlide = {
  kind: 'profile',
  id: 'tarun-r',
  index: '01',
  title: PROFILE.name,
  titleLines: PROFILE.displayLines,
  subtitle: PROFILE.subtitle,
  metadata: PROFILE.homeMetadata,
  location: PROFILE.location,
  route: '/about',
  background: PROFILE.portraitSlot,
  carousel: PROFILE.portraitSlot,
  tone: '#8E1A1A',
}

const PROJECT_SLIDES: readonly CarouselSlide[] = PROJECTS.map((project, idx) => ({
  kind: 'project',
  id: project.id,
  index: (idx + 2).toString().padStart(2, '0'),
  title: project.title,
  subtitle: project.domain,
  metadata: project.summary,
  location: 'TRB // VOL.03',
  route: `/project/${project.slug}`,
  background: project.background,
  carousel: project.carousel,
  tone: project.tone,
  project,
}))

export const CAROUSEL_SLIDES: readonly CarouselSlide[] = [
  PROFILE_SLIDE,
  ...PROJECT_SLIDES,
] as const
