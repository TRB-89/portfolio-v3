import gsap from 'gsap'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { PROJECTS } from '../../data/projects'
import { useActiveTheme } from '../../lib/themeContext'
import Magnetic from '../motion/MagneticButton'
import FullScreenMenu from './FullScreenMenu'

interface NavbarProps {
  isTransparent?: boolean
  isThemed?: boolean
}

export function Navbar({ isTransparent = false, isThemed = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuTriggerRef = useRef<HTMLButtonElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const pillRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const { activeTheme } = useActiveTheme()

  const projectCount = PROJECTS.length.toString().padStart(2, '0')

  const isProjectsView = pathname === '/' && searchParams.get('view') === 'projects'
  const activePillIndex =
    pathname === '/about'
      ? 2
      : isProjectsView || pathname.startsWith('/project') || pathname === '/archive'
        ? 1
        : pathname === '/'
          ? 0
          : -1

  const handleClose = useCallback(() => {
    setMenuOpen(false)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Smooth GSAP active-pill transition
  useEffect(() => {
    const indicator = indicatorRef.current
    const target = activePillIndex >= 0 ? pillRefs.current[activePillIndex] : null
    if (!indicator || !target) {
      if (indicator) gsap.set(indicator, { opacity: 0 })
      return
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const left = target.offsetLeft
    const width = target.offsetWidth

    if (prefersReducedMotion) {
      gsap.set(indicator, { x: left, width, opacity: 1 })
    } else {
      gsap.to(indicator, {
        x: left,
        width,
        opacity: 1,
        duration: 0.32,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }
  }, [activePillIndex, pathname])

  const useThemeColors = isTransparent || isThemed
  const fgColor = useThemeColors ? activeTheme.foreground : '#F2EEE7'
  const mutedColor = useThemeColors ? activeTheme.muted : '#B7B9BD'
  const pillBg = useThemeColors
    ? activeTheme.mode === 'light'
      ? 'rgba(25, 24, 23, 0.08)'
      : 'rgba(242, 238, 231, 0.1)'
    : 'rgba(242, 238, 231, 0.08)'
  const pillBorder = useThemeColors ? activeTheme.border : 'rgba(183, 185, 189, 0.2)'
  const activePillBg = useThemeColors ? activeTheme.foreground : '#F2EEE7'
  const activePillText = useThemeColors
    ? activeTheme.mode === 'light'
      ? '#F7F7F5'
      : '#090909'
    : '#090909'

  const pills = [
    { label: 'HOME', to: '/?view=home' },
    { label: 'PROJECTS', to: '/?view=projects' },
    { label: 'ABOUT', to: '/about' },
  ] as const

  return (
    <>
      <header
        style={{
          color: fgColor,
          backgroundColor: isTransparent
            ? 'transparent'
            : isThemed
              ? activeTheme.background
              : undefined,
          borderColor: isTransparent
            ? undefined
            : isThemed
              ? activeTheme.border
              : undefined,
        }}
        className={[
          'w-full z-40 transition-colors duration-300',
          isTransparent
            ? 'fixed top-0 left-0 right-0 bg-transparent'
            : isThemed
              ? 'sticky top-0 border-b'
              : 'sticky top-0 bg-obsidian border-b border-[var(--border-hairline)]',
        ].join(' ')}
      >
        <div className="editorial-container h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/"
              aria-label="TRB Home"
              className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-[0.24em] transition-opacity hover:opacity-75"
            >
              TRB
            </Link>
            <Link
              to="/archive"
              style={{ color: mutedColor }}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:opacity-100 transition-opacity py-1"
            >
              <span>INDEX</span>
              <span>({projectCount})</span>
            </Link>
          </div>

          {/* Compact Pill Navigation: HOME | PROJECTS | ABOUT */}
          <nav
            aria-label="Primary"
            style={{
              backgroundColor: pillBg,
              borderColor: pillBorder,
            }}
            className="relative flex items-center p-1 border !rounded-full backdrop-blur-none"
          >
            <span
              ref={indicatorRef}
              aria-hidden="true"
              style={{ backgroundColor: activePillBg }}
              className="absolute top-1 bottom-1 left-0 !rounded-full opacity-0 pointer-events-none"
            />
            {pills.map((pill, idx) => {
              const isActive = idx === activePillIndex
              return (
                <Link
                  key={pill.label}
                  ref={(el) => {
                    pillRefs.current[idx] = el
                  }}
                  to={pill.to}
                  style={{
                    color: isActive ? activePillText : fgColor,
                  }}
                  className="relative z-10 px-2.5 sm:px-4 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] !rounded-full transition-colors whitespace-nowrap"
                >
                  {pill.label}
                </Link>
              )
            })}
          </nav>

          <div className="shrink-0">
            <Magnetic>
              <button
                ref={menuTriggerRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-expanded={menuOpen}
                aria-controls="editorial-fullscreen-menu"
                aria-label="MENU — open navigation"
                className="inline-flex items-center gap-2 sm:gap-3 font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] hover:opacity-75 transition-opacity py-2 cursor-pointer"
              >
                <span className="hidden xs:inline sm:inline">MENU</span>
                <span
                  aria-hidden="true"
                  className="flex flex-col justify-center gap-1.5 w-5"
                >
                  <span className="block w-full h-px bg-current" />
                  <span className="block w-full h-px bg-current" />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      <FullScreenMenu
        isOpen={menuOpen}
        onClose={handleClose}
        returnFocusRef={menuTriggerRef}
      />
    </>
  )
}

export default Navbar
