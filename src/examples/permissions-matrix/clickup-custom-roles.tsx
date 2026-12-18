/**
 * Pattern as seen in ClickUp: Role Permissions puts each role in a column and each permission in a row, grouped under
 * headings with a search box. A custom role starts from Admin, Member or Guest; cells it still inherits are marked.
 */
import { useState } from 'react'
import { useTable } from '@tanstack/react-table'
import type { ColumnFiltersState, ExpandedState } from '@tanstack/react-table'
import { Button } from '@ui-sdk/react/button'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { I, btn, cx } from '../_kit'
import { CuCard, CuFrame } from '../components/clickup'
import { cuColumns, cuFeatures, groupRows, openGroups } from '../components/cuTable'

type Base = 'Admin' | 'Member' | 'Guest'
const GROUPS: [string, [string, Record<Base, boolean>][]][] = [
  [
    'Workspace',
    [
      ['Invite people', { Admin: true, Member: true, Guest: false }],
      ['Manage integrations', { Admin: true, Member: false, Guest: false }],
      ['Create Spaces', { Admin: true, Member: true, Guest: false }],
    ],
  ],
  [
    'Tasks',
    [
      ['Delete tasks', { Admin: true, Member: true, Guest: false }],
      ['Edit statuses', { Admin: true, Member: false, Guest: false }],
      ['Export to CSV', { Admin: true, Member: true, Guest: false }],
    ],
  ],
  [
    'Time',
    [
      ['Track time', { Admin: true, Member: true, Guest: true }],
      ["See others' time", { Admin: true, Member: false, Guest: false }],
    ],
  ],
]
const BASES: Base[] = ['Admin', 'Member', 'Guest']
type Perm = { group: string; perm: string; vals: Record<Base, boolean> }
const DATA: Perm[] = GROUPS.flatMap(([group, rows]) => rows.map(([perm, vals]) => ({ group, perm, vals })))
const GROUP_NAMES = GROUPS.map(([g]) => g)
const PC = cuColumns<Perm>()
const COLUMNS = PC.columns([
  PC.accessor('group', { header: 'Group' }),
  PC.accessor('perm', { header: 'Permission', filterFn: 'includesString' }),
  ...BASES.map((b) => PC.accessor((r) => r.vals[b], { id: b, header: b })),
])

