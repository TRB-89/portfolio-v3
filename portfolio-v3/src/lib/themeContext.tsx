import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { PERSONAL_THEME, type PortfolioTheme } from '../data/themes'

export interface TransitionRect {
  readonly left: number
  readonly top: number
  readonly width: number
  readonly height: number
}

export interface ProjectTransitionPayload {
  readonly projectId: string
  readonly src: string
  readonly background: string
  readonly rect: TransitionRect
  readonly mode: 'expand' | 'collapse'
}

interface ActiveThemeContextValue {
  activeTheme: PortfolioTheme
  setActiveTheme: (theme: PortfolioTheme) => void
  setPendingTransition: (payload: ProjectTransitionPayload | null) => void
  consumePendingTransition: (
    projectId: string,
    mode: 'expand' | 'collapse',
  ) => ProjectTransitionPayload | null
  hasPendingTransition: () => boolean
}

const ActiveThemeContext = createContext<ActiveThemeContextValue>({
  activeTheme: PERSONAL_THEME,
  setActiveTheme: () => undefined,
  setPendingTransition: () => undefined,
  consumePendingTransition: () => null,
  hasPendingTransition: () => false,
})

export function ActiveThemeProvider({ children }: { children: ReactNode }) {
  const [activeTheme, setActiveTheme] = useState<PortfolioTheme>(PERSONAL_THEME)
  const transitionRef = useRef<ProjectTransitionPayload | null>(null)

  const setPendingTransition = useCallback((payload: ProjectTransitionPayload | null) => {
    transitionRef.current = payload
  }, [])

  const consumePendingTransition = useCallback(
    (projectId: string, mode: 'expand' | 'collapse') => {
      const current = transitionRef.current
      if (!current || current.projectId !== projectId || current.mode !== mode) {
        return null
      }
      transitionRef.current = null
      return current
    },
    [],
  )

  const hasPendingTransition = useCallback(() => transitionRef.current !== null, [])

  return (
    <ActiveThemeContext.Provider
      value={{
        activeTheme,
        setActiveTheme,
        setPendingTransition,
        consumePendingTransition,
        hasPendingTransition,
      }}
    >
      {children}
    </ActiveThemeContext.Provider>
  )
}

export function useActiveTheme() {
  return useContext(ActiveThemeContext)
}
