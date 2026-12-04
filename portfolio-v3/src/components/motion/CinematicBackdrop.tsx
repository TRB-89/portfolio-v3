import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { CAROUSEL_SLIDES, type CarouselSlide } from '../../data/carouselSlides'
import { getThemeById } from '../../data/themes'
import { getPrimaryArtworkSrc, preloadArtworkSlot } from '../../lib/artwork'

interface CinematicBackdropProps {
  activeIndex: number
  slides?: readonly CarouselSlide[]
}

interface BackdropLayerState {
  slide: CarouselSlide
  resolvedSrc: string
}

function getBackdropClasses(slide: CarouselSlide): string {
  if (slide.kind === 'profile') {
    return 'absolute inset-0 h-full w-full object-cover opacity-80'
  }
  return 'absolute inset-0 h-full w-full object-cover opacity-55'
}

function getTargetOpacity(slide: CarouselSlide): number {
  return slide.kind === 'profile' ? 0.8 : 0.55
}

export function CinematicBackdrop({
  activeIndex,
  slides = CAROUSEL_SLIDES,
}: CinematicBackdropProps) {
  const activeSlide = slides[activeIndex] ?? slides[0]
  const theme = getThemeById(activeSlide.id)

  const [displayed, setDisplayed] = useState<BackdropLayerState>(() => ({
    slide: activeSlide,
    resolvedSrc: getPrimaryArtworkSrc(activeSlide.background),
  }))
  const [incoming, setIncoming] = useState<BackdropLayerState | null>(null)

  const incomingRef = useRef<HTMLImageElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const requestIdRef = useRef(0)

  // Smooth GSAP environmental background transition
  useEffect(() => {
    const bgEl = bgRef.current
    if (!bgEl) return
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) {
      gsap.set(bgEl, { backgroundColor: theme.background })
      return
    }
    const ctx = gsap.context(() => {
      gsap.to(bgEl, {
        backgroundColor: theme.background,
        duration: 0.65,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    }, containerRef)
    return () => ctx.revert()
  }, [theme.background])

  useEffect(() => {
    const total = slides.length
    const prevIdx = (activeIndex - 1 + total) % total
    const nextIdx = (activeIndex + 1) % total
    void preloadArtworkSlot(slides[prevIdx].background)
    void preloadArtworkSlot(slides[nextIdx].background)
  }, [activeIndex, slides])

  useEffect(() => {
    if (activeSlide.id === displayed.slide.id) return

    const currentRequestId = ++requestIdRef.current
    let cancelled = false

    void preloadArtworkSlot(activeSlide.background).then((resolvedSrc) => {
      if (cancelled || currentRequestId !== requestIdRef.current) return
      setIncoming({
        slide: activeSlide,
        resolvedSrc,
      })
    })

    return () => {
      cancelled = true
    }
  }, [activeSlide, displayed.slide.id])

  useEffect(() => {
    if (!incoming) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (!incoming.resolvedSrc || !incomingRef.current || prefersReducedMotion) {
      setDisplayed(incoming)
      setIncoming(null)
      return
    }

    const target = incomingRef.current
    const targetOpacity = getTargetOpacity(incoming.slide)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        target,
        { opacity: 0, scale: 1.03 },
        {
          opacity: targetOpacity,
          scale: 1,
          duration: 0.65,
          ease: 'power2.out',
          overwrite: 'auto',
          onComplete: () => {
            setDisplayed(incoming)
            setIncoming(null)
          },
        },
      )
    }, containerRef)

    return () => ctx.revert()
  }, [incoming])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        ref={bgRef}
        style={{ backgroundColor: theme.background }}
        className="absolute inset-0"
      />

      {displayed.resolvedSrc ? (
        <img
          src={displayed.resolvedSrc}
          alt=""
          style={{ objectPosition: displayed.slide.background.objectPosition }}
          onError={() => {
            setDisplayed((prev) =>
              prev.resolvedSrc ? { ...prev, resolvedSrc: '' } : prev,
            )
          }}
          className={getBackdropClasses(displayed.slide)}
          draggable={false}
        />
      ) : null}

      {incoming && incoming.resolvedSrc ? (
        <img
          ref={incomingRef}
          src={incoming.resolvedSrc}
          alt=""
          style={{ objectPosition: incoming.slide.background.objectPosition }}
          className={[
            getBackdropClasses(incoming.slide),
            'opacity-0 will-change-transform',
          ].join(' ')}
          draggable={false}
        />
      ) : null}

      {/* Controlled ambient studio lighting matched to active theme */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${theme.ambient} 0%, transparent 72%)`,
        }}
      />
    </div>
  )
}

export default CinematicBackdrop
