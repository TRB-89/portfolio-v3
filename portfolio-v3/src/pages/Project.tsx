import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ScrollReveal from '../components/motion/ScrollReveal'
import {
  getAdjacentProjects,
  getProjectBySlug,
  PROJECTS,
  type ProjectItem,
} from '../data/projects'
import { getPrimaryArtworkSrc } from '../lib/artwork'
import useDocumentMeta from '../hooks/useDocumentMeta'

function CoverMedia({ project }: { project: ProjectItem }) {
  const { cover } = project
  const [imgSrc, setImgSrc] = useState(() => getPrimaryArtworkSrc(cover))
  const [failedAll, setFailedAll] = useState(false)
  const parallaxRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    setImgSrc(getPrimaryArtworkSrc(cover))
    setFailedAll(false)
  }, [cover])

  // Controlled subtle image parallax on scroll (disabled on reduced-motion)
  useEffect(() => {
    const img = parallaxRef.current
    if (!img || failedAll) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const yTo = gsap.quickTo(img, 'yPercent', { duration: 0.35, ease: 'power2.out' })
    let rafId = 0

    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        const rect = img.getBoundingClientRect()
        const progress = Math.max(-1, Math.min(1, rect.top / Math.max(1, window.innerHeight)))
        yTo(progress * -3)
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
      gsap.killTweensOf(img)
    }
  }, [failedAll, imgSrc])

  const handleError = () => {
    if (imgSrc !== cover.fallbackSrc && cover.fallbackSrc) {
      setImgSrc(cover.fallbackSrc)
    } else {
      setFailedAll(true)
    }
  }

  if (failedAll) {
    return (
      <div
        className="w-full aspect-[16/9] border border-[var(--border-hairline)] flex flex-col justify-between p-6 md:p-10"
        style={{ backgroundColor: project.tone }}
      >
        <span
          className="font-mono text-xs uppercase tracking-[0.22em]"
          style={{ color: project.accentColor }}
        >
          {project.index} // COVER UNAVAILABLE
        </span>
        <span className="font-display text-4xl md:text-6xl uppercase tracking-tight text-ivory/80">
          {project.title}
        </span>
      </div>
    )
  }

  return (
    <div className="w-full aspect-[16/9] border border-[var(--border-hairline)] bg-carbon overflow-hidden">
      <picture className="block h-full w-full">
        {cover.avifSrc && imgSrc !== cover.fallbackSrc ? (
          <source srcSet={cover.avifSrc} type="image/avif" />
        ) : null}
        {cover.webpSrc && imgSrc !== cover.fallbackSrc ? (
          <source srcSet={cover.webpSrc} type="image/webp" />
        ) : null}
        <img
          ref={parallaxRef}
          src={imgSrc}
          alt={`${project.title} — ${project.domain} cover`}
          style={{ objectPosition: cover.objectPosition }}
          onError={handleError}
          className="h-full w-full object-cover block scale-105 will-change-transform"
          draggable={false}
        />
      </picture>
    </div>
  )
}

interface EditorialSectionProps {
  sectionNumber: string
  label: string
  children: React.ReactNode
}

function EditorialSection({ sectionNumber, label, children }: EditorialSectionProps) {
  return (
    <ScrollReveal>
      <section className="border-t border-[var(--border-hairline)] py-10 md:py-14">
        <div className="swiss-grid">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-chrome">
              <span className="text-crimson">{sectionNumber}</span> // {label}
            </p>
          </div>
          <div className="col-span-4 md:col-span-5 lg:col-span-8">{children}</div>
        </div>
      </section>
    </ScrollReveal>
  )
}

