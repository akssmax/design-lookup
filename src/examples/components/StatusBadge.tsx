/**
 * Status badge: one ui-sdk-based badge in four looks (subtle, bold, outline, dot) and a picker that turns it into
 * a control. Colours come from the skin's --tone-* tokens through data-status; sizes from --sb-*.
 * Anatomy (data-part): Container, Colour tone, Status icon, Label, Status menu.
 */
import { useEffect, useRef, useState } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from '@ui-sdk/react/command'
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'
import { Btn, I, cx } from '../_kit'
import type { IconName } from '../_kit'
import '../skins/_base.css'

export type Status = 'neutral' | 'info' | 'success' | 'warning' | 'critical' | 'discovery'
export type Look = 'subtle' | 'bold' | 'outline' | 'dot'
/** Progress icons fill as work moves on: empty, half, done. */
export type Progress = 'incomplete' | 'partial' | 'complete'
export type Mode = 'wide' | 'medium' | 'compact'

const PROGRESS: Record<Progress, IconName> = { incomplete: 'circle', partial: 'circleHalf', complete: 'checkCircle' }

/* ── Root: skin, width mode, page background ───────────────────────────── */

export function useMode<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [w, setW] = useState(1100)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const mode: Mode = w >= 900 ? 'wide' : w >= 640 ? 'medium' : 'compact'
  return [ref, mode] as const
}

export function BadgeRoot({ skin, className, children }: { skin: string; className?: string; children: (mode: Mode) => ReactNode }) {
  const [ref, mode] = useMode<HTMLDivElement>()
  return (
    <div ref={ref} data-skin={skin} data-mode={mode} className={cx('relative isolate h-full w-full overflow-auto bg-(--paper) text-(--ink)', className)}>
      {children(mode)}
    </div>
  )
}

/* ── Badge ─────────────────────────────────────────────────────────────── */

export type StatusBadgeProps = Omit<ComponentProps<'span'>, 'children'> & {
  label: string
  status?: Status
  look?: Look
  icon?: IconName
  progress?: Progress
  /** dot look: a soft ring pulses while work is running (off under reduced motion) */
  pulse?: boolean
  size?: 'sm' | 'md'
  trailing?: ReactNode
}

export function StatusBadge({ label, status = 'neutral', look = 'subtle', icon, progress, pulse, size = 'sm', trailing, className, ...rest }: StatusBadgeProps) {
  const glyph = progress ? PROGRESS[progress] : icon
  if (look === 'dot')
    return (
      <span data-sb="" data-status={status} data-look="dot" data-wire="keep" className={cx('inline-flex max-w-(--sb-max) min-w-0 items-center gap-2', size === 'md' ? 'text-base' : 'text-sm', className)} {...rest}>
        <span data-part="Status icon" aria-hidden="true" className="relative grid size-3 shrink-0 place-items-center">
          {pulse && <span className="absolute inset-0 rounded-full bg-(--sb-solid) opacity-40 motion-safe:animate-ping" />}
          <span data-part="Colour tone" className="relative size-(--sb-dot) rounded-full bg-(--sb-solid)" />
        </span>
        <span data-part="Label" className="truncate">
          {label}
        </span>
        {trailing}
      </span>
    )
  const bold = look === 'bold'
  return (
    <span
      data-sb=""
      data-status={status}
      data-look={look}
      data-part="Container"
      data-wire="keep"
      className={cx(
        'relative isolate inline-flex max-w-(--sb-max) min-w-0 shrink-0 items-center gap-1 rounded-(--sb-radius) px-(--sb-pad) leading-none font-(--sb-weight) whitespace-nowrap [letter-spacing:var(--sb-track)] [text-transform:var(--sb-case)]',
        size === 'md' ? 'h-7 text-sm' : 'h-(--sb-h) text-(length:--sb-font)',
        bold ? 'text-(--sb-on)' : 'text-(--sb-ink)',
        className,
      )}
      {...rest}
    >
      <span
        data-part="Colour tone"
        aria-hidden="true"
        className={cx('absolute inset-0 -z-10 rounded-(--sb-radius)', bold ? 'bg-(--sb-solid)' : look === 'outline' ? 'border border-(--sb-solid)' : 'bg-(--sb-bg)')}
      />
      {glyph && (
        <span data-part="Status icon" aria-hidden="true" className="inline-flex shrink-0">
          <I name={glyph} size={size === 'md' ? 16 : 12} strokeWidth={2} />
        </span>
      )}
      <span data-part="Label" className="truncate">
        {label}
      </span>
      {trailing}
    </span>
  )
}

