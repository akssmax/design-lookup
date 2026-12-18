import { useMemo, useState } from 'react'
import { useTable } from '@tanstack/react-table'
import type { RowSelectionState, SortingState } from '@tanstack/react-table'
import { Button } from '@ui-sdk/react/button'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuCheckboxItem, MenuContent, MenuGroupLabel, MenuItem, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Ava, Btn, I, IconBtn, btn, prevent } from '../_kit'
import type { IconName } from '../_kit'
import { CuCard, CuFrame, CuRail, CuTopBar } from '../components/clickup'
import { CuBulkBar, CuCheck, CuSortButton, ariaSort, cuColumns, cuFeatures, setIds } from '../components/cuTable'

type Kind = 'Docs' | 'Forms' | 'Whiteboards'
type Row = {
  name: string
  location: string
  updated: string
  ts: number
  by: string
}
type Hub = {
  one: string
  icon: IconName
  thumb: 'lines' | 'fields' | 'stickies'
  templates: string[]
  rows: Row[]
}

const ME = 'Maya Chen'
const RC = cuColumns<Row>()
const COLUMNS = RC.columns([
  RC.accessor('name', { header: 'Name', sortFn: 'alphanumeric', filterFn: 'includesString' }),
  RC.accessor('location', { header: 'Location', sortFn: 'text' }),
  RC.accessor('ts', { header: 'Date updated', sortFn: 'basic' }),
  RC.accessor('by', { header: 'Created by', sortFn: 'text', filterFn: 'equals' }),
])
// Forms live under More in the rail
const railFor = (k: Kind) => (k === 'Forms' ? 'More' : k)

const HUBS: Record<Kind, Hub> = {
  Docs: {
    one: 'Doc',
    icon: 'doc',
    thumb: 'lines',
    templates: ['Meeting notes', 'Project brief', 'Product spec', 'Team wiki'],
    rows: [
      {
        name: 'Q1 launch plan',
        location: 'Product · Roadmap',
        updated: 'Dec 16',
        ts: 16,
        by: 'Maya Chen',
      },
      {
        name: 'Onboarding handbook',
        location: 'People · Wiki',
        updated: 'Dec 15',
        ts: 15,
        by: 'Sam Okafor',
      },
      {
        name: 'Payments API notes',
        location: 'Engineering · Backend',
        updated: 'Dec 14',
        ts: 14,
        by: 'Lena Novak',
      },
      {
        name: 'Weekly sync, Dec 10',
        location: 'Product · Meetings',
        updated: 'Dec 10',
        ts: 10,
        by: 'Tomás Ortega',
      },
      {
        name: 'Brand voice guide',
        location: 'Marketing · Wiki',
        updated: 'Dec 8',
        ts: 8,
        by: 'Maya Chen',
      },
      {
        name: 'Churn study 2026',
        location: 'Data · Research',
        updated: 'Dec 3',
        ts: 3,
        by: 'Aiko Tanaka',
      },
    ],
  },
  Forms: {
    one: 'Form',
    icon: 'clipboard',
    thumb: 'fields',
    templates: ['Feedback survey', 'Bug report', 'Event sign-up', 'IT request'],
    rows: [
      {
        name: 'Beta feedback',
        location: 'Product · Research',
        updated: 'Dec 16',
        ts: 16,
        by: 'Tomás Ortega',
      },
      {
        name: 'Bug intake',
        location: 'Engineering · Triage',
        updated: 'Dec 15',
        ts: 15,
        by: 'Priya Raman',
      },
      {
        name: 'Holiday party RSVP',
        location: 'People · Events',
        updated: 'Dec 12',
        ts: 12,
        by: 'Sam Okafor',
      },
      {
        name: 'Laptop request',
        location: 'IT · Requests',
        updated: 'Dec 9',
        ts: 9,
        by: 'Jonas Weber',
      },
      {
        name: 'Design review request',
        location: 'Design · Intake',
        updated: 'Dec 5',
        ts: 5,
        by: 'Maya Chen',
      },
    ],
  },
  Whiteboards: {
    one: 'Whiteboard',
    icon: 'grid',
    thumb: 'stickies',
    templates: ['Retrospective', 'Mind map', 'User flow', 'Brainstorm'],
    rows: [
      {
        name: 'Sprint 24 retro',
        location: 'Engineering · Sprints',
        updated: 'Dec 16',
        ts: 16,
        by: 'Jonas Weber',
      },
      {
        name: 'Checkout user flow',
        location: 'Design · Flows',
        updated: 'Dec 14',
        ts: 14,
        by: 'Maya Chen',
      },
      {
        name: '2027 planning ideas',
        location: 'Product · Roadmap',
        updated: 'Dec 11',
        ts: 11,
        by: 'Tomás Ortega',
      },
      {
        name: 'Support journey map',
        location: 'Support · Research',
        updated: 'Dec 7',
        ts: 7,
        by: 'Sam Okafor',
      },
    ],
  },
}

