import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ScrollReveal from '../components/motion/ScrollReveal'
import {
  getAdjacentProjects,
  getProjectBySlug,
  PROJECTS,
  type ProjectItem,
} from '../data/projects'
import { getThemeById, type PortfolioTheme } from '../data/themes'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { getPrimaryArtworkSrc } from '../lib/artwork'
import { runFlipOverlay } from '../lib/flipOverlay'
import { useActiveTheme } from '../lib/themeContext'

function CoverMedia({
  project,
  theme,
  coverBoxRef,
}: {
  project: ProjectItem
  theme: PortfolioTheme
  coverBoxRef: React.RefObject<HTMLDivElement | null>
}) {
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
        yTo(progress * -2.5)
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
        ref={coverBoxRef}
        className="w-full aspect-[16/9] border flex flex-col justify-between p-6 md:p-10"
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      >
        <span
          className="font-mono text-xs uppercase tracking-[0.22em]"
          style={{ color: theme.accent }}
        >
          {project.index} // COVER UNAVAILABLE
        </span>
        <span
          className="font-display text-4xl md:text-6xl uppercase tracking-tight"
          style={{ color: theme.foreground }}
        >
          {project.title}
        </span>
      </div>
    )
  }

  return (
    <div
      ref={coverBoxRef}
      style={{ backgroundColor: theme.surface, borderColor: theme.border }}
      className="w-full aspect-[16/9] border overflow-hidden"
    >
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
          className="h-full w-full object-contain block will-change-transform"
          draggable={false}
        />
      </picture>
    </div>
  )
}

interface EditorialSectionProps {
  sectionNumber: string
  label: string
  theme: PortfolioTheme
  children: React.ReactNode
}

