/* Carbon: title, a toolbar with expandable search, a filter panel, settings and the primary button; a blue batch bar on selection; expandable rows; full pagination. */
import { useRef, useState } from 'react'
import { Checkbox, CheckboxGroup, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuCheckboxItem, MenuContent, MenuItemIndicator, MenuTrigger } from '@ui-sdk/react/menu'
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'
import { Toolbar, ToolbarButton } from '@ui-sdk/react/toolbar'
import { DataTable, DataTableToolbar, PagerRange } from '../components/DataTable'
import type { Col, TableApi, ToolbarProps } from '../components/DataTable'
import { I, Tip, cx } from '../_kit'
import { servers } from './rows'
import { tone } from './_shared'
import type { P } from './_shared'
import '../skins/carbon.css'

const serverTone = tone({
  Running: 'success',
  Stopped: 'neutral',
  Starting: 'info',
  Failed: 'critical',
})
const serverCols: Col[] = [
  { key: 'name', label: 'Name', primary: true, sort: true },
  { key: 'status', label: 'Status', sort: true, cell: serverTone('status') },
  { key: 'zone', label: 'Zone', sort: true, hide: 'compact' },
  { key: 'cpu', label: 'vCPU', sort: true, hide: 'medium' },
  { key: 'memory', label: 'Memory', sort: true, hide: 'medium' },
  { key: 'ip', label: 'Private IP', hide: 'compact' },
]
/* ── Filter panel ─────────────────────────────────────────────────────── */

const FACETS: { key: string; label: string; options: string[] }[] = [
  {
    key: 'status',
    label: 'Status',
    options: ['Running', 'Stopped', 'Starting', 'Failed'],
  },
  {
    key: 'zone',
    label: 'Zone',
    options: ['us-south-1', 'us-south-2', 'eu-de-1', 'eu-gb-2', 'jp-tok-1'],
  },
]
type Chosen = Record<string, string[]>

/** Carbon's toolbar filter: a funnel opens a panel of checkbox groups; nothing changes until Apply filter. */
function FilterPanel({ table: t }: { table: TableApi }) {
  // The panel writes the table's own column filters, so the applied ones show as removable tags under the toolbar.
  const chosen: Chosen = Object.fromEntries(FACETS.map((f) => [f.key, t.filters[f.key] ?? []]))
  const setChosen = (c: Chosen) => FACETS.forEach((f) => t.setFilter(f.key, c[f.key] ?? []))
  const [draft, setDraft] = useState<Chosen>(chosen)
  const count = Object.values(chosen).reduce((n, v) => n + v.length, 0)
  const draftCount = Object.values(draft).reduce((n, v) => n + v.length, 0)
  return (
    <Popover onOpenChange={(o) => o && setDraft(chosen)}>
      <Tip label="Filter">
        <ToolbarButton
          render={<PopoverTrigger />}
          data-nav-plain=""
          aria-label={`Filter${count ? `, ${count} applied` : ''}`}
          className={cx('relative grid size-(--dt-toolbar)! place-items-center hover:bg-(--dt-hover)', count ? 'bg-(--dt-hover) text-(--ink)' : 'text-(--ink-2)')}
        >
          <I name="funnel" size={16} />
          {count > 0 && (
            <span aria-hidden="true" className="absolute top-2 end-2 grid size-4 place-items-center rounded-full bg-(--accent) text-xs font-medium text-(--accent-ink)">
              {count}
            </span>
          )}
        </ToolbarButton>
      </Tip>
      <PopoverContent align="end" aria-label="Filter servers" className="flex w-72 flex-col bg-(--surface) p-0 text-sm text-(--ink) shadow-(--shadow-pop)">
        <div className="flex max-h-72 flex-col gap-4 overflow-y-auto p-4">
          {FACETS.map((f) => (
            <fieldset key={f.key} className="flex flex-col gap-1">
              <legend className="mb-2 text-xs text-(--ink-3)">{f.label}</legend>
              <CheckboxGroup aria-label={f.label} value={draft[f.key] ?? []} onValueChange={(v: string[]) => setDraft((d) => ({ ...d, [f.key]: v }))} className="flex flex-col">
                {f.options.map((o) => (
                  <label key={o} className="flex h-8 cursor-pointer items-center gap-2 text-(length:--dt-font)">
                    <Checkbox value={o} data-dt-check="">
                      <CheckboxIndicator>
                        <I name="check" size={12} strokeWidth={2.5} />
                      </CheckboxIndicator>
                    </Checkbox>
                    {o}
                  </label>
                ))}
              </CheckboxGroup>
            </fieldset>
          ))}
        </div>
        <div className="grid grid-cols-2">
          <PopoverClose
            render={<ToolbarButton />}
            data-nav-plain=""
            disabled={!draftCount && !count}
            onClick={() => setChosen({})}
            className="h-12! bg-(--ink-2) px-4! text-start text-sm text-(--paper) hover:bg-(--ink) disabled:opacity-50"
          >
            Reset filters
          </PopoverClose>
          <PopoverClose render={<ToolbarButton />} data-nav-plain="" onClick={() => setChosen(draft)} className="h-12! bg-(--accent) px-4! text-start text-sm text-(--accent-ink) hover:brightness-95">
            Apply filter
          </PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  )
}

