import { styled, YStack } from 'tamagui'

import { Text } from './text'

/**
 * Universal card. Same composition API as the previous shadcn card
 * (`Card` / `CardHeader` / `CardTitle` / `CardDescription` / `CardContent`).
 */
export const Card = styled(YStack, {
  backgroundColor: '$card',
  borderColor: '$border',
  borderRadius: 12,
  borderWidth: 1,
  name: 'Card',
  overflow: 'hidden',
  padding: 24,
  width: '100%',
})

export const CardHeader = styled(YStack, {
  gap: 6,
  name: 'CardHeader',
  paddingBottom: 16,
})

export const CardTitle = styled(Text, {
  color: '$cardForeground',
  fontSize: 20,
  fontWeight: '600',
  name: 'CardTitle',
})

export const CardDescription = styled(Text, {
  color: '$mutedForeground',
  fontSize: 14,
  name: 'CardDescription',
})

export const CardContent = styled(YStack, {
  gap: 16,
  name: 'CardContent',
})

export const CardFooter = styled(YStack, {
  name: 'CardFooter',
  paddingTop: 16,
})
