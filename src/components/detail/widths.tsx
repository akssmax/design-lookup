import { SegmentedControl } from '#/components/ui/SegmentedControl'

export type Width = 'desktop' | 'tablet' | 'phone'
export const WIDTHS: Record<Width, number> = { desktop: 1100, tablet: 768, phone: 390 }
const OPTIONS: { value: Width; label: string }[] = [
  { value: 'desktop', label: 'Desktop' },
  { value: 'tablet', label: 'Tablet' },
  { value: 'phone', label: 'Phone' },
]
export const widthLabel = (w: Width) => OPTIONS.find((o) => o.value === w)!.label

/** Desktop / Tablet / Phone. Widths that would scale below 0.6 in `room` px are left out. */
export function WidthSwitch({ value, onChange, room }: { value: Width; onChange: (w: Width) => void; room?: number }) {
  const options = OPTIONS.filter((o) => o.value === 'desktop' || o.value === value || !room || room >= WIDTHS[o.value] * 0.6)
  if (options.length < 2) return null
  return <SegmentedControl label="Width" options={options} value={value} onValueChange={onChange} />
}
