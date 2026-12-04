import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'

interface FullScreenMenuProps {
  isOpen: boolean
  onClose: () => void
  returnFocusRef: React.RefObject<HTMLButtonElement | null>
}

const MENU_ITEMS = [
  { index: '01', label: 'HOME', to: '/', end: true },
  { index: '02', label: 'WORK', to: '/archive', end: false },
  { index: '03', label: 'ABOUT', to: '/about', end: false },
  { index: '04', label: 'CONTACT', to: '/contact', end: false },
] as const

export function FullScreenMenu({
  isOpen,
  onClose,
  returnFocusRef,
}: FullScreenMenuProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const wasOpenRef = useRef(false)

  // Scroll lock & focus management
  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        returnFocusRef.current?.focus()
      }
      return
    }

    wasOpenRef.current = true
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 20)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, returnFocusRef])

  // Escape key & focus trap
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'Tab' && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (focusables.length === 0) return

        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Minimal GSAP entrance / exit transition
  useEffect(() => {
    const overlay = overlayRef.current
    if (!overlay) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const items = linkRefs.current.filter(Boolean)

    const ctx = gsap.context(() => {
      if (isOpen) {
        if (prefersReducedMotion) {
          gsap.set(overlay, { autoAlpha: 1, pointerEvents: 'auto' })
          gsap.set(items, { autoAlpha: 1, y: 0 })
        } else {
          gsap.fromTo(
            overlay,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.28,
              ease: 'power2.out',
              pointerEvents: 'auto',
            },
          )
          gsap.fromTo(
            items,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.35,
              stagger: 0.05,
              ease: 'power3.out',
              delay: 0.05,
            },
          )
        }
      } else if (prefersReducedMotion) {
        gsap.set(overlay, { autoAlpha: 0, pointerEvents: 'none' })
      } else {
        gsap.to(overlay, {
          autoAlpha: 0,
          duration: 0.2,
          ease: 'power2.in',
          pointerEvents: 'none',
        })
      }
    }, overlayRef)

    return () => ctx.revert()
  }, [isOpen])

  return (
    <div
      ref={overlayRef}
      id="editorial-fullscreen-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!isOpen}
      className="fixed inset-0 z-50 bg-obsidian text-ivory flex flex-col justify-between opacity-0 pointer-events-none"
    >
      <div className="editorial-container h-16 flex items-center justify-between border-b border-[var(--border-hairline)]">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-chrome">
          TRB <span className="text-crimson">//</span> VOL.03
        </span>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ivory hover:text-crimson transition-colors py-2 cursor-pointer"
        >
          <span>CLOSE</span>
          <span aria-hidden="true" className="relative block w-4 h-4">
            <span className="absolute left-0 top-1/2 w-full h-px bg-current rotate-45" />
            <span className="absolute left-0 top-1/2 w-full h-px bg-current -rotate-45" />
          </span>
        </button>
      </div>

      <nav
        aria-label="Full screen navigation"
        className="editorial-container flex-1 flex flex-col justify-center py-8"
      >
        <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {MENU_ITEMS.map((item, idx) => (
            <li key={item.to}>
              <NavLink
                ref={(el) => {
                  linkRefs.current[idx] = el
                }}
                to={item.to}
                end={item.end}
                onClick={onClose}
                tabIndex={isOpen ? 0 : -1}
                className={({ isActive }) =>
                  [
                    'group flex items-baseline justify-between py-4 md:py-6 transition-colors',
                    isActive ? 'text-crimson' : 'text-ivory hover:text-crimson',
                  ].join(' ')
                }
              >
                <span className="flex items-baseline gap-4 md:gap-8">
                  <span className="font-mono text-xs md:text-sm tracking-[0.2em] text-chrome group-hover:text-crimson transition-colors">
                    {item.index}
                  </span>
                  <span className="font-display text-5xl sm:text-7xl md:text-8xl uppercase tracking-tight leading-none">
                    {item.label}
                  </span>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-chrome hidden sm:inline">
                  ENTER //
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="editorial-container py-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-chrome">
        <span>Engineering the Unconventional.</span>
        <span>ESC TO CLOSE</span>
      </div>
    </div>
  )
}

export default FullScreenMenu
