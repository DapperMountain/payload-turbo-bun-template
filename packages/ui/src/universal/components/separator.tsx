import { styled, YStack } from 'tamagui'

export const Separator = styled(YStack, {
  backgroundColor: '$border',
  height: 1,
  name: 'Separator',
  width: '100%',
  variants: {
    orientation: {
      horizontal: {
        height: 1,
        width: '100%',
      },
      vertical: {
        height: '100%',
        width: 1,
      },
    },
  } as const,
  defaultVariants: {
    orientation: 'horizontal',
  },
})
