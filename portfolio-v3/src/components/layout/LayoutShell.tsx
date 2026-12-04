import { useCallback, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { PROFILE } from '../../data/profile'
import CustomCursor from '../motion/CustomCursor'
import Preloader from '../motion/Preloader'
import RouteTransition from '../motion/RouteTransition'
import Navbar from '../navigation/Navbar'

export function LayoutShell() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [preloading, setPreloading] = useState(true)

  const handlePreloadComplete = useCallback(() => {
    setPreloading(false)
  }, [])

  return (
    <div className="min-h-screen bg-obsidian text-ivory flex flex-col overflow-x-clip">
      <Preloader onComplete={handlePreloadComplete} />
      <CustomCursor disabled={preloading} />

      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-[80] opacity-[0.018]"
      />

      <Navbar isTransparent={isHome} />

      <RouteTransition>
        <Outlet />
      </RouteTransition>

      {!isHome ? (
        <footer className="border-t border-[var(--border-hairline)] bg-obsidian">
          <div className="editorial-container py-5 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-chrome">
            <span>TRB — Engineering the Unconventional.</span>
            <div className="flex flex-wrap items-center gap-6">
              <Link to="/archive" className="hover:text-ivory transition-colors">
                Index
              </Link>
              <Link to="/about" className="hover:text-ivory transition-colors">
                About
              </Link>
              <Link to="/contact" className="hover:text-ivory transition-colors">
                Contact
              </Link>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-ivory transition-colors"
              >
                GitHub
              </a>
              <span className="text-crimson">VOL.03</span>
            </div>
          </div>
        </footer>
      ) : null}
    </div>
  )
}

export default LayoutShell
