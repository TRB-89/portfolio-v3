import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { CarouselSlide } from '../../data/carouselSlides'
import { getPrimaryArtworkSrc } from '../../lib/artwork'

interface ProjectCarouselProps {
  slides: readonly CarouselSlide[]
  activeIndex: number
  onSelectIndex: (index: number) => void
  onPrev: () => void
  onNext: () => void
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let offset = index - activeIndex
  const half = Math.floor(total / 2)
  if (offset > half) offset -= total
  if (offset < -half) offset += total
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
        className="h-full w-full object-cover block saturate-[0.84] contrast-[0.98] brightness-[1.02]"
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
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280,
  )

  const pointerState = useRef<{
    active: boolean
    startX: number
    startY: number
    dragged: boolean
    pointerId: number | null
  }>({
    active: false,
    startX: 0,
    startY: 0,
    dragged: false,
    pointerId: null,
  })

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth)
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const isMobile = viewportWidth < 768
  const activeWidth = isMobile
    ? Math.min(viewportWidth * 0.56, 230)
    : Math.min(viewportWidth * 0.24, 320)
  const inactiveWidth = isMobile
    ? Math.min(viewportWidth * 0.42, 168)
    : Math.min(viewportWidth * 0.19, 255)
  const cardGap = 4

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const ctx = gsap.context(() => {
      slides.forEach((_, index) => {
        const card = cardRefs.current[index]
        if (!card) return

        const offset = getCircularOffset(index, activeIndex, slides.length)
        const absOffset = Math.abs(offset)
        const sign = offset < 0 ? -1 : 1

        let x = 0
        if (absOffset === 1) {
          x = sign * (activeWidth / 2 + cardGap + inactiveWidth / 2)
        } else if (absOffset === 2) {
          x = sign * (activeWidth / 2 + cardGap + inactiveWidth + cardGap + inactiveWidth / 2)
        } else if (absOffset > 2) {
          x = sign * (activeWidth / 2 + cardGap + inactiveWidth * 2 + cardGap * 2)
        }

        const isVisible = isMobile ? absOffset <= 1 : absOffset <= 2
        const opacity = offset === 0 ? 1 : absOffset === 1 ? 0.92 : isVisible ? 0.68 : 0

        card.style.zIndex = String(10 - absOffset)

        if (prefersReducedMotion) {
          gsap.set(card, { x, scale: 1, opacity })
        } else {
          gsap.to(card, {
            x,
            scale: 1,
            opacity,
            duration: 0.52,
            ease: 'power3.out',
            overwrite: 'auto',
          })
        }
      })
    }, stageRef)

    return () => ctx.revert()
  }, [activeIndex, activeWidth, cardGap, inactiveWidth, isMobile, slides])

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
    pointerState.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      dragged: false,
      pointerId: event.pointerId,
    }
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerState.current
    if (!state.active) return

    const dx = event.clientX - state.startX
    const dy = event.clientY - state.startY

    if (!state.dragged && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
      state.dragged = true
    }
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerState.current
    if (!state.active) return

    const dx = event.clientX - state.startX
    const dy = event.clientY - state.startY
    state.active = false

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      state.dragged = true
      if (dx < 0) {
        onNext()
      } else {
        onPrev()
      }
    }
  }

  const handleCardClick = (index: number, route: string) => {
    if (pointerState.current.dragged) {
      pointerState.current.dragged = false
      return
    }
    if (index === activeIndex) {
      navigate(route)
    } else {
      onSelectIndex(index)
    }
  }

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
      }}
      className="relative w-full h-[46dvh] min-h-[280px] max-h-[460px] flex items-start justify-center pt-1 overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline-1 focus-visible:outline-[var(--color-text)]"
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
              width: `${isActive ? activeWidth : inactiveWidth}px`,
            }}
            className={[
              'absolute bg-[var(--color-surface)] overflow-hidden text-left will-change-transform cursor-pointer border',
              isActive
                ? 'aspect-[3/4] max-h-[44dvh] border-[var(--color-text)]/65'
                : 'aspect-[16/10] border-[var(--color-text)]/22',
            ].join(' ')}
          >
            <CarouselCardMedia slide={slide} />
            <span className="sr-only">
              {slide.index} {slide.title}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default ProjectCarousel
