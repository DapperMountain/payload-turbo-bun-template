/**
 * Raw palettes, deliberately free of any Tamagui import.
 *
 * `tamagui.config.ts` calls `createTamagui`, which reaches `createContext` at module
 * scope — importing it from a Server Component throws. Server code that needs a colour
 * before Tamagui mounts (the document background, chiefly) imports this instead.
 *
 * React Native cannot parse `oklch()`, so these are hex/rgba.
 */
export const light = {
  accent: '#ececee',
  accentForeground: '#171717',
  /** Page chrome — slightly gray so white cards read with depth. */
  background: '#f4f4f5',
  border: '#c4c4c8',
  card: '#ffffff',
  cardForeground: '#0a0a0a',
  destructive: '#e7000b',
  destructiveForeground: '#ffffff',
  foreground: '#0a0a0a',
  input: '#e4e4e7',
  muted: '#ececee',
  mutedForeground: '#71717a',
  popover: '#ffffff',
  popoverForeground: '#0a0a0a',
  primary: '#171717',
  primaryForeground: '#fafafa',
  ring: '#a1a1aa',
  secondary: '#ececee',
  secondaryForeground: '#171717',
  surface: '#ececee',
} as const

export const dark = {
  accent: '#262626',
  accentForeground: '#fafafa',
  background: '#0a0a0a',
  border: 'rgba(255,255,255,0.1)',
  card: '#171717',
  cardForeground: '#fafafa',
  destructive: '#ff6467',
  destructiveForeground: '#171717',
  foreground: '#fafafa',
  input: 'rgba(255,255,255,0.15)',
  muted: '#262626',
  mutedForeground: '#a1a1a1',
  popover: '#171717',
  popoverForeground: '#fafafa',
  primary: '#e5e5e5',
  primaryForeground: '#171717',
  ring: '#737373',
  secondary: '#262626',
  secondaryForeground: '#fafafa',
  surface: 'rgba(255,255,255,0.08)',
} as const

export const themeColors = { dark, light } as const

export type ColorScheme = keyof typeof themeColors

/** `--radius: 0.625rem` (10px) and its derived steps. */
export const radius = { lg: 10, md: 8, sm: 6, xl: 14 } as const