export function ClickupCustomRoles() {
  const [base, setBase] = useState<Base>('Member')
  const [custom, setCustom] = useState<Record<string, boolean>>({ 'Edit statuses': true })
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [expanded, setExpanded] = useState<ExpandedState>(() => openGroups('group', GROUP_NAMES))
  const table = useTable({
    features: cuFeatures,
    columns: COLUMNS,
    data: DATA,
    getRowId: (r) => r.perm,
    initialState: { grouping: ['group'] },
    state: { columnFilters, expanded },
    onColumnFiltersChange: setColumnFilters,
    onExpandedChange: setExpanded,
    autoResetExpanded: false,
  })
  const query = String(table.getColumn('perm')!.getFilterValue() ?? '')
  const setQuery = (v: string) => table.getColumn('perm')!.setFilterValue(v || undefined)
  const groups = groupRows(
    table.getRowModel().rows.filter((r) => r.getIsGrouped()),
    GROUP_NAMES,
  )
  const head = 'h-10 px-3 text-start text-xs font-semibold text-ink-2'
  return (
    <CuFrame className="p-1.5">
      <CuCard className="@container">
        <header className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line px-4 py-3">
          <div className="me-auto">
            <h1 className="text-base font-semibold">Role permissions</h1>
            <p className="text-xs text-ink-2">Changes apply to everyone with the role right away.</p>
          </div>
          <label className="flex h-8 items-center gap-2 rounded-(--radius-sm) border border-line bg-surface px-2">
            <I name="search" size={14} className="text-ink-3" />
            <Input
              aria-label="Search permissions"
              placeholder="Search permissions"
              value={query}
              onValueChange={setQuery}
              className="h-7 w-36 border-0 bg-transparent p-0 text-sm shadow-none outline-none placeholder:text-ink-3"
            />
          </label>
          <Menu>
            <MenuTrigger className={btn('primary', 'sm')}>
              <I name="plus" size={14} />
              Create a role
            </MenuTrigger>
            <MenuContent align="end" className="min-w-52">
              {BASES.map((b) => (
                <MenuItem
                  key={b}
                  onClick={() => {
                    setBase(b)
                    setCustom({})
                  }}
                  className="text-sm"
                >
                  Start from {b}
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        </header>
        <div className="min-h-0 flex-1 overflow-auto">
          <table className="w-full border-collapse text-sm">
            {/* design-lint-ignore a sticky header keeps its rule as a shadow, since borders scroll away with border-collapse */}
            <thead data-part="Role columns" className="sticky top-0 z-10 bg-surface shadow-[0_1px_0_var(--line)]">
              <tr>
                <th scope="col" className={head}>
                  Permission
                </th>
                {BASES.map((b) => (
                  <th key={b} scope="col" className={`${head} w-20 text-center`}>
                    {b}
                  </th>
                ))}
                <th scope="col" className={`${head} w-36 text-center text-ink`}>
                  Content lead
                  <span className="block text-xs font-normal text-ink-2">Custom · from {base}</span>
                </th>
              </tr>
            </thead>
            <tbody data-part="Permission rows">
              {groups.map((g) => {
                const open = g.getIsExpanded()
                return [
                  <tr key={g.id}>
                    <th scope="colgroup" colSpan={5} className="bg-(--cu-subtle) px-1 py-1 text-start">
                      <Button
                        aria-expanded={open}
                        onClick={() => g.toggleExpanded()}
                        className="flex h-6 items-center gap-1 rounded-(--radius-sm) border-0 bg-transparent px-2 text-xs font-semibold tracking-wide text-ink-2 uppercase hover:bg-muted"
                      >
                        <I name="chevronRight" size={12} className={cx('transition-transform', open && 'rotate-90')} />
                        {String(g.groupingValue)}
                        <span className="font-normal tabular-nums text-ink-3 normal-case">{g.subRows.length}</span>
                      </Button>
                    </th>
                  </tr>,
                  ...(open ? g.subRows : []).map((r) => {
                    const { perm: p, vals } = r.original
                    const own = p in custom
                    const on = own ? custom[p] : vals[base]
                    return (
                      <tr key={r.id} className="border-b border-line">
                        <th scope="row" className="h-10 px-3 text-start font-normal">
                          {p}
                        </th>
                        {BASES.map((b) => (
                          <td key={b} className="text-center">
                            {r.getValue(b) ? (
                              <I name="check" size={14} className="inline text-ink" aria-label="Allowed" />
                            ) : (
                              <span className="text-ink-3">
                                —<span className="sr-only">Not allowed</span>
                              </span>
                            )}
                          </td>
                        ))}
                        <td className="text-center">
                          <span className="inline-flex items-center gap-2">
                            <Switch aria-label={`${p} for Content lead`} checked={on} onCheckedChange={(v) => setCustom((c) => ({ ...c, [p]: v }))}>
                              <SwitchThumb />
                            </Switch>
                            {own ? (
                              <span className="w-16 text-start text-xs text-ink-2">Changed</span>
                            ) : (
                              <span data-part="Inherited indicator" className="flex w-16 items-center gap-1 text-start text-xs text-ink-2" title={`Same as ${base}`}>
                                <I name="link" size={12} />
                                {base}
                              </span>
                            )}
                          </span>
                        </td>
                      </tr>
                    )
                  }),
                ]
              })}
            </tbody>
          </table>
          {!groups.length && <p className="p-4 text-sm text-ink-2">No permission matches “{query}”.</p>}
        </div>
      </CuCard>
    </CuFrame>
  )
}
