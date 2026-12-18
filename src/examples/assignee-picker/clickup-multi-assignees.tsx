/**
 * Pattern as seen in ClickUp: the people control on a task row assigns one person, several people, or a whole Team.
 * Search filters people and Teams together; ticks show who is on the task, and picking toggles without closing.
 */
import { useMemo, useState } from 'react'
import { useTable } from '@tanstack/react-table'
import type { SortingState } from '@tanstack/react-table'
import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from '@ui-sdk/react/command'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Ava, AvaStack, I, PEOPLE, cx } from '../_kit'
import { CU_TASKS, CuCard, CuFrame, CuLocationHeader, CuPriority, CuStatusPill } from '../components/clickup'
import type { CuTask } from '../components/clickup'
import { CuSortButton, PRIORITY_ORDER, ariaSort, cuColumns, cuFeatures } from '../components/cuTable'

const TEAMS = [
  { name: 'Design team', members: ['Maya Chen', 'Priya Raman'] },
  { name: 'Growth team', members: ['Tomás Ortega', 'Dev Patel', 'Sam Okafor'] },
]
const ME = 'Maya Chen'
// design-lint-ignore fixed task-table columns: name, assignee, priority
const COLS = 'grid-cols-[minmax(0,1fr)_9rem_6rem]'
const ROWS = CU_TASKS.slice(0, 6)
const TC = cuColumns<CuTask>()
const COLUMNS = TC.columns([
  TC.accessor('name', { header: 'Name', sortFn: 'alphanumeric' }),
  TC.accessor((t) => t.assignee, { id: 'assignee', header: 'Assignee', sortFn: 'text', sortUndefined: 'last' }),
  TC.accessor((t) => (t.priority ? PRIORITY_ORDER.indexOf(t.priority) : undefined), { id: 'priority', header: 'Priority', sortFn: 'basic', sortDescFirst: false, sortUndefined: 'last' }),
])

