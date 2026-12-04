import gsap from 'gsap'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { CarouselSlide } from '../../data/carouselSlides'
import { getThemeById } from '../../data/themes'
import { getPrimaryArtworkSrc } from '../../lib/artwork'
import { useActiveTheme } from '../../lib/themeContext'

interface ProjectCarouselProps {
  slides: readonly CarouselSlide[]
  activeIndex: number
  onSelectIndex: (index: number) => void
  onPrev: () => void
  onNext: () => void
}

function getCircularOffset(index: number, activePosition: number, total: number): number {
  let offset = index - activePosition
  const half = total / 2
  while (offset > half) offset -= total
  while (offset < -half) offset += total
  return offset
}

interface CarouselCardMediaProps {
  slide: CarouselSlide
}

function CarouselCardMedia({ slide }: CarouselCardMediaProps) {
  const { carousel } = slide
  const [imgSrc, setImgSrc] = useState(() => getPrimaryArtworkSrc(carousel))
  const [failedAll, setFailedAll] = useState(false)

  const handleError = () => {
    if (imgSrc !== carousel.fallbackSrc && carousel.fallbackSrc) {
      setImgSrc(carousel.fallbackSrc)
    } else {
      setFailedAll(true)
    }
  }

  if (failedAll) {
    return (
      <div className="h-full w-full flex flex-col justify-between p-4 bg-[var(--color-surface)]">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-primary)]">
          {slide.index} // ARTWORK UNAVAILABLE
        </span>
        <span className="font-display text-3xl uppercase tracking-wide text-[var(--color-text)]/85">
          {slide.title}
        </span>
      </div>
    )
  }

  return (
    <picture className="block h-full w-full">
      {carousel.avifSrc && imgSrc !== carousel.fallbackSrc ? (
        <source srcSet={carousel.avifSrc} type="image/avif" />
      ) : null}
      {carousel.webpSrc && imgSrc !== carousel.fallbackSrc ? (
        <source srcSet={carousel.webpSrc} type="image/webp" />
      ) : null}
      <img
        src={imgSrc}
        alt={`${slide.title} — ${slide.subtitle}`}
        style={{ objectPosition: carousel.objectPosition }}
        onError={handleError}
        className="h-full w-full object-contain block"
        draggable={false}
      />
    </picture>
  )
}

