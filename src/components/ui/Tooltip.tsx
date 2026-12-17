import type { ReactElement, ReactNode } from 'react'
import { Tooltip as UiTooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip'

export function Tooltip({
  content,
  children,
  side = 'bottom',
  type,
}: {
  content: ReactNode
  children: ReactElement
  side?: 'top' | 'bottom' | 'left' | 'right'
  type?: 'label' | 'description'
}) {
  return (
    <UiTooltip type={type}>
      <TooltipTrigger render={children} />
      <TooltipContent side={side}>
        {content}
      </TooltipContent>
    </UiTooltip>
  )
}
