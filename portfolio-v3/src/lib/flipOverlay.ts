import gsap from 'gsap'
import type { TransitionRect } from './themeContext'

export function runFlipOverlay(options: {
  fromRect: TransitionRect
  toElement: HTMLElement
  src: string
  background: string
  duration?: number
  onComplete?: () => void
}): () => void {
  const { fromRect, toElement, src, background, duration = 0.48, onComplete } = options
  const toRect = toElement.getBoundingClientRect()

  if (toRect.width < 10 || toRect.height < 10) {
    onComplete?.()
    return () => undefined
  }

  const overlay = document.createElement('div')
  overlay.setAttribute('aria-hidden', 'true')
  overlay.style.position = 'fixed'
  overlay.style.left = `${fromRect.left}px`
  overlay.style.top = `${fromRect.top}px`
  overlay.style.width = `${fromRect.width}px`
  overlay.style.height = `${fromRect.height}px`
  overlay.style.backgroundColor = background
  overlay.style.zIndex = '65'
  overlay.style.pointerEvents = 'none'
  overlay.style.overflow = 'hidden'

  if (src) {
    const img = document.createElement('img')
    img.src = src
    img.alt = ''
    img.style.width = '100%'
    img.style.height = '100%'
    img.style.objectFit = 'contain'
    img.style.display = 'block'
    overlay.appendChild(img)
  }

  document.body.appendChild(overlay)

  let cleaned = false
  const cleanup = () => {
    if (cleaned) return
    cleaned = true
    gsap.killTweensOf(overlay)
    if (overlay.parentNode) {
      overlay.parentNode.removeChild(overlay)
    }
  }

  const tl = gsap.timeline({
    onComplete: () => {
      cleanup()
      onComplete?.()
    },
  })

  tl.to(overlay, {
    left: toRect.left,
    top: toRect.top,
    width: toRect.width,
    height: toRect.height,
    duration,
    ease: 'power3.inOut',
  }).to(overlay, {
    opacity: 0,
    duration: 0.14,
    ease: 'power2.out',
  })

  return () => {
    tl.kill()
    cleanup()
  }
}
