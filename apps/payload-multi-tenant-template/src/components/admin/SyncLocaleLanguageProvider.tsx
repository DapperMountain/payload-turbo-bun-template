'use client'

import {
  useConfig,
  useLocale,
  useRouter,
  useRouteTransition,
  useTranslation,
} from '@payloadcms/ui'
import { useEffect, type ReactNode } from 'react'

function urlWithLocale(code: string): string {
  const params = new URLSearchParams(window.location.search)
  params.set('locale', code)
  const search = params.toString()
  return `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`
}

/**
 * Module-level state survives `router.push` remounts (React refs reset).
 * - `lastSeenLanguage`: last Admin UI language we observed
 * - `pendingLocalePush`: content locale we already requested
 */
let lastSeenLanguage: string | null = null
let pendingLocalePush: string | null = null

/**
 * When Account language changes, roll CMS `?locale=` to match.
 *
 * Does **not** navigate on first paint — a mount-time `router.push` remounts the
 * document form and Lexical rich text throws ("Unable to find an active editor state").
 * Header Localizer stays hidden; Account → Settings is the language control.
 */
export function SyncLocaleLanguageProvider({ children }: { children: ReactNode }) {
  const {
    config: { localization },
  } = useConfig()
  const locale = useLocale()
  const { i18n } = useTranslation()
  const router = useRouter()
  const { startRouteTransition } = useRouteTransition()

  const localizationConfig = localization === false ? null : localization
  const contentLocale = locale?.code
  const languageBase = i18n.language?.split('-')[0]?.toLowerCase() ?? ''
  const language = languageBase || localizationConfig?.defaultLocale || 'en'

  useEffect(() => {
    if (!localizationConfig || !contentLocale) return

    const contentCodes = new Set(
      localizationConfig.locales.map((entry) => (typeof entry === 'string' ? entry : entry.code)),
    )
    if (!contentCodes.has(language)) return

    if (language === contentLocale) {
      pendingLocalePush = null
    }

    if (lastSeenLanguage === null) {
      lastSeenLanguage = language
      return
    }

    if (lastSeenLanguage === language) return

    lastSeenLanguage = language

    if (language === contentLocale) return
    if (pendingLocalePush === language) return

    pendingLocalePush = language
    startRouteTransition(() => {
      router.push(urlWithLocale(language))
    })
  }, [contentLocale, language, localizationConfig, router, startRouteTransition])

  return children
}
