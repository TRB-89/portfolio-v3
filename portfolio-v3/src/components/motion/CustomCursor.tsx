import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'

interface CustomCursorProps {
  disabled?: boolean
}

type CursorMode = 'DEFAULT' | 'VIEW' | 'DRAG' | 'LINK'

function resolveCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return 'DEFAULT'
  const annotated = target.closest<HTMLElement>('[data-cursor]')
  if (annotated) {
    const mode = annotated.dataset.cursor?.toUpperCase()
    if (mode === 'VIEW' || mode === 'DRAG' || mode === 'LINK') {
      return mode
    }
  }
  if (target.closest('a, button, [role="button"], [role="tab"]')) {
    return 'LINK'
  }
  return 'DEFAULT'
}

export function CustomCursor({ disabled = false }: CustomCursorProps) {
  const [enabled, setEnabled] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const modeRef = useRef<CursorMode>('DEFAULT')

  useEffect(() => {
    if (disabled) {
      setEnabled(false)
      return
    }

    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouch = 'ontouchstart' in window && !finePointer

    setEnabled(finePointer && !reducedMotion && !isTouch)
  }, [disabled])

  useEffect(() => {
    if (!enabled || !cursorRef.current) return

    const cursor = cursorRef.current
    const label = labelRef.current

    gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0 })

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.16, ease: 'power3.out' })
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.16, ease: 'power3.out' })

    const updateMode = (nextMode: CursorMode) => {
      if (modeRef.current === nextMode) return
      modeRef.current = nextMode
      if (label) {
        label.textContent = nextMode === 'DEFAULT' ? '' : nextMode
      }
      cursor.dataset.mode = nextMode
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      gsap.set(cursor, { opacity: 1 })
      xTo(event.clientX)
      yTo(event.clientY)
      updateMode(resolveCursorMode(event.target))
    }

    const onPointerLeave = () => {
      gsap.set(cursor, { opacity: 0 })
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('mouseleave', onPointerLeave)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mouseleave', onPointerLeave)
      gsap.killTweensOf(cursor)
    }
  }, [enabled])

  if (!enabled) {
    return null
  }

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      data-testid="custom-cursor"
      data-mode="DEFAULT"
      className="pointer-events-none fixed top-0 left-0 z-[90] opacity-0 will-change-transform hidden md:flex items-center justify-center border border-ivory/80 bg-obsidian/85 px-2 py-1 min-w-3 min-h-3 transition-[padding,border-color] duration-150 data-[mode=DEFAULT]:p-0 data-[mode=DEFAULT]:w-2.5 data-[mode=DEFAULT]:h-2.5 data-[mode=DEFAULT]:bg-crimson data-[mode=DEFAULT]:border-crimson"
    >
      <span
        ref={labelRef}
        className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory leading-none"
      />
    </div>
  )
}

export default CustomCursor