function Thumb({ kind }: { kind: Hub['thumb'] }) {
  return (
    <div aria-hidden="true" className="flex h-16 flex-col gap-1 overflow-hidden rounded-(--radius-sm) bg-muted p-2">
      {kind === 'lines' && (
        <>
          <span className="h-1.5 w-1/2 rounded-full bg-line-strong" />
          <span className="h-1 w-full rounded-full bg-line" />
          <span className="h-1 w-5/6 rounded-full bg-line" />
          <span className="h-1 w-2/3 rounded-full bg-line" />
        </>
      )}
      {kind === 'fields' &&
        [0, 1, 2].map((i) => (
          <span key={i} className="flex items-center gap-1">
            <span className="h-1 w-4 rounded-full bg-line-strong" />
            <span className="h-2.5 flex-1 rounded-sm border border-line bg-surface" />
          </span>
        ))}
      {kind === 'stickies' && (
        <span className="flex flex-1 items-center justify-center gap-2">
          <span className="size-6 rounded-sm bg-accent-soft" />
          <span className="h-px w-3 bg-line-strong" />
          <span className="size-6 rounded-full border border-line-strong bg-surface" />
          <span className="h-px w-3 bg-line-strong" />
          <span className="size-6 rounded-sm bg-line" />
        </span>
      )}
    </div>
  )
}

