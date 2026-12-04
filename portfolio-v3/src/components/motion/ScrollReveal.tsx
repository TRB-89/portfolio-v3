import gsap from 'gsap'
import { useEffect, useRef, type ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return
    }

    const rect = el.getBoundingClientRect()
    // If already in viewport on mount, animate gently without hiding first
    if (rect.top < window.innerHeight * 0.95) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { opacity: 0.85, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            delay,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
        )
      }, ref)
      return () => ctx.revert()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            gsap.fromTo(
              el,
              { opacity: 0.2, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                delay,
                ease: 'power2.out',
                overwrite: 'auto',
                clearProps: 'transform,opacity',
              },
            )
            observer.disconnect()
          }
        }
      },
      { threshold: 0.08 },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      gsap.killTweensOf(el)
    }
  }, [delay])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export default ScrollReveal
