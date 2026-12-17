/**
 * PropertyList: label/value rows for a record's fields. Two columns from @lg (ClickUp task fields), one column in a
 * narrow panel. Unset values read a muted "Empty". `hidden` rows fold behind a "Hidden fields" toggle; `sections` add
 * collapsible groups (custom fields). Anatomy parts: Property rows, Property label, Value control, Hidden fields toggle,
 * Panel sections.
 */
import type { ReactNode } from 'react'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { I, cx } from '../_kit'
import type { IconName } from '../_kit'

export type Property = { label: string; icon: IconName; value?: ReactNode; key?: string }

export function Empty({ children = 'Empty' }: { children?: ReactNode }) {
  return <span className="text-ink-3">{children}</span>
}

export function PropertyRow({ label, icon, value }: Property) {
  return (
    <div data-part="Property rows" className="flex min-h-8 min-w-0 items-center gap-2 text-sm">
      <span data-part="Property label" className="flex w-32 shrink-0 items-center gap-2 text-ink-2">
        <I name={icon} size={16} className="text-ink-3" />
        <span className="truncate">{label}</span>
      </span>
      <span data-part="Value control" className="flex min-w-0 flex-1 items-center gap-1.5">
        {value ?? <Empty />}
      </span>
    </div>
  )
}

const GRID = 'grid grid-cols-1 gap-x-6 gap-y-0.5 @lg:grid-cols-2'

const TOGGLE = 'group flex h-8 items-center gap-1.5 rounded-(--radius-sm) px-1 text-sm text-ink-2 hover:bg-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-(--focus)'

export function PropertyList({
  items,
  hidden = [],
  sections = [],
  columns = 2,
  className,
}: {
  items: Property[]
  /** rows shown only after "Hidden fields" opens */
  hidden?: Property[]
  /** collapsible groups under the main rows, e.g. Custom fields */
  sections?: { title: string; items: Property[]; defaultOpen?: boolean }[]
  columns?: 1 | 2
  className?: string
}) {
  const grid = columns === 2 ? GRID : 'flex flex-col gap-0.5'
  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <div className={grid}>
        {items.map((p) => (
          <PropertyRow key={p.key ?? p.label} {...p} />
        ))}
      </div>
      {hidden.length > 0 && (
        <Collapsible>
          <CollapsiblePanel className={grid}>
            {hidden.map((p) => (
              <PropertyRow key={p.key ?? p.label} {...p} />
            ))}
          </CollapsiblePanel>
          <CollapsibleTrigger data-part="Hidden fields toggle" className={TOGGLE}>
            <I name="chevronDown" size={14} className="transition-transform group-data-open:rotate-180" />
            <span className="group-data-open:hidden">Show {hidden.length} hidden fields</span>
            <span className="hidden group-data-open:inline">Hide empty fields</span>
          </CollapsibleTrigger>
        </Collapsible>
      )}
      {sections.map((s) => (
        <Collapsible key={s.title} defaultOpen={s.defaultOpen} data-part="Panel sections" className="border-t border-line pt-2">
          <CollapsibleTrigger className={cx(TOGGLE, 'font-medium text-ink')}>
            <I name="chevronRight" size={14} className="transition-transform group-data-open:rotate-90" />
            {s.title}
            <span className="text-xs font-normal text-ink-3">{s.items.length}</span>
          </CollapsibleTrigger>
          <CollapsiblePanel className={cx(grid, 'pt-1')}>
            {s.items.map((p) => (
              <PropertyRow key={p.key ?? p.label} {...p} />
            ))}
          </CollapsiblePanel>
        </Collapsible>
      ))}
    </div>
  )
}
