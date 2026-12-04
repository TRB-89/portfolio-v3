import gsap from 'gsap'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ProjectCarousel from '../components/carousel/ProjectCarousel'
import CinematicBackdrop from '../components/motion/CinematicBackdrop'
import { CAROUSEL_SLIDES } from '../data/carouselSlides'
import useDocumentMeta from '../hooks/useDocumentMeta'

export function Home() {
  useDocumentMeta({
    title: 'TRB — VOL.03 | Tarun R. — Engineering the Unconventional.',
    description:
      'Portfolio of Tarun R. (TRB VOL.03) — Computer Science & Business Systems, AI, Cybersecurity, and Computational Engineering.',
  })
  const [activeIndex, setActiveIndex] = useState(0)
  const metaRef = useRef<HTMLDivElement>(null)
  const total = CAROUSEL_SLIDES.length
  const activeSlide = CAROUSEL_SLIDES[activeIndex] ?? CAROUSEL_SLIDES[0]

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
    <main className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
      <CinematicBackdrop activeIndex={activeIndex} slides={CAROUSEL_SLIDES} />

      {/* Top-left bold editorial title block */}
      <div
        ref={metaRef}
        className="relative z-10 editorial-container pt-20 md:pt-24 flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)] mb-2">
            <span className="whitespace-nowrap shrink-0">
              <span className="text-[var(--color-text)]">{activeSlide.index}</span> / {total.toString().padStart(2, '0')}
            </span>
            <span className="truncate">
              — {activeSlide.kind === 'profile' ? 'ABOUT ME' : activeSlide.subtitle}
            </span>
          </div>

          <Link
            to={activeSlide.route}
            className="group inline-block"
          >
            <h1 className="font-display font-semibold text-7xl sm:text-8xl md:text-[7.25rem] uppercase tracking-tight leading-[0.84] text-[var(--color-text)] group-hover:text-[var(--color-surface)] transition-colors">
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

        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] md:text-right">
          {activeSlide.kind === 'profile'
            ? activeSlide.subtitle
            : 'VOL.03 // ENGINEERING THE UNCONVENTIONAL.'}
        </p>
      </div>

      {/* Horizontal edge-to-edge image strip across the middle */}
      <section aria-label="Introduction and project showcase" className="relative z-10 w-full my-auto py-2">
        <ProjectCarousel
          slides={CAROUSEL_SLIDES}
          activeIndex={activeIndex}
          onSelectIndex={setActiveIndex}
          onPrev={handlePrev}
          onNext={handleNext}
        />

        {/* Metadata distributed across the strip */}
        <div className="editorial-container mt-3 grid grid-cols-2 md:grid-cols-12 items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
          <span className="md:col-span-3">
            {activeSlide.kind === 'profile' ? '01 // ABOUT ME' : `SYS // ${activeSlide.index}`}
          </span>
          <span className="col-span-2 md:col-span-6 md:text-center text-[var(--color-text)] leading-snug md:truncate">
            {activeSlide.metadata}
          </span>
          <span className="hidden md:block md:col-span-3 md:text-right">
            {activeSlide.location}
          </span>
        </div>
      </section>

      {/* Bottom-left progress indicator & minimal prev/next controls */}
      <div className="relative z-10 editorial-container pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2">
        <div className="border-t border-[var(--red-border)] pt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
            <span className="font-mono text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[var(--color-text)] whitespace-nowrap shrink-0">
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
                      className={[
                        'block h-1 transition-all',
                        isSelected
                          ? 'w-5 sm:w-8 bg-[var(--color-text)]'
                          : 'w-2 sm:w-3 bg-[var(--color-text)]/45 hover:bg-[var(--color-text)]/80',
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
              className="border border-[var(--red-border)] bg-[var(--color-surface)]/30 px-2.5 sm:px-3.5 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[var(--color-text)] hover:bg-[var(--color-surface)] hover:border-[var(--color-text)] transition-colors cursor-pointer"
            >
              PREV
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="NEXT — next slide"
              className="border border-[var(--red-border)] bg-[var(--color-surface)]/30 px-2.5 sm:px-3.5 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[var(--color-text)] hover:bg-[var(--color-surface)] hover:border-[var(--color-text)] transition-colors cursor-pointer"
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
