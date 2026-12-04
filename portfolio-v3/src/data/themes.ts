export type ThemeAppearance = 'light' | 'dark'

export interface PortfolioTheme {
  readonly id: string
  readonly background: string
  readonly surface: string
  readonly accent: string
  readonly foreground: string
  readonly muted: string
  readonly border: string
  readonly ambient: string
  readonly reflection: string
  readonly mode: ThemeAppearance
}

export const PERSONAL_THEME: PortfolioTheme = {
  id: 'tarun-r',
  background: '#A33B30',
  surface: '#84312B',
  accent: '#F2EEE7',
  foreground: '#F2EEE7',
  muted: 'rgba(242, 238, 231, 0.9)',
  border: 'rgba(242, 238, 231, 0.26)',
  ambient: 'rgba(242, 238, 231, 0.14)',
  reflection: 'rgba(132, 49, 43, 0.35)',
  mode: 'dark',
}

export const PROJECT_THEMES: Record<string, PortfolioTheme> = {
  vortex: {
    id: 'vortex',
    background: '#070B14',
    surface: '#0D1526',
    accent: '#1764FF',
    foreground: '#F2EEE7',
    muted: 'rgba(242, 238, 231, 0.8)',
    border: 'rgba(242, 238, 231, 0.22)',
    ambient: 'rgba(23, 100, 255, 0.22)',
    reflection: 'rgba(23, 100, 255, 0.24)',
    mode: 'dark',
  },
  pxt: {
    id: 'pxt',
    background: '#101010',
    surface: '#1A1A1A',
    accent: '#D52432',
    foreground: '#F2EEE7',
    muted: 'rgba(242, 238, 231, 0.8)',
    border: 'rgba(242, 238, 231, 0.22)',
    ambient: 'rgba(213, 36, 50, 0.2)',
    reflection: 'rgba(213, 36, 50, 0.24)',
    mode: 'dark',
  },
  parallax: {
    id: 'parallax',
    background: '#102D40',
    surface: '#163C54',
    accent: '#638D57',
    foreground: '#F2EEE7',
    muted: 'rgba(242, 238, 231, 0.84)',
    border: 'rgba(242, 238, 231, 0.24)',
    ambient: 'rgba(99, 141, 87, 0.22)',
    reflection: 'rgba(99, 141, 87, 0.24)',
    mode: 'dark',
  },
  aura: {
    id: 'aura',
    background: '#D7C0A8',
    surface: '#F5E8D8',
    accent: '#6B543E',
    foreground: '#191817',
    muted: 'rgba(25, 24, 23, 0.78)',
    border: 'rgba(25, 24, 23, 0.2)',
    ambient: 'rgba(245, 232, 216, 0.5)',
    reflection: 'rgba(107, 84, 62, 0.16)',
    mode: 'light',
  },
  cpix: {
    id: 'cpix',
    background: '#08130D',
    surface: '#0F2117',
    accent: '#38CE61',
    foreground: '#F2EEE7',
    muted: 'rgba(242, 238, 231, 0.82)',
    border: 'rgba(242, 238, 231, 0.22)',
    ambient: 'rgba(56, 206, 97, 0.2)',
    reflection: 'rgba(56, 206, 97, 0.22)',
    mode: 'dark',
  },
  'one-planet': {
    id: 'one-planet',
    background: '#F7F7F5',
    surface: '#EAEAE6',
    accent: '#1F6E43',
    foreground: '#191817',
    muted: 'rgba(25, 24, 23, 0.76)',
    border: 'rgba(25, 24, 23, 0.18)',
    ambient: 'rgba(31, 110, 67, 0.14)',
    reflection: 'rgba(25, 24, 23, 0.12)',
    mode: 'light',
  },
  medremind: {
    id: 'medremind',
    background: '#06223E',
    surface: '#0B3054',
    accent: '#1CD9EF',
    foreground: '#F2EEE7',
    muted: 'rgba(242, 238, 231, 0.84)',
    border: 'rgba(242, 238, 231, 0.24)',
    ambient: 'rgba(28, 217, 239, 0.22)',
    reflection: 'rgba(28, 217, 239, 0.24)',
    mode: 'dark',
  },
}

export const ALL_THEMES: readonly PortfolioTheme[] = [
  PERSONAL_THEME,
  ...Object.values(PROJECT_THEMES),
]

export function getThemeById(id: string | undefined): PortfolioTheme {
  if (!id || id === PERSONAL_THEME.id) return PERSONAL_THEME
  return PROJECT_THEMES[id] ?? PERSONAL_THEME
}
