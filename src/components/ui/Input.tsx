import type { ComponentProps, Ref } from 'react'
import { Input as UiInput, InputClear, InputGroup } from '@ui-sdk/react/input'
import { Icon } from './Icon'

type Props = Omit<ComponentProps<typeof UiInput>, 'size' | 'className'> & {
  scale?: 'md' | 'lg'
  className?: string
  ref?: Ref<HTMLInputElement>
}

export function Input(props: ComponentProps<typeof UiInput>) {
  return <UiInput {...props} />
}

export function SearchInput({ scale = 'md', className, ...rest }: Props) {
  return (
    <InputGroup data-size={scale} className={className}>
      <Icon name="search" size={scale === 'lg' ? 22 : 18} />
      <UiInput type="search" autoComplete="off" spellCheck={false} enterKeyHint="search" {...rest} />
      <InputClear aria-label="Clear search">
        <Icon name="x" size={16} />
      </InputClear>
    </InputGroup>
  )
}