/** Search that sits as an icon until opened, then takes the toolbar's free space; empty and unfocused, it folds back. */
function ExpandSearch({ label, query, onQuery }: { label: string; query: string; onQuery: (q: string) => void }) {
  const [open, setOpen] = useState(!!query)
  const input = useRef<HTMLInputElement>(null)
  return open ? (
    <label className="relative flex h-full min-w-0 flex-1 items-center bg-(--dt-hover)">
      <I name="search" size={16} className="pointer-events-none absolute start-3 text-(--ink-2)" />
      <Input
        ref={input}
        autoFocus
        type="search"
        aria-label={label}
        placeholder={label}
        value={query}
        onChange={(e) => onQuery(e.currentTarget.value)}
        onBlur={() => !query && setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            onQuery('')
            setOpen(false)
          }
        }}
        className="h-full! w-full rounded-none! border-0! bg-transparent! ps-10! text-sm shadow-none!"
      />
    </label>
  ) : (
    <Tip label={label}>
      <ToolbarButton data-nav-plain="" aria-label={label} onClick={() => setOpen(true)} className="ms-auto grid size-(--dt-toolbar)! place-items-center text-(--ink-2) hover:bg-(--dt-hover)">
        <I name="search" size={16} />
      </ToolbarButton>
    </Tip>
  )
}

/** Carbon's toolbar: everything right-aligned in one 48px row, the primary button flush at the end; the batch bar replaces it on selection. */
function CarbonToolbar(p: ToolbarProps) {
  if (p.batch && p.selected > 0) return <DataTableToolbar {...p} />
  const settings = p.actions?.find((a) => a.kind === 'columns')
  const primary = p.actions?.find((a) => a.primary)
  return (
    <div data-part="Table toolbar" className="flex h-(--dt-toolbar) shrink-0 items-center bg-(--dt-toolbar-bg)">
      <Toolbar aria-label={`${p.label} actions`} className="flex h-full min-w-0 flex-1 items-center justify-end">
        <ExpandSearch label={p.search ?? 'Search'} query={p.query} onQuery={p.onQuery} />
        {p.table && <FilterPanel table={p.table} />}
        {settings && p.columnsMenu && (
          <Menu onCheckedChange={(on, d) => p.columnsMenu!.onToggle(String(d.value), on)}>
            <Tip label={settings.label}>
              <ToolbarButton render={<MenuTrigger />} aria-label={settings.label} data-nav-plain="" className="grid size-(--dt-toolbar)! place-items-center text-(--ink-2) hover:bg-(--dt-hover)">
                <I name="settings" size={16} />
              </ToolbarButton>
            </Tip>
            <MenuContent align="end" className="min-w-48">
              {p.columnsMenu.columns.map((c) => (
                <MenuCheckboxItem key={c.key} value={c.key} checked={!p.columnsMenu!.hidden.includes(c.key)} disabled={c.primary}>
                  <MenuItemIndicator keepMounted>
                    <I name="check" size={14} />
                  </MenuItemIndicator>
                  {c.label}
                </MenuCheckboxItem>
              ))}
            </MenuContent>
          </Menu>
        )}
        {primary && (
          <ToolbarButton
            data-nav-plain=""
            onClick={() => p.onAction?.(primary.label, primary.kind)}
            className={cx(
              'flex h-full! shrink-0 items-center gap-8 bg-(--accent) text-sm text-(--accent-ink) hover:brightness-95',
              p.mode === 'compact' ? 'w-(--dt-toolbar)! justify-center' : 'ps-4! pe-3!',
            )}
            aria-label={p.mode === 'compact' ? primary.label : undefined}
          >
            {p.mode !== 'compact' && primary.label}
            <I name="plus" size={16} />
          </ToolbarButton>
        )}
      </Toolbar>
    </div>
  )
}

export function CarbonDataTable({ state }: P) {
  return (
    <DataTable
      toolbar={CarbonToolbar}
      skin="carbon"
      label="Virtual servers"
      title="Virtual servers"
      description="Instances in your account, refreshed every minute."
      columns={serverCols}
      rows={servers}
      state={state}
      search="Search servers"
      actions={[
        {
          label: 'Table settings',
          icon: 'settings',
          iconOnly: true,
          kind: 'columns',
        },
        { label: 'Create server', icon: 'plus', primary: true },
      ]}
      batch={['Stop', 'Restart', 'Delete']}
      noun={['server', 'servers']}
      onAction={(a, ids, t) => {
        const n = `${ids.length} server${ids.length === 1 ? '' : 's'}`
        if (a === 'Stop' || a === 'Restart') {
          t.update(ids, { status: a === 'Stop' ? 'Stopped' : 'Starting' })
          return `${n} ${a === 'Stop' ? 'stopping' : 'restarting'}`
        }
        if (a === 'Create server') {
          const name = `web-dev-${String(t.data.length + 1).padStart(2, '0')}`
          t.clearAll()
          t.setSort(null)
          t.add({
            id: `s-new-${t.data.length}`,
            name,
            status: 'Starting',
            zone: 'eu-de-1',
            cpu: '2 vCPU',
            memory: '8 GB',
            ip: `10.240.9.${t.data.length + 10}`,
            image: 'Ubuntu 24.04',
            created: 'Dec 18',
          })
          return `${name} created — starting now`
        }
      }}
      select
      expand={(r) => (
        // design-lint-ignore label/value pairs: labels size to content
        <dl className="grid max-w-xl grid-cols-[auto_1fr] gap-x-6 gap-y-1">
          <dt className="text-(--ink-3)">Image</dt>
          <dd>{r.image}</dd>
          <dt className="text-(--ink-3)">Size</dt>
          <dd>
            {r.cpu}, {r.memory}
          </dd>
          <dt className="text-(--ink-3)">Created</dt>
          <dd>{r.created}, 2027</dd>
          <dt className="text-(--ink-3)">Boot volume</dt>
          <dd>100 GB general purpose</dd>
        </dl>
      )}
      pager={PagerRange}
      pageSize={10}
      sizes={[10, 20, 30]}
      className="bg-(--paper) p-4"
    />
  )
}
