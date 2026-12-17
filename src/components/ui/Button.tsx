import type { ComponentProps } from 'react'
import { Button as UiButton } from '@ui-sdk/react/button'

type Props = ComponentProps<typeof UiButton> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'link'
  size?: 'sm' | 'md'
  icon?: boolean
}

export function Button({ variant = 'secondary', size = 'md', icon, ...rest }: Props) {
  return <UiButton data-variant={variant} data-size={size} data-icon={icon ? '' : undefined} {...rest} />
}
