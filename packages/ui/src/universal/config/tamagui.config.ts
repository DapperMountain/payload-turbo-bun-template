import { defaultConfig } from '@tamagui/config/v4'
import { createTamagui } from 'tamagui'

import { dark, light } from './colors'

/**
 * Universal design tokens — the single source of truth for web (and future native).
 *
 * The palettes live in `./colors`, which imports nothing from Tamagui so that Server
 * Components can read a colour without evaluating this module.
 */
export { dark, light, radius, themeColors } from './colors'
export type { ColorScheme } from './colors'

/**
 * Do not set `settings.disableSSR` here. It wraps the tree in `ClientOnly`, which would
 * silently kill server rendering for Next pages that share this config. Use
 * `<ClientOnly>` per component instead for genuinely browser-only UI.
 */
export const tamaguiConfig = createTamagui({
  ...defaultConfig,
  settings: {
    ...defaultConfig.settings,
    /**
     * `@tamagui/config/v4` restricts style props to shorthands (`bg`, `ai`, `jc`).
     * Longhands stay enabled so components can use familiar React Native / CSS names.
     */
    onlyAllowShorthands: false,
  },
  themes: {
    ...defaultConfig.themes,
    dark: {
      ...defaultConfig.themes.dark,
      ...dark,
      borderColor: dark.border,
      color: dark.cardForeground,
      placeholderColor: dark.mutedForeground,
    },
    light: {
      ...defaultConfig.themes.light,
      ...light,
      borderColor: light.border,
      color: light.cardForeground,
      placeholderColor: light.mutedForeground,
    },
  },
})

export default tamaguiConfig

export type Conf = typeof tamaguiConfig

declare module 'tamagui' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface TamaguiCustomConfig extends Conf {}
}
