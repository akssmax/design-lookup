import {
  SegmentedControl as UiSegmented,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from '@ui-sdk/react/segmented-control'

export interface SegmentOption<T extends string> {
  value: T
  label: string
}

export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onValueChange,
  className,
}: {
  label: string
  options: SegmentOption<T>[]
  value: T
  onValueChange: (value: T) => void
  className?: string
}) {
  return (
    <UiSegmented
      aria-label={label}
      value={value}
      onValueChange={(v) => v != null && onValueChange(v as T)}
      className={className}
    >
      <SegmentedControlIndicator />
      {options.map((o) => (
        <SegmentedControlItem key={o.value} value={o.value}>
          {o.label}
        </SegmentedControlItem>
      ))}
    </UiSegmented>
  )
}
