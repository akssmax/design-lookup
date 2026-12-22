/**
 * The segmented control every segmented-control example shares. Sizes, track, inks and the selected segment come
 * from the skin's --seg-* tokens (skins/_base.css).
 *
 * <Segmented>          one value, a sliding selected segment (ui-sdk SegmentedControl). Icon-only segments get a
 *                      tooltip; `fill` shares the width equally; `orientation="vertical"` stacks them.
 * <SegmentedMulti>     several values (ui-sdk ToggleGroup): connected outlined buttons, a check on each selected one.
 * <SegmentedCollapse>  the same control at three widths: labels, then icons and counts with tooltips, then a Select.
 *
 * Anatomy (data-part): Container, Segment, Selected segment, Segment icon, Segment count.
 */
import type { ReactNode } from 'react'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Toggle, ToggleGroup } from '@ui-sdk/react/toggle'
import { Tooltip, TooltipTrigger } from '@ui-sdk/react/tooltip'
import { I, TipContent, cx } from '../_kit'
import type { IconName } from '../_kit'
import '../skins/_base.css'

export type SegItem = { value: string; label: string; icon?: IconName; /** an icon the kit doesn't name */ glyph?: ReactNode; count?: number | string; /** shown instead of the label, e.g. 30D */ short?: string }

const TRACK = 'h-auto gap-0.5 p-(--seg-inset) bg-(--seg-bg) border-(--seg-line) rounded-(--seg-radius)'
const ITEM =
  'h-(--seg-h) gap-1.5 px-(--seg-pad) rounded-(--seg-item-radius) text-(length:--seg-font) font-(--seg-weight) text-(--seg-ink) hover:text-(--seg-ink-sel) data-checked:font-(--seg-weight-sel) data-checked:text-(--seg-ink-sel)'
// design-lint-ignore slide only after the first placement, as ui-sdk documents
const MOTION = 'transition-[left,top,width,height] duration-200 not-data-visible:hidden data-[activation-direction=none]:transition-none motion-reduce:transition-none'
const SEL = 'rounded-(--seg-item-radius) border-(--seg-sel-line) bg-(--seg-sel-bg) shadow-(--seg-sel-shadow)'

export function SegCount({ children }: { children: ReactNode }) {
  return (
    <span data-part="Segment count" className="rounded-full bg-(--seg-bg) px-1.5 text-xs font-medium tabular-nums text-(--seg-ink) in-data-checked:bg-muted in-data-checked:text-(--seg-ink-sel)">
      {children}
    </span>
  )
}

function Icon({ name }: { name: IconName }) {
  return (
    <span data-part="Segment icon" className="inline-flex">
      <I name={name} size={15} />
    </span>
  )
}

export function Segmented({
  items,
  value,
  onValueChange,
  label,
  labelledBy,
  fill,
  iconOnly,
  compact,
  orientation,
  className,
  itemClassName,
}: {
  items: SegItem[]
  value: string
  onValueChange: (v: string) => void
  label?: string
  labelledBy?: string
  fill?: boolean
  /** icons only, each with a tooltip */
  iconOnly?: boolean
  /** icon and count, the label in a tooltip */
  compact?: boolean
  orientation?: 'horizontal' | 'vertical'
  className?: string
  itemClassName?: string
}) {
  return (
    <SegmentedControl
      aria-label={label}
      aria-labelledby={labelledBy}
      orientation={orientation}
      value={value}
      onValueChange={(v) => v && onValueChange(v)}
      data-part="Container"
      className={cx(TRACK, (fill || orientation === 'vertical') && 'flex w-full', className)}
    >
      <SegmentedControlIndicator data-part="Selected segment" className={cx(SEL, MOTION)} />
      {items.map((s) => {
        const tip = iconOnly || compact
        const item = (
          <SegmentedControlItem
            key={s.value}
            value={s.value}
            data-part="Segment"
            aria-label={iconOnly ? s.label : compact ? `${s.label}${s.count !== undefined ? `, ${s.count}` : ''}` : s.short ? s.label : undefined}
            className={cx(ITEM, fill && 'flex-1 basis-0', iconOnly && 'aspect-square px-0', orientation === 'vertical' && 'justify-start', itemClassName)}
          >
            {s.icon && <Icon name={s.icon} />}
            {s.glyph && (
              <span data-part="Segment icon" className="inline-flex">
                {s.glyph}
              </span>
            )}
            {!tip && (s.short ?? s.label)}
            {!iconOnly && s.count !== undefined && <SegCount>{s.count}</SegCount>}
          </SegmentedControlItem>
        )
        return tip ? (
          <Tooltip key={s.value} delay={300}>
            <TooltipTrigger render={item} />
            <TipContent>{s.label}</TipContent>
          </Tooltip>
        ) : (
          item
        )
      })}
    </SegmentedControl>
  )
}

