import { styled, XStack } from 'tamagui'

import { Text } from './text'

/**
 * Built on `XStack` rather than Tamagui's `Button` so shadcn-style `size` / `variant`
 * props do not collide with Tamagui's size token scale.
 */
export const ButtonFrame = styled(XStack, {
  alignItems: 'center',
  borderRadius: 8,
  cursor: 'pointer',
  justifyContent: 'center',
  name: 'Button',

  variants: {
    disabled: {
      true: { cursor: 'default', opacity: 0.5 },
    },
    size: {
      default: { height: 40, paddingHorizontal: 16 },
      lg: { height: 44, paddingHorizontal: 32 },
      sm: { height: 36, paddingHorizontal: 12 },
    },
    variant: {
      default: {
        backgroundColor: '$primary',
        hoverStyle: { opacity: 0.9 },
        pressStyle: { opacity: 0.8 },
      },
      destructive: {
        backgroundColor: '$destructive',
        hoverStyle: { opacity: 0.9 },
        pressStyle: { opacity: 0.8 },
      },
      ghost: {
        backgroundColor: 'transparent',
        hoverStyle: { backgroundColor: '$accent' },
        pressStyle: { backgroundColor: '$accent' },
      },
      outline: {
        backgroundColor: 'transparent',
        borderColor: '$border',
        borderWidth: 1,
        hoverStyle: { backgroundColor: '$accent' },
        pressStyle: { backgroundColor: '$accent' },
      },
      secondary: {
        backgroundColor: '$secondary',
        hoverStyle: { opacity: 0.9 },
        pressStyle: { opacity: 0.8 },
      },
    },
  } as const,

  defaultVariants: {
    size: 'default',
    variant: 'default',
  },
})

export const ButtonText = styled(Text, {
  fontSize: 14,
  fontWeight: '500',
  name: 'ButtonText',

  variants: {
    variant: {
      default: { color: '$primaryForeground' },
      destructive: { color: '$destructiveForeground' },
      ghost: { color: '$foreground' },
      outline: { color: '$foreground' },
      secondary: { color: '$secondaryForeground' },
    },
  } as const,

  defaultVariants: {
    variant: 'default',
  },
})

export type ButtonFrameProps = React.ComponentProps<typeof ButtonFrame>
