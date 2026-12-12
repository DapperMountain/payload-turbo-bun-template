import type { I18nClient, AcceptedLanguages } from '@payloadcms/translations'
import type { LanguageOptions } from 'payload'
import type { ReactNode } from 'react'

import { themeColors } from '@dappermountain/ui/universal/colors'
import config from '@payload-config'
import { TamaguiRootProvider } from '@/components/tamagui/provider'
import { getRequestI18n } from '@/utils/i18n.server'

import { FrontendProviders } from './_components/providers'
import { switchLanguageServerAction } from './actions/switch-language'
import './globals.css'

export default async function Layout(props: { children: ReactNode }) {
  const { children } = props
  const cfg = await config
  const i18n = await getRequestI18n()

  const languageOptions: LanguageOptions =
    cfg.localization === false
      ? []
      : cfg.localization.locales.map((locale) => {
          const label =
            typeof locale.label === 'string'
              ? locale.label
              : (locale.label[locale.code] ??
                locale.label.en ??
                Object.values(locale.label)[0] ??
                locale.code)
          return { label, value: locale.code as AcceptedLanguages }
        })

  const background = themeColors.light.background

  return (
    <html lang={i18n.language} suppressHydrationWarning>
      <body style={{ backgroundColor: background, margin: 0, minHeight: '100%' }}>
        <TamaguiRootProvider followSystem theme="light">
          <FrontendProviders
            dateFNSKey={i18n.dateFNSKey as I18nClient['dateFNSKey']}
            fallbackLang={cfg.i18n.fallbackLanguage as AcceptedLanguages}
            language={i18n.language}
            languageOptions={languageOptions}
            switchLanguageServerAction={switchLanguageServerAction}
            translations={i18n.translations as I18nClient['translations']}
          >
            {children}
          </FrontendProviders>
        </TamaguiRootProvider>
      </body>
    </html>
  )
}
