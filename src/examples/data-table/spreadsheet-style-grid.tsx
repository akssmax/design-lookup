/**
 * Spreadsheet-style grid: a view toolbar (Hide fields, Filter, Sort, Group, Find) over a keyboard grid with one Tab
 * stop, arrows between cells and Enter to edit. Groups fold, and the bottom row sums the estimates.
 */
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from '@ui-sdk/react/input'
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@ui-sdk/react/menu'
import { Toolbar, ToolbarButton } from '@ui-sdk/react/toolbar'
import { DataTable, DataTableEditor, DataTableSheet } from '../components/DataTable'
import type { Col, TableApi } from '../components/DataTable'
import { tasks } from './rows'
import { Btn, I, cx } from '../_kit'
import { tone } from './_shared'
import type { P } from './_shared'

const statusTone = tone({ 'To do': 'neutral', 'In progress': 'info', Done: 'success', Blocked: 'critical' })
const taskCols: Col[] = [
  { key: 'task', label: 'Task', icon: 'edit', width: '13rem', freeze: 'start', primary: true, edit: true },
  { key: 'status', label: 'Status', icon: 'circleDot', width: '9rem', cell: statusTone('status') },
  { key: 'owner', label: 'Owner', icon: 'user', width: '8rem', edit: true },
  { key: 'tags', label: 'Tags', icon: 'tag', width: '11rem' },
  { key: 'due', label: 'Due', icon: 'calendar', width: '7rem' },
  { key: 'estimate', label: 'Estimate (h)', icon: 'hash', width: '8rem', align: 'end', edit: true, total: (r) => `Sum ${r.reduce((n, x) => n + Number(x.estimate), 0)}` },
]
const FILTERS: { key: string; label: string; options: string[] }[] = [
  { key: 'status', label: 'Status', options: ['To do', 'In progress', 'Done', 'Blocked'] },
  { key: 'tags', label: 'Tags', options: [...new Set(tasks.map((t) => String(t.tags)))] },
]
const SORT_FIELDS: [string, string][] = [
  ['task', 'Task'],
  ['owner', 'Owner'],
  ['due', 'Due'],
  ['estimate', 'Estimate'],
]
const GROUPS: [string, string][] = [
  ['', 'No grouping'],
  ['status', 'Status'],
  ['tags', 'Tags'],
  ['owner', 'Owner'],
]

/** Keyed to the table's own width mode (data-mode on its root), not the viewport. */
// design-lint-ignore DataTable's width modes are attributes, not theme tokens
const PHONE_LABEL = 'in-data-[mode=compact]:sr-only'
// design-lint-ignore DataTable's width modes are attributes, not theme tokens
const PHONE_FIND = 'relative flex w-40 min-w-0 items-center in-data-[mode=compact]:w-28'

const check = (
  <MenuItemIndicator keepMounted>
    <I name="check" size={14} />
  </MenuItemIndicator>
)
const tool = (on: boolean) =>
  cx('inline-flex! h-(--dt-control)! shrink-0 items-center gap-1.5 rounded-(--radius-sm) px-2! text-sm', on ? 'bg-(--accent-soft) text-(--ink)' : 'text-(--ink-2) hover:bg-(--muted)')

/** A toolbar button that opens a menu; its label says what is applied. */
function ToolMenu({ icon, label, on, children, onChecked }: { icon: Parameters<typeof I>[0]['name']; label: string; on: boolean; children: ReactNode; onChecked?: (on: boolean, value: string) => void }) {
  return (
    <Menu onCheckedChange={onChecked ? (c, d) => onChecked(c, String(d.value)) : undefined}>
      <ToolbarButton render={<MenuTrigger />} data-nav-plain="" className={tool(on)}>
        <I name={icon} size={16} />
        <span className={PHONE_LABEL}>{label}</span>
      </ToolbarButton>
      <MenuContent align="start" className="min-w-52">
        {children}
      </MenuContent>
    </Menu>
  )
}

