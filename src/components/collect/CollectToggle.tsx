import { Toggle } from '@ui-sdk/react/toggle'
import { collectKey, useCollect } from '#/lib/collect'
import { Icon } from '#/components/ui/Icon'

export function CollectToggle({
  patternSlug,
  variantId,
  name,
  className,
}: {
  patternSlug: string
  variantId: string
  name: string
  className?: string
}) {
  const collect = useCollect()
  const key = collectKey(patternSlug, variantId)
  const on = collect.has(key)
  return (
    <Toggle
      pressed={on}
      onPressedChange={() => collect.toggle(key)}
      aria-label={`Collect ${name}`}
      className={['collect-toggle', className].filter(Boolean).join(' ')}
    >
      <Icon name={on ? 'check' : 'plus'} size={16} />
    </Toggle>
  )
}
