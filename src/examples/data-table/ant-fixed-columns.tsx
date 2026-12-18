/* Ant Design: Company and Contact fixed left, Action fixed right; sorter carets and funnel filter dropdowns in the headers. */
import { useState } from 'react'
import { Checkbox, CheckboxGroup, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'
import { DataTable, DataTableEditor, DataTableToolbar, PagerNumbered } from '../components/DataTable'
import type { Col, ColFilterProps } from '../components/DataTable'
import { Btn, I, cx } from '../_kit'
import { suppliers } from './rows'
import type { P } from './_shared'
import '../skins/ant.css'

const supplierCols: Col[] = [
  { key: 'company', label: 'Company', width: '12rem', freeze: 'start', primary: true, sort: true },
  { key: 'contact', label: 'Contact', width: '10rem', freeze: 'start' },
  { key: 'country', label: 'Country', width: '9rem', sort: true, filters: ['Portugal', 'Vietnam', 'Mexico', 'Poland', 'Kenya', 'Turkey', 'India', 'Canada'] },
  { key: 'category', label: 'Category', width: '10rem', sort: true, filters: ['Packaging', 'Textiles', 'Electronics', 'Furniture', 'Food', 'Ceramics'] },
  { key: 'rating', label: 'Rating', width: '6rem', align: 'end', sort: true },
  { key: 'orders', label: 'Orders', width: '6rem', align: 'end', sort: true },
  { key: 'spend', label: 'Spend', width: '9rem', align: 'end', sort: true },
  { key: 'terms', label: 'Terms', width: '7rem' },
  { key: 'lead', label: 'Lead time', width: '7rem', sort: true },
  { key: 'since', label: 'Since', width: '6rem', align: 'end', sort: true },
  {
    key: 'action',
    label: 'Action',
    width: '8rem',
    freeze: 'end',
    cell: (r, t) => (
      <span className="flex gap-3">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            t.edit(r.id, 'contact')
          }}
          data-dt-target=""
          aria-label={`Edit contact for ${r.company}`}
          className="text-(--dt-link) hover:opacity-80"
        >
          Edit
        </a>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            t.remove([r.id])
            t.notify(`${r.company} archived`, true)
          }}
          data-dt-target=""
          aria-label={`Archive ${r.company}`}
          className="text-(--dt-link) hover:opacity-80"
        >
          Archive
        </a>
      </span>
    ),
  },
]
/** Ant's header filter: a funnel at the cell's end opens a checkbox list; changes wait for OK, Reset clears them. */
function AntColumnFilter({ column: c, chosen, onToggle }: ColFilterProps) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<string[]>(chosen)
  const apply = (next: string[]) => {
    for (const v of c.filters ?? []) if (next.includes(v) !== chosen.includes(v)) onToggle(v, next.includes(v))
  }
  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        if (o) setDraft(chosen)
      }}
    >
      <PopoverTrigger
        data-nav-plain=""
        data-dt-target=""
        aria-label={`Filter ${c.label}${chosen.length ? `, ${chosen.length} chosen` : ''}`}
        className={cx('-me-1 ms-auto grid h-7! w-6! place-items-center rounded-(--radius-sm) hover:bg-(--dt-hover)', chosen.length ? 'text-(--accent)' : 'text-(--ink-3) hover:text-(--ink-2)')}
      >
        <I name="funnel" size={12} />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-44 rounded-(--radius) border border-(--line) bg-(--surface) p-0 text-(length:--dt-font) font-normal text-(--ink) shadow-(--shadow-pop)">
        <CheckboxGroup aria-label={`${c.label} filter`} value={draft} onValueChange={(v: string[]) => setDraft(v)} className="flex max-h-56 flex-col overflow-y-auto p-1">
          {(c.filters ?? []).map((f) => (
            <label key={f} className="flex h-8 cursor-pointer items-center gap-2 rounded-(--radius-sm) px-2 hover:bg-(--dt-hover)">
              <Checkbox value={f} data-dt-check="">
                <CheckboxIndicator>
                  <I name="check" size={12} strokeWidth={2.5} />
                </CheckboxIndicator>
              </Checkbox>
              {f}
            </label>
          ))}
        </CheckboxGroup>
        <div className="flex items-center justify-between border-t border-(--line) px-2 py-1.5">
          <Btn
            size="sm"
            variant="ghost"
            disabled={!draft.length}
            onClick={() => setDraft([])}
            className="text-(--accent) disabled:text-(--ink-3)"
          >
            Reset
          </Btn>
          <PopoverClose render={<Btn size="sm" variant="primary" />} onClick={() => apply(draft)}>
            OK
          </PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export function AntFixedColumns({ state }: P) {
  return (
    <div data-skin="ant" className="flex h-full w-full flex-col bg-(--paper) p-4">
      <DataTable
        colFilter={AntColumnFilter}
        sortIcon="carets"
        toolbar={DataTableToolbar}
        editor={DataTableEditor}
        label="Suppliers"
        columns={supplierCols}
        rows={suppliers}
        state={state}
        batch={['Archive']}
        noun={['supplier', 'suppliers']}
        select
        pager={PagerNumbered}
        pageSize={10}
        sizes={[10, 20, 50]}
        className="rounded-(--radius) bg-(--surface)"
      />
    </div>
  )
}