export function ProjectCarousel({
  slides,
  activeIndex,
  onSelectIndex,
  onPrev,
  onNext,
}: ProjectCarouselProps) {
  const navigate = useNavigate()
  const { setPendingTransition } = useActiveTheme()
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const isExpandingRef = useRef(false)
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280,
  )

  const pointerState = useRef<{
    active: boolean
    startX: number
    startY: number
    lastX: number
    lastTime: number
    velocityX: number
    dragged: boolean
  }>({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    dragged: false,
  })

  const wheelState = useRef<{ accum: number; lastTrigger: number }>({
    accum: 0,
    lastTrigger: 0,
  })

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth)
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const isMobile = viewportWidth < 768
  const panelWidth = isMobile
    ? Math.min(viewportWidth * 0.54, 220)
    : Math.min(viewportWidth * 0.22, 290)
  const spacing = isMobile ? panelWidth * 1.06 : panelWidth * 1.08
  const depthStep = isMobile ? 70 : 95
  const angleStep = isMobile ? 13 : 18

  const applyTransforms = useCallback(
    (virtualIndex: number, immediate: boolean) => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      slides.forEach((_, index) => {
        const card = cardRefs.current[index]
        if (!card) return

        const d = getCircularOffset(index, virtualIndex, slides.length)
        const absD = Math.abs(d)
        const isVisible = isMobile ? absD <= 1.5 : absD <= 2.6

        const x = d * spacing
        const z = prefersReducedMotion ? 0 : -absD * depthStep
        const rotationY = prefersReducedMotion ? 0 : -d * angleStep
        const opacity = absD < 0.2 ? 1 : absD <= 1.1 ? 0.9 : isVisible ? 0.65 : 0

        card.style.zIndex = String(Math.round(20 - absD * 3))

        if (immediate || prefersReducedMotion) {
          gsap.set(card, { x, z, rotationY, opacity })
        } else {
          gsap.to(card, {
            x,
            z,
            rotationY,
            opacity,
            duration: 0.58,
            ease: 'power3.out',
            overwrite: 'auto',
          })
        }
      })
    },
    [angleStep, depthStep, isMobile, slides, spacing],
  )

  useEffect(() => {
    const ctx = gsap.context(() => {
      applyTransforms(activeIndex, false)
    }, stageRef)
    return () => ctx.revert()
  }, [activeIndex, applyTransforms])

  // Trackpad & mouse wheel navigation
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const onWheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
      if (Math.abs(delta) < 4) return

      event.preventDefault()
      const now = performance.now()
      if (now - wheelState.current.lastTrigger < 260) return

      wheelState.current.accum += delta
      if (Math.abs(wheelState.current.accum) >= 50) {
        if (wheelState.current.accum > 0) {
          onNext()
        } else {
          onPrev()
        }
        wheelState.current.accum = 0
        wheelState.current.lastTrigger = now
      }
    }

    stage.addEventListener('wheel', onWheel, { passive: false })
    return () => stage.removeEventListener('wheel', onWheel)
  }, [onNext, onPrev])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      onNext()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      onPrev()
    } else if (event.key === 'Home') {
      event.preventDefault()
      onSelectIndex(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      onSelectIndex(slides.length - 1)
    }
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    const now = performance.now()
    pointerState.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastTime: now,
      velocityX: 0,
      dragged: false,
    }
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerState.current
    if (!state.active) return

    const dx = event.clientX - state.startX
    const dy = event.clientY - state.startY
    const now = performance.now()
    const dt = Math.max(1, now - state.lastTime)
    state.velocityX = (event.clientX - state.lastX) / dt
    state.lastX = event.clientX
    state.lastTime = now

    if (!state.dragged && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      state.dragged = true
    }

    if (state.dragged) {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      if (!prefersReducedMotion) {
        const slideDelta = Math.max(-0.85, Math.min(0.85, -dx / spacing))
        applyTransforms(activeIndex + slideDelta, true)
      }
    }
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerState.current
    if (!state.active) return

    const dx = event.clientX - state.startX
    const dy = event.clientY - state.startY
    const vx = state.velocityX
    state.active = false

    const isHorizontalGesture = Math.abs(dx) > Math.abs(dy)
    const passesThreshold = Math.abs(dx) > 38 || Math.abs(vx) > 0.35

    if (isHorizontalGesture && passesThreshold) {
      state.dragged = true
      if (dx < 0 || vx < -0.35) {
        onNext()
      } else {
        onPrev()
      }
    } else {
      // Snap back cleanly to activeIndex
      applyTransforms(activeIndex, false)
    }
  }

  const handleCardClick = (index: number, route: string) => {
    if (pointerState.current.dragged) {
      pointerState.current.dragged = false
      return
    }
    if (isExpandingRef.current) return

    if (index === activeIndex) {
      const slide = slides[index]
      if (!slide || slide.kind === 'profile') {
        navigate(route)
        return
      }

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      const cardEl = cardRefs.current[index]
      const posterEl = (cardEl?.firstElementChild as HTMLElement | null) ?? cardEl

      if (prefersReducedMotion || !posterEl) {
        navigate(route)
        return
      }

      isExpandingRef.current = true
      const rect = posterEl.getBoundingClientRect()
      const slideTheme = getThemeById(slide.id)

      setPendingTransition({
        projectId: slide.id,
        src: getPrimaryArtworkSrc(slide.carousel),
        background: slideTheme.background,
        rect: {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        },
        mode: 'expand',
      })

      const neighbours = cardRefs.current.filter(
        (el, idx): el is HTMLButtonElement => Boolean(el) && idx !== index,
      )
      if (neighbours.length > 0) {
        gsap.to(neighbours, {
          opacity: 0,
          duration: 0.22,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }

      gsap.to(cardEl, {
        scale: 1.05,
        z: 32,
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto',
        onComplete: () => {
          navigate(route, { state: { fromGallery: true } })
        },
      })
    } else {
      onSelectIndex(index)
    }
  }

  const activeTheme = getThemeById(slides[activeIndex]?.id)

  return (
    <div
      ref={stageRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured introduction and projects"
      data-cursor="drag"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        pointerState.current.active = false
        applyTransforms(activeIndex, false)
      }}
      style={{
        perspective: isMobile ? '950px' : '1400px',
        perspectiveOrigin: '50% 45%',
      }}
      className="relative w-full h-[52dvh] min-h-[300px] max-h-[520px] flex items-start justify-center pt-2 overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline-1 focus-visible:outline-current"
    >
      <div
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full h-full flex items-start justify-center"
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex
          const offset = getCircularOffset(index, activeIndex, slides.length)
          const isVisible = isMobile ? Math.abs(offset) <= 1 : Math.abs(offset) <= 2

          const activeActionLabel =
            slide.kind === 'profile'
              ? `Open ${slide.title} profile`
              : `Open ${slide.title} case study`

          return (
            <button
              key={slide.id}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              type="button"
              data-cursor={isActive ? 'view' : 'link'}
              onClick={() => handleCardClick(index, slide.route)}
              aria-label={isActive ? activeActionLabel : `Select ${slide.title}`}
              aria-current={isActive ? 'true' : undefined}
              tabIndex={isVisible ? 0 : -1}
              style={{
                width: `${panelWidth}px`,
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
              }}
              className="absolute aspect-[3/4] max-h-[42dvh] text-left will-change-transform cursor-pointer group"
            >
              <div
                style={{
                  borderColor: isActive ? activeTheme.foreground : activeTheme.border,
                }}
                className="relative w-full h-full overflow-hidden border bg-transparent"
              >
                <CarouselCardMedia slide={slide} />
              </div>

              {/* Subtle floor reflection following panel position, rotation & perspective */}
              <div
                aria-hidden="true"
                style={{
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.32) 0%, transparent 92%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.32) 0%, transparent 92%)',
                }}
                className="pointer-events-none absolute top-full left-0 w-full h-14 md:h-20 mt-1.5 overflow-hidden opacity-45 md:opacity-65"
              >
                <div className="w-full h-full scale-y-[-1] origin-top opacity-75">
                  <CarouselCardMedia slide={slide} />
                </div>
                <div
                  style={{ backgroundColor: activeTheme.reflection }}
                  className="absolute inset-0 mix-blend-screen opacity-35"
                />
              </div>

              <span className="sr-only">
                {slide.index} {slide.title}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ProjectCarousel