/** The same header + create block + table hub, reused per object type. */
export function ClickupResourceHub({ state = 'Docs' }: { state?: string }) {
  const kind: Kind = state in HUBS ? (state as Kind) : 'Docs'
  const hub = HUBS[kind]
  const [q, setQ] = useState('')
  const [prompt, setPrompt] = useState('')
  const [mine, setMine] = useState(false)
  const [sorting, setSorting] = useState<SortingState>([{ id: 'ts', desc: true }])
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const [removed, setRemoved] = useState<string[]>([])
  const data = useMemo(() => hub.rows.filter((r) => !removed.includes(r.name)), [hub, removed])
  const columnFilters = [...(q.trim() ? [{ id: 'name', value: q.trim() }] : []), ...(mine ? [{ id: 'by', value: ME }] : [])]
  const table = useTable({
    features: cuFeatures,
    columns: COLUMNS,
    data,
    getRowId: (r) => r.name,
    state: { sorting, columnFilters, rowSelection },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
  })
  const rows = table.getRowModel().rows
  const sort = sorting[0]?.id === 'name' ? 'name' : 'updated'
  const setSort = (v: string) => setSorting(v === 'name' ? [{ id: 'name', desc: false }] : [{ id: 'ts', desc: true }])
  const picked = data.filter((r) => rowSelection[r.name]).map((r) => r.name)
  const ids = rows.map((r) => r.id)
  const n = ids.filter((id) => rowSelection[id]).length
  const col = (id: string) => table.getColumn(id)!

  const [rail, setRail] = useState(railFor(kind))
  return (
    <CuFrame>
      <CuTopBar />
      <div className="flex min-h-0 flex-1">
        <CuRail active={rail} onSelect={setRail} className="hidden @md:flex" />
        <div className="flex min-w-0 flex-1 p-1.5 pt-0">
          <CuCard className="@container relative">
            <header data-part="Hub header" className="flex h-11 shrink-0 items-center gap-2 px-4">
              <I name={hub.icon} className="text-ink-2" />
              <h2 className="min-w-0 flex-1 truncate text-base font-semibold">All {kind}</h2>
              <span className="hidden @lg:contents">
                <Btn size="sm" variant="ghost" icon="upload">
                  Import
                </Btn>
              </span>
              <div role="group" aria-label={`New ${hub.one}`} data-part="New button" className="inline-flex items-stretch">
                <Button className={btn('primary', 'sm', 'rounded-e-none')}>
                  <I name="plus" size={14} />
                  New<span className="hidden @md:inline"> {hub.one}</span>
                </Button>
                <span aria-hidden="true" className="w-px self-stretch bg-(--accent-ink) opacity-30" />
                <Menu>
                  <MenuTrigger aria-label={`More ways to create a ${hub.one}`} className={btn('primary', 'sm', 'size-7 min-w-0 rounded-s-none px-0')}>
                    <I name="chevronDown" size={14} />
                  </MenuTrigger>
                  <MenuContent align="end" className="min-w-48">
                    <MenuItem>
                      <I name="plus" size={14} /> Blank {hub.one}
                    </MenuItem>
                    <MenuItem>
                      <I name="layers" size={14} /> From a template
                    </MenuItem>
                    <MenuItem>
                      <I name="upload" size={14} /> Import a file
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </div>
            </header>

            <div className="min-h-0 flex-1 overflow-auto">
              <section aria-label={`Create a ${hub.one}`} className="flex flex-col gap-3 px-4 pt-4">
                <div
                  data-part="AI create composer"
                  className="flex items-center gap-2 rounded-(--radius) border border-line-strong bg-surface py-1 ps-3 pe-1 shadow-(--cu-e1) focus-within:border-accent"
                >
                  <I name="sparkle" className="text-accent" />
                  <Input
                    aria-label={`Describe the ${hub.one} to create`}
                    placeholder="Describe what you want to create…"
                    value={prompt}
                    onValueChange={setPrompt}
                    className="h-8 min-w-0 flex-1 border-0 bg-transparent px-0 text-sm shadow-none outline-none"
                  />
                  <IconBtn label="Create with AI" icon="arrowUp" size="sm" disabled={!prompt.trim()} className="bg-accent text-(--accent-ink) hover:bg-accent hover:text-(--accent-ink)" />
                </div>
                <ul data-part="Template cards" aria-label="Templates" className="grid grid-cols-2 gap-2 @2xl:grid-cols-4">
                  {hub.templates.map((t) => (
                    <li key={t}>
                      <a
                        href="#"
                        onClick={prevent}
                        className="flex flex-col gap-2 rounded-(--radius) border border-line p-2 hover:border-line-strong hover:bg-muted focus-visible:outline-2 focus-visible:outline-accent"
                      >
                        <Thumb kind={hub.thumb} />
                        <span className="truncate text-xs font-medium">{t}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>

              <section data-part="Resource table" aria-label={`All ${kind}`} className="px-4 pt-4 pb-4">
                <div className="flex h-9 items-center gap-1">
                  <h3 className="min-w-0 flex-1 truncate text-xs font-semibold text-ink-2">
                    {rows.length} {rows.length === 1 ? hub.one : kind}
                  </h3>
                  <Menu>
                    <MenuTrigger className={btn(mine ? 'outline' : 'ghost', 'sm')}>
                      <I name="filter" size={14} />
                      <span className="hidden @md:inline">Filters</span>
                      {mine && <span className="tabular-nums">1</span>}
                    </MenuTrigger>
                    <MenuContent align="end" className="min-w-44">
                      <MenuCheckboxItem value="mine" checked={mine} onCheckedChange={setMine} closeOnSelect={false}>
                        <MenuItemIndicator>
                          <I name="check" size={14} />
                        </MenuItemIndicator>
                        Created by me
                      </MenuCheckboxItem>
                    </MenuContent>
                  </Menu>
                  <Menu>
                    <MenuTrigger className={btn('ghost', 'sm')}>
                      <I name="sort" size={14} />
                      <span className="hidden @md:inline">Sort</span>
                    </MenuTrigger>
                    <MenuContent align="end" className="min-w-44">
                      <MenuRadioGroup value={sort} onValueChange={(v) => v && setSort(v)}>
                        <MenuGroupLabel>Sort by</MenuGroupLabel>
                        <MenuRadioItem value="updated" closeOnSelect>
                          <MenuItemIndicator>
                            <I name="check" size={14} />
                          </MenuItemIndicator>
                          Date updated
                        </MenuRadioItem>
                        <MenuRadioItem value="name" closeOnSelect>
                          <MenuItemIndicator>
                            <I name="check" size={14} />
                          </MenuItemIndicator>
                          Name
                        </MenuRadioItem>
                      </MenuRadioGroup>
                    </MenuContent>
                  </Menu>
                  <label className="flex h-7 w-28 items-center gap-1 rounded-(--radius-sm) border border-line px-2 focus-within:border-accent @md:w-44">
                    <I name="search" size={14} className="text-ink-3" />
                    <Input
                      aria-label={`Search ${kind}`}
                      placeholder="Search"
                      value={q}
                      onValueChange={setQ}
                      className="h-6 min-w-0 flex-1 border-0 bg-transparent px-0 text-xs shadow-none outline-none"
                    />
                  </label>
                </div>
                <table className="w-full table-fixed text-sm">
                  <thead>
                    <tr className="h-8 border-b border-line text-start text-xs text-ink-3">
                      <th scope="col" className="w-8 p-0">
                        <span className="grid place-items-center">
                          <CuCheck
                            label={`Select all ${kind.toLowerCase()}`}
                            checked={n === 0 ? false : n === ids.length ? true : 'indeterminate'}
                            onChange={(on) => table.setRowSelection((x) => setIds(x, ids, on))}
                          />
                        </span>
                      </th>
                      <th scope="col" aria-sort={ariaSort(col('name'))} className="text-start font-medium">
                        <CuSortButton column={col('name')}>Name</CuSortButton>
                      </th>
                      <th scope="col" aria-sort={ariaSort(col('location'))} className="hidden w-44 text-start font-medium @lg:table-cell">
                        <CuSortButton column={col('location')}>Location</CuSortButton>
                      </th>
                      <th scope="col" aria-sort={ariaSort(col('ts'))} className="hidden w-28 text-start font-medium @md:table-cell">
                        <CuSortButton column={col('ts')}>Date updated</CuSortButton>
                      </th>
                      <th scope="col" className="w-10 text-start font-medium @xl:w-36">
                        <span className="sr-only @xl:not-sr-only">Created by</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => {
                      const r = row.original
                      return (
                        <tr key={r.name} data-selected={row.getIsSelected() ? '' : undefined} className="group/r h-9 border-b border-line hover:bg-muted data-selected:bg-accent-soft">
                          <td className="p-0">
                            <span className="grid place-items-center">
                              <CuCheck
                                label={`Select ${r.name}`}
                                checked={row.getIsSelected()}
                                onChange={(on) => row.toggleSelected(on)}
                                className={picked.length ? undefined : 'opacity-0 group-hover/r:opacity-100 focus-visible:opacity-100'}
                              />
                            </span>
                          </td>
                          <td className="truncate pe-2">
                            <a href="#" onClick={prevent} className="inline-flex max-w-full items-center gap-2 hover:underline">
                              <I name={hub.icon} size={14} className="text-ink-3" />
                              <span className="truncate">{r.name}</span>
                            </a>
                          </td>
                          <td className="hidden truncate pe-2 text-xs text-ink-2 @lg:table-cell">{r.location}</td>
                          <td className="hidden text-xs text-ink-2 tabular-nums @md:table-cell">{r.updated}</td>
                          <td>
                            <span className="flex items-center gap-2">
                              <Ava name={r.by} size="xs" />
                              <span className="hidden truncate text-xs text-ink-2 @xl:inline">{r.by}</span>
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                    {rows.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-xs text-ink-3">
                          No {kind.toLowerCase()} match{q.trim() ? ` “${q.trim()}”` : ' these filters'}.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </section>
            </div>
            <CuBulkBar count={picked.length} noun={hub.one.toLowerCase()} onClear={() => table.resetRowSelection()}>
              <Btn
                size="sm"
                variant="ghost"
                icon="trash"
                onClick={() => {
                  setRemoved((r) => [...r, ...picked])
                  table.resetRowSelection()
                }}
              >
                Delete
              </Btn>
            </CuBulkBar>
          </CuCard>
        </div>
      </div>
    </CuFrame>
  )
}
