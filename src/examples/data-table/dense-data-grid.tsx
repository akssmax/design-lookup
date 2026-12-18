/**
 * Dense data grid (inventory): a filter menu in every categorical header, sort on every number, a column chooser,
 * a density switch, SKU and product frozen at the start and Actions at the end, resizable columns, and reorder points
 * edited in place behind a save bar.
 */
import { useState } from 'react'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { DataTable, DataTableColumnFilter, DataTableEditor, DataTableToolbar, PagerNumbered, Tag } from '../components/DataTable'
import type { Col, Row } from '../components/DataTable'
import { products, suppliers } from './rows'
import { I, btn } from '../_kit'
import type { P } from './_shared'

const SUPPLIERS = suppliers.slice(0, 5).map((s) => String(s.company))
const WAREHOUSES = ['Leeds', 'Rotterdam', 'Poznań']
const LIFECYCLE = ['Active', 'Seasonal', 'Discontinued']
const inventory: Row[] = products.map((p, i) => ({
  id: `inv${i}`,
  sku: `${String(p.category).slice(0, 3).toUpperCase()}-${1040 + i * 7}`,
  name: p.name,
  category: p.category,
  warehouse: WAREHOUSES[[0, 1, 0, 2][i % 4]],
  lifecycle: LIFECYCLE[i % 9 === 4 ? 2 : i % 5 === 3 ? 1 : 0],
  onHand: ((i * 37) % 140) + 3,
  reserved: (i * 11) % 18,
  reorder: 20 + ((i * 3) % 4) * 10,
  cost: `$${(Number(p.price) * 0.42).toFixed(2)}`,
  supplier: SUPPLIERS[(i * 3) % SUPPLIERS.length],
  counted: `Mar ${(i % 27) + 1}`,
}))

const inventoryCols: Col[] = [
  { key: 'sku', label: 'SKU', width: '7.5rem', freeze: 'start', sort: true },
  { key: 'name', label: 'Product', width: '11rem', freeze: 'start', primary: true, sort: true },
  { key: 'category', label: 'Category', width: '8.5rem', filters: ['Lighting', 'Seating', 'Tables', 'Storage', 'Textiles'] },
  { key: 'warehouse', label: 'Warehouse', width: '8.5rem', filters: WAREHOUSES },
  { key: 'lifecycle', label: 'Lifecycle', width: '8.5rem', filters: LIFECYCLE },
  {
    key: 'onHand',
    label: 'On hand',
    width: '7.5rem',
    align: 'end',
    sort: true,
    // Stock at or under the reorder point is flagged, so a low row reads at a glance.
    cell: (r) => (Number(r.onHand) <= Number(r.reorder) ? <Tag tone="warning">{r.onHand}</Tag> : r.onHand),
  },
  { key: 'reserved', label: 'Reserved', width: '7.5rem', align: 'end', sort: true },
  { key: 'reorder', label: 'Reorder at', width: '8rem', align: 'end', edit: true, sort: true },
  { key: 'cost', label: 'Unit cost', width: '7.5rem', align: 'end', sort: true },
  { key: 'supplier', label: 'Supplier', width: '11rem', filters: SUPPLIERS },
  { key: 'counted', label: 'Last counted', width: '7.5rem', sort: true },
  {
    key: 'act',
    label: 'Actions',
    width: '6rem',
    freeze: 'end',
    cell: (r, t) => (
      <Menu
        onAction={(v: string) => {
          if (v === 'counted') t.update([r.id], { counted: 'Dec 18' })
          else t.update([r.id], (x) => ({ onHand: Math.max(0, Number(x.onHand) + Number(v)) }))
          t.notify(v === 'counted' ? `${r.sku} counted today` : `${r.sku} on hand: ${Math.max(0, Number(r.onHand) + Number(v))}`)
        }}
      >
        <MenuTrigger data-dt-target="" aria-label={`Adjust stock for ${r.sku}`} className={btn('ghost', 'sm')}>
          Adjust
          <I name="chevronDown" size={12} />
        </MenuTrigger>
        <MenuContent className="min-w-40">
          <MenuItem value="10">Add 10</MenuItem>
          <MenuItem value="-10">Remove 10</MenuItem>
          <MenuItem value="counted">Mark counted today</MenuItem>
        </MenuContent>
      </Menu>
    ),
  },
]