export function ClickupMultiAssignees({ state }: { state?: string }) {
  const [open, setOpen] = useState(state !== 'Closed')
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState<string[]>(['Maya Chen', 'Tomás Ortega'])
  const toggle = (names: string[]) =>
    setPicked((p) => {
      const all = names.every((n) => p.includes(n))
      return all ? p.filter((n) => !names.includes(n)) : [...new Set([...p, ...names])]
    })
  const row = 'flex h-9 cursor-default items-center gap-2 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-muted'
  const tick = (on: boolean) => (
    <span data-part="Selected state" className={cx('ms-auto grid size-4 place-items-center rounded-full', on ? 'bg-accent text-(--accent-ink)' : 'text-transparent')}>
      <I name="check" size={12} />
      <span className="sr-only">{on ? 'assigned' : ''}</span>
    </span>
  )
  const [sorting, setSorting] = useState<SortingState>([])
  // the first task carries the picker; its assignee for sorting is the first person picked
  const data = useMemo(() => ROWS.map((t, i) => (i === 0 ? { ...t, assignee: picked[0] } : t)), [picked])
  const table = useTable({ features: cuFeatures, columns: COLUMNS, data, getRowId: (t) => t.id, state: { sorting }, onSortingChange: setSorting })
  const task = ROWS[0]
  return (
    <CuFrame className="p-1.5">
      <CuCard className="@container">
        <CuLocationHeader crumbs={['Northwind', 'Marketing']} title="Q1 launch" />
        <div role="table" aria-label="Tasks" className="min-h-0 flex-1 overflow-auto px-3 text-sm">
          <div role="row" className={`grid h-8 ${COLS} items-center gap-2 border-b border-line px-2 text-xs text-ink-2`}>
            {table.getAllLeafColumns().map((c) => (
              <span key={c.id} role="columnheader" aria-sort={ariaSort(c)} className="min-w-0">
                <CuSortButton column={c}>{String(c.columnDef.header)}</CuSortButton>
              </span>
            ))}
          </div>
          {table.getRowModel().rows.map((r) =>
            r.id !== task.id ? (
              <div key={r.id} role="row" className={`grid h-11 ${COLS} items-center gap-2 border-b border-line px-2`}>
                <span role="cell" className="flex min-w-0 items-center gap-2">
                  <CuStatusPill status={r.original.status} />
                  <span className="truncate">{r.original.name}</span>
                </span>
                <span role="cell" className="flex items-center px-1">
                  {r.original.assignee ? <Ava name={r.original.assignee} size="xs" /> : <I name="user" size={16} className="text-ink-3" />}
                </span>
                <span role="cell">{r.original.priority && <CuPriority level={r.original.priority} />}</span>
              </div>
            ) : (
              <div key={r.id} role="row" className={`relative grid h-11 ${COLS} items-center gap-2 border-b border-line bg-(--cu-subtle) px-2`}>
                <span role="cell" className="flex min-w-0 items-center gap-2">
                  <CuStatusPill status={task.status} />
                  <span className="truncate font-medium">{task.name}</span>
                </span>
                <span role="cell" className="relative">
                  <Popover
                    open={open}
                    onOpenChange={(o) => {
                      setOpen(o)
                      if (!o) setQuery('')
                    }}
                  >
                    <PopoverTrigger
                      data-part="Assignee trigger"
                      aria-label={`Assignees: ${picked.join(', ') || 'none'}`}
                      className="flex h-8 items-center gap-1 rounded-(--radius-sm) border border-transparent bg-transparent px-1 hover:border-line data-popup-open:border-line"
                    >
                      {picked.length ? <AvaStack names={picked} size="xs" max={3} /> : <I name="user" size={16} className="text-ink-3" />}
                    </PopoverTrigger>
                    <PopoverContent
                      inline
                      // design-lint-ignore the picker hangs from its cell inside the frame
                      className="absolute top-9 end-0 z-30 flex w-72 flex-col overflow-hidden rounded-(--radius) border border-line bg-surface shadow-(--shadow-pop) @md:start-0 @md:end-auto"
                    >
                      <PopoverTitle className="sr-only">Assign people or Teams</PopoverTitle>
                      <Command
                        query={query}
                        onQueryChange={setQuery}
                        onAction={(v) => toggle(v.startsWith('team:') ? (TEAMS.find((t) => `team:${t.name}` === v)?.members ?? []) : [v])}
                        autoHighlight
                        loop
                        className="flex min-h-0 flex-col"
                      >
                        <div data-part="Search box" className="flex items-center gap-2 border-b border-line px-3">
                          <I name="search" size={14} className="text-ink-3" />
                          <CommandInput
                            aria-label="Search people or Teams"
                            placeholder="Search or enter email…"
                            className="h-9 min-w-0 flex-1 border-0 bg-transparent p-0 text-sm shadow-none outline-none placeholder:text-ink-3"
                          />
                        </div>
                        <CommandList className="max-h-60 overflow-auto p-1">
                          <CommandItem value={ME} keywords={['me', ME]} className={row}>
                            <Ava name={ME} size="xs" />
                            <span>Me</span>
                            {tick(picked.includes(ME))}
                          </CommandItem>
                          <CommandGroup>
                            <CommandGroupLabel className="px-2 pt-2 pb-1 text-xs font-medium text-ink-2">People</CommandGroupLabel>
                            {PEOPLE.filter((p) => p.name !== ME)
                              .slice(0, 5)
                              .map((p) => (
                                <CommandItem key={p.name} value={p.name} keywords={[p.name, p.email]} data-part="Person row" className={row}>
                                  <Ava name={p.name} size="xs" />
                                  <span className="truncate">{p.name}</span>
                                  {tick(picked.includes(p.name))}
                                </CommandItem>
                              ))}
                          </CommandGroup>
                          <CommandGroup data-part="Teams">
                            <CommandGroupLabel className="px-2 pt-2 pb-1 text-xs font-medium text-ink-2">Teams</CommandGroupLabel>
                            {TEAMS.map((t) => (
                              <CommandItem key={t.name} value={`team:${t.name}`} keywords={[t.name, ...t.members]} className={row}>
                                <span className="grid size-5 place-items-center rounded-full bg-muted">
                                  <I name="users" size={12} />
                                </span>
                                <span className="truncate">{t.name}</span>
                                <span className="text-xs text-ink-2">{t.members.length}</span>
                                {tick(t.members.every((m) => picked.includes(m)))}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                          <CommandEmpty className="px-2 py-3 text-sm text-ink-2">No one matches. Press Enter to invite by email.</CommandEmpty>
                        </CommandList>
                      </Command>
                      <p className="border-t border-line px-3 py-2 text-xs text-ink-2" aria-live="polite">
                        {picked.length} assigned. Picking a Team adds everyone in it.
                      </p>
                    </PopoverContent>
                  </Popover>
                </span>
                <span role="cell">
                  <CuPriority level={task.priority ?? 'Normal'} />
                </span>
              </div>
            ),
          )}
        </div>
      </CuCard>
    </CuFrame>
  )
}
