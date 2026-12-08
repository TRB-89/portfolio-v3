import gsap from 'gsap'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ProjectCarousel from '../components/carousel/ProjectCarousel'
import CinematicBackdrop from '../components/motion/CinematicBackdrop'
import { CAROUSEL_SLIDES } from '../data/carouselSlides'
import { getThemeById } from '../data/themes'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { runFlipOverlay } from '../lib/flipOverlay'
import { useActiveTheme } from '../lib/themeContext'

function resolveInitialIndex(searchParams: URLSearchParams): number {
  if (searchParams.get('view') !== 'projects') return 0
  const slideSlug = searchParams.get('slide')
  if (slideSlug) {
    const idx = CAROUSEL_SLIDES.findIndex((s) => s.id === slideSlug)
    if (idx >= 0) return idx
  }
  return 1
}

export function Home() {
  useDocumentMeta({
    title: 'TRB — VOL.03 | Tarun R. — Engineering the Unconventional.',
    description:
      'Portfolio of Tarun R. (TRB VOL.03) — Computer Science & Business Systems, AI, Cybersecurity, and Computational Engineering.',
  })

  const [searchParams, setSearchParams] = useSearchParams()
  const [activeIndex, setActiveIndex] = useState<number>(() =>
    resolveInitialIndex(searchParams),
  )

  const lastProjectIndexRef = useRef<number>(
    activeIndex >= 1 ? activeIndex : 1,
  )
  const metaRef = useRef<HTMLDivElement>(null)
  const carouselContainerRef = useRef<HTMLDivElement>(null)

  const { setActiveTheme, consumePendingTransition } = useActiveTheme()

  const total = CAROUSEL_SLIDES.length
  const activeSlide = CAROUSEL_SLIDES[activeIndex] ?? CAROUSEL_SLIDES[0]
  const theme = getThemeById(activeSlide.id)

  // Sync URL search params (Navbar pill clicks & browser Back/Forward) -> active slide
  useEffect(() => {
    const view = searchParams.get('view')
    const slideSlug = searchParams.get('slide')

    if (view === 'projects') {
      if (slideSlug) {
        const idx = CAROUSEL_SLIDES.findIndex((s) => s.id === slideSlug)
        if (idx >= 1) {
          lastProjectIndexRef.current = idx
          setActiveIndex(idx)
          return
        }
        if (idx === 0) {
          setActiveIndex(0)
          return
        }
      }
      setActiveIndex((prev) => (prev >= 1 ? prev : lastProjectIndexRef.current))
    } else if (view === 'home' || view === null) {
      setActiveIndex(0)
    }
  }, [searchParams])

  // Sync active theme to Navbar via context
  useEffect(() => {
    setActiveTheme(theme)
  }, [setActiveTheme, theme])

  // Reverse FLIP transition when returning from case study via BACK TO PROJECTS
  useEffect(() => {
    if (activeIndex === 0) return
    const payload = consumePendingTransition(activeSlide.id, 'collapse')
    if (!payload) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) return

    const targetPoster = carouselContainerRef.current?.querySelector<HTMLElement>(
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
  }, [activeIndex, activeSlide.id, consumePendingTransition])

  const selectSlide = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % total) + total) % total
      setActiveIndex(normalized)

      if (normalized >= 1) {
        lastProjectIndexRef.current = normalized
        const targetSlide = CAROUSEL_SLIDES[normalized]
        setSearchParams(
          { view: 'projects', slide: targetSlide.id },
          { replace: false },
        )
      } else {
        setSearchParams({ view: 'home' }, { replace: false })
      }
    },
    [setSearchParams, total],
  )

  const handlePrev = useCallback(() => {
    selectSlide(activeIndex - 1)
  }, [activeIndex, selectSlide])

  const handleNext = useCallback(() => {
    selectSlide(activeIndex + 1)
  }, [activeIndex, selectSlide])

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

  useEffect(() => {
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
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', overwrite: 'auto' },
      )
    }, metaRef)

    return () => ctx.revert()
  }, [activeIndex])

  return (
    <main
      style={{
        backgroundColor: theme.background,
        color: theme.foreground,
      }}
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden transition-colors duration-500"
    >
      <CinematicBackdrop activeIndex={activeIndex} slides={CAROUSEL_SLIDES} />

      {/* Top-left bold editorial title block (unified across HOME & PROJECTS) */}
      <div
        ref={metaRef}
        className="relative z-10 editorial-container pt-20 md:pt-24 flex flex-col md:flex-row md:items-end justify-between gap-4"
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

        <div className="flex flex-col items-start md:items-end gap-2">
          <p
            style={{ color: theme.muted }}
            className="font-mono text-xs uppercase tracking-[0.2em] md:text-right"
          >
            {activeSlide.kind === 'profile'
              ? 'Intelligent systems and digital experiences'
              : 'VOL.03 // ENGINEERING THE UNCONVENTIONAL.'}
          </p>

          {activeSlide.kind === 'profile' ? (
            <Link
              to="/about"
              style={{
                borderColor: theme.border,
                color: theme.foreground,
              }}
              className="border px-3 py-1 !rounded-full font-mono text-[10px] uppercase tracking-[0.18em] hover:opacity-80 transition-opacity"
            >
              VIEW PROFILE
            </Link>
          ) : null}
        </div>
      </div>

      {/* Full-sized curved 3D gallery stage */}
      <section
        aria-label="Introduction and project showcase"
        className="relative z-10 w-full my-auto py-2"
      >
        <div ref={carouselContainerRef} className="w-full">
          <ProjectCarousel
            slides={CAROUSEL_SLIDES}
            activeIndex={activeIndex}
            onSelectIndex={selectSlide}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </div>

        {/* Metadata distributed across the strip */}
        <div
          style={{ color: theme.muted }}
          className="editorial-container mt-3 grid grid-cols-2 md:grid-cols-12 items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.18em]"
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
      </section>

      {/* Bottom-left progress indicator & minimal prev/next controls */}
      <div className="relative z-10 editorial-container pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2">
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
                    onClick={() => selectSlide(idx)}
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
    </main>
  )
}

export default Home
