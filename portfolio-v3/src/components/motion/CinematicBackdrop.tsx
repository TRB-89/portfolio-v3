import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { CAROUSEL_SLIDES, type CarouselSlide } from '../../data/carouselSlides'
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
    return 'absolute inset-0 h-full w-full object-cover opacity-80 saturate-[0.82] contrast-[0.96] brightness-[1.04]'
  }
  if (!slide.project.isPlaceholderArtwork) {
    return 'absolute inset-0 h-full w-full object-cover opacity-72 saturate-[0.8] contrast-[0.98] brightness-[1.02]'
  }
  return 'absolute inset-0 h-full w-full object-cover opacity-32 mix-blend-multiply'
}

function getTargetOpacity(slide: CarouselSlide): number {
  if (slide.kind === 'profile') return 0.8
  return slide.project.isPlaceholderArtwork ? 0.32 : 0.72
}

export function CinematicBackdrop({
  activeIndex,
  slides = CAROUSEL_SLIDES,
}: CinematicBackdropProps) {
  const activeSlide = slides[activeIndex] ?? slides[0]

  const [displayed, setDisplayed] = useState<BackdropLayerState>(() => ({
    slide: activeSlide,
    resolvedSrc: getPrimaryArtworkSrc(activeSlide.background),
  }))
  const [incoming, setIncoming] = useState<BackdropLayerState | null>(null)

  const incomingRef = useRef<HTMLImageElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const requestIdRef = useRef(0)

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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--color-bg)]"
    >
      <div className="absolute inset-0 bg-[var(--color-bg)]" />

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

      {/* Soft studio tint preserving natural highlights & facial clarity */}
      <div className="absolute inset-0 bg-[var(--color-primary-deep)]/14" />
    </div>
  )
}

export default CinematicBackdrop