function EditorialSection({ sectionNumber, label, theme, children }: EditorialSectionProps) {
  return (
    <ScrollReveal>
      <section style={{ borderColor: theme.border }} className="border-t py-10 md:py-14">
        <div className="swiss-grid">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <p
              style={{ color: theme.muted }}
              className="font-mono text-xs uppercase tracking-[0.2em]"
            >
              <span style={{ color: theme.accent }}>{sectionNumber}</span> // {label}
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
  const navigate = useNavigate()
  const project = slug ? getProjectBySlug(slug) : PROJECTS[0]
  const { setActiveTheme, consumePendingTransition, setPendingTransition } = useActiveTheme()

  const coverBoxRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const theme = getThemeById(project?.id)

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

  useEffect(() => {
    setActiveTheme(theme)
  }, [setActiveTheme, theme])

  // Shared-element FLIP expansion from curved gallery into case-study cover
  useEffect(() => {
    if (!project) return
    const payload = consumePendingTransition(project.id, 'expand')
    const coverEl = coverBoxRef.current
    const bodyEl = contentRef.current
    if (!payload || !coverEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    gsap.set(coverEl, { opacity: 0 })
    if (bodyEl) {
      gsap.set(bodyEl, { opacity: 0, y: 12 })
    }

    const cancelFlip = runFlipOverlay({
      fromRect: payload.rect,
      toElement: coverEl,
      src: payload.src,
      background: payload.background,
      duration: 0.48,
      onComplete: () => {
        gsap.set(coverEl, { opacity: 1 })
      },
    })

    const bodyTween = bodyEl
      ? gsap.to(bodyEl, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          delay: 0.18,
          ease: 'power2.out',
          overwrite: 'auto',
          clearProps: 'transform,opacity',
        })
      : null

    return () => {
      cancelFlip()
      bodyTween?.kill()
      gsap.set(coverEl, { opacity: 1 })
      if (bodyEl) {
        gsap.set(bodyEl, { opacity: 1, y: 0 })
      }
    }
  }, [project, consumePendingTransition])

  const handleBackToProjects = () => {
    if (!project) {
      navigate('/?view=projects')
      return
    }

    const targetUrl = `/?view=projects&slide=${project.slug}`
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const coverEl = coverBoxRef.current

    if (prefersReducedMotion || !coverEl) {
      navigate(targetUrl)
      return
    }

    const rect = coverEl.getBoundingClientRect()
    setPendingTransition({
      projectId: project.id,
      src: getPrimaryArtworkSrc(project.carousel),
      background: theme.background,
      rect: {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      },
      mode: 'collapse',
    })
    navigate(targetUrl, { state: { fromGallery: true } })
  }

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
              to="/?view=projects"
              className="border border-[var(--border-strong)] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-ivory hover:border-crimson hover:text-crimson transition-colors"
            >
              Back to Projects
            </Link>
            <Link
              to="/archive"
              className="border border-[var(--border-hairline)] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-chrome hover:border-crimson hover:text-ivory transition-colors"
            >
              View Index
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
    <main
      style={{ backgroundColor: theme.background, color: theme.foreground }}
      className="flex-1 transition-colors duration-500"
    >
      {/* Header */}
      <header className="editorial-container pt-8 pb-8 md:pt-14 md:pb-12">
        <div className="mb-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBackToProjects}
            style={{
              borderColor: theme.border,
              color: theme.foreground,
              backgroundColor: theme.surface,
            }}
            className="border px-3.5 py-2 !rounded-full font-mono text-[11px] uppercase tracking-[0.18em] hover:opacity-80 transition-opacity cursor-pointer"
          >
            ← BACK TO PROJECTS
          </button>

          <Link
            to="/archive"
            style={{ color: theme.muted }}
            className="font-mono text-xs uppercase tracking-[0.2em] hover:opacity-100 transition-opacity"
          >
            INDEX ({PROJECTS.length.toString().padStart(2, '0')})
          </Link>
        </div>

        <div className="swiss-grid items-end">
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <div
              style={{ color: theme.muted }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.22em] mb-4"
            >
              <span style={{ color: theme.accent }}>{project.index}</span>
              <span>{project.domain}</span>
              {project.isFlagship ? (
                <span
                  style={{ borderColor: theme.accent, color: theme.accent }}
                  className="border px-2 py-0.5 text-[10px]"
                >
                  FLAGSHIP
                </span>
              ) : null}
              {cs?.status ? (
                <span
                  style={{ borderColor: theme.border, color: theme.foreground }}
                  className="border px-2 py-0.5 text-[10px]"
                >
                  {cs.status}
                </span>
              ) : null}
            </div>

            <h1
              style={{ color: theme.foreground }}
              className="font-display text-6xl sm:text-7xl md:text-8xl uppercase tracking-tight leading-[0.9]"
            >
              {project.title}
            </h1>
          </div>
        </div>
      </header>

      {/* Full-width cinematic cover */}
      <section aria-label={`${project.title} cover`} className="w-full editorial-container pb-12 md:pb-16">
        <CoverMedia project={project} theme={theme} coverBoxRef={coverBoxRef} />
      </section>

      {/* Editorial case study sections (only verified fields rendered) */}
      <div ref={contentRef} className="editorial-container">
        <EditorialSection sectionNumber={nextSectionNumber()} label="OVERVIEW" theme={theme}>
          <p style={{ color: theme.foreground }} className="text-lg md:text-xl leading-relaxed max-w-2xl">
            {overviewText}
          </p>
        </EditorialSection>

        {cs?.problem || cs?.audience ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="PROBLEM & AUDIENCE" theme={theme}>
            <div className="space-y-6 max-w-2xl">
              {cs.problem ? (
                <div>
                  <h2
                    style={{ color: theme.muted }}
                    className="font-mono text-xs uppercase tracking-[0.18em] mb-2"
                  >
                    Problem Statement
                  </h2>
                  <p style={{ color: theme.foreground }} className="text-base leading-relaxed opacity-90">
                    {cs.problem}
                  </p>
                </div>
              ) : null}
              {cs.audience ? (
                <div>
                  <h2
                    style={{ color: theme.muted }}
                    className="font-mono text-xs uppercase tracking-[0.18em] mb-2"
                  >
                    Target Audience
                  </h2>
                  <p style={{ color: theme.foreground }} className="text-base leading-relaxed opacity-90">
                    {cs.audience}
                  </p>
                </div>
              ) : null}
            </div>
          </EditorialSection>
        ) : null}

        {cs?.solution ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="ENGINEERING SOLUTION" theme={theme}>
            <p style={{ color: theme.foreground }} className="text-base leading-relaxed opacity-90 max-w-2xl">
              {cs.solution}
            </p>
          </EditorialSection>
        ) : null}

        {cs?.techStack && cs.techStack.length > 0 ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="TECHNOLOGY STACK" theme={theme}>
            <ul className="flex flex-wrap gap-2">
              {cs.techStack.map((item) => (
                <li
                  key={item}
                  style={{
                    borderColor: theme.border,
                    backgroundColor: theme.surface,
                    color: theme.foreground,
                  }}
                  className="border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </EditorialSection>
        ) : null}

        {(cs?.architectureDiagram && cs.architectureDiagram.length > 0) ||
        (cs?.architecture && cs.architecture.length > 0) ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="SYSTEM ARCHITECTURE" theme={theme}>
            <div className="space-y-8 max-w-2xl">
              {cs.architectureDiagram && cs.architectureDiagram.length > 0 ? (
                <div
                  role="img"
                  aria-label={`${project.title} system architecture diagram`}
                  style={{
                    borderColor: theme.border,
                    backgroundColor: theme.surface,
                  }}
                  className="border divide-y"
                >
                  {cs.architectureDiagram.map((node, idx) => (
                    <div
                      key={node.layer}
                      style={{ borderColor: theme.border }}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <span
                        style={{ color: theme.accent }}
                        className="font-mono text-xs uppercase tracking-[0.18em]"
                      >
                        {node.layer}
                      </span>
                      <span style={{ color: theme.foreground }} className="text-sm font-mono opacity-90">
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
                      style={{ borderColor: theme.accent, color: theme.foreground }}
                      className="border-l pl-4 text-base opacity-90"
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
          <EditorialSection sectionNumber={nextSectionNumber()} label="KEY CAPABILITIES" theme={theme}>
            <ul className="space-y-3 max-w-2xl">
              {cs.capabilities.map((item) => (
                <li
                  key={item}
                  style={{ borderColor: theme.border, color: theme.foreground }}
                  className="border-b pb-3 text-base opacity-90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </EditorialSection>
        ) : null}

        {cs?.benchmarks && cs.benchmarks.length > 0 ? (
          <EditorialSection
            sectionNumber={nextSectionNumber()}
            label="TESTING & VERIFIED BENCHMARKS"
            theme={theme}
          >
            <dl
              style={{
                borderColor: theme.border,
                backgroundColor: theme.border,
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-px border max-w-2xl"
            >
              {cs.benchmarks.map((entry) => (
                <div
                  key={entry.label}
                  style={{ backgroundColor: theme.background }}
                  className="p-6"
                >
                  <dt
                    style={{ color: theme.muted }}
                    className="font-mono text-[11px] uppercase tracking-[0.18em] mb-2"
                  >
                    {entry.label}
                  </dt>
                  <dd
                    style={{ color: theme.foreground }}
                    className="font-display text-4xl md:text-5xl uppercase tracking-tight"
                  >
                    {entry.value}
                  </dd>
                  {entry.context ? (
                    <dd
                      style={{ color: theme.muted }}
                      className="text-xs mt-2 leading-relaxed"
                    >
                      {entry.context}
                    </dd>
                  ) : null}
                </div>
              ))}
            </dl>
          </EditorialSection>
        ) : null}

        {cs?.challenges && cs.challenges.length > 0 ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="CHALLENGES & LIMITATIONS" theme={theme}>
            <ul className="space-y-3 max-w-2xl">
              {cs.challenges.map((item) => (
                <li key={item} style={{ color: theme.muted }} className="text-base">
                  — {item}
                </li>
              ))}
            </ul>
          </EditorialSection>
        ) : null}

        {cs?.contribution ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="PERSONAL CONTRIBUTION" theme={theme}>
            <p style={{ color: theme.foreground }} className="text-base leading-relaxed opacity-90 max-w-2xl">
              {cs.contribution}
            </p>
          </EditorialSection>
        ) : null}

        {cs?.roadmap && cs.roadmap.length > 0 ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="FUTURE ROADMAP" theme={theme}>
            <ul className="space-y-3 max-w-2xl">
              {cs.roadmap.map((item) => (
                <li key={item} style={{ color: theme.muted }} className="text-base">
                  — {item}
                </li>
              ))}
            </ul>
          </EditorialSection>
        ) : null}

        {cs?.links && (cs.links.github || cs.links.live) ? (
          <EditorialSection sectionNumber={nextSectionNumber()} label="VERIFIED LINKS" theme={theme}>
            <div className="flex flex-wrap gap-4">
              {cs.links.github ? (
                <a
                  href={cs.links.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    borderColor: theme.border,
                    color: theme.foreground,
                    backgroundColor: theme.surface,
                  }}
                  className="border px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] hover:opacity-80 transition-opacity"
                >
                  GitHub Repository
                </a>
              ) : null}
              {cs.links.live ? (
                <a
                  href={cs.links.live}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    borderColor: theme.border,
                    color: theme.foreground,
                    backgroundColor: theme.surface,
                  }}
                  className="border px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] hover:opacity-80 transition-opacity"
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
        style={{ borderColor: theme.border }}
        className="editorial-container border-t py-10 md:py-14"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            to={`/project/${prev.slug}`}
            style={{
              borderColor: theme.border,
              backgroundColor: theme.surface,
            }}
            className="group border p-6 hover:opacity-85 transition-opacity"
          >
            <span
              style={{ color: theme.muted }}
              className="block font-mono text-[11px] uppercase tracking-[0.2em] mb-2"
            >
              ← PREV // {prev.index}
            </span>
            <span
              style={{ color: theme.foreground }}
              className="font-display text-3xl md:text-4xl uppercase tracking-tight"
            >
              {prev.title}
            </span>
          </Link>

          <Link
            to={`/project/${next.slug}`}
            style={{
              borderColor: theme.border,
              backgroundColor: theme.surface,
            }}
            className="group border p-6 sm:text-right hover:opacity-85 transition-opacity"
          >
            <span
              style={{ color: theme.muted }}
              className="block font-mono text-[11px] uppercase tracking-[0.2em] mb-2"
            >
              {next.index} // NEXT →
            </span>
            <span
              style={{ color: theme.foreground }}
              className="font-display text-3xl md:text-4xl uppercase tracking-tight"
            >
              {next.title}
            </span>
          </Link>
        </div>
      </nav>
    </main>
  )
}

export default Project
