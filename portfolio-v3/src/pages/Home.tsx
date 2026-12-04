import gsap from 'gsap'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ProjectCarousel from '../components/carousel/ProjectCarousel'
import CinematicBackdrop from '../components/motion/CinematicBackdrop'
import { CAROUSEL_SLIDES } from '../data/carouselSlides'
import { PROFILE } from '../data/profile'
import { getThemeById } from '../data/themes'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { getPrimaryArtworkSrc } from '../lib/artwork'
import { runFlipOverlay } from '../lib/flipOverlay'
import { useActiveTheme } from '../lib/themeContext'

export function Home() {
  useDocumentMeta({
    title: 'TRB — VOL.03 | Tarun R. — Engineering the Unconventional.',
    description:
      'Portfolio of Tarun R. (TRB VOL.03) — Computer Science & Business Systems, AI, Cybersecurity, and Computational Engineering.',
  })

  const [searchParams, setSearchParams] = useSearchParams()
  const isProjectsView = searchParams.get('view') === 'projects'

  const [activeIndex, setActiveIndex] = useState<number>(() => {
    if (searchParams.get('view') !== 'projects') return 0
    const slideSlug = searchParams.get('slide')
    if (slideSlug) {
      const idx = CAROUSEL_SLIDES.findIndex((s) => s.id === slideSlug)
      if (idx >= 0) return idx
    }
    return 1
  })

  const openingHeroRef = useRef<HTMLDivElement>(null)
  const galleryHeaderRef = useRef<HTMLDivElement>(null)
  const galleryShellRef = useRef<HTMLDivElement>(null)
  const homeCtaRef = useRef<HTMLDivElement>(null)
  const galleryControlsRef = useRef<HTMLDivElement>(null)
  const metaRef = useRef<HTMLDivElement>(null)
  const hasMountedRef = useRef(false)

  const { setActiveTheme, consumePendingTransition } = useActiveTheme()

  const total = CAROUSEL_SLIDES.length
  const activeSlide = CAROUSEL_SLIDES[activeIndex] ?? CAROUSEL_SLIDES[0]
  const effectiveThemeSlide = isProjectsView ? activeSlide : CAROUSEL_SLIDES[0]
  const theme = getThemeById(effectiveThemeSlide.id)
  const portraitSrc = getPrimaryArtworkSrc(PROFILE.portraitSlot)

  // Sync ?view=home / ?view=projects & ?slide= URL changes (including browser Back/Forward)
  useEffect(() => {
    const view = searchParams.get('view')
    const slideSlug = searchParams.get('slide')
    if (view === 'projects') {
      if (slideSlug) {
        const idx = CAROUSEL_SLIDES.findIndex((s) => s.id === slideSlug)
        if (idx >= 0) {
          setActiveIndex(idx)
          return
        }
      }
      setActiveIndex((prev) => (prev === 0 ? 1 : prev))
    } else if (view === 'home' || view === null) {
      setActiveIndex(0)
    }
  }, [searchParams])

  // Reverse FLIP transition when returning from case study via BACK TO PROJECTS
  useEffect(() => {
    if (!isProjectsView) return
    const payload = consumePendingTransition(activeSlide.id, 'collapse')
    if (!payload) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const targetPoster = galleryShellRef.current?.querySelector<HTMLElement>(
      'button[aria-current="true"] > div',
    )
    if (!targetPoster) return

    return runFlipOverlay({
      fromRect: payload.rect,
      toElement: targetPoster,
      src: payload.src,
      background: payload.background,
      duration: 0.45,
    })
  }, [isProjectsView, activeSlide.id, consumePendingTransition])

  // Sync active theme to Navbar via context
  useEffect(() => {
    setActiveTheme(theme)
  }, [setActiveTheme, theme])

  const handleEnterProjects = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? 1 : prev))
    setSearchParams({ view: 'projects' })
  }, [setSearchParams])

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.getAttribute('role') === 'region')
      ) {
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        handleNext()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        handlePrev()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleNext, handlePrev])

  // Gallery-entry & reverse transition between HOME and PROJECTS
  useLayoutEffect(() => {
    const openingEl = openingHeroRef.current
    const headerEl = galleryHeaderRef.current
    const shellEl = galleryShellRef.current
    const ctaEl = homeCtaRef.current
    const controlsEl = galleryControlsRef.current
    if (!openingEl || !headerEl || !shellEl || !ctaEl || !controlsEl) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const isMobile = window.innerWidth < 768
    const previewScale = isMobile ? 0.8 : 0.72

    gsap.killTweensOf([openingEl, headerEl, shellEl, ctaEl, controlsEl])

    const applyImmediate = () => {
      if (isProjectsView) {
        gsap.set(openingEl, { autoAlpha: 0, y: -16 })
        gsap.set(ctaEl, { autoAlpha: 0, y: 10 })
        gsap.set(headerEl, { autoAlpha: 1, y: 0 })
        gsap.set(controlsEl, { autoAlpha: 1, y: 0 })
        gsap.set(shellEl, { scale: 1, y: 0 })
      } else {
        gsap.set(openingEl, { autoAlpha: 1, y: 0 })
        gsap.set(ctaEl, { autoAlpha: 1, y: 0 })
        gsap.set(headerEl, { autoAlpha: 0, y: 12 })
        gsap.set(controlsEl, { autoAlpha: 0, y: 12 })
        gsap.set(shellEl, { scale: previewScale, y: 0 })
      }
    }

    if (!hasMountedRef.current || prefersReducedMotion) {
      hasMountedRef.current = true
      applyImmediate()
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { overwrite: 'auto' } })
      if (isProjectsView) {
        tl.to(
          [openingEl, ctaEl],
          {
            autoAlpha: 0,
            y: -16,
            duration: 0.32,
            ease: 'power2.out',
          },
          0,
        )
          .to(
            shellEl,
            {
              scale: 1,
              y: 0,
              duration: 0.62,
              ease: 'power3.inOut',
            },
            0.05,
          )
          .fromTo(
            [headerEl, controlsEl],
            { autoAlpha: 0, y: 14 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.38,
              ease: 'power2.out',
              stagger: 0.06,
            },
            0.28,
          )
      } else {
        tl.to(
          [headerEl, controlsEl],
          {
            autoAlpha: 0,
            y: 12,
            duration: 0.28,
            ease: 'power2.out',
          },
          0,
        )
          .to(
            shellEl,
            {
              scale: previewScale,
              y: 0,
              duration: 0.58,
              ease: 'power3.inOut',
            },
            0.05,
          )
          .fromTo(
            [openingEl, ctaEl],
            { autoAlpha: 0, y: 12 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.36,
              ease: 'power2.out',
              stagger: 0.05,
            },
            0.26,
          )
      }
    })

    return () => ctx.revert()
  }, [isProjectsView])

  // Subtle slide metadata transition in PROJECTS mode
  useEffect(() => {
    if (!isProjectsView) return
    const el = metaRef.current
    if (!el) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      gsap.set(el, { opacity: 1, y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out', overwrite: 'auto' },
      )
    }, metaRef)

    return () => ctx.revert()
  }, [activeIndex, isProjectsView])

  return (
    <main
      style={{
        backgroundColor: theme.background,
        color: theme.foreground,
      }}
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden transition-colors duration-500"
    >
      <CinematicBackdrop
        activeIndex={isProjectsView ? activeIndex : 0}
        slides={CAROUSEL_SLIDES}
      />

      {/* Top region: HOME opening editorial composition vs PROJECTS header */}
      <div className="relative z-10 editorial-container pt-20 md:pt-24">
        {/* HOME Opening Composition */}
        <div
          ref={openingHeroRef}
          aria-hidden={isProjectsView}
          className={[
            'flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8',
            isProjectsView ? 'pointer-events-none' : '',
          ].join(' ')}
        >
          <div className="min-w-0">
            <p
              style={{ color: theme.muted }}
              className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] mb-2"
            >
              {PROFILE.name} — TRB VOL.03
            </p>
            <h1
              style={{ color: theme.foreground }}
              className="font-display font-semibold text-6xl sm:text-7xl md:text-[6.75rem] uppercase tracking-tight leading-[0.86]"
            >
              I ENGINEER.
            </h1>
            <p
              style={{ color: theme.muted }}
              className="mt-2.5 text-sm sm:text-base md:text-lg tracking-wide max-w-md"
            >
              Intelligent systems and digital experiences.
            </p>
          </div>

          <div className="flex items-center gap-3.5 md:gap-4 shrink-0">
            <Link
              to="/about"
              aria-label="Open Tarun R. profile"
              style={{ borderColor: theme.border }}
              className="block w-14 sm:w-16 md:w-20 aspect-[3/4] overflow-hidden border shrink-0 transition-opacity hover:opacity-85"
            >
              <img
                src={portraitSrc}
                alt={PROFILE.portraitAlt}
                className="w-full h-full object-cover"
              />
            </Link>
            <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] leading-relaxed">
              <p style={{ color: theme.foreground }}>{PROFILE.name}</p>
              <p style={{ color: theme.muted }} className="max-w-[180px]">
                {PROFILE.subtitle}
              </p>
              <p style={{ color: theme.muted }}>{PROFILE.location}</p>
            </div>
          </div>
        </div>

        {/* PROJECTS Active Slide Header */}
        <div
          ref={galleryHeaderRef}
          aria-hidden={!isProjectsView}
          className={[
            'absolute inset-x-0 top-0 editorial-container pt-20 md:pt-24',
            !isProjectsView ? 'pointer-events-none' : '',
          ].join(' ')}
        >
          <div
            ref={metaRef}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div className="min-w-0">
              <div
                style={{ color: theme.muted }}
                className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] mb-2"
              >
                <span className="whitespace-nowrap shrink-0">
                  <span style={{ color: theme.foreground }}>{activeSlide.index}</span> /{' '}
                  {total.toString().padStart(2, '0')}
                </span>
                <span className="truncate">
                  — {activeSlide.kind === 'profile' ? 'ABOUT ME' : activeSlide.subtitle}
                </span>
              </div>

              <Link to={activeSlide.route} className="group inline-block">
                <h1
                  style={{ color: theme.foreground }}
                  className="font-display font-semibold text-7xl sm:text-8xl md:text-[7.25rem] uppercase tracking-tight leading-[0.84] transition-opacity group-hover:opacity-80"
                >
                  {activeSlide.kind === 'profile' ? (
                    <>
                      <span className="block">{activeSlide.titleLines[0]}</span>
                      <span className="block">{activeSlide.titleLines[1]}</span>
                    </>
                  ) : (
                    activeSlide.title
                  )}
                </h1>
              </Link>
            </div>

            <p
              style={{ color: theme.muted }}
              className="font-mono text-xs uppercase tracking-[0.2em] md:text-right"
            >
              {activeSlide.kind === 'profile'
                ? activeSlide.subtitle
                : 'VOL.03 // ENGINEERING THE UNCONVENTIONAL.'}
            </p>
          </div>
        </div>
      </div>

      {/* Persistent curved 3D gallery stage (compact preview in HOME, full-screen in PROJECTS) */}
      <section
        aria-label="Introduction and project showcase"
        className="relative z-10 w-full my-auto py-1"
      >
        <div
          ref={galleryShellRef}
          style={{ transformOrigin: '50% 50%' }}
          className="w-full will-change-transform"
        >
          <ProjectCarousel
            slides={CAROUSEL_SLIDES}
            activeIndex={activeIndex}
            onSelectIndex={setActiveIndex}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </div>
      </section>

      {/* Bottom region: VIEW PROJECTS CTA in HOME mode, full gallery controls in PROJECTS mode */}
      <div className="relative z-10 editorial-container pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-2">
        {/* HOME CTA Bar */}
        <div
          ref={homeCtaRef}
          aria-hidden={isProjectsView}
          style={{ borderColor: theme.border }}
          className={[
            'border-t pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3',
            isProjectsView ? 'pointer-events-none' : '',
          ].join(' ')}
        >
          <p
            style={{ color: theme.muted }}
            className="font-mono text-[11px] uppercase tracking-[0.18em] truncate"
          >
            {PROFILE.homeMetadata}
          </p>

          <button
            type="button"
            onClick={handleEnterProjects}
            style={{
              backgroundColor: theme.foreground,
              color: '#090909',
            }}
            className="self-start sm:self-auto px-5 py-2.5 !rounded-full font-mono text-xs uppercase tracking-[0.2em] font-medium hover:opacity-85 transition-opacity cursor-pointer shrink-0"
          >
            VIEW PROJECTS
          </button>
        </div>

        {/* PROJECTS Controls Bar */}
        <div
          ref={galleryControlsRef}
          aria-hidden={!isProjectsView}
          className={[
            'absolute inset-x-0 bottom-0 editorial-container pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2',
            !isProjectsView ? 'pointer-events-none' : '',
          ].join(' ')}
        >
          <div
            style={{ color: theme.muted }}
            className="mb-3 grid grid-cols-2 md:grid-cols-12 items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.18em]"
          >
            <span className="md:col-span-3">
              {activeSlide.kind === 'profile' ? '01 // ABOUT ME' : `SYS // ${activeSlide.index}`}
            </span>
            <span
              style={{ color: theme.foreground }}
              className="col-span-2 md:col-span-6 md:text-center leading-snug md:truncate"
            >
              {activeSlide.metadata}
            </span>
            <span className="hidden md:block md:col-span-3 md:text-right">
              {activeSlide.location}
            </span>
          </div>

          <div
            style={{ borderColor: theme.border }}
            className="border-t pt-4 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
              <span
                style={{ color: theme.foreground }}
                className="font-mono text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] whitespace-nowrap shrink-0"
              >
                {activeSlide.index} / {total.toString().padStart(2, '0')}
              </span>

              <div
                role="tablist"
                aria-label="Select slide"
                className="flex items-center gap-1 sm:gap-1.5"
              >
                {CAROUSEL_SLIDES.map((slide, idx) => {
                  const isSelected = idx === activeIndex
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-label={`Show ${slide.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className="py-2.5 px-0.5 flex items-center cursor-pointer"
                    >
                      <span
                        style={{
                          backgroundColor: theme.foreground,
                          opacity: isSelected ? 1 : 0.35,
                        }}
                        className={[
                          'block h-1 transition-all',
                          isSelected ? 'w-5 sm:w-8' : 'w-2 sm:w-3 hover:opacity-75',
                        ].join(' ')}
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="PREV — previous slide"
                style={{
                  borderColor: theme.border,
                  color: theme.foreground,
                }}
                className="border px-2.5 sm:px-3.5 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.18em] hover:opacity-75 transition-opacity cursor-pointer"
              >
                PREV
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="NEXT — next slide"
                style={{
                  borderColor: theme.border,
                  color: theme.foreground,
                }}
                className="border px-2.5 sm:px-3.5 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.18em] hover:opacity-75 transition-opacity cursor-pointer"
              >
                NEXT
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Home
