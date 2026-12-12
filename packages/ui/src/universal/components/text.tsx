import { styled, Text as TamaguiText } from 'tamagui'

/**
 * Universal text. Renders a `<span>`-backed element on web and RN `Text` on native.
 */
export const Text = styled(TamaguiText, {
  color: '$foreground',
  fontSize: 16,
  name: 'Text',

  variants: {
    variant: {
      error: { color: '$destructive', fontSize: 14 },
      heading: { fontSize: 24, fontWeight: '700' },
      muted: { color: '$mutedForeground', fontSize: 14 },
      subtitle: { color: '$mutedForeground', fontSize: 14 },
    },
  } as const,
})

export type TextProps = React.ComponentProps<typeof Text>
