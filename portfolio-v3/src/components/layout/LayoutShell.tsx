import { Link, Outlet, useLocation } from 'react-router-dom'
import { PROFILE } from '../../data/profile'
import { ActiveThemeProvider, useActiveTheme } from '../../lib/themeContext'
import CustomCursor from '../motion/CustomCursor'
import Preloader from '../motion/Preloader'
import RouteTransition from '../motion/RouteTransition'
import Navbar from '../navigation/Navbar'
import { useCallback, useState } from 'react'

function LayoutFrame({
  isHome,
  isProjectRoute,
  preloading,
  handlePreloadComplete,
}: {
  isHome: boolean
  isProjectRoute: boolean
  preloading: boolean
  handlePreloadComplete: () => void
}) {
  const { activeTheme } = useActiveTheme()

  return (
    <div
      style={
        isProjectRoute
          ? { backgroundColor: activeTheme.background, color: activeTheme.foreground }
          : undefined
      }
      className="min-h-screen bg-obsidian text-ivory flex flex-col overflow-x-clip transition-colors duration-500"
    >
      <Preloader onComplete={handlePreloadComplete} />
      <CustomCursor disabled={preloading} />

      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-[80] opacity-[0.018]"
      />

      <Navbar isTransparent={isHome} isThemed={isProjectRoute} />

      <RouteTransition>
        <Outlet />
      </RouteTransition>

      {!isHome ? (
        <footer
          style={
            isProjectRoute
              ? {
                  backgroundColor: activeTheme.background,
                  borderColor: activeTheme.border,
                }
              : undefined
          }
          className="border-t border-[var(--border-hairline)] bg-obsidian transition-colors duration-500"
        >
          <div
            style={isProjectRoute ? { color: activeTheme.muted } : undefined}
            className="editorial-container py-5 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-chrome"
          >
            <span>TRB — Engineering the Unconventional.</span>
            <div className="flex flex-wrap items-center gap-6">
              <Link to="/archive" className="hover:opacity-100 transition-opacity">
                Index
              </Link>
              <Link to="/about" className="hover:opacity-100 transition-opacity">
                About
              </Link>
              <Link to="/contact" className="hover:opacity-100 transition-opacity">
                Contact
              </Link>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:opacity-100 transition-opacity"
              >
                GitHub
              </a>
              <span style={{ color: isProjectRoute ? activeTheme.accent : undefined }} className={isProjectRoute ? '' : 'text-crimson'}>
                VOL.03
              </span>
            </div>
          </div>
        </footer>
      ) : null}
    </div>
  )
}

export function LayoutShell() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const isProjectRoute = pathname.startsWith('/project')
  const [preloading, setPreloading] = useState(true)

  const handlePreloadComplete = useCallback(() => {
    setPreloading(false)
  }, [])

  return (
    <ActiveThemeProvider>
      <LayoutFrame
        isHome={isHome}
        isProjectRoute={isProjectRoute}
        preloading={preloading}
        handlePreloadComplete={handlePreloadComplete}
      />
    </ActiveThemeProvider>
  )
}

export default LayoutShell