/* ── Picker: the badge is the trigger ─────────────────────────────────── */

export type StatusOption = { value: string; status: Status; icon?: IconName; group?: string }

export function StatusPicker({
  options,
  defaultValue,
  onChange,
  look = 'subtle',
  context,
  open: openProp,
  complete,
  size,
  align = 'start',
}: {
  options: StatusOption[]
  defaultValue?: string
  onChange?: (value: string) => void
  look?: Look
  /** what the status belongs to, for the trigger's accessible name */
  context?: string
  /** initial open state; follows the example's `state` */
  open?: boolean
  /** value that "Mark complete" jumps to */
  complete?: string
  size?: 'sm' | 'md'
  align?: 'start' | 'end'
}) {
  const [value, setValue] = useState(defaultValue ?? options[0].value)
  const [open, setOpen] = useState(!!openProp)
  useEffect(() => setOpen(!!openProp), [openProp])
  const cur = options.find((x) => x.value === value) ?? options[0]
  const groups = [...new Set(options.map((x) => x.group ?? ''))]
  const pick = (next: string) => {
    setValue(next)
    onChange?.(next)
    setOpen(false)
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <span className="relative inline-flex">
        <PopoverTrigger
          data-nav-plain=""
          data-dt-target=""
          aria-label={`${context ? `${context}, status` : 'Status'}: ${cur.value}. Change status`}
          className="inline-flex! h-auto! items-center rounded-(--sb-radius) border-0! bg-transparent! p-0!"
        >
          <StatusBadge label={cur.value} status={cur.status} look={look} icon={cur.icon} size={size} trailing={<I name="chevronDown" size={12} className="shrink-0 opacity-70" />} />
        </PopoverTrigger>
        <PopoverContent
          inline
          data-part="Status menu"
          aria-label="Change status"
          className={cx('absolute top-full z-30 mt-1 w-64 max-w-none overflow-hidden rounded-(--radius) border border-(--line) bg-(--surface) text-(--ink) shadow-(--shadow-pop)', align === 'end' ? 'end-0' : 'start-0')}
        >
          <Command onAction={(v) => pick(v)} filter="contains" autoHighlight loop>
            <div className="flex h-10 items-center gap-2 border-b border-(--line) px-3 text-(--ink-3)">
              <I name="search" size={14} />
              <CommandInput aria-label="Search statuses" placeholder="Search statuses" className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-sm text-(--ink) outline-none" />
            </div>
            <CommandEmpty className="px-3 py-4 text-sm text-(--ink-3)">No statuses match</CommandEmpty>
            <CommandList className="max-h-64 overflow-y-auto p-1">
              {groups.map((g) => (
                <CommandGroup key={g || 'all'}>
                  {g && <CommandGroupLabel className="px-2 pt-2 pb-1 text-xs font-medium text-(--ink-3)">{g}</CommandGroupLabel>}
                  {options
                    .filter((x) => (x.group ?? '') === g)
                    .map((x) => (
                      <CommandItem key={x.value} value={x.value} label={x.value} className="flex h-9 cursor-default items-center gap-2 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-(--muted)">
                        <StatusBadge label={x.value} status={x.status} look={look} icon={x.icon} />
                        {x.value === value && (
                          <>
                            <I name="check" size={14} className="ms-auto text-(--ink-2)" />
                            <span className="sr-only">(current)</span>
                          </>
                        )}
                      </CommandItem>
                    ))}
                </CommandGroup>
              ))}
            </CommandList>
            {complete && value !== complete && (
              <div className="border-t border-(--line) p-1">
                <Btn size="sm" variant="ghost" icon="checkCircle" className="w-full justify-start" onClick={() => pick(complete)}>
                  Mark complete
                </Btn>
              </div>
            )}
          </Command>
        </PopoverContent>
      </span>
    </Popover>
  )
}
