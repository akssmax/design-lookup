/**
 * Pattern as seen in ClickUp: a status option picker. Options sit in Not started, Active, Done and Closed groups split
 * by dividers; the current one carries a check, and picking one sets it and closes the list.
 */
import { Fragment, useState } from 'react'
import type { CSSProperties } from 'react'
import { Listbox, ListboxGroup, ListboxGroupLabel, ListboxItem, ListboxItemIndicator, ListboxSeparator } from '@ui-sdk/react/listbox'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { I } from '../_kit'
import { CU_COLOR, CU_GROUPS, CU_WORKFLOW, CuPill } from '../components/clickup'

export function ClickupStatusPickerMenu({ state }: { state?: string }) {
  const [open, setOpen] = useState(state !== 'Closed')
  const [status, setStatus] = useState('IN REVIEW')
  const cur = CU_WORKFLOW.find((s) => s.name === status) ?? CU_WORKFLOW[0]
  return (
    <div data-skin="clickup" className="relative h-80 w-full max-w-md rounded-(--radius) border border-line bg-surface text-ink shadow-(--cu-e1)">
      <div className="flex h-11 items-center gap-2 border-b border-line px-3 text-sm">
        <span className="min-w-0 flex-1 truncate font-medium">Partner webinar run sheet</span>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            data-part="Trigger"
            aria-label={`Status: ${cur.name}`}
            className="flex h-7 min-h-0 items-center gap-1 rounded-(--radius-sm) border border-transparent bg-transparent px-1 hover:border-line data-popup-open:border-line"
          >
            <CuPill label={cur.name} color={cur.color} icon={cur.icon} />
            <I name="chevronDown" size={14} className="text-ink-3" />
          </PopoverTrigger>
          <PopoverContent
            inline
            data-part="Menu surface"
            // design-lint-ignore the list hangs from its trigger inside the card
            className="absolute top-12 end-3 z-30 w-60 rounded-(--radius) border border-line bg-surface p-1 shadow-(--shadow-pop)"
          >
            <PopoverTitle className="sr-only">Status</PopoverTitle>
            <Listbox
              aria-label="Status"
              value={status}
              onValueChange={(v) => {
                if (typeof v === 'string') setStatus(v)
                setOpen(false)
              }}
              className="flex max-h-64 flex-col overflow-auto"
            >
              {CU_GROUPS.map((g, k) => (
                <Fragment key={g}>
                  {k > 0 && <ListboxSeparator data-part="Group divider" className="my-1 h-px bg-line" />}
                  <ListboxGroup>
                    <ListboxGroupLabel className="px-2 pt-1.5 pb-1 text-xs font-medium text-ink-2">{g}</ListboxGroupLabel>
                    {CU_WORKFLOW.filter((s) => s.group === g).map((s) => (
                      <ListboxItem
                        key={s.name}
                        value={s.name}
                        data-part="Menu item"
                        className="flex h-8 cursor-default items-center gap-2 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="grid size-4 place-items-center rounded-full bg-(--tone) text-(--tone-ink)"
                          style={{ '--tone': CU_COLOR[s.color].fill, '--tone-ink': CU_COLOR[s.color].ink } as CSSProperties}
                        >
                          <I name={s.icon} size={10} />
                        </span>
                        <span className="flex-1 font-medium uppercase">{s.name}</span>
                        <ListboxItemIndicator className="text-ink-2">
                          <I name="check" size={14} />
                        </ListboxItemIndicator>
                      </ListboxItem>
                    ))}
                  </ListboxGroup>
                </Fragment>
              ))}
            </Listbox>
          </PopoverContent>
        </Popover>
      </div>
      <p className="px-3 py-2 text-xs text-ink-2">Owner: Tomás Ortega · Due Dec 22</p>
    </div>
  )
}