export function SegmentedMulti({
  items,
  value,
  onValueChange,
  labelledBy,
  label,
  check = true,
  className,
}: {
  items: SegItem[]
  value: string[]
  onValueChange: (v: string[]) => void
  labelledBy?: string
  label?: string
  /** a check before each selected label (hidden on the narrowest frames) */
  check?: boolean
  className?: string
}) {
  return (
    <ToggleGroup
      multiple
      aria-label={label}
      aria-labelledby={labelledBy}
      value={value}
      onValueChange={onValueChange}
      data-part="Container"
      className={cx('flex w-full gap-0 rounded-(--seg-radius)', className)}
    >
      {items.map((s, i) => (
        <Toggle
          key={s.value}
          value={s.value}
          aria-label={s.short ? s.label : undefined}
          data-part="Segment"
          className={cx(
            'relative h-(--seg-h) min-w-0 flex-1 gap-1 rounded-none border border-(--seg-out-line) bg-transparent px-1 text-(length:--seg-font) font-(--seg-weight) text-(--seg-ink-sel) hover:bg-muted data-pressed:z-10 data-pressed:bg-(--seg-out-sel) data-pressed:text-(--seg-out-sel-ink)',
            i > 0 && '-ms-px',
            i === 0 && 'rounded-s-(--seg-radius)',
            i === items.length - 1 && 'rounded-e-(--seg-radius)',
          )}
        >
          {check && (
            <span data-part="Selected segment" className="hidden in-data-pressed:inline-flex @max-3xs:hidden">
              <I name="check" size={14} />
            </span>
          )}
          {s.icon && <Icon name={s.icon} />}
          <span className="truncate">{s.short ?? s.label}</span>
        </Toggle>
      ))}
    </ToggleGroup>
  )
}

/** Wide: icon, label, count. Medium (@sm–@2xl): icon and count, label in a tooltip. Narrow: a Select. */
export function SegmentedCollapse({ items, value, onValueChange, label }: { items: SegItem[]; value: string; onValueChange: (v: string) => void; label: string }) {
  const current = items.find((v) => v.value === value) ?? items[0]
  return (
    <>
      <div className="hidden @2xl:block">
        <Segmented items={items} value={value} onValueChange={onValueChange} label={label} />
      </div>
      <div className="hidden @sm:block @2xl:hidden">
        <Segmented items={items} value={value} onValueChange={onValueChange} label={label} compact itemClassName="px-2" />
      </div>
      <div className="@sm:hidden">
        <Select value={value} onValueChange={(v) => v && onValueChange(v as string)}>
          <SelectTrigger aria-label={label} data-part="Container" className="h-(--seg-h) gap-2 rounded-(--seg-radius) text-(length:--seg-font)">
            {current.icon && <I name={current.icon} size={15} />}
            <SelectValue />
            {current.count !== undefined && <SegCount>{current.count}</SegCount>}
          </SelectTrigger>
          <SelectContent className="min-w-48">
            {items.map((v) => (
              <SelectItem key={v.value} value={v.value} label={v.label} className="gap-2">
                {v.icon && <I name={v.icon} size={15} />}
                <span className="flex-1">{v.label}</span>
                {v.count !== undefined && <span className="text-xs tabular-nums text-ink-3">{v.count}</span>}
                <SelectItemIndicator>
                  <I name="check" size={14} />
                </SelectItemIndicator>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </>
  )
}
