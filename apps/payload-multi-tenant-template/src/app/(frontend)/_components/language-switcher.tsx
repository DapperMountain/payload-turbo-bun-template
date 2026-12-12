'use client'

import { useRouter } from 'next/navigation'
import type { LanguageOptions } from 'payload'
import { useTransition } from 'react'
import { XStack } from 'tamagui'

import { Text } from '@dappermountain/ui/universal/text'

import { useAppTranslation } from '@/utils/i18n.client'

export type LanguageSwitcherProps = {
  language: string
  languageOptions: LanguageOptions
  switchLanguage: (lang: string) => Promise<void>
}

/**
 * Payload frontend language control — sets the `payload-lng` cookie and refreshes RSC content.
 */
export function LanguageSwitcher(props: LanguageSwitcherProps) {
  const { language, languageOptions, switchLanguage } = props
  const { t } = useAppTranslation()
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  if (languageOptions.length < 2) {
    return null
  }

  return (
    <XStack
      justifyContent="flex-end"
      padding="$4"
      pointerEvents="box-none"
      position="absolute"
      right={0}
      top={0}
      width="100%"
      zIndex={20}
    >
      <XStack
        alignItems="center"
        backgroundColor="$background"
        borderColor="$border"
        borderRadius={8}
        borderWidth={1}
        gap="$2"
        opacity={0.9}
        paddingHorizontal="$3"
        paddingVertical="$2"
        pointerEvents="auto"
      >
        <Text variant="muted">{t('custom:frontend:chooseLanguage')}</Text>
        <select
          aria-label={t('custom:frontend:chooseLanguage')}
          disabled={pending}
          onChange={(event) => {
            const next = event.target.value
            if (next === language) return
            startTransition(async () => {
              await switchLanguage(next)
              router.refresh()
            })
          }}
          style={{ background: 'transparent', border: 'none', fontSize: 14 }}
          value={language}
        >
          {languageOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </XStack>
    </XStack>
  )
}
