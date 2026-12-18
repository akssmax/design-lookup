/**
 * Paginated index table: search, a Filter menu (Status and Plan, with counts) whose choices show as removable chips,
 * sortable headers (a Sort menu on phones, where headers are gone), selection with bulk actions, rows per page and
 * numbered pages. Below 640px the rows stack.
 */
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
import { DataTable, DataTableStack, DataTableToolbar, PagerNumbered } from '../components/DataTable'
import type { Col, Row, TableApi } from '../components/DataTable'
import { customers } from './rows'
import { I, btn } from '../_kit'
import { tone } from './_shared'
import type { P } from './_shared'

const STATUS = ['Active', 'Invited', 'Suspended']
const PLAN = ['Free', 'Pro', 'Business']
const people: Row[] = customers.map((c, i) => ({
  ...c,
  status: STATUS[[0, 0, 1, 0, 2, 0, 0, 1][i % 8]],
  plan: PLAN[(i * 5) % 7 < 3 ? 0 : (i * 5) % 7 < 5 ? 1 : 2],
}))
const FACETS: { key: string; label: string; options: string[] }[] = [
  { key: 'status', label: 'Status', options: STATUS },
  { key: 'plan', label: 'Plan', options: PLAN },
]
const SORTS: [string, string][] = [
  ['name:ascending', 'Name, A to Z'],
  ['name:descending', 'Name, Z to A'],
  ['orders:descending', 'Most orders'],
  ['spent:descending', 'Highest spend'],
  ['spent:ascending', 'Lowest spend'],
]

const statusTone = tone({ Active: 'success', Invited: 'info', Suspended: 'critical' })
const customerCols: Col[] = [
  { key: 'name', label: 'Customer', primary: true, sort: true },
  { key: 'email', label: 'Email', hide: 'medium' },
  { key: 'status', label: 'Status', cell: statusTone('status') },
  { key: 'plan', label: 'Plan', sort: true },
  { key: 'location', label: 'Location', hide: 'medium' },
  { key: 'orders', label: 'Orders', align: 'end', sort: true },
  { key: 'spent', label: 'Amount spent', align: 'end', sort: true },
]

/** Keyed to the table's own width mode (data-mode on its root), not the viewport. */
// design-lint-ignore DataTable's width modes are attributes, not theme tokens
const PHONE = {
  label: 'in-data-[mode=compact]:sr-only', // design-lint-ignore width-mode attribute
  sortBtn: 'hidden! h-(--dt-control)! aspect-square shrink-0 px-0! in-data-[mode=compact]:inline-flex!', // design-lint-ignore width-mode attribute
  search: 'relative flex max-w-64 min-w-0 flex-1 items-center in-data-[mode=compact]:max-w-none', // design-lint-ignore width-mode attribute
}

const check = (
  <MenuItemIndicator keepMounted>
    <I name="check" size={14} />
  </MenuItemIndicator>
)

/** Filter menu: checkbox groups per field, each option with how many customers have it. Choices become chips below. */
function FilterMenu({ t }: { t: TableApi }) {
  const n = Object.values(t.filters).reduce((a, v) => a + v.length, 0)
  return (
    <Menu
      onCheckedChange={(on, d) => {
        const [key, value] = String(d.value).split(':')
        t.toggleFilter(key, value, on)
      }}
    >
      <MenuTrigger data-dt-target="" aria-label={n ? `Filter, ${n} chosen` : 'Filter'} className={btn('outline', 'md', 'h-(--dt-control)! shrink-0')}>
        <I name="filter" size={16} />
        <span className={PHONE.label}>Filter</span>
        {n > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-(--accent) px-1 text-xs text-(--accent-ink) tabular-nums">{n}</span>}
      </MenuTrigger>
      <MenuContent align="start" className="min-w-52">
        {FACETS.map((f, i) => (
          <MenuGroup key={f.key}>
            {i > 0 && <MenuSeparator />}
            <MenuGroupLabel className="text-xs">{f.label}</MenuGroupLabel>
            {f.options.map((o) => (
              <MenuCheckboxItem key={o} value={`${f.key}:${o}`} checked={!!t.filters[f.key]?.includes(o)}>
                {check}
                <span className="flex-1">{o}</span>
                <span className="text-xs text-(--ink-3) tabular-nums">{t.data.filter((r) => r[f.key] === o).length}</span>
              </MenuCheckboxItem>
            ))}
          </MenuGroup>
        ))}
      </MenuContent>
    </Menu>
  )
}

/** Phones lose the header row, so sorting moves into a menu there. */
function SortMenu({ t }: { t: TableApi }) {
  return (
    <Menu>
      <MenuTrigger data-dt-target="" aria-label="Sort" className={btn('outline', 'md', PHONE.sortBtn)}>
        <I name="sort" size={16} />
      </MenuTrigger>
      <MenuContent align="end" className="min-w-48">
        <MenuRadioGroup
          name="sort"
          value={t.sort ? `${t.sort.key}:${t.sort.dir}` : ''}
          onValueChange={(v: string) => {
            const [key, dir] = v.split(':')
            t.setSort(key ? { key, dir: dir as 'ascending' | 'descending' } : null)
          }}
        >
          {[['', 'Default order'] as [string, string], ...SORTS].map(([v, l]) => (
            <MenuRadioItem key={l} value={v}>
              {check}
              {l}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}

export function PaginatedIndexTable({ state }: P) {
  return (
    <DataTable
      toolbar={DataTableToolbar}
      skin="default"
      label="Customers"
      title="Customers"
      columns={customerCols}
      rows={people}
      state={state}
      lead={(t) => (
        <span className="flex min-w-0 flex-1 items-center gap-2">
          <label className={PHONE.search}>
            <I name="search" size={16} className="pointer-events-none absolute start-2.5 text-(--ink-3)" />
            <Input
              type="search"
              aria-label="Search customers"
              placeholder="Search customers"
              value={t.query}
              onChange={(e) => t.setQuery(e.currentTarget.value)}
              className="h-(--dt-control) w-full rounded-(--radius-sm) ps-8 text-sm"
            />
          </label>
          <FilterMenu t={t} />
          <SortMenu t={t} />
        </span>
      )}
      actions={[
        { label: 'Export', icon: 'download', iconOnly: true, kind: 'export' },
        { label: 'Add customer', icon: 'plus', primary: true },
      ]}
      onAction={(a, ids, t) => {
        if (a === 'Suspend' || a === 'Reactivate') {
          t.update(ids, { status: a === 'Suspend' ? 'Suspended' : 'Active' })
          t.setSelected([])
          return `${ids.length} customer${ids.length === 1 ? '' : 's'} ${a === 'Suspend' ? 'suspended' : 'reactivated'}`
        }
        if (a !== 'Add customer') return
        t.clearAll()
        t.setSort(null)
        t.setPage(1)
        t.add({ id: `c-new-${t.data.length}`, name: 'New customer', email: 'new@mail.test', location: 'Lisbon, PT', orders: 0, spent: '$0.00', subscribed: 'Subscribed', status: 'Invited', plan: 'Free' })
        return 'Customer added at the top'
      }}
      batch={['Suspend', 'Reactivate', 'Export', 'Delete']}
      noun={['customer', 'customers']}
      select
      rowLink
      stack={DataTableStack}
      pager={PagerNumbered}
      pageSize={10}
      sizes={[10, 25, 50]}
      empty="No customers match. Try another search or filter."
    />
  )
}
