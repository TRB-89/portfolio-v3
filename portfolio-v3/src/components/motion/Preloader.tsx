import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { CAROUSEL_SLIDES } from '../../data/carouselSlides'
import { preloadArtworkSlot } from '../../lib/artwork'

const SESSION_KEY = 'trb-vol03-preloaded'
const HARD_TIMEOUT_MS = 2500

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [alreadyLoaded] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1'
    } catch {
      return false
    }
  })
  const [dismissed, setDismissed] = useState<boolean>(alreadyLoaded)
  const [progress, setProgress] = useState<number>(alreadyLoaded ? 100 : 0)

  const rootRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const completedRef = useRef<boolean>(alreadyLoaded)

  useEffect(() => {
    if (alreadyLoaded) {
      onComplete()
      return
    }

    let cancelled = false
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const finish = () => {
      if (cancelled || completedRef.current) return
      completedRef.current = true
      setProgress(100)

      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // Ignore storage restrictions
      }

      if (prefersReducedMotion || !rootRef.current) {
        setDismissed(true)
        onComplete()
        return
      }

      const ctx = gsap.context(() => {
        gsap.to(rootRef.current, {
          yPercent: -100,
          duration: 0.55,
          ease: 'power3.inOut',
          onComplete: () => {
            if (!cancelled) {
              setDismissed(true)
              onComplete()
            }
          },
        })
      }, rootRef)

      return () => ctx.revert()
    }

    // Track actual critical asset readiness (fonts + initial project background & carousel)
    const tasks: Promise<unknown>[] = [
      document.fonts?.ready ?? Promise.resolve(),
      preloadArtworkSlot(CAROUSEL_SLIDES[0].background),
      preloadArtworkSlot(CAROUSEL_SLIDES[0].carousel),
    ]

    let doneCount = 0
    const totalTasks = tasks.length

    tasks.forEach((task) => {
      void task
        .catch(() => undefined)
        .finally(() => {
          if (cancelled || completedRef.current) return
          doneCount += 1
          const pct = Math.round((doneCount / totalTasks) * 100)
          setProgress(pct)
          if (barRef.current) {
            gsap.to(barRef.current, {
              scaleX: pct / 100,
              duration: 0.2,
              ease: 'power2.out',
              overwrite: 'auto',
            })
          }
          if (doneCount >= totalTasks) {
            finish()
          }
        })
    })

    // Graceful timeout recovery so preloader never traps users
    const timeoutId = window.setTimeout(() => {
      finish()
    }, HARD_TIMEOUT_MS)

    return () => {
      cancelled = true
      window.clearTimeout(timeoutId)
    }
  }, [alreadyLoaded, onComplete])

  if (dismissed) {
    return null
  }

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading TRB Portfolio"
      className="fixed inset-0 z-[100] bg-obsidian text-ivory flex flex-col justify-between p-6 md:p-10 select-none"
    >
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.22em]">
        <span>TRB — VOL.03</span>
        <span className="text-crimson">{progress.toString().padStart(2, '0')}%</span>
      </div>

      <div className="my-auto">
        <p className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-ivory">
          Engineering the Unconventional.
        </p>
      </div>

      <div className="w-full">
        <div className="w-full h-px bg-[var(--border-hairline)] overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full bg-crimson origin-left scale-x-0"
          />
        </div>
      </div>
    </div>
  )
}

export default Preloader
