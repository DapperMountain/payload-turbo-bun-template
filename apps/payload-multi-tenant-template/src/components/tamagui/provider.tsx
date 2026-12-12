'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { themeColors } from '@dappermountain/ui/universal/colors'
import tamaguiConfig from '@dappermountain/ui/universal/config'
import { useServerInsertedHTML } from 'next/navigation'
import { StyleSheet } from 'react-native'
import { TamaguiProvider, Theme } from 'tamagui'

/** The slice of react-native-web's `StyleSheet` used to flush styles during SSR. */
type RNWStyleSheet = { getSheet(): { id: string; textContent: string } }

export type ColorScheme = 'dark' | 'light'

export type TamaguiRootProviderProps = {
  children: ReactNode
  /**
   * True when nothing has been chosen explicitly. Only then does the OS preference get a vote.
   */
  followSystem?: boolean
  /** Resolved on the server so the first paint already matches. */
  theme: ColorScheme
}

function readDocumentScheme(): ColorScheme | null {
  if (typeof document === 'undefined') return null
  const attr = document.documentElement.getAttribute('data-theme')
  return attr === 'dark' || attr === 'light' ? attr : null
}

function applyDocumentScheme(next: ColorScheme) {
  const root = document.documentElement
  root.setAttribute('data-theme', next)
  root.style.backgroundColor = themeColors[next].background
  root.style.colorScheme = next
  root.classList.remove('t_dark', 't_light')
  root.classList.add(`t_${next}`)
  document.body.style.backgroundColor = themeColors[next].background
}

/**
 * Supplies Tamagui context and flushes its styles into the SSR payload.
 *
 * The first flush emits `getCSS()` and later ones `getNewCSS()`. This is not an
 * optimisation: `getNewCSS()` returns only rules added since it was last read, and the
 * base flex rule is generally already consumed by the time the callback runs.
 *
 * `disableInjectCSS` stops Tamagui from writing the same CSS into `document.head` again
 * on the client.
 */
export function TamaguiRootProvider({
  children,
  followSystem = false,
  theme,
}: TamaguiRootProviderProps) {
  const hasFlushedBaseCSS = useRef(false)
  const [activeTheme, setActiveTheme] = useState<ColorScheme>(
    () => readDocumentScheme() ?? theme,
  )
  const [appliedThemeProp, setAppliedThemeProp] = useState(theme)
  const [appliedFollowSystem, setAppliedFollowSystem] = useState(followSystem)

  if (!followSystem && (theme !== appliedThemeProp || followSystem !== appliedFollowSystem)) {
    setAppliedThemeProp(theme)
    setAppliedFollowSystem(followSystem)
    setActiveTheme(theme)
  } else if (followSystem !== appliedFollowSystem) {
    setAppliedFollowSystem(followSystem)
  }

  useEffect(() => {
    const root = document.documentElement
    const sync = () => {
      const next = readDocumentScheme()
      if (next) setActiveTheme(next)
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributeFilter: ['data-theme'], attributes: true })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!followSystem || typeof window.matchMedia !== 'function') return

    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = (matches: boolean) => {
      const next: ColorScheme = matches ? 'dark' : 'light'
      setActiveTheme(next)
      applyDocumentScheme(next)
    }

    apply(query.matches)
    const onChange = (event: MediaQueryListEvent) => apply(event.matches)

    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [followSystem])

  useServerInsertedHTML(() => {
    const rnwStyle = (StyleSheet as unknown as RNWStyleSheet).getSheet()
    const css = hasFlushedBaseCSS.current ? tamaguiConfig.getNewCSS() : tamaguiConfig.getCSS()

    hasFlushedBaseCSS.current = true

    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: rnwStyle.textContent }} id={rnwStyle.id} />
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </>
    )
  })

  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme={activeTheme} disableInjectCSS>
      <Theme name={activeTheme}>{children}</Theme>
    </TamaguiProvider>
  )
}
