/**
 * Pattern as seen in ClickUp: the solid status pill on a task is the control. It opens a searchable list grouped into
 * Not started, Active, Done and Closed; the check beside it jumps straight to Complete.
 */
import { useState } from 'react'
import type { CSSProperties } from 'react'
import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from '@ui-sdk/react/command'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Ava, I, IconBtn, cx } from '../_kit'
import { CU_COLOR, CU_GROUPS, CU_WORKFLOW, CuPill } from '../components/clickup'

export function ClickupStatusPicker({ state }: { state?: string }) {
  const [open, setOpen] = useState(state !== 'Closed')
  const [status, setStatus] = useState('IN PROGRESS')
  const [query, setQuery] = useState('')
  const cur = CU_WORKFLOW.find((s) => s.name === status) ?? CU_WORKFLOW[0]
  const pick = (name: string) => {
    setStatus(name)
    setOpen(false)
    setQuery('')
  }
  const done = cur.group === 'Closed'
  return (
    <div data-skin="clickup" className="relative h-80 w-full max-w-md rounded-(--radius) border border-line bg-surface text-ink shadow-(--cu-e1)">
      <div className="flex flex-col gap-3 p-4">
        <p className="text-xs text-ink-2">Marketing · Q1 launch</p>
        <h3 className={cx('text-base font-semibold', done && 'text-ink-2 line-through')}>Draft Q1 launch brief</h3>
        <div className="flex items-center gap-2">
          <Popover
            open={open}
            onOpenChange={(o) => {
              setOpen(o)
              if (!o) setQuery('')
            }}
          >
            <PopoverTrigger aria-label={`Status: ${cur.name}. Change status`} className="h-auto min-h-0 rounded-(--sb-radius) border-0 bg-transparent p-0 hover:opacity-90">
              <CuPill label={cur.name} color={cur.color} icon={cur.icon} />
            </PopoverTrigger>
            <PopoverContent
              inline
              data-part="Status menu"
              // design-lint-ignore the list hangs from the pill inside the card
              className="absolute top-28 start-4 z-30 flex w-64 flex-col overflow-hidden rounded-(--radius) border border-line bg-surface shadow-(--shadow-pop)"
            >
              <PopoverTitle className="sr-only">Change status</PopoverTitle>
              <Command query={query} onQueryChange={setQuery} onAction={(v) => pick(String(v))} autoHighlight loop className="flex min-h-0 flex-col">
                <div className="flex items-center gap-2 border-b border-line px-3">
                  <I name="search" size={14} className="text-ink-3" />
                  <CommandInput
                    aria-label="Search statuses"
                    placeholder="Search statuses…"
                    className="h-9 min-w-0 flex-1 border-0 bg-transparent p-0 text-sm shadow-none outline-none placeholder:text-ink-3"
                  />
                </div>
                <CommandList className="max-h-48 overflow-auto p-1">
                  {CU_GROUPS.map((g) => (
                    <CommandGroup key={g}>
                      <CommandGroupLabel className="px-2 pt-2 pb-1 text-xs font-medium text-ink-2">{g}</CommandGroupLabel>
                      {CU_WORKFLOW.filter((s) => s.group === g).map((s) => (
                        <CommandItem key={s.name} value={s.name} className="flex h-8 cursor-default items-center gap-2 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-muted">
                          <span
                            data-part="Colour tone"
                            aria-hidden="true"
                            className="grid size-4 place-items-center rounded-full bg-(--tone) text-(--tone-ink)"
                            style={{ '--tone': CU_COLOR[s.color].fill, '--tone-ink': CU_COLOR[s.color].ink } as CSSProperties}
                          >
                            <I name={s.icon} size={10} />
                          </span>
                          <span className="flex-1 font-medium uppercase">{s.name}</span>
                          {s.name === status && <I name="check" size={14} aria-label="current" />}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  ))}
                  <CommandEmpty className="px-2 py-3 text-sm text-ink-2">No status matches.</CommandEmpty>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <IconBtn size="sm" label={done ? 'Reopen task' : 'Mark complete'} icon={done ? 'undo' : 'check'} onClick={() => setStatus(done ? 'TO DO' : 'COMPLETE')} className="border-line" />
          <span className="ms-auto flex items-center gap-2 text-xs text-ink-2">
            <Ava name="Maya Chen" size="xs" /> Due Dec 19
          </span>
        </div>
        <p className="text-xs text-ink-2" aria-live="polite">
          {done ? 'Closed. It leaves open views until someone reopens it.' : `${cur.group}. Mark complete moves it to Complete in one step.`}
        </p>
      </div>
    </div>
  )
}
