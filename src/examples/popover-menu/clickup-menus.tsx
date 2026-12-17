import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList, CommandSeparator } from '@ui-sdk/react/command'
import {
  Menu,
  MenuContent,
  MenuContextTrigger,
  MenuGroup,
  MenuItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@ui-sdk/react/menu'
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'
import { Ava, I, IconBtn, cx } from '../_kit'
import type { IconName } from '../_kit'
import { CANDIDATES, Due, Flag, STATUSES, StatusIcon, StatusPill } from '../_clickup'
import type { StatusName } from '../_clickup'
import { CuGroupedFrame, CuGroupedList, useRows } from '../list-view/clickup-list'

type P = { state?: string }

/* ── Row context menu ─────────────────────────────────────────────────── */

const ITEM = 'flex h-7 cursor-default items-center gap-2 rounded-(--radius-sm) px-2 text-xs font-medium text-ink outline-none data-highlighted:bg-muted'
const SURFACE = 'w-64 overflow-hidden rounded-(--radius) border border-line bg-surface p-0 text-ink shadow-(--shadow-pop)'

function Item({ value, icon, children, danger }: { value: string; icon: IconName; children: ReactNode; danger?: boolean }) {
  return (
    <MenuItem value={value} className={cx(ITEM, danger && 'text-(--tone-critical-ink)')}>
      <I name={icon} size={14} className={danger ? undefined : 'text-ink-3'} />
      {children}
    </MenuItem>
  )
}

function Sub({ icon, label, items }: { icon: IconName; label: string; items: [string, string][] }) {
  return (
    <MenuSub>
      <MenuSubTrigger data-part="Submenu item" className={ITEM}>
        <I name={icon} size={14} className="text-ink-3" />
        {label}
        <I name="chevronRight" size={12} className="ms-auto text-ink-3" />
      </MenuSubTrigger>
      <MenuSubContent className={cx(SURFACE, 'w-48 p-1')}>
        {items.map(([v, l]) => (
          <MenuItem key={v} value={v} className={ITEM}>
            {l}
          </MenuItem>
        ))}
      </MenuSubContent>
    </MenuSub>
  )
}

const QUICK: [string, IconName, string][] = [
  ['copy-link', 'link', 'Copy link'],
  ['copy-id', 'copy', 'Copy ID'],
  ['new-tab', 'expand', 'New tab'],
]

function RowMenuContent() {
  return (
    <MenuContent aria-label="Task actions" className={cx(SURFACE, 'flex max-h-(--available-height) flex-col')}>
      <div className="min-h-0 overflow-y-auto p-1">
        <div data-part="Quick action row" className="grid grid-cols-3 gap-1 pb-1">
          {QUICK.map(([v, icon, l]) => (
            <MenuItem key={v} value={v} className="flex h-12 cursor-default flex-col items-center justify-center gap-1 rounded-(--radius-sm) border border-line text-xs font-medium text-ink-2 outline-none data-highlighted:bg-muted data-highlighted:text-ink">
              <I name={icon} size={14} />
              {l}
            </MenuItem>
          ))}
        </div>
        <MenuSeparator className="my-1 h-px bg-line" />
        <MenuGroup aria-label="Task" data-part="Menu group">
          <Item value="add-column" icon="plus">
            Add a column
          </Item>
          <Sub icon="star" label="Favorite" items={[['fav-task', 'This task'], ['fav-list', 'The whole list']]} />
          <Item value="rename" icon="edit">
            Rename
          </Item>
          <Item value="follow" icon="eye">
            Follow task
          </Item>
          <Sub icon="bell" label="Remind me in Inbox" items={[['later', 'Later today'], ['tomorrow', 'Tomorrow, 9:00'], ['next-week', 'Next Monday']]} />
        </MenuGroup>
        <MenuSeparator className="my-1 h-px bg-line" />
        <MenuGroup aria-label="Organise" data-part="Menu group">
          <Item value="move" icon="arrowRight">
            Move to
          </Item>
          <Sub icon="layers" label="Add to" items={[['another-list', 'Another list'], ['sprint', 'A sprint']]} />
          <Item value="merge" icon="git">
            Merge
          </Item>
          <Item value="duplicate" icon="copy">
            Duplicate
          </Item>
          <Sub icon="refresh" label="Convert to" items={[['subtask', 'Subtask'], ['doc', 'Doc'], ['milestone', 'Milestone']]} />
          <Item value="fields" icon="sliders">
            Custom fields
          </Item>
          <Sub icon="files" label="Templates" items={[['save-template', 'Save as template'], ['browse', 'Browse templates']]} />
        </MenuGroup>
        <MenuSeparator className="my-1 h-px bg-line" />
        <MenuGroup aria-label="Links" data-part="Menu group">
          <Sub icon="link" label="Relationships" items={[['waiting', 'Waiting on'], ['blocking', 'Blocking'], ['relate', 'Link a task']]} />
          <Sub icon="tag" label="Task type" items={[['type-task', 'Task'], ['type-candidate', 'Candidate'], ['type-milestone', 'Milestone']]} />
        </MenuGroup>
        <MenuSeparator className="my-1 h-px bg-line" />
        <MenuGroup aria-label="Time and email" data-part="Menu group">
          <Item value="timer" icon="play">
            Start timer
          </Item>
          <Item value="email" icon="mail">
            Add comments via email
          </Item>
        </MenuGroup>
        <MenuSeparator className="my-1 h-px bg-line" />
        <MenuGroup aria-label="Remove" data-part="Danger group">
          <Item value="archive" icon="archive">
            Archive
          </Item>
          <Item value="delete" icon="trash" danger>
            Delete
          </Item>
        </MenuGroup>
      </div>
      <div className="border-t border-line p-1">
        <MenuItem value="sharing" data-part="Sharing button" className="flex h-8 cursor-default items-center justify-center gap-1.5 rounded-(--radius-sm) bg-accent text-xs font-semibold text-(--accent-ink) outline-none data-highlighted:brightness-95">
          <I name="lock" size={14} />
          Sharing &amp; permissions
        </MenuItem>
      </div>
    </MenuContent>
  )
}

const DONE: Record<string, string> = {
  'copy-link': 'Link copied',
  'copy-id': 'ID copied',
  duplicate: 'Duplicated',
  archive: 'Archived',
  delete: 'Deleted',
}

export function ClickupRowMenu({ state }: P) {
  const [rows, setRows, add] = useRows()
  const [note, setNote] = useState('')
  const act = (id: string, name: string, v: string) => {
    if (v === 'delete' || v === 'archive') setRows((r) => r.filter((x) => x.id !== id))
    if (v === 'duplicate') setRows((r) => r.flatMap((x) => (x.id === id ? [x, { ...x, id: `${x.id}-copy`, name: `${x.name} (copy)` }] : [x])))
    setNote(`${DONE[v] ?? 'Done'}: ${name}`)
  }
  return (
    <CuGroupedFrame>
      <CuGroupedList
        rows={rows}
        onAdd={add}
        rowWrap={(c, row) => (
          <Menu key={`${c.id}-${state}`} defaultOpen={c.id === 'NW-202' && state !== 'Closed'} onAction={(v) => act(c.id, c.name, v)}>
            <MenuContextTrigger render={<div />}>
              {row}
            </MenuContextTrigger>
            <RowMenuContent />
          </Menu>
        )}
        rowEnd={(c) => (
          <MenuTrigger aria-label={`Actions for ${c.name}`} className="inline-grid size-6 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted data-open:bg-muted">
            <I name="more" size={14} />
          </MenuTrigger>
        )}
      />
      <p role="status" className="pointer-events-none absolute bottom-4 start-6 text-xs text-ink-3">
        {note}
      </p>
    </CuGroupedFrame>
  )
}

/* ── Status picker ────────────────────────────────────────────────────── */

export function ClickupStatusMenu({ state }: P) {
  const c = CANDIDATES[0]
  const [value, setValue] = useState<StatusName>(c.status)
  const [open, setOpen] = useState(state !== 'Closed')
  useEffect(() => setOpen(state !== 'Closed'), [state])
  const pick = (v: string) => {
    setValue(v as StatusName)
    setOpen(false)
  }
  const groups: [string, typeof STATUSES][] = [
    ['Statuses', STATUSES.filter((s) => !s.closed)],
    ['Closed', STATUSES.filter((s) => s.closed)],
  ]
  return (
    <div data-skin="clickup" className="w-full max-w-md text-sm text-ink">
      <div className="h-96 rounded-(--radius) border border-line bg-surface p-4">
        <p className="text-xs text-ink-3">{c.role}</p>
        <h3 className="mb-3 text-base font-semibold">{c.name}</h3>
        <div className="relative flex min-h-8 items-center gap-2">
          <span className="flex w-24 items-center gap-2 text-ink-2">
            <I name="circleHalf" size={16} className="text-ink-3" />
            Status
          </span>
          <Popover open={open} onOpenChange={setOpen}>
            <span className="inline-flex">
              <PopoverTrigger aria-label={`Status: ${value}. Change status`} className="inline-flex! h-auto! rounded-(--radius-sm) border-0! bg-transparent! p-0!">
                <StatusPill name={value} trailing={<I name="chevronDown" size={12} className="opacity-80" />} />
              </PopoverTrigger>
              <PopoverContent
                inline
                aria-label="Change status"
                className="absolute start-0 top-full z-30 mt-1 w-60 max-w-full overflow-hidden rounded-(--radius) border border-line bg-surface p-0 text-ink shadow-(--shadow-pop)"
              >
                <Command onAction={pick} filter="contains" autoHighlight loop>
                  <div data-part="Status search" className="flex h-9 items-center gap-2 border-b border-line px-3 text-ink-3">
                    <I name="search" size={14} />
                    <CommandInput aria-label="Search statuses" placeholder="Search…" className="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-xs text-ink outline-none" />
                  </div>
                  <CommandEmpty className="px-3 py-4 text-xs text-ink-3">No statuses match</CommandEmpty>
                  <CommandList className="max-h-72 overflow-y-auto p-1">
                    {groups.map(([g, items], gi) => (
                      <div key={g}>
                        {gi > 0 && <CommandSeparator className="my-1 h-px bg-line" />}
                        <CommandGroup data-part={g === 'Closed' ? 'Closed group' : 'Status group'}>
                          <CommandGroupLabel className="px-2 pt-1.5 pb-1 text-xs font-semibold text-ink-3">{g}</CommandGroupLabel>
                          {items.map((s) => (
                            <CommandItem key={s.name} value={s.name} label={s.name} className="flex h-8 cursor-default items-center gap-2 rounded-(--radius-sm) px-2 text-xs font-medium uppercase data-highlighted:bg-muted">
                              <span data-part="Status icon" className="inline-flex">
                                <StatusIcon name={s.name} size={14} />
                              </span>
                              {s.name}
                              {s.name === value && (
                                <>
                                  <span data-part="Current check" className="ms-auto inline-flex text-ink-2">
                                    <I name="check" size={14} />
                                  </span>
                                  <span className="sr-only">(current)</span>
                                </>
                              )}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </div>
                    ))}
                  </CommandList>
                </Command>
              </PopoverContent>
            </span>
          </Popover>
          <IconBtn label="Mark complete" icon="check" size="sm" onClick={() => setValue('Hired')} className="border-line" />
        </div>
        <div className="flex min-h-8 items-center gap-2 text-ink-2">
          <span className="flex w-24 items-center gap-2">
            <I name="user" size={16} className="text-ink-3" />
            Assignee
          </span>
          <Ava name={c.owner} size="xs" />
          <span className="text-xs text-ink">{c.owner}</span>
        </div>
        <div className="flex min-h-8 items-center gap-2 text-ink-2">
          <span className="flex w-24 items-center gap-2">
            <I name="calendar" size={16} className="text-ink-3" />
            Due
          </span>
          <Due c={c} />
        </div>
        <div className="flex min-h-8 items-center gap-2 text-ink-2">
          <span className="flex w-24 items-center gap-2">
            <I name="flag" size={16} className="text-ink-3" />
            Priority
          </span>
          <Flag level={c.priority} />
        </div>
      </div>
    </div>
  )
}