function ViewBar({ t, shown, setShown, group, setGroup }: { t: TableApi; shown: string[]; setShown: (f: (s: string[]) => string[]) => void; group: string; setGroup: (g: string) => void }) {
  const hiddenCount = taskCols.length - shown.length
  const filterCount = Object.values(t.filters).reduce((n, v) => n + v.length, 0)
  const sortLabel = SORT_FIELDS.find(([k]) => k === t.sort?.key)?.[1]
  return (
    <div data-part="View toolbar" className="flex min-h-11 shrink-0 flex-wrap items-center gap-1 border-b border-(--line) px-2 py-1.5">
      <Toolbar aria-label="View options" className="flex min-w-0 flex-wrap items-center gap-0.5">
        <ToolMenu
          icon="eye"
          label={hiddenCount ? `${hiddenCount} hidden` : 'Hide fields'}
          on={hiddenCount > 0}
          onChecked={(on, key) => setShown((s) => (on ? [...s, key] : s.filter((k) => k !== key)))}
        >
          {taskCols.slice(1).map((c) => (
            <MenuCheckboxItem key={c.key} value={c.key} checked={shown.includes(c.key)}>
              {check}
              {c.label}
            </MenuCheckboxItem>
          ))}
        </ToolMenu>
        <ToolMenu
          icon="filter"
          label={filterCount ? `Filtered by ${filterCount}` : 'Filter'}
          on={filterCount > 0}
          onChecked={(on, v) => {
            const [key, value] = v.split('|')
            t.toggleFilter(key, value, on)
          }}
        >
          {FILTERS.map((f, i) => (
            <MenuGroup key={f.key}>
              {i > 0 && <MenuSeparator />}
              <MenuGroupLabel className="text-xs">{f.label} is</MenuGroupLabel>
              {f.options.map((o) => (
                <MenuCheckboxItem key={o} value={`${f.key}|${o}`} checked={!!t.filters[f.key]?.includes(o)}>
                  {check}
                  {o}
                </MenuCheckboxItem>
              ))}
            </MenuGroup>
          ))}
        </ToolMenu>
        <ToolMenu icon="sort" label={sortLabel ? `Sorted by ${sortLabel}` : 'Sort'} on={!!t.sort}>
          <MenuGroup>
            <MenuGroupLabel className="text-xs">Sort by</MenuGroupLabel>
            <MenuRadioGroup
              name="sort-field"
              value={t.sort?.key ?? ''}
              onValueChange={(v: string) => t.setSort(v ? { key: v, dir: t.sort?.dir ?? 'ascending' } : null)}
            >
              {[['', 'None'] as [string, string], ...SORT_FIELDS].map(([k, l]) => (
                <MenuRadioItem key={l} value={k}>
                  {check}
                  {l}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuGroup>
          <MenuSeparator />
          <MenuGroup>
            <MenuGroupLabel className="text-xs">Order</MenuGroupLabel>
            <MenuRadioGroup
              name="sort-dir"
              value={t.sort?.dir ?? 'ascending'}
              onValueChange={(v: string) => t.sort && t.setSort({ key: t.sort.key, dir: v as 'ascending' | 'descending' })}
            >
              {[
                ['ascending', 'Ascending (A → Z, 1 → 9)'],
                ['descending', 'Descending (Z → A, 9 → 1)'],
              ].map(([k, l]) => (
                <MenuRadioItem key={k} value={k} disabled={!t.sort}>
                  {check}
                  {l}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuGroup>
        </ToolMenu>
        <ToolMenu icon="layers" label={group ? `Grouped by ${GROUPS.find(([k]) => k === group)?.[1]}` : 'Group'} on={!!group}>
          <MenuRadioGroup name="group" value={group} onValueChange={(v: string) => setGroup(v)}>
            {GROUPS.map(([k, l]) => (
              <MenuRadioItem key={l} value={k}>
                {check}
                {l}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </ToolMenu>
      </Toolbar>
      <span className="ms-auto flex items-center gap-2">
        <label className={PHONE_FIND}>
          <I name="search" size={14} className="pointer-events-none absolute start-2.5 text-(--ink-3)" />
          <Input
            type="search"
            aria-label="Find in view"
            placeholder="Find"
            value={t.query}
            onChange={(e) => t.setQuery(e.currentTarget.value)}
            className="h-(--dt-control) w-full rounded-(--radius-sm) ps-8 text-sm"
          />
        </label>
        <Btn
          variant="primary"
          icon="plus"
          aria-label="Add task"
          className="h-(--dt-control)!"
          onClick={() => {
            const id = `t-new-${t.data.length}`
            t.clearAll()
            t.add({ id, task: 'New task', status: 'To do', owner: 'You', tags: 'Ops', due: 'Apr 30', estimate: 1 })
            requestAnimationFrame(() => t.edit(id, 'task'))
          }}
        >
          <span className={PHONE_LABEL}>Add task</span>
        </Btn>
      </span>
    </div>
  )
}

export function SpreadsheetStyleGrid({ state }: P) {
  const [shown, setShown] = useState(taskCols.map((c) => c.key))
  const [group, setGroup] = useState('status')
  return (
    <DataTable
      editor={DataTableEditor}
      skin="default"
      label="Team tasks"
      top={(t) => <ViewBar t={t} shown={shown} setShown={setShown} group={group} setGroup={setGroup} />}
      columns={taskCols.filter((c) => shown.includes(c.key))}
      rows={tasks}
      state={state}
      grid={DataTableSheet}
      numbers
      groupBy={group || undefined}
      summary
      resize
      lines="all"
      empty="No tasks match this view."
      className="[--dt-row:2rem]! [--dt-pad:0.5rem]! [--dt-font:0.8125rem]!"
    />
  )
}
