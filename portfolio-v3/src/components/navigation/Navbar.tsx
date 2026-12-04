import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PROJECTS } from '../../data/projects'
import Magnetic from '../motion/MagneticButton'
import FullScreenMenu from './FullScreenMenu'

interface NavbarProps {
  isTransparent?: boolean
}

export function Navbar({ isTransparent = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuTriggerRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  const projectCount = PROJECTS.length.toString().padStart(2, '0')

  const handleClose = useCallback(() => {
    setMenuOpen(false)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={[
          'w-full z-40 transition-colors',
          isTransparent
            ? 'fixed top-0 left-0 right-0 bg-transparent'
            : 'sticky top-0 bg-obsidian border-b border-[var(--border-hairline)]',
        ].join(' ')}
      >
        <div className="editorial-container h-16 grid grid-cols-3 items-center">
          <div className="justify-self-start">
            <Link
              to="/archive"
              className={[
                'inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] transition-colors py-2',
                isTransparent
                  ? 'text-[var(--color-text)] hover:text-[var(--color-surface)]'
                  : 'text-chrome hover:text-ivory',
              ].join(' ')}
            >
              <span>INDEX</span>
              <span className={isTransparent ? 'text-[var(--color-text-muted)]' : 'text-crimson'}>
                ({projectCount})
              </span>
            </Link>
          </div>

          <div className="justify-self-center">
            <Link
              to="/"
              aria-label="TRB Home"
              className={[
                'font-display text-2xl md:text-[26px] font-semibold uppercase tracking-[0.26em] transition-colors',
                isTransparent
                  ? 'text-[var(--color-text)] hover:text-[var(--color-surface)]'
                  : 'text-ivory hover:text-crimson',
              ].join(' ')}
            >
              TRB
            </Link>
          </div>

          <div className="justify-self-end">
            <Magnetic>
              <button
                ref={menuTriggerRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-expanded={menuOpen}
                aria-controls="editorial-fullscreen-menu"
                aria-label="MENU — open navigation"
                className={[
                  'inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors py-2 cursor-pointer',
                  isTransparent
                    ? 'text-[var(--color-text)] hover:text-[var(--color-surface)]'
                    : 'text-ivory hover:text-crimson',
                ].join(' ')}
              >
                <span>MENU</span>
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