/** Row height, header height, padding and type size for each density. */
const DENSITY = {
  Compact: '[--dt-row:2rem]! [--dt-head:2.25rem]! [--dt-pad:0.5rem]! [--dt-font:0.8125rem]!',
  Standard: '[--dt-row:2.5rem]! [--dt-head:2.5rem]! [--dt-pad:0.75rem]! [--dt-font:0.8125rem]!',
  Comfortable: '[--dt-row:3rem]! [--dt-head:3rem]! [--dt-pad:1rem]! [--dt-font:0.875rem]!',
}
type Density = keyof typeof DENSITY

/** Keyed to the table's own width mode (data-mode on its root), not the viewport. */
// design-lint-ignore DataTable's width modes are attributes, not theme tokens
const MODE = {
  count: 'ms-auto hidden text-xs text-(--ink-3) tabular-nums in-data-[mode=wide]:inline', // design-lint-ignore width-mode attribute
  density: 'ms-auto shrink-0 in-data-[mode=wide]:ms-0', // design-lint-ignore width-mode attribute
  label: 'in-data-[mode=compact]:sr-only', // design-lint-ignore width-mode attribute
}

export function DenseDataGrid({ state }: P) {
  const [density, setDensity] = useState<Density>('Compact')
  return (
    <DataTable
      toolbar={DataTableToolbar}
      editor={DataTableEditor}
      colFilter={DataTableColumnFilter}
      skin="default"
      label="Stock levels"
      columns={inventoryCols}
      rows={inventory}
      state={state}
      lead={(t) => (
        <span className="flex min-w-0 flex-1 items-center gap-2">
          <label className="relative flex max-w-64 min-w-0 flex-1 items-center">
            <I name="search" size={16} className="pointer-events-none absolute start-2.5 text-(--ink-3)" />
            <Input
              type="search"
              aria-label="Search SKUs"
              placeholder="Search SKUs"
              value={t.query}
              onChange={(e) => t.setQuery(e.currentTarget.value)}
              className="h-(--dt-control) w-full rounded-(--radius-sm) ps-8 text-sm"
            />
          </label>
          <span aria-live="polite" className={MODE.count}>
            {t.shown.length} of {t.data.length} SKUs
          </span>
          <Menu>
            <MenuTrigger data-dt-target="" aria-label={`Density: ${density}`} className={btn('ghost', 'md', `h-(--dt-control)! ${MODE.density}`)}>
              <I name="list" size={16} />
              <span className={MODE.label}>{density}</span>
            </MenuTrigger>
            <MenuContent align="end" className="min-w-44">
              <MenuGroup>
                <MenuGroupLabel className="text-xs">Row density</MenuGroupLabel>
                <MenuRadioGroup name="density" value={density} onValueChange={(v: string) => setDensity(v as Density)}>
                  {(Object.keys(DENSITY) as Density[]).map((d) => (
                    <MenuRadioItem key={d} value={d}>
                      <MenuItemIndicator keepMounted>
                        <I name="check" size={14} />
                      </MenuItemIndicator>
                      {d}
                    </MenuRadioItem>
                  ))}
                </MenuRadioGroup>
              </MenuGroup>
            </MenuContent>
          </Menu>
        </span>
      )}
      actions={[
        { label: 'Columns', icon: 'table', iconOnly: true, kind: 'columns' },
        { label: 'Export', icon: 'download', iconOnly: true, kind: 'export' },
      ]}
      batch={['Mark counted', 'Export', 'Delete']}
      onAction={(a, ids, t) => {
        if (a !== 'Mark counted') return
        t.update(ids, { counted: 'Dec 18' })
        t.setSelected([])
        return `${ids.length} SKU${ids.length === 1 ? '' : 's'} counted today`
      }}
      noun={['SKU', 'SKUs']}
      select
      resize
      lines="all"
      pager={PagerNumbered}
      pageSize={20}
      sizes={[20, 50, 100]}
      empty="No SKUs match. Clear a header filter or the search."
      className={DENSITY[density]}
    />
  )
}
