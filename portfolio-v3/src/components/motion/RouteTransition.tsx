import gsap from 'gsap'
import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useActiveTheme } from '../../lib/themeContext'

interface RouteTransitionProps {
  children: ReactNode
}

export function RouteTransition({ children }: RouteTransitionProps) {
  const { pathname, state } = useLocation()
  const { hasPendingTransition } = useActiveTheme()
  const containerRef = useRef<HTMLDivElement>(null)
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    const el = containerRef.current
    if (!el) return

    const routeState = state as { fromGallery?: boolean } | null
    if (routeState?.fromGallery || hasPendingTransition()) {
      gsap.set(el, { opacity: 1, y: 0, clearProps: 'transform,opacity' })
      return
    }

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
        { opacity: 0.72, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          ease: 'power2.out',
          overwrite: 'auto',
          clearProps: 'transform,opacity',
        },
      )
    }, containerRef)

    return () => ctx.revert()
  }, [pathname, state, hasPendingTransition])

  return (
    <div ref={containerRef} className="flex-1 flex flex-col w-full">
      {children}
    </div>
  )
}

export default RouteTransition
