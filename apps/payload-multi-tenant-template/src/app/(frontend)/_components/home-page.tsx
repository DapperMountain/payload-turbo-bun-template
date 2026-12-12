'use client'

import Image from 'next/image'
import { Anchor, XStack, YStack } from 'tamagui'

import { ButtonFrame, ButtonText } from '@dappermountain/ui/universal/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@dappermountain/ui/universal/card'
import { Separator } from '@dappermountain/ui/universal/separator'
import { Text } from '@dappermountain/ui/universal/text'

import { useAppTranslation } from '@/utils/i18n.client'

export type HomePageProps = {
  adminHref: string
  userEmail: string | null
}

export function HomePage(props: HomePageProps) {
  const { adminHref, userEmail } = props
  const { t } = useAppTranslation()

  return (
    <YStack
      alignItems="center"
      backgroundColor="$background"
      flex={1}
      justifyContent="center"
      minHeight="100%"
      padding="$6"
    >
      <YStack maxWidth={420} width="100%">
        <Card>
          <CardHeader alignItems="center">
            <YStack
              alignItems="center"
              backgroundColor="$muted"
              borderColor="$border"
              borderRadius={16}
              borderWidth={1}
              height={64}
              justifyContent="center"
              marginBottom="$3"
              padding="$3"
              width={64}
            >
              <Image
                alt={t('custom:frontend:logoAlt')}
                height={40}
                src="https://raw.githubusercontent.com/payloadcms/payload/main/packages/ui/src/assets/payload-favicon.svg"
                width={40}
              />
            </YStack>
            <Text letterSpacing={2} textTransform="uppercase" variant="muted">
              {t('custom:frontend:appName')}
            </Text>
            <CardTitle textAlign="center">
              {userEmail ? t('custom:frontend:welcomeBack') : t('custom:frontend:welcome')}
            </CardTitle>
            {userEmail ? (
              <CardDescription textAlign="center">
                {t('custom:frontend:signedInPrefix')}
                <Text color="$foreground" fontWeight="500">
                  {userEmail}
                </Text>
              </CardDescription>
            ) : (
              <CardDescription textAlign="center">{t('custom:frontend:signedOutBlurb')}</CardDescription>
            )}
          </CardHeader>

          <CardContent>
            <Separator />
          </CardContent>

          <CardFooter>
            <XStack flexWrap="wrap" gap="$3" justifyContent="center" width="100%">
              <Anchor href={adminHref} rel="noopener noreferrer" target="_blank" textDecorationLine="none">
                <ButtonFrame size="lg" variant="default">
                  <ButtonText variant="default">{t('custom:frontend:openAdmin')}</ButtonText>
                </ButtonFrame>
              </Anchor>
              <Anchor
                href="https://payloadcms.com/docs"
                rel="noopener noreferrer"
                target="_blank"
                textDecorationLine="none"
              >
                <ButtonFrame size="lg" variant="outline">
                  <ButtonText variant="outline">{t('custom:frontend:documentation')}</ButtonText>
                </ButtonFrame>
              </Anchor>
            </XStack>
          </CardFooter>
        </Card>

        <Text marginTop="$4" textAlign="center" variant="muted">
          {t('custom:frontend:tagline')}
        </Text>
      </YStack>
    </YStack>
  )
}