export function Project() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProjectBySlug(slug) : PROJECTS[0]

  useDocumentMeta({
    title: project
      ? `${project.title} — ${project.domain} | TRB VOL.03`
      : 'Project Not Found | TRB VOL.03',
    description: project
      ? `${project.title}: ${project.summary} (${project.domain}).`
      : 'The requested project case study could not be found.',
  })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!project) {
    return (
      <main className="editorial-container py-16 md:py-24 flex-1">
        <div className="border border-[var(--border-strong)] bg-carbon p-8 max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-crimson mb-3">
            404 // SYSTEM NOT FOUND
          </p>
          <h1 className="font-display text-4xl md:text-5xl uppercase tracking-tight text-ivory mb-4">
            Unknown Project
          </h1>
          <p className="text-sm text-chrome mb-8">
            No project record matches the requested identifier.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/archive"
              className="border border-[var(--border-strong)] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-ivory hover:border-crimson hover:text-crimson transition-colors"
            >
              View Index
            </Link>
            <Link
              to="/"
              className="border border-[var(--border-hairline)] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-chrome hover:border-crimson hover:text-ivory transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const cs = project.caseStudy
  const { prev, next } = getAdjacentProjects(project.slug)
  let sectionCounter = 0
  const nextSectionNumber = () => {
    sectionCounter += 1
    return sectionCounter.toString().padStart(2, '0')
  }

  const overviewText = cs?.overview ?? project.summary

  return (
    <main className="flex-1 bg-obsidian text-ivory">
      {/* Header */}
      <header className="editorial-container pt-10 pb-8 md:pt-16 md:pb-12">
        <div className="swiss-grid items-end">
          <div className="col-span-4 md:col-span-8 lg:col-span-9">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.22em] text-chrome mb-4">
              <span className="text-crimson">{project.index}</span>
              <span>{project.domain}</span>
              {project.isFlagship ? (
                <span className="border border-crimson px-2 py-0.5 text-[10px] text-crimson">
                  FLAGSHIP
                </span>
              ) : null}
              {cs?.status ? (
                <span className="border border-[var(--border-hairline)] px-2 py-0.5 text-[10px] text-ivory">
                  {cs.status}
                </span>
              ) : null}
            </div>

            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl uppercase tracking-tight leading-[0.9] text-ivory">
              {project.title}
            </h1>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-3 lg:text-right">
            <Link
              to="/archive"
              className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-chrome hover:text-crimson transition-colors"
            >
              INDEX ({PROJECTS.length.toString().padStart(2, '0')})
            </Link>
          </div>
        </div>
      </header>

      {/* Full-width cinematic cover */}
      <section aria-label={`${project.title} cover`} className="w-full editorial-container pb-12 md:pb-16">
        <CoverMedia project={project} />
      </section>

      {/* Editorial case study sections (only verified fields rendered) */}
      <div className="editorial-container">
        <EditorialSection sectionNumber={nextSectionNumber()} label="OVERVIEW">
          <p className="text-lg md:text-xl leading-relaxed text-ivory max-w-2xl">
            {overviewText}
          </p>
        </EditorialSection>

        {cs?.problem || cs?.audience ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="PROBLEM & AUDIENCE">
            <div className="space-y-6 max-w-2xl">
              {cs.problem ? (
                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-chrome mb-2">
                    Problem Statement
                  </h2>
                  <p className="text-base leading-relaxed text-ivory/90">{cs.problem}</p>
                </div>
              ) : null}
              {cs.audience ? (
                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-chrome mb-2">
                    Target Audience
                  </h2>
                  <p className="text-base leading-relaxed text-ivory/90">{cs.audience}</p>
                </div>
              ) : null}
            </div>
          </EditorialSection>
        ) : null}

        {cs?.solution ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="ENGINEERING SOLUTION">
            <p className="text-base leading-relaxed text-ivory/90 max-w-2xl">
              {cs.solution}
            </p>
          </EditorialSection>
        ) : null}

        {cs?.techStack && cs.techStack.length > 0 ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="TECHNOLOGY STACK">
            <ul className="flex flex-wrap gap-2">
              {cs.techStack.map((item) => (
                <li
                  key={item}
                  className="border border-[var(--border-hairline)] bg-carbon px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ivory"
                >
                  {item}
                </li>
              ))}
            </ul>
          </EditorialSection>
        ) : null}

        {cs?.architectureDiagram && cs.architectureDiagram.length > 0 || (cs?.architecture && cs.architecture.length > 0) ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="SYSTEM ARCHITECTURE">
            <div className="space-y-8 max-w-2xl">
              {cs.architectureDiagram && cs.architectureDiagram.length > 0 ? (
                <div
                  role="img"
                  aria-label={`${project.title} system architecture diagram`}
                  className="border border-[var(--border-hairline)] bg-carbon/50 divide-y divide-[var(--border-hairline)]"
                >
                  {cs.architectureDiagram.map((node, idx) => (
                    <div
                      key={node.layer}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-crimson">
                        {node.layer}
                      </span>
                      <span className="text-sm text-ivory/90 font-mono">
                        {node.detail}
                      </span>
                      {idx < cs.architectureDiagram!.length - 1 ? (
                        <span className="sr-only">flows to</span>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}

              {cs.architecture && cs.architecture.length > 0 ? (
                <ul className="space-y-3">
                  {cs.architecture.map((item) => (
                    <li
                      key={item}
                      className="border-l border-crimson pl-4 text-base text-ivory/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </EditorialSection>
        ) : null}

        {cs?.capabilities && cs.capabilities.length > 0 ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="KEY CAPABILITIES">
            <ul className="space-y-3 max-w-2xl">
              {cs.capabilities.map((item) => (
                <li
                  key={item}
                  className="border-b border-[var(--border-hairline)] pb-3 text-base text-ivory/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </EditorialSection>
        ) : null}

        {cs?.benchmarks && cs.benchmarks.length > 0 ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="TESTING & VERIFIED BENCHMARKS">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--border-hairline)] border border-[var(--border-hairline)] max-w-2xl">
              {cs.benchmarks.map((entry) => (
                <div key={entry.label} className="bg-obsidian p-6">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-chrome mb-2">
                    {entry.label}
                  </dt>
                  <dd className="font-display text-4xl md:text-5xl uppercase tracking-tight text-ivory">
                    {entry.value}
                  </dd>
                  {entry.context ? (
                    <dd className="text-xs text-chrome mt-2 leading-relaxed">
                      {entry.context}
                    </dd>
                  ) : null}
                </div>
              ))}
            </dl>
          </EditorialSection>
        ) : null}

        {cs?.challenges && cs.challenges.length > 0 ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="CHALLENGES & LIMITATIONS">
            <ul className="space-y-3 max-w-2xl">
              {cs.challenges.map((item) => (
                <li key={item} className="text-base text-chrome">
                  — {item}
                </li>
              ))}
            </ul>
          </EditorialSection>
        ) : null}

        {cs?.contribution ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="PERSONAL CONTRIBUTION">
            <p className="text-base leading-relaxed text-ivory/90 max-w-2xl">
              {cs.contribution}
            </p>
          </EditorialSection>
        ) : null}

        {cs?.roadmap && cs.roadmap.length > 0 ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="FUTURE ROADMAP">
            <ul className="space-y-3 max-w-2xl">
              {cs.roadmap.map((item) => (
                <li key={item} className="text-base text-chrome">
                  — {item}
                </li>
              ))}
            </ul>
          </EditorialSection>
        ) : null}

        {cs?.links && (cs.links.github || cs.links.live) ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="VERIFIED LINKS">
            <div className="flex flex-wrap gap-4">
              {cs.links.github ? (
                <a
                  href={cs.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[var(--border-strong)] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-ivory hover:border-crimson hover:text-crimson transition-colors"
                >
                  GitHub Repository
                </a>
              ) : null}
              {cs.links.live ? (
                <a
                  href={cs.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[var(--border-strong)] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-ivory hover:border-crimson hover:text-crimson transition-colors"
                >
                  Live Demonstration
                </a>
              ) : null}
            </div>
          </EditorialSection>
        ) : null}
      </div>

      {/* Previous / Next Project Navigation */}
      <nav
        aria-label="Adjacent projects"
        className="editorial-container border-t border-[var(--border-hairline)] py-10 md:py-14"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            to={`/project/${prev.slug}`}
            className="group border border-[var(--border-hairline)] bg-carbon/40 p-6 hover:border-crimson transition-colors"
          >
            <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-chrome mb-2">
              ← PREV // {prev.index}
            </span>
            <span className="font-display text-3xl md:text-4xl uppercase tracking-tight text-ivory group-hover:text-crimson transition-colors">
              {prev.title}
            </span>
          </Link>

          <Link
            to={`/project/${next.slug}`}
            className="group border border-[var(--border-hairline)] bg-carbon/40 p-6 sm:text-right hover:border-crimson transition-colors"
          >
            <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-chrome mb-2">
              {next.index} // NEXT →
            </span>
            <span className="font-display text-3xl md:text-4xl uppercase tracking-tight text-ivory group-hover:text-crimson transition-colors">
              {next.title}
            </span>
          </Link>
        </div>
      </nav>
    </main>
  )
}

export default Project
