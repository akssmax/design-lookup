import type { Pattern, WireNode } from '#/lib/types'

/** One search hit: leading visual, title, location line and a snippet with the match emphasised. */
const hit = (lead: 'avatar' | 'icon', title: string, meta: string, snippet: string, match: string): WireNode => ({
  t: 'row', gap: 1, align: 'start', children: [
    lead === 'avatar' ? { t: 'avatar', size: 'sm' } : { t: 'icon' },
    { t: 'stack', gap: 0, grow: true, children: [
      title.toLowerCase().includes(match.toLowerCase()) ? { t: 'text', size: 'sm', label: title, match } : { t: 'text', size: 'sm', label: title },
      { t: 'text', size: 'xs', tone: 'muted', label: meta },
      ...(snippet ? [{ t: 'text', size: 'xs', label: snippet, match } as WireNode] : []),
    ] },
  ],
})

/* ── search-results helpers: each mirrors one part of the live example (src/examples/components/SearchResults.tsx) ── */

/** Finds the first of `ms` in `s`, ignoring case, and returns it as written in `s`. */
const found = (s: string, ms: string[]) => {
  for (const m of ms) {
    const i = s.toLowerCase().indexOf(m.toLowerCase())
    if (i >= 0) return s.slice(i, i + m.length)
  }
  return undefined
}
/** Small muted pieces of one composed line, e.g. a location or meta line; null draws a blank value. */
const bits = (xs: (string | null)[]): WireNode => ({
  t: 'row', gap: 1, wrap: true, children: xs.map((x): WireNode => (x === null ? { t: 'text', w: 25, size: 'xs', tone: 'muted' } : { t: 'text', size: 'xs', tone: 'muted', label: x })),
})
const txt = (size: 'xs' | 'sm', label: string, ms: string[], tone?: 'accent'): WireNode => {
  const match = found(label, ms)
  return { t: 'text', size, label, ...(tone ? { tone } : {}), ...(match ? { match } : {}) }
}
/** One result: location, title with an optional label, snippet or code lines, then meta. */
const res = (
  lead: 'avatar' | 'icon' | 'none',
  o: { loc?: string[]; title: string; label?: string; snippet?: string; code?: [string, string][]; meta?: (string | null)[] },
  ms: string[],
): WireNode => ({
  t: 'row', gap: 2, align: 'start', children: [
    ...(lead === 'avatar' ? [{ t: 'avatar', size: 'sm' } as WireNode] : lead === 'icon' ? [{ t: 'icon' } as WireNode] : []),
    { t: 'stack', gap: 0, grow: true, children: [
      ...(o.loc ? [bits(o.loc)] : []),
      o.label
        ? { t: 'row', gap: 1, align: 'center', note: 'Result label', children: [txt('sm', o.title, ms, 'accent'), { t: 'badge', label: o.label, tone: 'muted' }] }
        : txt('sm', o.title, ms, 'accent'),
      ...(o.snippet ? [txt('xs', o.snippet, ms)] : []),
      ...(o.code ? [{ t: 'stack', gap: 0, frame: 'panel', pad: 1, children: o.code.map(([n, line]): WireNode => ({ t: 'row', gap: 2, children: [{ t: 'text', size: 'xs', tone: 'muted', label: n }, txt('xs', line, ms)] })) } as WireNode] : []),
      ...(o.meta ? [bits(o.meta)] : []),
    ] },
  ],
})
/** "8 results for launch", as the count line composes it. */
const resultCount = (n: string, q: string): WireNode => ({
  t: 'row', gap: 1, align: 'center', note: 'Result count', children: [
    { t: 'text', size: 'sm', tone: 'muted', label: n },
    { t: 'text', size: 'sm', tone: 'muted', label: 'results for' },
    { t: 'text', size: 'sm', label: q },
  ],
})
/** A type in a vertical type list: icon, name, count. */
const sideType = (label: string, n: string, active?: boolean): WireNode => ({
  t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'chip', label, ...(active ? { active } : {}) }, { t: 'spacer', grow: true }, { t: 'badge', label: n, tone: 'muted' }],
})
const sortBy = (value: string): WireNode => ({
  t: 'row', gap: 1, align: 'center', note: 'Sort menu', children: [{ t: 'text', size: 'sm', tone: 'muted', label: 'Sort by' }, { t: 'button', label: `${value} ▾`, variant: 'secondary' }],
})
/** A Top results group: icon, object name, count, then a record table. */
const recGroup = (label: string, n: string, cols: string[], rows: string[][], q: string, note?: string): WireNode => ({
  t: 'stack', gap: 1, ...(note ? { note } : {}), children: [
    { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', size: 'sm', label }, { t: 'text', size: 'sm', tone: 'muted', label: n }] },
    { t: 'stack', gap: 0, frame: 'card', children: [
      { t: 'grid', cols: cols.length, gap: 1, pad: 1, children: [
        ...cols.map((c): WireNode => ({ t: 'text', size: 'xs', tone: 'muted', label: c })),
        ...rows.flatMap((r) => r.map((c, i) => txt('xs', c, [q], i === 0 ? 'accent' : undefined))),
      ] },
    ] },
  ],
})

export const searchFilterPatterns: Pattern[] = [
  // ───────────────────────────────────────── filters
  {
    slug: 'filters',
    name: 'Filters',
    category: 'search-filter',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'commerce', 'project-management', 'crm', 'erp'],
    composedOf: ['search', 'saved-views', 'popover-menu'],
    aliases: ['faceted search', 'refine results', 'filter bar', 'facets', 'query builder', 'narrow down'],
    names: [
      { source: 'carbon', name: 'Filtering', url: 'https://carbondesignsystem.com/patterns/filtering/' },
      { source: 'linear', name: 'Filters', url: 'https://linear.app/docs/filters' },
      { source: 'shopify', name: 'Index filters', url: 'https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/index-filters' },
      { source: 'airtable', name: 'Conditions', url: 'https://support.airtable.com/docs/filtering-records-using-conditions' },
      { source: 'material', name: 'Filter chips', url: 'https://m3.material.io/components/chips/guidelines' },
    ],
    description: 'Let people narrow a large collection by its attributes.',
    beginner: {
      what: 'Controls that hide the items you do not want, so a long list gets shorter and easier to scan.',
      analogy: 'Like ticking "size M" and "blue" in an online shop.',
      parts: [
        { name: 'Search field', what: 'A text box that keeps only items containing your words.' },
        { name: 'Applied filter pills', what: 'Small tags for each active filter; click × to remove.' },
        { name: 'Facet groups', what: 'Options grouped by attribute, such as Status or Region.' },
        { name: 'Add filter', what: 'A button that opens a menu of attributes to filter by.' },
        { name: 'Saved view tabs', what: 'Tabs that remember a set of filters for one-click return.' },
        { name: 'Result count', what: 'How many items are left after filtering.' },
        { name: 'Clear all', what: 'Turns every filter off and shows the full list.' },
      ],
    },
    variations: [
      { name: 'Top filter bar', what: 'Search and filter pills in a strip above the results.', bestFor: 'Admin tables, few common filters', example: 'filters/top-filter-bar' },
      { name: 'Side panel', what: 'Grouped checkbox facets in a column beside the results.', bestFor: 'Many facets, catalogues', example: 'filters/side-panel' },
      { name: 'Condition builder', what: 'Rows of field, operator and value joined by And or Or.', bestFor: 'Power users, many custom fields', example: 'filters/condition-builder' },
      { name: 'Drawer / sheet', what: 'Filters open in a sheet over the page on small screens.', bestFor: 'Mobile and narrow screens', example: 'filters/drawer-sheet' },
    ],
    useWhen: [
      'Narrow collections of more than about 20 items',
      'Slice items that share structured attributes like status or owner',
      'Serve people who need different slices of the same data',
      'Tame enterprise lists with thousands of rows',
    ],
    avoidWhen: [
      'Skip it for short lists that scan faster by eye',
      'Use search instead when items share no attributes',
      'Rethink facets that leave zero results most of the time',
    ],
    a11y: [
      'Announce result count changes in a polite live region',
      'Name pills fully, e.g. "Status: Paid, remove filter"',
      'Close menus with Escape and return focus to the trigger',
      'Mark active filters with a check or count, not colour only',
    ],
    uiSdk: ['input', 'popover', 'checkbox', 'combobox', 'button', 'menu', 'drawer', 'select'],
    related: ['search', 'sort', 'saved-views', 'data-table', 'search-results', 'bulk-actions'],
    rules: ['visual-hierarchy', 'progressive-disclosure', 'recognition-over-recall', 'feedback-and-system-status', 'hicks-law', 'keyboard-first'],
    variants: [
      {
        id: 'polaris-index-filters',
        example: 'filters/polaris-index-filters',
        source: 'shopify',
        variation: 'Top filter bar',
        name: 'Index filters',
        summary: 'Shopify admin: index filters join saved-view tabs, search, sort and removable filter pills above the index table; changing filters offers "Save as" a new view.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'row', grow: true, note: 'Saved view tabs', children: [{ t: 'tabs', items: ['All', 'Unfulfilled', 'Unpaid', 'Local delivery'], active: 0, style: 'pill' }] },
              { t: 'row', note: 'Create view', children: [{ t: 'button', label: '+', variant: 'icon' }] },
              { t: 'row', note: 'Search and filter toggle (F), pressed', children: [{ t: 'button', variant: 'icon' }] },
              { t: 'row', note: 'Sort button', children: [{ t: 'button', label: '⇅', variant: 'icon' }] },
            ] },
            { t: 'stack', gap: 1, pad: 1, frame: 'bar', note: 'filtering mode: search, Cancel and Save as', subject: true, children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'row', grow: true, note: 'Search field', children: [{ t: 'input', placeholder: 'Searching all orders', icon: 'search', grow: true }] },
                { t: 'row', note: 'Cancel', children: [{ t: 'button', variant: 'ghost' }] },
                { t: 'row', note: 'Save as', children: [{ t: 'button', variant: 'secondary' }] },
              ] },
              { t: 'row', gap: 1, wrap: true, align: 'center', children: [
                { t: 'row', gap: 1, note: 'Applied filter pills', children: [
                  { t: 'row', gap: 1, frame: 'card', align: 'center', children: [{ t: 'text', size: 'sm', label: 'Fulfillment status' }, { t: 'text', size: 'sm', label: 'Unfulfilled' }, { t: 'button', label: '×', variant: 'icon' }] },
                  { t: 'row', gap: 1, frame: 'card', align: 'center', children: [{ t: 'text', size: 'sm', label: 'Sales channel' }, { t: 'text', size: 'sm', label: 'Online Store' }, { t: 'button', label: '×', variant: 'icon' }] },
                ] },
                { t: 'row', note: 'Add filter', children: [{ t: 'button', variant: 'secondary' }] },
                { t: 'row', note: 'Clear all', children: [{ t: 'button', variant: 'link' }] },
                { t: 'spacer', grow: true },
                { t: 'row', note: 'Result count', children: [{ t: 'text', size: 'xs', tone: 'muted', w: 20 }] },
              ] },
            ] },
            { t: 'stack', grow: true, note: 'Results table', children: [
              { t: 'table', cols: 7, rows: 5, select: true, header: ['Order', 'Date', 'Customer', 'Channel', 'Total', 'Payment status', 'Fulfillment status'] },
            ] },
            { t: 'row', gap: 1, pad: 1, align: 'center', note: 'Previous and Next', children: [
              { t: 'text', size: 'xs', tone: 'muted', w: 25 },
              { t: 'spacer', grow: true },
              { t: 'button', label: '‹', variant: 'secondary' },
              { t: 'button', label: '›', variant: 'secondary' },
            ] },
          ],
        },
        anatomy: ['Saved view tabs', 'Search field', 'Sort button', 'Applied filter pills', 'Add filter', 'Clear all', 'Results table'],
        do: [
          'Show every applied filter as a removable pill',
          'Offer "Save as" once filters differ from the open view',
          'Restore search, filters and sort when a view is reopened',
        ],
        dont: [
          'Hide applied filters inside a closed menu',
          'Store a view by tab position; use a stable view id',
          'Silently revert controls when the results request fails',
        ],
        sourceUrl: 'https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/index-filters',
      },
      {
        id: 'carbon-filter-panel',
        example: 'filters/carbon-filter-panel',
        source: 'carbon',
        variation: 'Side panel',
        name: 'Multi-category filter panel',
        summary: 'Carbon: categories sit in a left column (or top strip), never inside one dropdown; batch mode applies them with one "Apply filters" button.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, w: '26%', frame: 'panel', subject: true, children: [
              { t: 'row', pad: 1, justify: 'between', align: 'center', children: [
                { t: 'text', size: 'sm', label: 'Filters' },
                { t: 'row', note: 'Clear all', children: [{ t: 'button', variant: 'link' }] },
              ] },
              { t: 'stack', gap: 1, pad: 1, grow: true, note: 'Facet groups', children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', size: 'sm', label: 'Status' }, { t: 'badge', label: '1' }] },
                { t: 'checkbox', on: true, label: 'Running' },
                { t: 'checkbox', label: 'Stopped' },
                { t: 'checkbox', label: 'Starting' },
                { t: 'checkbox', label: 'Failed' },
                { t: 'divider' },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', size: 'sm', label: 'Zone' }, { t: 'badge', label: '2' }] },
                { t: 'checkbox', on: true, label: 'us-south-1' },
                { t: 'checkbox', on: true, label: 'us-south-2' },
                { t: 'checkbox', label: 'eu-de-1' },
                { t: 'checkbox', label: 'eu-gb-2' },
                { t: 'checkbox', label: 'jp-tok-1' },
                { t: 'divider' },
                { t: 'text', size: 'sm', label: 'Image' },
                { t: 'checkbox', label: 'Ubuntu 24.04' },
                { t: 'checkbox', label: 'Ubuntu 22.04' },
                { t: 'checkbox', label: 'Debian 12' },
                { t: 'checkbox', label: 'Rocky Linux 9' },
                { t: 'divider' },
                { t: 'text', size: 'sm', label: 'Size' },
              ] },
              { t: 'row', gap: 0, note: 'Apply button', children: [
                { t: 'row', grow: true, note: 'Reset', children: [{ t: 'button', variant: 'secondary', w: '100%' }] },
                { t: 'row', grow: true, note: 'Apply filters', children: [{ t: 'button', variant: 'primary', w: '100%' }] },
              ] },
            ] },
            { t: 'stack', gap: 0, grow: true, children: [
              { t: 'row', pad: 1, children: [{ t: 'text', size: 'lg', label: 'Virtual servers' }] },
              { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', children: [
                { t: 'row', gap: 0, align: 'center', note: 'Filter indicator', children: [{ t: 'button', variant: 'icon' }, { t: 'badge', label: '3' }] },
                { t: 'row', grow: true, note: 'Search field', children: [{ t: 'input', placeholder: 'Search servers', icon: 'search', grow: true }] },
                { t: 'row', note: 'Result count', children: [{ t: 'text', size: 'xs', tone: 'muted', w: 15 }] },
              ] },
              { t: 'stack', grow: true, note: 'Results table', children: [
                { t: 'table', cols: 5, rows: 8, select: true, header: ['Name', 'Status', 'Zone', 'Image', 'vCPU'] },
              ] },
              { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', note: 'Pagination: items per page, range, page of pages', children: [
                { t: 'text', size: 'xs', tone: 'muted', w: 15 },
                { t: 'input', placeholder: '10', icon: 'chevron', w: '64px' },
                { t: 'text', size: 'xs', tone: 'muted', w: 15 },
                { t: 'spacer', grow: true },
                { t: 'button', label: '‹', variant: 'icon' },
                { t: 'button', label: '›', variant: 'icon' },
              ] },
            ] },
          ],
        },
        anatomy: ['Facet groups', 'Apply button', 'Search field', 'Filter indicator', 'Result count', 'Clear all', 'Results table'],
        do: [
          'Place categories in a left column or top strip',
          'Batch changes behind "Apply filters" when data loads slowly',
          'Show the applied count and a clear control when panels hide',
        ],
        dont: [
          'Nest several categories inside one dropdown menu',
          'Start a category half selected; choose all or none',
          'Force per-category clearing with no global reset',
        ],
        sourceUrl: 'https://carbondesignsystem.com/patterns/filtering/',
      },
      {
        id: 'linear-filter-menu',
        example: 'filters/linear-filter-menu',
        source: 'linear',
        variation: 'Top filter bar',
        name: 'Type-ahead filter menu',
        summary: 'Linear: F opens a type-ahead filter menu; typing a value like "Urgent" jumps straight to it, and each filter reads as an editable sentence.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 1, pad: 1, align: 'center', frame: 'bar', children: [
              { t: 'text', size: 'sm', tone: 'muted', label: 'Engineering' },
              { t: 'text', size: 'sm', tone: 'muted', label: '›' },
              { t: 'text', size: 'sm', label: 'Issues' },
              { t: 'row', note: 'Add filter', children: [{ t: 'button', label: 'Filter', variant: 'ghost' }] },
              { t: 'spacer', grow: true },
            ] },
            { t: 'row', gap: 1, pad: 1, align: 'center', wrap: true, frame: 'bar', subject: true, children: [
              { t: 'row', gap: 1, note: 'Applied filter pills', children: [
                { t: 'row', gap: 1, frame: 'card', align: 'center', children: [
                  { t: 'text', size: 'sm', tone: 'muted', label: 'Status' },
                  { t: 'row', note: 'Operator', children: [{ t: 'button', variant: 'ghost' }] },
                  { t: 'text', size: 'sm', label: 'In Progress' },
                  { t: 'text', size: 'sm', label: 'Todo' },
                  { t: 'button', label: '×', variant: 'icon' },
                ] },
                { t: 'row', gap: 1, frame: 'card', align: 'center', children: [
                  { t: 'text', size: 'sm', tone: 'muted', label: 'Labels' },
                  { t: 'button', label: 'is', variant: 'ghost' },
                  { t: 'text', size: 'sm', label: 'Bug' },
                  { t: 'button', label: '×', variant: 'icon' },
                ] },
              ] },
              { t: 'row', note: 'Clear', children: [{ t: 'button', variant: 'ghost' }] },
              { t: 'spacer', grow: true },
              { t: 'row', note: 'Result count', children: [{ t: 'text', size: 'xs', tone: 'muted', w: 15 }] },
            ] },
            { t: 'stack', grow: true, note: 'Results list', children: [
              { t: 'list', rows: 4, leading: 'icon', trailing: 'badge', lines: 1 },
            ] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'Field menu', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '288px', note: 'anchored under the Filter button', children: [
                { t: 'input', placeholder: 'Filter…' },
                { t: 'divider' },
                { t: 'text', size: 'sm', label: 'Status' },
                { t: 'text', size: 'sm', label: 'Assignee' },
                { t: 'text', size: 'sm', label: 'Priority' },
                { t: 'text', size: 'sm', label: 'Labels' },
                { t: 'text', size: 'sm', label: 'Project' },
              ] },
            ] },
          ],
        },
        anatomy: ['Add filter', 'Field menu', 'Applied filter pills', 'Operator', 'Results list'],
        do: [
          'Let people type a value directly, skipping the category step',
          'Switch operators in place: is, is not, is either of',
          'Mirror main filters in the URL so links share the view',
          'Offer an advanced builder for nested And and Or groups',
        ],
        dont: [
          'Make people pick a field before they can type',
          'Reset filters silently when switching views',
          'Drop filter state from shared links',
        ],
        sourceUrl: 'https://linear.app/docs/filters',
      },
      {
        id: 'airtable-condition-builder',
        example: 'filters/airtable-condition-builder',
        source: 'airtable',
        variation: 'Condition builder',
        name: 'Conditions with groups',
        summary: 'Airtable: a popover lists "Where field operator value" rows; each group uses one And or Or, and groups nest up to three levels.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'row', note: 'Filter button', children: [{ t: 'row', note: 'Filtered by 3 fields', children: [{ t: 'button', variant: 'secondary' }] }] },
              { t: 'button', label: 'Group', variant: 'ghost' },
              { t: 'button', label: 'Sort', variant: 'ghost' },
              { t: 'button', label: 'Color', variant: 'ghost' },
              { t: 'spacer', grow: true },
              { t: 'row', note: 'Result count', children: [{ t: 'text', size: 'xs', tone: 'muted', w: 15 }] },
            ] },
            { t: 'stack', grow: true, note: 'Results grid', children: [
              { t: 'table', cols: 5, rows: 6, header: ['Feature', 'Status', 'Priority', 'Owner', 'Effort (pts)'] },
            ] },
            { t: 'row', pad: 1, frame: 'bar', note: 'Summary bar: record count', children: [{ t: 'text', size: 'xs', tone: 'muted', w: 15 }] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'conditions popover under the Filter button', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '640px', subject: true, children: [
                { t: 'row', note: 'In this view, show records', children: [{ t: 'text', size: 'xs', tone: 'muted', w: 40 }] },
                { t: 'row', gap: 1, align: 'center', note: 'Condition rows', children: [
                  { t: 'row', w: '64px', note: 'Where', children: [{ t: 'text', size: 'xs', w: 80 }] },
                  { t: 'input', placeholder: 'Status', icon: 'chevron', grow: true },
                  { t: 'input', placeholder: 'is not', icon: 'chevron', w: '22%' },
                  { t: 'input', placeholder: 'Shipped', icon: 'chevron', grow: true },
                  { t: 'button', label: '🗑', variant: 'icon' },
                ] },
                { t: 'row', gap: 1, align: 'start', children: [
                  { t: 'row', note: 'Conjunction', children: [{ t: 'input', placeholder: 'and', icon: 'chevron', w: '64px' }] },
                  { t: 'stack', gap: 1, pad: 1, grow: true, frame: 'panel', note: 'Condition group', children: [
                    { t: 'row', justify: 'between', align: 'center', children: [
                      { t: 'row', note: 'Any of the following are true…', children: [{ t: 'text', size: 'xs', tone: 'muted', w: 40 }] },
                      { t: 'button', label: '🗑', variant: 'icon' },
                    ] },
                    { t: 'row', gap: 1, align: 'center', children: [
                      { t: 'row', w: '64px', note: 'Where', children: [{ t: 'text', size: 'xs', w: 80 }] },
                      { t: 'input', placeholder: 'Priority', icon: 'chevron', grow: true },
                      { t: 'input', placeholder: 'is', icon: 'chevron', w: '22%' },
                      { t: 'input', placeholder: 'High', icon: 'chevron', grow: true },
                      { t: 'button', label: '🗑', variant: 'icon' },
                    ] },
                    { t: 'row', gap: 1, align: 'center', children: [
                      { t: 'text', size: 'xs', label: 'or' },
                      { t: 'input', placeholder: 'Effort (pts)', icon: 'chevron', grow: true },
                      { t: 'input', placeholder: '>', icon: 'chevron', w: '22%' },
                      { t: 'input', placeholder: '8', grow: true },
                      { t: 'button', label: '🗑', variant: 'icon' },
                    ] },
                    { t: 'row', gap: 1, note: 'Add condition and Add condition group (inside the group)', children: [
                      { t: 'button', variant: 'ghost' },
                      { t: 'button', variant: 'ghost' },
                    ] },
                  ] },
                ] },
                { t: 'row', gap: 1, note: 'Add condition', children: [
                  { t: 'button', variant: 'ghost' },
                  { t: 'row', note: 'Add condition group', children: [{ t: 'button', variant: 'ghost' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Filter button', 'Condition rows', 'Conjunction', 'Condition group', 'Add condition', 'Results grid'],
        do: [
          'Match operators to field type: "has any of" for multi-selects',
          'Summarise active conditions on the toolbar button',
          'Allow drag handles to reorder conditions',
        ],
        dont: [
          'Mix And and Or inside one group',
          'Nest groups deeper than people can read',
          'Let read-only viewers think they changed the shared filter',
        ],
        sourceUrl: 'https://support.airtable.com/docs/filtering-records-using-conditions',
      },
      {
        id: 'material-filter-chips-sheet',
        example: 'filters/material-filter-chips-sheet',
        source: 'material',
        variation: 'Drawer / sheet',
        name: 'Filter chips with bottom sheet',
        summary: 'Material 3: a scrolling row of filter chips sits under search; every facet opens in a modal bottom sheet ending in Show results.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 1, pad: 1, align: 'center', note: 'Search bar', children: [
              { t: 'input', placeholder: 'Search stays in Lisbon', icon: 'search', grow: true },
            ] },
            { t: 'row', gap: 1, pad: 1, note: 'Filter chips', children: [
              { t: 'chip', label: 'Filters', active: true },
              { t: 'chip', label: 'Free cancellation' },
              { t: 'chip', label: 'Pets allowed', active: true },
              { t: 'chip', label: 'Price per night ▾' },
              { t: 'chip', label: 'Type ▾' },
            ] },
            { t: 'row', pad: 1, justify: 'between', align: 'center', children: [
              { t: 'row', note: 'Result count', children: [{ t: 'text', size: 'xs', tone: 'muted', w: 30 }] },
              { t: 'row', note: 'Clear all', children: [{ t: 'button', variant: 'link' }] },
            ] },
            { t: 'stack', grow: true, pad: 1, note: 'Results list', children: [
              { t: 'list', rows: 3, leading: 'icon', trailing: 'none', lines: 2 },
            ] },
            { t: 'overlay', place: 'bottom', note: 'Modal bottom sheet', children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'card', subject: true, children: [
                { t: 'row', justify: 'center', note: 'Drag handle', children: [{ t: 'divider' }] },
                { t: 'row', justify: 'between', align: 'center', children: [
                  { t: 'text', size: 'md', label: 'Filters' },
                  { t: 'button', label: '×', variant: 'icon' },
                ] },
                { t: 'stack', gap: 1, note: 'Facet groups', children: [
                  { t: 'text', size: 'sm', label: 'Cancellation' },
                  { t: 'row', gap: 1, wrap: true, children: [{ t: 'chip', label: 'Free cancellation' }, { t: 'chip', label: 'Non-refundable' }] },
                  { t: 'text', size: 'sm', label: 'Pets' },
                  { t: 'row', gap: 1, wrap: true, children: [{ t: 'chip', label: 'Pets allowed', active: true }] },
                  { t: 'text', size: 'sm', label: 'Price per night' },
                  { t: 'row', gap: 1, wrap: true, children: [{ t: 'chip', label: 'Under €100' }, { t: 'chip', label: '€100 – €180' }, { t: 'chip', label: '€180 and over' }] },
                  { t: 'text', size: 'sm', label: 'Type' },
                  { t: 'row', gap: 1, wrap: true, children: [{ t: 'chip', label: 'Hotel' }, { t: 'chip', label: 'Apartment' }, { t: 'chip', label: 'Guesthouse' }] },
                ] },
                { t: 'row', gap: 2, justify: 'between', align: 'center', children: [
                  { t: 'row', note: 'Clear all', children: [{ t: 'button', variant: 'link' }] },
                  { t: 'row', note: 'Apply button', children: [{ t: 'button', variant: 'primary' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Search bar', 'Filter chips', 'Modal bottom sheet', 'Drag handle', 'Facet groups', 'Apply button'],
        do: [
          'Keep chip labels short nouns, 20 characters or fewer',
          'Add a leading check to show a selected chip',
          'Keep 48dp touch targets and 8dp gaps between chips',
        ],
        dont: [
          'Write negative chip labels like "Exclude closed"',
          'Mix single-select and multi-select chip sets on one screen',
          'Open the sheet above half height before people drag it',
        ],
        sourceUrl: 'https://m3.material.io/components/chips/guidelines',
      },
      {
        id: 'clickup-filter-builder',
        source: 'clickup',
        variation: 'Condition builder',
        name: 'Filters popover',
        summary: 'ClickUp: the Filters popover opens with Saved filters and an Ask AI prompt, then Where rows joined by And/Or, nested groups and + Add filter.',
        frame: 'desktop',
        layout: { t: 'stack', gap: 0, children: [
          { t: 'row', gap: 1, pad: 1, align: 'center', frame: 'bar', children: [
            { t: 'text', size: 'sm', w: 20, label: 'Northwind / Website' },
            { t: 'tabs', items: ['List', 'Board', 'Calendar'], active: 0, style: 'underline' },
          ] },
          { t: 'row', gap: 1, pad: 1, align: 'center', children: [
            { t: 'button', label: 'Group: Status', variant: 'ghost' },
            { t: 'button', label: 'Filters · 3', variant: 'secondary' },
            { t: 'spacer', grow: true },
            { t: 'input', placeholder: 'Search tasks', icon: 'search', w: '200px' },
          ] },
          { t: 'table', cols: 4, rows: 8, header: ['Name', 'Assignee', 'Due date', 'Priority'] },
          { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'popover anchored under the Filters button', children: [
            { t: 'stack', gap: 2, pad: 2, frame: 'card', w: '580px', subject: true, children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'text', size: 'md', w: 20, label: 'Filters' },
                { t: 'spacer', grow: true },
                { t: 'row', note: 'Saved filters', children: [{ t: 'button', label: 'Saved filters ▾', variant: 'ghost' }] },
              ] },
              { t: 'row', note: 'AI filter prompt', children: [{ t: 'input', placeholder: 'Ask AI to build filters…', grow: true }] },
              { t: 'row', gap: 1, align: 'center', note: 'Filter row', children: [
                { t: 'text', size: 'sm', w: 10, label: 'Where' },
                { t: 'input', placeholder: 'Status', icon: 'chevron', w: '140px' },
                { t: 'input', placeholder: 'Is', icon: 'chevron', w: '90px' },
                { t: 'input', placeholder: 'In progress, Review', icon: 'chevron', grow: true },
                { t: 'button', label: '🗑', variant: 'icon' },
              ] },
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'button', label: 'And ▾', variant: 'ghost' },
                { t: 'input', placeholder: 'Priority', icon: 'chevron', w: '140px' },
                { t: 'input', placeholder: 'Is', icon: 'chevron', w: '90px' },
                { t: 'input', placeholder: 'Urgent, High', icon: 'chevron', grow: true },
                { t: 'button', label: '🗑', variant: 'icon' },
              ] },
              { t: 'stack', gap: 1, pad: 1, frame: 'panel', note: 'Nested group', children: [
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'button', label: 'And ▾', variant: 'ghost' },
                  { t: 'input', placeholder: 'Due date', icon: 'chevron', w: '140px' },
                  { t: 'input', placeholder: 'Is', icon: 'chevron', w: '90px' },
                  { t: 'input', placeholder: 'Next week', icon: 'calendar', grow: true },
                ] },
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'button', label: 'Or ▾', variant: 'ghost' },
                  { t: 'input', placeholder: 'Tags', icon: 'chevron', w: '140px' },
                  { t: 'input', placeholder: 'Is', icon: 'chevron', w: '90px' },
                  { t: 'input', placeholder: 'launch', icon: 'chevron', grow: true },
                ] },
              ] },
              { t: 'row', gap: 1, align: 'center', note: 'Add filter', children: [{ t: 'button', label: '+ Add filter', variant: 'ghost' }, { t: 'button', label: '+ Nested filter', variant: 'ghost' }] },
            ] },
          ] },
        ] },
        anatomy: ['Saved filters', 'AI filter prompt', 'Filter row', 'Nested group', 'Add filter'],
        do: [
          'Let people describe filters in words, then show rows',
          'Show the And/Or switch on every row after the first',
          'Save common filter sets and share them with the team',
        ],
        dont: [
          'Nest groups deeper than people can scan',
          'Apply AI-built filters without an Undo',
          'Hide how many filters are active on the trigger',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6308875427223-Use-filters-to-search-tasks',
      },
    ],
  },

  // ───────────────────────────────────────── search
  {
    slug: 'search',
    name: 'Search',
    category: 'search-filter',
    level: 'component',
    domains: ['saas', 'enterprise', 'consumer', 'public-services', 'dev-tools', 'commerce'],
    composedOf: ['popover-menu', 'keyboard-shortcuts'],
    aliases: ['search bar', 'search box', 'find', 'lookup', 'global search', 'quick find'],
    names: [
      { source: 'material', name: 'Search', url: 'https://m3.material.io/components/search/overview' },
      { source: 'spectrum', name: 'SearchField', url: 'https://react-spectrum.adobe.com/react-spectrum/SearchField.html' },
      { source: 'fluent', name: 'Searchbox', url: 'https://fluent2.microsoft.design/components/web/react/core/searchbox/usage' },
      { source: 'apple', name: 'Search fields', url: 'https://developer.apple.com/design/human-interface-guidelines/search-fields' },
    ],
    description: 'A text field that finds items by what people type.',
    beginner: {
      what: 'A box where you type a word or name, and the app shows the things that match it.',
      analogy: 'Like asking a librarian instead of walking every shelf.',
      parts: [
        { name: 'Search field', what: 'The box you type into, usually with a magnifier icon.' },
        { name: 'Placeholder hint', what: 'Faint text in the empty box saying what you can find.' },
        { name: 'Clear button', what: 'A small × that empties the box.' },
        { name: 'Suggestions', what: 'Likely matches listed while you type.' },
        { name: 'Recent searches', what: 'Past searches you can repeat without retyping.' },
        { name: 'Scope selector', what: 'Chooses where to look: this project or everywhere.' },
      ],
    },
    variations: [
      { name: 'Inline field', what: 'A visible search box at the top of a page, list or table.', bestFor: 'Lists and tables, page-level search' },
      { name: 'Global search overlay', what: 'A header field opens a large panel that searches the whole app.', bestFor: 'Big products, many object types' },
      { name: 'Expanding search', what: 'A compact bar or icon grows into a full search view.', bestFor: 'Mobile and crowded toolbars' },
    ],
    useWhen: [
      'Find items people can name or describe in a word',
      'Reach more items than a menu or page can show',
      'Cover many object types across workspaces',
    ],
    avoidWhen: [
      'Skip it for about ten items that fit on screen',
      'Offer browsing or filters when people lack the right words',
      'Use submit-to-search when the backend is too slow for typeahead',
    ],
    a11y: [
      'Wrap the field in a role="search" landmark with a label',
      'Use combobox keys for suggestions: arrows, Enter, Escape',
      'Make the clear button a named, focusable button',
      'Use 16px or larger text on mobile to avoid zoom',
    ],
    uiSdk: ['input', 'combobox', 'autocomplete', 'button', 'command', 'dialog', 'text-match', 'shortcuts'],
    related: ['search-results', 'search-autocomplete', 'filters', 'command-palette', 'top-navigation'],
    rules: ['recognition-over-recall', 'doherty-threshold', 'keyboard-first', 'input-font-size', 'microcopy-clarity', 'feedback-and-system-status'],
    variants: [
      {
        id: 'carbon-table-search',
        source: 'carbon',
        variation: 'Inline field',
        name: 'Search in a table toolbar',
        summary: 'Carbon: search comes in small, medium and large heights; a close icon appears once typing starts, Enter submits and Esc clears.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', tone: 'inverse', align: 'center', children: [
              { t: 'text', size: 'sm', label: 'Northwind cloud', tone: 'inverse' },
              { t: 'spacer', grow: true },
              { t: 'button', label: '🔍', variant: 'icon' },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 2, pad: 2, subject: true, children: [
              { t: 'text', size: 'lg', label: 'Networks' },
              { t: 'row', gap: 1, align: 'center', frame: 'panel', note: 'Table toolbar', children: [
                { t: 'row', grow: true, note: 'Search field', children: [{ t: 'row', grow: true, note: 'Placeholder hint', children: [{ t: 'input', placeholder: 'Find a network by name or subnet', icon: 'search', grow: true }] }] },
                { t: 'button', label: '⚙', variant: 'icon' },
                { t: 'button', label: 'Add network', variant: 'primary' },
              ] },
              { t: 'stack', note: 'Results table', children: [
                { t: 'table', cols: 5, rows: 7, select: true, header: ['Name', 'Type', 'Region', 'Subnets', 'Status'] },
              ] },
            ] },
          ],
        },
        anatomy: ['Table toolbar', 'Search field', 'Placeholder hint', 'Results table'],
        do: [
          'Write placeholders that hint at what can be found',
          'Use the medium 40px size unless space dictates otherwise',
          'Clear the field on Esc and submit on Enter',
        ],
        dont: [
          'Add search to small data sets visible in one view',
          'Show the close icon before anything is typed',
          'Mix search heights within one toolbar',
        ],
        sourceUrl: 'https://carbondesignsystem.com/components/search/usage/',
      },
      {
        id: 'github-search-bar',
        source: 'github',
        variation: 'Global search overlay',
        name: 'Search bar with suggestions',
        summary: 'GitHub: the header bar (/) pre-fills repo: scope, lists recent searches, suggested repositories and saved queries, and completes qualifiers while typing.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'icon' },
              { t: 'text', size: 'sm', label: 'acme / payments-api' },
              { t: 'spacer', grow: true },
              { t: 'input', placeholder: 'Type / to search', icon: 'search', w: '30%' },
            ] },
            { t: 'overlay', place: 'top', note: 'expanded search panel covers the header', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '72%', subject: true, children: [
                { t: 'row', gap: 1, align: 'center', note: 'Search field', children: [
                  { t: 'row', note: 'Scope selector', children: [{ t: 'chip', label: 'repo:acme/payments-api', active: true }] },
                  { t: 'input', placeholder: 'retry backoff', grow: true },
                  { t: 'button', label: '×', variant: 'icon' },
                ] },
                { t: 'stack', gap: 1, note: 'Suggestions', children: [
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Code' },
                  { t: 'text', size: 'sm', label: 'src/webhooks/retry_backoff.ts', match: 'retry_backoff' },
                  { t: 'text', size: 'sm', label: 'docs/retry-backoff.md', match: 'retry-backoff' },
                ] },
                { t: 'stack', gap: 1, note: 'Recent searches', children: [
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Recent' },
                  { t: 'text', size: 'sm', label: 'is:open label:bug webhook' },
                  { t: 'text', size: 'sm', label: 'path:src/ledger export' },
                ] },
                { t: 'stack', gap: 1, note: 'Saved queries', children: [
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Saved queries' },
                  { t: 'text', size: 'sm', label: 'My open PRs · is:pr is:open author:@me' },
                ] },
                { t: 'divider' },
                { t: 'row', justify: 'between', children: [
                  { t: 'button', label: 'Ask Copilot', variant: 'link' },
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Enter: all results' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Search field', 'Scope selector', 'Suggestions', 'Recent searches', 'Saved queries'],
        do: [
          'Pre-fill the current repo or org as a removable scope',
          'Jump straight to a picked repository or file',
          'Let people save named queries and reuse them',
          'Focus search from anywhere with "/"',
        ],
        dont: [
          'Require qualifier syntax for simple keyword searches',
          'Lose the typed query when the panel closes',
          'Hide that results are scoped to one repository',
        ],
        sourceUrl: 'https://docs.github.com/en/search-github/github-code-search/using-github-code-search',
      },
      {
        id: 'slack-search-modifiers',
        source: 'slack',
        variation: 'Global search overlay',
        name: 'Search with modifiers',
        summary: 'Slack: the top search field (⌘G) suggests recent searches, people and channels; modifiers like in:, from: and during: narrow results before Enter.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', pad: 1, frame: 'bar', justify: 'center', children: [
              { t: 'input', placeholder: 'Search Northwind', icon: 'search', w: '50%' },
            ] },
            { t: 'overlay', place: 'top', scrim: false, size: 'floating', note: 'expanded search dropdown, anchored to the top search field', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '56%', subject: true, children: [
                { t: 'row', gap: 1, align: 'center', note: 'Search field', children: [
                  { t: 'input', placeholder: 'pricing deck', icon: 'search', grow: true },
                  { t: 'button', label: '×', variant: 'icon' },
                ] },
                { t: 'row', gap: 1, wrap: true, note: 'Modifiers', children: [
                  { t: 'chip', label: 'in:#launch-q3' },
                  { t: 'chip', label: 'from:@Maya Chen' },
                  { t: 'chip', label: 'during:september' },
                  { t: 'chip', label: 'has:pin' },
                ] },
                { t: 'stack', gap: 1, note: 'Recent searches', children: [
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Recent searches' },
                  { t: 'text', size: 'sm', label: '🕘 pricing deck in:#sales', match: 'pricing deck' },
                  { t: 'text', size: 'sm', label: '🕘 Q3 pricing review', match: 'pricing' },
                ] },
                { t: 'stack', gap: 1, note: 'Suggestions', children: [
                  { t: 'text', size: 'xs', tone: 'muted', label: 'People and channels' },
                  hit('icon', '#pricing-deck-review', 'Channel · 14 members', '', 'pricing-deck'),
                  hit('avatar', 'Maya Chen', 'Product marketing · Active', '', 'x'),
                ] },
                { t: 'divider' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Enter: see all results for "pricing deck"' },
              ] },
            ] },
          ],
        },
        anatomy: ['Search field', 'Modifiers', 'Recent searches', 'Suggestions'],
        do: [
          'Suggest modifiers like in: and from: as tappable chips',
          'Jump directly to a picked person or channel',
          'Keep recent searches one click away',
        ],
        dont: [
          'Hide that a search is scoped to a channel',
          'Mix message snippets into the quick dropdown',
          'Clear the query when results load',
        ],
        sourceUrl: 'https://slack.com/help/articles/202528808-Search-in-Slack',
      },
      {
        id: 'material-search-view',
        source: 'material',
        variation: 'Expanding search',
        name: 'Search bar to search view',
        summary: 'Material 3: a contained search bar with leading icon and hint text expands into a full search view listing suggestions in grouped lists.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 1, subject: true, children: [
            { t: 'row', gap: 1, pad: 1, align: 'center', frame: 'bar', note: 'Search view', children: [
              { t: 'button', label: '←', variant: 'icon' },
              { t: 'row', grow: true, note: 'Search bar', children: [{ t: 'input', placeholder: 'invoice', grow: true }] },
              { t: 'row', note: 'Clear button', children: [{ t: 'button', label: '×', variant: 'icon' }] },
            ] },
            { t: 'stack', gap: 2, pad: 1, note: 'Suggestions', children: [
              { t: 'stack', gap: 1, frame: 'panel', pad: 1, children: [
                { t: 'text', size: 'sm', label: '🕘 invoice from Northwind', match: 'invoice' },
                { t: 'text', size: 'sm', label: '🕘 invoice March', match: 'invoice' },
              ] },
              { t: 'stack', gap: 1, frame: 'panel', pad: 1, children: [
                hit('icon', 'Invoice INV-2041 is ready', 'Northwind Billing · Sep 2', '', 'Invoice'),
                hit('icon', 'Re: invoice address change', 'Priya Nair · Aug 28', '', 'invoice'),
                hit('avatar', 'Ines Okafor', 'Accounts payable', '', 'x'),
              ] },
            ] },
          ],
        },
        anatomy: ['Search view', 'Search bar', 'Clear button', 'Suggestions'],
        do: [
          'Show hint text naming what can be searched',
          'Separate suggestion groups with gaps',
          'Use the search app bar as a global entry point',
        ],
        dont: [
          'Use tap targets smaller than 48dp',
          'Cram many trailing icons into the bar',
          'Leave the keyboard over loading results with no indicator',
        ],
        sourceUrl: 'https://m3.material.io/components/search/overview',
      },
      {
        id: 'apple-search-scope-tokens',
        source: 'apple',
        variation: 'Expanding search',
        name: 'Search field with scope bar and tokens',
        summary: 'Apple HIG: a search field with clear button gains a scope bar for broad versus narrow scope and editable tokens offered among suggestions.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 1, pad: 1, subject: true, children: [
            { t: 'row', gap: 1, align: 'center', note: 'Search field', children: [
              { t: 'input', placeholder: 'budget', icon: 'search', grow: true },
              { t: 'button', label: '×', variant: 'icon' },
            ] },
            { t: 'row', note: 'Scope bar', children: [{ t: 'tabs', items: ['All Mailboxes', 'Inbox'], active: 0, style: 'pill' }] },
            { t: 'stack', gap: 1, note: 'Suggestions', children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'Suggestions' },
              { t: 'row', gap: 1, wrap: true, note: 'Tokens', children: [
                { t: 'chip', label: '👤 Priya Nair' },
                { t: 'chip', label: '📎 Attachments' },
                { t: 'chip', label: '● Unread' },
              ] },
            ] },
            { t: 'stack', gap: 1, note: 'Results list', children: [
              hit('avatar', 'Priya Nair', 'Q4 budget draft · 9:41', 'Updated budget sheet attached for sign-off', 'budget'),
              hit('avatar', 'Leo Martins', 'Travel · Yesterday', 'The offsite budget is approved up to $8k', 'budget'),
              hit('avatar', 'Finance Ops', 'Reminder · Mon', 'Budget requests close on Friday at noon', 'Budget'),
            ] },
          ],
        },
        anatomy: ['Search field', 'Scope bar', 'Suggestions', 'Tokens', 'Results list'],
        do: [
          'Refine results live with each keystroke',
          'Open on the widest scope; offer narrower ones beside it',
          'Offer tokens inside suggestions so people learn them',
        ],
        dont: [
          'Use a scope bar for fuzzy or overlapping categories',
          'Leave placeholder text vague about what is searchable',
          'Bury the most likely results below the fold',
        ],
        sourceUrl: 'https://developer.apple.com/design/human-interface-guidelines/search-fields',
      },
    ],
  },

  // ───────────────────────────────────────── search-results
  {
    slug: 'search-results',
    name: 'Search results',
    category: 'search-filter',
    level: 'screen',
    domains: ['saas', 'enterprise', 'crm', 'consumer', 'public-services', 'commerce'],
    composedOf: ['search', 'filters', 'sort', 'empty-state', 'tabs'],
    aliases: ['results page', 'SERP', 'search page', 'hits', 'matches', 'global search results'],
    names: [
      { source: 'govuk', name: 'Site search', url: 'https://design-guide.publishing.service.gov.uk/frontend-templates/finder/search' },
      { source: 'salesforce', name: 'Top Results page', url: 'https://spring-20.lightningdesignsystem.com/guidelines/search/global/' },
      { source: 'fiori', name: 'Enterprise Search', url: 'https://www.sap.com/design-system/fiori-design-web/v1-148/foundations/integration-and-services/sap-fiori-launchpad/enterprise-search' },
    ],
    description: 'The page or panel listing what matched a search, ranked and refinable.',
    beginner: {
      what: 'The list you see after searching. Each match shows enough detail to tell whether it is the one you want.',
      analogy: 'Like the list a library catalogue prints for your query.',
      parts: [
        { name: 'Query bar', what: 'The search box again, still holding your words.' },
        { name: 'Result count', what: 'How many matches were found.' },
        { name: 'Type switcher', what: 'Tabs or a list splitting results by kind, with counts.' },
        { name: 'Result item', what: 'One match: title, snippet and where it lives.' },
        { name: 'Highlighted match', what: 'Your search words emphasised inside each result.' },
        { name: 'Refine panel', what: 'Filters and sorting that shrink or reorder the list.' },
      ],
    },
    variations: [
      { name: 'Ranked list', what: 'One relevance-ordered list with snippets and labels.', bestFor: 'Docs and knowledge bases', example: 'search-results/ranked-list' },
      { name: 'Grouped by type', what: 'Matches split by object type, with counts per type.', bestFor: 'CRM, chat and work tools', example: 'search-results/grouped-by-type' },
      { name: 'Faceted results page', what: 'Results beside or under filters, with sort and pagination.', bestFor: 'Public content, code, catalogues', example: 'search-results/faceted-results-page' },
    ],
    useWhen: [
      'Show more matches than fit in a dropdown',
      'Help people compare several matches before choosing',
      'Merge results from different object types or sources',
    ],
    avoidWhen: [
      'Skip it when a typeahead list is enough',
      'Jump straight to the match when people always pick the first',
      'Avoid it for tiny search spaces',
    ],
    a11y: [
      'Move focus to the results heading with its count',
      'Make each result one link; snippets are not tab stops',
      'Mark matches with <mark> or weight, not colour alone',
      'Announce "No results for X" in a live region',
    ],
    uiSdk: ['input', 'tabs', 'checkbox', 'pagination', 'text-match', 'select', 'button'],
    related: ['search', 'filters', 'sort', 'empty-state', 'list-view'],
    rules: ['visual-hierarchy', 'information-density', 'empty-state-design', 'recognition-over-recall', 'skeletons-over-spinners', 'feedback-and-system-status'],
    variants: [
      {
        id: 'slack-search-results',
        example: 'search-results/slack-search-results',
        source: 'slack',
        variation: 'Grouped by type',
        name: 'Results by type',
        summary: 'Slack: after Enter, a type list (Messages, Files, Channels, People) sits beside results; a Filters bar refines by person, channel and date.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 4, pad: 4, children: [
            { t: 'row', gap: 1, align: 'center', note: 'Query bar', children: [
              { t: 'input', placeholder: 'launch', icon: 'search', grow: true },
              { t: 'button', label: '×', variant: 'icon' },
            ] },
            { t: 'row', gap: 4, subject: true, children: [
              { t: 'stack', gap: 1, w: '20%', note: 'Type switcher', children: [
                sideType('Messages', '8', true),
                sideType('Files', '4'),
                sideType('Channels', '2'),
                sideType('People', '0'),
              ] },
              { t: 'stack', gap: 2, grow: true, children: [
                { t: 'row', gap: 1, note: 'Refine panel', children: [
                  { t: 'chip', label: 'From ▾' },
                  { t: 'chip', label: 'In ▾' },
                  { t: 'chip', label: 'Date ▾' },
                ] },
                { t: 'row', gap: 2, align: 'center', children: [resultCount('8', 'launch'), { t: 'spacer', grow: true }, sortBy('Most relevant')] },
                { t: 'stack', gap: 2, note: 'Result item', children: [
                  { t: 'row', note: 'Highlighted match', children: [res('avatar', { loc: ['#launch-q1', '9:30 AM'], title: 'Tomás Ortega', snippet: 'Launch brief is ready for review, comments by Friday please' }, ['launch'])] },
                  res('avatar', { loc: ['#design-crit', '10:15 AM'], title: 'Maya Chen', snippet: 'Final launch screens are in the file, dark mode included' }, ['launch']),
                  res('avatar', { loc: ['#launch-q1', 'Yesterday'], title: 'Dev Patel', snippet: 'Customer webinar for the launch is booked for January 14' }, ['launch']),
                  res('avatar', { loc: ['#eng-payments', 'Yesterday'], title: 'Priya Raman', snippet: 'Checkout fix has to land before launch, it is the only blocker left' }, ['launch']),
                  res('avatar', { loc: ['#support-escalations', 'Mon'], title: 'Sam Okafor', snippet: 'Support macros for the launch are drafted, need a second pair of eyes' }, ['launch']),
                  res('avatar', { loc: ['#eng-payments', 'Mon'], title: 'Jonas Weber', snippet: 'Feature flags for the launch go to 10% on day one, then 50%' }, ['launch']),
                ] },
                { t: 'row', gap: 1, note: 'Pagination', children: [
                  { t: 'button', label: '‹', variant: 'icon' },
                  { t: 'button', label: '1', variant: 'secondary' },
                  { t: 'button', label: '2', variant: 'ghost' },
                  { t: 'button', label: '›', variant: 'icon' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Query bar', 'Type switcher', 'Result count', 'Refine panel', 'Result item', 'Highlighted match'],
        do: [
          'Show a count on every result type',
          'Keep the query editable at the top',
          'Give each hit a location line: channel, person, date',
        ],
        dont: [
          'Show a total that disagrees with the type counts',
          'Drop the active modifiers when switching type',
          'Pad short result lists with placeholder rows',
        ],
        sourceUrl: 'https://slack.com/help/articles/202528808-Search-in-Slack',
      },
      {
        id: 'salesforce-top-results',
        example: 'search-results/salesforce-top-results',
        source: 'salesforce',
        variation: 'Grouped by type',
        name: 'Top Results page',
        summary: 'Salesforce: a scope combobox precedes header search; Top Results groups matches by object, ordering objects by how often each person uses them.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 4, pad: 4, children: [
            { t: 'row', gap: 2, align: 'center', note: 'Query bar', children: [
              { t: 'row', note: 'Scope selector', children: [{ t: 'button', label: 'All ▾', variant: 'secondary' }] },
              { t: 'input', placeholder: 'harbor', icon: 'search', grow: true },
              { t: 'button', label: '×', variant: 'icon' },
            ] },
            { t: 'stack', gap: 3, subject: true, children: [
              { t: 'row', gap: 3, wrap: true, note: 'Type switcher', children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'chip', label: 'Top results', active: true }, { t: 'badge', label: '10', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'chip', label: 'Opportunities' }, { t: 'badge', label: '2', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'chip', label: 'Accounts' }, { t: 'badge', label: '3', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'chip', label: 'Contacts' }, { t: 'badge', label: '3', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'chip', label: 'Cases' }, { t: 'badge', label: '2', tone: 'muted' }] },
              ] },
              resultCount('10', 'harbor'),
              { t: 'stack', gap: 3, note: 'Top results', children: [
                recGroup('Opportunities', '2', ['Name', 'Account', 'Stage', 'Amount'], [
                  ['Harbor Dental – Renewal 2027', 'Harbor Dental', 'Negotiation', '$48,000'],
                  ['Harborview Hotels – Expansion', 'Harborview Hotels', 'Proposal', '$120,000'],
                ], 'harbor', 'Result group'),
                recGroup('Accounts', '3', ['Name', 'City', 'Phone', 'Owner'], [
                  ['Harbor Dental', 'Halifax', '(902) 555-0142', 'Dev Patel'],
                  ['Harborview Hotels', 'Seattle', '(206) 555-0188', 'Sam Okafor'],
                  ['Harbor & Pine Cafés', 'Portland', '(503) 555-0107', 'Dev Patel'],
                ], 'harbor'),
                recGroup('Contacts', '3', ['Name', 'Account', 'Title', 'Email'], [
                  ['Grace Kim', 'Harbor Dental', 'Practice manager', 'grace@harbordental.com'],
                  ['Owen Price', 'Harborview Hotels', 'Head of IT', 'owen@harborview.com'],
                  ['Nina Hart', 'Harbor Dental', 'Finance lead', 'nina@harbordental.com'],
                ], 'harbor'),
                recGroup('Cases', '2', ['Subject', 'Account', 'Status', 'Opened'], [
                  ['Invoice export missing December', 'Harbor Dental', 'Open', 'Dec 15'],
                  ['Wi-Fi portal login fails', 'Harborview Hotels', 'Escalated', 'Dec 12'],
                ], 'harbor'),
              ] },
            ] },
          ],
        },
        anatomy: ['Query bar', 'Scope selector', 'Type switcher', 'Result count', 'Top results', 'Result group'],
        do: [
          'Order object groups by each person’s usage',
          'Add a secondary field to tell similar records apart',
          'Let people pre-scope to one object before typing',
        ],
        dont: [
          'Offer more than three search shortcuts in instant results',
          'Leave a no-results page without next steps',
          'Show records without their object type',
        ],
        sourceUrl: 'https://spring-20.lightningdesignsystem.com/guidelines/search/global/',
      },
      {
        id: 'notion-search-window',
        example: 'search-results/notion-search-window',
        source: 'notion',
        variation: 'Ranked list',
        name: 'Search window',
        summary: 'Notion: ⌘P opens a search window over the page with an Ask AI entry, In, Edited by and Date filters, and labels like "Most viewed".',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'stack', gap: 2, pad: 4, children: [
              { t: 'text', w: 33, size: 'xl' },
              { t: 'text', w: 66, size: 'sm' },
              { t: 'text', w: 50, size: 'sm' },
            ] },
            { t: 'overlay', place: 'top', size: 'floating', note: 'Search window', children: [
              { t: 'stack', gap: 0, frame: 'card', w: '70%', subject: true, children: [
                { t: 'row', gap: 1, pad: 1, align: 'center', note: 'Query bar', children: [
                  { t: 'input', placeholder: 'launch plan', icon: 'search', grow: true },
                  { t: 'button', label: '×', variant: 'icon' },
                ] },
                { t: 'divider' },
                { t: 'stack', gap: 2, pad: 2, children: [
                  { t: 'row', gap: 1, align: 'center', note: 'AI search entry', children: [
                    { t: 'icon', size: 'sm' },
                    { t: 'text', size: 'sm', label: 'Ask AI about' },
                    { t: 'text', size: 'sm', label: 'launch plan' },
                  ] },
                  { t: 'row', gap: 1, note: 'Refine panel', children: [
                    { t: 'chip', label: 'In ▾' },
                    { t: 'chip', label: 'Edited by ▾' },
                    { t: 'chip', label: 'Date ▾' },
                  ] },
                  resultCount('5', 'launch plan'),
                  { t: 'stack', gap: 2, note: 'Result item', children: [
                    res('icon', { loc: ['Marketing', '/', 'Launches'], title: 'Q1 launch plan', label: 'Most viewed', snippet: 'Goals, owners and dates for the Q1 launch, from the brief to the webinar.', meta: ['Edited', '2d ago', 'by', 'Tomás Ortega'] }, ['launch plan', 'launch', 'plan']),
                    res('icon', { loc: ['Marketing', '/', 'Templates'], title: 'Launch plan template', snippet: 'Copy this page to plan a launch: audience, message, channels and a checklist.', meta: ['Edited', 'Nov 30', 'by', 'Maya Chen'] }, ['launch plan', 'launch', 'plan']),
                    res('icon', { loc: ['Marketing', '/', 'Launches'], title: 'Pricing page launch plan', label: 'Recently edited', snippet: 'Plan for the new tiers: copy review, legal sign-off and the go-live checklist.', meta: ['Edited', '5d ago', 'by', 'Priya Raman'] }, ['launch plan', 'launch', 'plan']),
                    res('icon', { loc: ['Support', '/', 'Playbooks'], title: 'Support plan for launches', snippet: 'Macros, staffing and the escalation path for the first week after a launch.', meta: ['Edited', 'Dec 2', 'by', 'Sam Okafor'] }, ['launch plan', 'launch', 'plan']),
                    res('icon', { loc: ['Sales', '/', 'Partners'], title: 'Partner launch plan', snippet: 'Co-marketing plan with resellers: dates, assets and who announces first.', meta: ['Edited', 'Nov 21', 'by', 'Dev Patel'] }, ['launch plan', 'launch', 'plan']),
                  ] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Search window', 'Query bar', 'AI search entry', 'Refine panel', 'Result count', 'Result item', 'Result label'],
        do: [
          'Show recently viewed pages before anything is typed',
          'Label popular results, e.g. "Most viewed"',
          'Rank title matches and recent edits higher',
        ],
        dont: [
          'Make people leave the window for simple jumps',
          'Hide the page path under each result',
          'Lose the query when opening a result in a new tab',
        ],
        sourceUrl: 'https://www.notion.com/help/search',
      },
      {
        id: 'govuk-site-search',
        example: 'search-results/govuk-site-search',
        source: 'govuk',
        variation: 'Faceted results page',
        name: 'Site search finder',
        summary: 'GOV.UK: site search shows breadcrumbs, a search box, filters inside a "Filter and sort" expander, a document list and next/previous links after 20.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 3, children: [
              { t: 'text', size: 'sm', tone: 'muted', label: 'Home' },
              { t: 'text', size: 'xl', label: 'Search' },
            ] },
            { t: 'divider' },
            { t: 'stack', gap: 3, pad: 4, subject: true, children: [
              { t: 'row', gap: 2, align: 'center', note: 'Query bar', children: [
                { t: 'input', placeholder: 'self assessment', icon: 'search', grow: true },
                { t: 'button', label: 'Search', variant: 'primary' },
              ] },
              { t: 'stack', gap: 2, frame: 'panel', pad: 2, note: 'Refine panel', children: [
                { t: 'text', size: 'sm', tone: 'accent', label: '▾ Filter and sort' },
                { t: 'divider' },
                sortBy('Relevance'),
                { t: 'stack', gap: 1, children: [
                  { t: 'text', size: 'sm', label: 'Content type' },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'checkbox', label: 'Guidance' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', label: '4' }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'checkbox', label: 'Service' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', label: '2' }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'checkbox', label: 'Detailed guide' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', label: '1' }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'checkbox', label: 'News story' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', label: '1' }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'checkbox', label: 'Statistics' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', label: '1' }] },
                ] },
              ] },
              resultCount('9', 'self assessment'),
              { t: 'stack', gap: 2, note: 'Document list', children: [
                res('none', { title: 'Self Assessment tax returns', snippet: 'Who must send a tax return, deadlines, paying your bill, and penalties for late returns.', meta: ['Guidance', '·', 'Updated:', null] }, ['Self Assessment', 'self']),
                res('none', { title: 'Check if you need to send a Self Assessment tax return', snippet: 'Answer a few questions to find out if you need to file a return for the 2025 to 2026 tax year.', meta: ['Service', '·', 'Updated:', null] }, ['Self Assessment', 'self']),
                res('none', { title: 'Register for Self Assessment', snippet: 'Register if you’re self-employed, a partner, or have untaxed income, by 5 October.', meta: ['Service', '·', 'Updated:', null] }, ['Self Assessment', 'self']),
                res('none', { title: 'Pay your Self Assessment tax bill', snippet: 'Ways to pay, how long each takes, and what to do if you can’t pay on time.', meta: ['Guidance', '·', 'Updated:', null] }, ['Self Assessment', 'self']),
              ] },
              { t: 'stack', gap: 0, note: 'Pagination', children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'button', label: 'Next page', variant: 'link' }, { t: 'icon', size: 'sm' }] },
                bits(['2', 'of', '3']),
              ] },
              { t: 'row', gap: 1, align: 'center', note: 'Email subscription', children: [
                { t: 'icon', size: 'sm' },
                { t: 'button', label: 'Get emails about this search', variant: 'link' },
              ] },
            ] },
          ],
        },
        anatomy: ['Query bar', 'Refine panel', 'Result count', 'Document list', 'Email subscription', 'Pagination'],
        do: [
          'Keep the search box with a visible label',
          'Tuck filters into an expander above the list',
          'Show each result’s content type and update date',
        ],
        dont: [
          'Rely on JavaScript for the search to work',
          'Hide the total number of results',
          'Use infinite scroll for long public result sets',
        ],
        sourceUrl: 'https://design-guide.publishing.service.gov.uk/frontend-templates/finder/search',
      },
      {
        id: 'github-code-search-results',
        example: 'search-results/github-code-search-results',
        source: 'github',
        variation: 'Faceted results page',
        name: 'Code search results',
        summary: 'GitHub: the results view lists result types with counts in a sidebar, filters like language below, and code matches with sort.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 4, pad: 4, children: [
            { t: 'row', gap: 1, align: 'center', note: 'Query bar', children: [
              { t: 'input', placeholder: 'debounce', icon: 'search', grow: true },
              { t: 'button', label: '×', variant: 'icon' },
            ] },
            { t: 'row', gap: 4, subject: true, children: [
              { t: 'stack', gap: 3, w: '22%', children: [
                { t: 'stack', gap: 1, note: 'Type switcher', children: [
                  sideType('Code', '7', true),
                  sideType('Repositories', '1'),
                  sideType('Issues', '2'),
                ] },
                { t: 'stack', gap: 1, note: 'Refine panel', children: [
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Languages' },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'sm', label: 'TypeScript' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', label: '5' }] },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'sm', label: 'Go' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', label: '3' }] },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'sm', label: 'Python' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', label: '1' }] },
                  { t: 'row', gap: 1, children: [{ t: 'text', size: 'sm', label: 'CSS' }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', tone: 'muted', label: '1' }] },
                ] },
              ] },
              { t: 'stack', gap: 2, grow: true, children: [
                { t: 'row', gap: 2, align: 'center', children: [resultCount('7', 'debounce'), { t: 'spacer', grow: true }, sortBy('Best match')] },
                { t: 'stack', gap: 2, note: 'Result item', children: [
                  res('icon', { loc: ['northwind/web'], title: 'src/hooks/useDebounce.ts', code: [['3', 'export function useDebounce<T>(value: T, delay = 300) {'], ['4', 'const [debounced, setDebounced] = useState(value)'], ['9', 'return debounced']], meta: ['TypeScript', '·', 'indexed', '3', 'days ago'] }, ['debounce']),
                  res('icon', { loc: ['northwind/web'], title: 'src/search/SearchBox.tsx', code: [['12', "import { useDebounce } from '../hooks/useDebounce'"], ['27', 'const query = useDebounce(text, 250)']], meta: ['TypeScript', '·', 'indexed', '1', 'days ago'] }, ['debounce']),
                  res('icon', { loc: ['northwind/design-tokens'], title: 'scripts/watch.ts', code: [['18', 'const rebuild = debounce(build, 150)'], ['19', "watcher.on('change', rebuild)"]], meta: ['TypeScript', '·', 'indexed', '9', 'days ago'] }, ['debounce']),
                  res('icon', { loc: ['northwind/api'], title: 'internal/webhooks/retry.go', code: [['41', 'func debounceRetries(ep Endpoint, d time.Duration) {'], ['42', 'if time.Since(ep.LastTry) < d {']], meta: ['Go', '·', 'indexed', '2', 'days ago'] }, ['debounce']),
                  res('icon', { loc: ['northwind/api'], title: 'internal/search/index.go', code: [['88', '// debounce reindexing so bursts of writes cost one pass'], ['89', 'idx.schedule(debounceWindow)']], meta: ['Go', '·', 'indexed', '5', 'days ago'] }, ['debounce']),
                  res('icon', { loc: ['northwind/data'], title: 'pipelines/events/dedupe.py', code: [['23', 'def debounce_events(events, window_s=5):'], ['24', '"""Drop repeats of the same event inside the window."""']], meta: ['Python', '·', 'indexed', '7', 'days ago'] }, ['debounce']),
                  res('icon', { loc: ['northwind/web'], title: 'src/styles/inputs.css', code: [['56', '/* no transition while typing, the debounce handles it */']], meta: ['CSS', '·', 'indexed', '12', 'days ago'] }, ['debounce']),
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Query bar', 'Type switcher', 'Refine panel', 'Result count', 'Sort menu', 'Result item'],
        do: [
          'Show counts for every result type',
          'Write the query as people refine with filters',
          'Show matched code lines with line numbers',
        ],
        dont: [
          'Hide that only default branches are searched',
          'Show code to people without access to the repo',
          'Collapse all matches in a file to one line',
        ],
        sourceUrl: 'https://docs.github.com/en/search-github/getting-started-with-searching-on-github/about-searching-on-github',
      },
      {
        id: 'clickup-universal-search',
        source: 'clickup',
        variation: 'Faceted results page',
        name: 'Expanded search with sources',
        summary: 'ClickUp: expanded search adds a row of source tabs for ClickUp and connected apps, then type chips, over results tagged with location and age.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, subject: true, children: [
            { t: 'row', gap: 1, align: 'center', note: 'Query bar', children: [
              { t: 'input', placeholder: 'pricing', icon: 'search', grow: true },
              { t: 'button', variant: 'secondary', label: 'Ask AI' },
            ] },
            { t: 'row', gap: 0, note: 'Source tabs', children: [{ t: 'tabs', items: ['All', 'ClickUp', 'Gmail', 'Google Drive', 'SharePoint', 'Apps'], active: 0, style: 'underline' }] },
            { t: 'row', gap: 1, wrap: true, align: 'center', note: 'Type switcher', children: [
              { t: 'chip', label: 'Tasks', active: true },
              { t: 'chip', label: 'Docs' },
              { t: 'chip', label: 'Channels' },
              { t: 'chip', label: 'Messages' },
              { t: 'chip', label: 'People' },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 1, note: 'Refine panel', children: [{ t: 'button', variant: 'ghost', label: 'Filter' }, { t: 'button', variant: 'ghost', label: 'Sort: Relevance' }] },
            ] },
            { t: 'row', gap: 0, note: 'Result count', children: [{ t: 'text', w: 20, size: 'xs', tone: 'muted', label: '18 tasks' }] },
            { t: 'stack', gap: 2, children: [
              { t: 'row', gap: 1, align: 'center', frame: 'panel', note: 'Result item', children: [
                { t: 'icon', size: 'sm' },
                { t: 'row', gap: 0, note: 'Highlighted match', children: [{ t: 'text', w: 100, size: 'sm', label: 'Update pricing page', match: 'pricing' }] },
                { t: 'text', w: 25, size: 'xs', tone: 'muted', label: 'in Website refresh' },
                { t: 'spacer', grow: true },
                { t: 'badge', label: 'IN PROGRESS', tone: 'accent' },
                { t: 'text', w: 8, size: 'xs', tone: 'muted', label: '2d' },
              ] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Review pricing FAQ copy', match: 'pricing' }, { t: 'text', w: 25, size: 'xs', tone: 'muted', label: 'in Content' }, { t: 'spacer', grow: true }, { t: 'badge', label: 'TO DO', tone: 'muted' }, { t: 'text', w: 8, size: 'xs', tone: 'muted', label: '5d' }] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Pricing tiers for Contoso', match: 'Pricing' }, { t: 'text', w: 25, size: 'xs', tone: 'muted', label: 'in Sales deals' }, { t: 'spacer', grow: true }, { t: 'badge', label: 'REVIEW', tone: 'inverse' }, { t: 'text', w: 8, size: 'xs', tone: 'muted', label: '1w' }] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Pricing page A/B test', match: 'Pricing' }, { t: 'text', w: 25, size: 'xs', tone: 'muted', label: 'in Growth' }, { t: 'spacer', grow: true }, { t: 'badge', label: 'COMPLETE', tone: 'accent' }, { t: 'text', w: 8, size: 'xs', tone: 'muted', label: '3w' }] },
            ] },
          ],
        },
        anatomy: ['Query bar', 'Source tabs', 'Type switcher', 'Refine panel', 'Result count', 'Result item', 'Highlighted match'],
        do: [
          'Filter by source app before narrowing by type',
          'Show each result’s location and age',
          'Let people pin the apps they search most',
        ],
        dont: [
          'Show connected-app files people cannot open',
          'Mix sources without marking where each result lives',
          'Reset type chips when the source tab changes',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/14642390285463-Connected-Search',
      },
    ],
  },

  // ───────────────────────────────────────── sort
  {
    slug: 'sort',
    name: 'Sort',
    category: 'search-filter',
    level: 'component',
    domains: ['saas', 'enterprise', 'commerce', 'project-management', 'erp', 'analytics'],
    composedOf: ['popover-menu'],
    aliases: ['order by', 'sort by', 'ordering', 'arrange', 'column sort'],
    names: [
      { source: 'carbon', name: 'Sorting', url: 'https://carbondesignsystem.com/components/data-table/usage/' },
      { source: 'ant', name: 'Sorter', url: 'https://ant.design/components/table' },
      { source: 'linear', name: 'Ordering', url: 'https://linear.app/docs/display-options' },
    ],
    description: 'Change the order items appear in without removing any.',
    beginner: {
      what: 'A control that reorders a list, such as newest first or A to Z, while keeping every item.',
      analogy: 'Like arranging books by author instead of colour.',
      parts: [
        { name: 'Sort trigger', what: 'The button showing the current order and opening choices.' },
        { name: 'Sort field', what: 'What to order by: date, name or price.' },
        { name: 'Direction toggle', what: 'Switches between ascending and descending.' },
        { name: 'Sort indicator', what: 'An arrow showing which column orders the list.' },
        { name: 'Secondary sort', what: 'A tie-breaker when first values are equal.' },
      ],
    },
    variations: [
      { name: 'Sort menu', what: 'A button opens sort fields and a direction choice.', bestFor: 'Cards, lists and mobile' },
      { name: 'Column header sort', what: 'Click a table header to order by that column.', bestFor: 'Data tables' },
      { name: 'Multi-level sort', what: 'A stack of sort rules applied in priority order.', bestFor: 'Enterprise grids and reports' },
    ],
    useWhen: [
      'Surface extremes: newest, highest value, overdue first',
      'Serve tasks that need different orders of one list',
      'Order tables with numeric, date or status columns',
    ],
    avoidWhen: [
      'Keep manual order when people rank items by hand',
      'Skip it for lists short enough to scan at once',
      'Avoid sort fields nobody would choose',
    ],
    a11y: [
      'Set aria-sort on the sorted column header',
      'Put sort buttons inside th so Tab reaches them',
      'Announce the new order in a live region',
      'Show arrow direction, not colour alone',
    ],
    uiSdk: ['menu', 'button', 'radio', 'select', 'segmented-control', 'popover'],
    related: ['filters', 'data-table', 'saved-views', 'list-view', 'search-results'],
    rules: ['defaults-matter', 'feedback-and-system-status', 'consistency', 'recognition-over-recall'],
    variants: [
      {
        id: 'polaris-sort-popover',
        source: 'shopify',
        variation: 'Sort menu',
        name: 'Index filters sort',
        summary: 'Shopify admin: the index sort button opens a popover listing sort keys, then two plain-word direction buttons for the chosen key.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, frame: 'card', children: [
            { t: 'tabs', items: ['All', 'Active', 'Draft', 'Archived'], active: 0 },
            { t: 'row', gap: 1, align: 'center', children: [
              { t: 'input', placeholder: 'Search products', icon: 'search', grow: true },
              { t: 'row', note: 'Sort trigger', children: [{ t: 'button', label: '⇅', variant: 'icon' }] },
            ] },
            { t: 'stack', note: 'Results table', children: [
              { t: 'table', cols: 5, rows: 6, select: true, header: ['Product', 'Status', 'Inventory', 'Updated', 'Vendor'] },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'anchored below the sort button', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '240px', note: 'Sort popover', subject: true, children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'Sort by' },
                { t: 'stack', gap: 1, note: 'Sort field', children: [
                  { t: 'radio', label: 'Title' },
                  { t: 'radio', on: true, label: 'Updated' },
                  { t: 'radio', label: 'Created' },
                  { t: 'radio', label: 'Inventory' },
                  { t: 'radio', label: 'Vendor' },
                ] },
                { t: 'divider' },
                { t: 'stack', gap: 1, note: 'Direction toggle', children: [
                  { t: 'button', label: '↑ Oldest first', variant: 'ghost' },
                  { t: 'button', label: '↓ Newest first', variant: 'secondary' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Sort trigger', 'Sort popover', 'Sort field', 'Direction toggle', 'Results table'],
        do: [
          'Label directions in plain words, like "Newest first"',
          'Reset pagination when the order changes',
          'Save sort with the view when people save it',
        ],
        dont: [
          'Use bare "ascending" and "descending" labels',
          'Persist display labels instead of stable sort values',
          'Hide the sort trigger behind filtering mode only',
        ],
        sourceUrl: 'https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/index-filters',
      },
      {
        id: 'carbon-header-sort',
        source: 'carbon',
        variation: 'Column header sort',
        name: 'Sortable column headers',
        summary: 'Carbon: headers cycle unsorted, up and down; only the sorted column shows its arrow, others reveal it on hover.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', tone: 'inverse', children: [{ t: 'text', size: 'sm', label: 'Northwind cloud', tone: 'inverse' }] },
            { t: 'stack', gap: 1, pad: 2, subject: true, children: [
              { t: 'text', size: 'lg', label: 'Security group rules' },
              { t: 'row', gap: 1, frame: 'panel', note: 'Table toolbar', children: [
                { t: 'input', placeholder: 'Search rules', icon: 'search', grow: true },
                { t: 'button', label: 'Add rule', variant: 'primary' },
              ] },
              { t: 'row', gap: 2, pad: 1, frame: 'panel', note: 'Column headers', children: [
                { t: 'row', note: 'Sort indicator', children: [{ t: 'text', size: 'sm', label: 'Name ↑' }] },
                { t: 'text', size: 'sm', label: 'Protocol' },
                { t: 'text', size: 'sm', label: 'Port' },
                { t: 'text', size: 'sm', label: 'Source' },
                { t: 'text', size: 'sm', label: 'Status ⇅ (hover)' },
              ] },
              { t: 'table', cols: 5, rows: 7 },
            ] },
          ],
        },
        anatomy: ['Table toolbar', 'Column headers', 'Sort indicator'],
        do: [
          'Show the arrow only on the sorted column',
          'Reveal unsorted arrows on hover and focus',
          'Match header and row heights',
        ],
        dont: [
          'Show arrows on every column at rest',
          'Leave the third, unsorted state unreachable',
          'Squeeze the table into a narrow container',
        ],
        sourceUrl: 'https://carbondesignsystem.com/components/data-table/usage/',
      },
      {
        id: 'ant-table-sorter',
        source: 'ant',
        variation: 'Column header sort',
        name: 'Table sorter with tooltip',
        summary: 'Ant Design: sortable headers show stacked arrows and a tooltip naming the next direction; columns can take a multiple priority for multi-sort.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 1, pad: 2, subject: true, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'panel', note: 'Column headers', children: [
              { t: 'text', size: 'sm', label: 'Order no.' },
              { t: 'row', note: 'Sort indicator', children: [{ t: 'text', size: 'sm', label: 'Amount ▲▼' }] },
              { t: 'text', size: 'sm', label: 'Customer' },
              { t: 'row', note: 'Secondary sort', children: [{ t: 'text', size: 'sm', label: 'Created ▼ (2)' }] },
              { t: 'text', size: 'sm', label: 'Status' },
            ] },
            { t: 'table', cols: 5, rows: 8 },
            { t: 'row', justify: 'end', children: [{ t: 'text', size: 'xs', tone: 'muted', label: '1–10 of 1,284' }] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'tooltip anchored to the hovered Amount header', children: [
              { t: 'stack', pad: 1, frame: 'card', tone: 'inverse', note: 'Sort tooltip', children: [{ t: 'text', size: 'xs', label: 'Click to sort ascending', tone: 'inverse' }] },
            ] },
          ],
        },
        anatomy: ['Column headers', 'Sort indicator', 'Sort tooltip', 'Secondary sort'],
        do: [
          'Tell people the next direction in a tooltip',
          'Give multi-sort columns an explicit priority',
          'Sort server-side for large paged tables',
        ],
        dont: [
          'Control sortOrder on several columns without multi-sort',
          'Truncate sortable headers with ellipsis',
          'Mix local and server sorting in one table',
        ],
        sourceUrl: 'https://ant.design/components/table',
      },
      {
        id: 'airtable-multi-sort',
        source: 'airtable',
        variation: 'Multi-level sort',
        name: 'Stacked sort rules',
        summary: 'Airtable: the Sort menu stacks field rules with type-aware orders, drag handles to set priority, "Add another sort" and "Copy from a view".',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 1, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', children: [
              { t: 'button', label: 'Open deals ▾', variant: 'ghost' },
              { t: 'button', label: 'Filter', variant: 'ghost' },
              { t: 'button', label: 'Group', variant: 'ghost' },
              { t: 'row', note: 'Sort trigger', children: [{ t: 'button', label: 'Sorted by 2 fields', variant: 'secondary' }] },
            ] },
            { t: 'table', cols: 5, rows: 7, header: ['Deal name', 'Stage', 'Owner', 'Close date', 'Amount'] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'anchored below the Sort button', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', w: '440px', note: 'Sort popover', subject: true, children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'Sort by' },
                { t: 'row', gap: 1, align: 'center', note: 'Sort rule', children: [
                  { t: 'row', note: 'Drag handle', children: [{ t: 'button', label: '⋮⋮', variant: 'icon' }] },
                  { t: 'input', placeholder: 'Close date', icon: 'chevron', grow: true },
                  { t: 'input', placeholder: '1 → 9', icon: 'chevron', w: '30%' },
                  { t: 'button', label: '×', variant: 'icon' },
                ] },
                { t: 'row', gap: 1, align: 'center', note: 'Secondary sort', children: [
                  { t: 'button', label: '⋮⋮', variant: 'icon' },
                  { t: 'input', placeholder: 'Deal name', icon: 'chevron', grow: true },
                  { t: 'input', placeholder: 'A → Z', icon: 'chevron', w: '30%' },
                  { t: 'button', label: '×', variant: 'icon' },
                ] },
                { t: 'row', gap: 2, children: [
                  { t: 'row', note: 'Add another sort', children: [{ t: 'button', label: '+ Add another sort', variant: 'link' }] },
                  { t: 'row', note: 'Copy from a view', children: [{ t: 'button', label: 'Copy from a view', variant: 'link' }] },
                ] },
                { t: 'divider' },
                { t: 'switch', on: true, label: 'Automatically sort records' },
              ] },
            ] },
          ],
        },
        anatomy: ['Sort trigger', 'Sort popover', 'Sort rule', 'Drag handle', 'Secondary sort', 'Add another sort', 'Copy from a view'],
        do: [
          'Offer orders that fit the type: A → Z, 1 → 9',
          'Let people drag rules to change priority',
          'Keep each view’s sort separate from others',
        ],
        dont: [
          'Hide which rule wins when values tie',
          'Apply one view’s sort to every view',
          'Make people rebuild a sort another view already has',
        ],
        sourceUrl: 'https://support.airtable.com/docs/sorting-records-in-airtable-views',
      },
      {
        id: 'linear-display-ordering',
        source: 'linear',
        variation: 'Sort menu',
        name: 'Display options ordering',
        summary: 'Linear: Display options (Shift V) hold grouping, ordering by priority or dates, a reverse toggle, and "Set as default" for the workspace.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'text', size: 'sm', label: 'Payments › Active issues' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Filter', variant: 'ghost' },
              { t: 'row', note: 'Sort trigger', children: [{ t: 'button', label: 'Display', variant: 'secondary' }] },
            ] },
            { t: 'stack', gap: 1, pad: 1, children: [
              hit('icon', 'PAY-482 Retry webhook delivery on 502', 'Urgent · In Progress', '', 'x'),
              hit('icon', 'PAY-451 Ledger export times out', 'Urgent · Backlog', '', 'x'),
              hit('icon', 'PAY-477 Refund API stale balance', 'High · Todo', '', 'x'),
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'anchored below the Display button', children: [
              { t: 'stack', gap: 2, pad: 2, frame: 'card', w: '300px', note: 'Display options', subject: true, children: [
                { t: 'tabs', items: ['List', 'Board'], active: 0, style: 'pill' },
                { t: 'row', note: 'Grouping', children: [{ t: 'input', label: 'Grouping', placeholder: 'Status', icon: 'chevron', grow: true }] },
                { t: 'row', gap: 1, align: 'end', children: [
                  { t: 'row', grow: true, note: 'Sort field', children: [{ t: 'input', label: 'Ordering', placeholder: 'Priority', icon: 'chevron', grow: true }] },
                  { t: 'row', note: 'Direction toggle', children: [{ t: 'button', label: '⇅', variant: 'icon' }] },
                ] },
                { t: 'switch', on: true, label: 'Show sub-issues' },
                { t: 'switch', label: 'Show empty groups' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Display properties' },
                { t: 'row', gap: 1, wrap: true, children: [
                  { t: 'chip', label: 'ID', active: true },
                  { t: 'chip', label: 'Status', active: true },
                  { t: 'chip', label: 'Assignee', active: true },
                  { t: 'chip', label: 'Labels' },
                  { t: 'chip', label: 'Due date' },
                ] },
                { t: 'row', justify: 'between', children: [
                  { t: 'button', label: 'Reset to default', variant: 'ghost' },
                  { t: 'row', note: 'Set as default', children: [{ t: 'button', label: 'Set as default', variant: 'secondary' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Sort trigger', 'Display options', 'Grouping', 'Sort field', 'Direction toggle', 'Set as default'],
        do: [
          'Keep personal ordering separate from workspace defaults',
          'Offer a one-click "Reset to default"',
          'Explain that manual order changes it for everyone',
        ],
        dont: [
          'Mix display properties with filters',
          'Allow reverse order on manual sorting',
          'Overwrite teammates’ defaults without an explicit action',
        ],
        sourceUrl: 'https://linear.app/docs/display-options',
      },
    ],
  },

  // ───────────────────────────────────────── saved-views
  {
    slug: 'saved-views',
    name: 'Saved views',
    category: 'search-filter',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'crm', 'project-management', 'erp', 'analytics'],
    composedOf: ['filters', 'sort', 'view-switcher', 'popover-menu'],
    aliases: ['list views', 'saved filters', 'custom views', 'perspectives', 'smart lists', 'variants'],
    names: [
      { source: 'linear', name: 'Custom views', url: 'https://linear.app/docs/custom-views' },
      { source: 'salesforce', name: 'List views', url: 'https://trailhead.salesforce.com/content/learn/modules/lightning-experience-for-salesforce-classic-users/work-with-list-views' },
      { source: 'jira', name: 'Filters', url: 'https://support.atlassian.com/jira-software-cloud/docs/what-is-a-saved-search' },
      { source: 'clickup', name: 'Views', url: 'https://help.clickup.com/hc/en-us/articles/19063083658135-Intro-to-the-Views-Bar' },
    ],
    description: 'Save named filters, sort, columns and layout to reopen later.',
    beginner: {
      what: 'A way to remember how you set up a list (which items, what order, which columns) under a name, then reopen it in one click.',
      analogy: 'Like saving a favourite route in your maps app.',
      parts: [
        { name: 'View selector', what: 'Where you pick a saved view: tabs, list or dropdown.' },
        { name: 'View name', what: 'The label you gave the view, like "My open deals".' },
        { name: 'Unsaved changes indicator', what: 'Shows the view changed but is not saved.' },
        { name: 'Save button', what: 'Stores the current setup into this or a new view.' },
        { name: 'Sharing scope', what: 'Who sees the view: you, your team or everyone.' },
        { name: 'View actions menu', what: 'Rename, duplicate, pin or delete a view.' },
      ],
    },
    variations: [
      { name: 'View tabs', what: 'Saved views shown as tabs or a bar above the list.', bestFor: 'A handful of shared views' },
      { name: 'Sidebar list', what: 'Views listed in a sidebar, grouped as personal and shared.', bestFor: 'Many views across teams' },
      { name: 'View dropdown', what: 'A title dropdown switches views, with search and a pin.', bestFor: 'Dozens of views per object' },
    ],
    useWhen: [
      'Save setups people rebuild every day',
      'Define shared queues like "Unassigned P1 tickets"',
      'Spare people from rebuilding complex filters',
    ],
    avoidWhen: [
      'Skip it for lists with one or two useful slices',
      'Avoid it when there are no filters or columns to save',
      'Avoid browser-only views that vanish on other devices',
    ],
    a11y: [
      'Use tabs semantics for view tabs, listbox for dropdowns',
      'Say "Edited" in text, not only with a coloured dot',
      'Name action menus, e.g. "Options for My open deals"',
      'Announce "View saved" in a toast or live region',
    ],
    uiSdk: ['tabs', 'menu', 'combobox', 'dialog', 'input', 'radio', 'button', 'toast'],
    related: ['filters', 'sort', 'view-switcher', 'data-table', 'side-navigation'],
    rules: ['recognition-over-recall', 'feedback-and-system-status', 'defaults-matter', 'error-prevention', 'progressive-disclosure', 'mental-model'],
    variants: [
      {
        id: 'polaris-view-tabs',
        source: 'shopify',
        variation: 'View tabs',
        name: 'Index view tabs',
        summary: 'Shopify admin: each index tab is a saved view; changing filters turns it "Custom" and offers Save as, with rename, duplicate and delete per view.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, frame: 'card', children: [
            { t: 'stack', gap: 2, subject: true, children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'row', grow: true, note: 'View selector', children: [{ t: 'tabs', items: ['All orders', 'Unfulfilled', 'Unpaid', 'Open', 'Custom'], active: 4 }] },
                { t: 'row', note: 'Create view', children: [{ t: 'button', label: '+', variant: 'icon' }] },
              ] },
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'input', placeholder: 'Searching all orders', icon: 'search', grow: true },
                { t: 'button', label: 'Cancel', variant: 'ghost' },
                { t: 'row', note: 'Save button', children: [{ t: 'button', label: 'Save as', variant: 'primary' }] },
              ] },
              { t: 'row', gap: 1, note: 'Unsaved changes indicator', children: [
                { t: 'chip', label: 'Payment status: Pending', active: true, removable: true },
                { t: 'chip', label: 'Channel: Online Store', active: true, removable: true },
              ] },
            ] },
            { t: 'stack', note: 'Results table', children: [
              { t: 'table', cols: 6, rows: 6, select: true, header: ['Order', 'Date', 'Customer', 'Total', 'Payment', 'Fulfillment'] },
            ] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'anchored to the selected view tab', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '200px', note: 'View actions menu', children: [
                { t: 'text', size: 'sm', label: 'Rename view' },
                { t: 'text', size: 'sm', label: 'Duplicate view' },
                { t: 'text', size: 'sm', label: 'Edit view' },
                { t: 'text', size: 'sm', label: 'Delete view' },
              ] },
            ] },
          ],
        },
        anatomy: ['View selector', 'Create view', 'View actions menu', 'Save button', 'Unsaved changes indicator', 'Results table'],
        do: [
          'Mark a changed view as Custom or edited',
          'Keep "All" as a reset that clears the query',
          'Persist views on the backend, not the browser',
        ],
        dont: [
          'Keep calling a modified view by its saved name',
          'Store views as tab indexes',
          'Save views that disappear on another device',
        ],
        sourceUrl: 'https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/index-filters',
      },
      {
        id: 'clickup-views-bar',
        source: 'clickup',
        variation: 'View tabs',
        name: 'Views Bar',
        summary: 'ClickUp: the Views Bar under the location header shows Overview, then pinned and unpinned views; overflow goes to "more", and + View adds one.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 1, pad: 1, align: 'center', note: 'Location header', children: [
              { t: 'text', size: 'sm', label: 'Marketing › Campaigns › Q4 Launch' },
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Share', variant: 'secondary' },
            ] },
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', note: 'Views Bar', subject: true, children: [
              { t: 'chip', label: 'Overview' },
              { t: 'row', gap: 1, note: 'Pinned views', children: [
                { t: 'chip', label: '📌 List', active: true },
                { t: 'chip', label: '📌 Board' },
              ] },
              { t: 'chip', label: 'Calendar' },
              { t: 'chip', label: 'Gantt' },
              { t: 'row', note: 'More views', children: [{ t: 'button', label: 'more… 4', variant: 'ghost' }] },
              { t: 'row', note: 'Add view', children: [{ t: 'button', label: '+ View', variant: 'ghost' }] },
            ] },
            { t: 'table', cols: 5, rows: 7, header: ['Task', 'Assignee', 'Due date', 'Priority', 'Status'] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'right-click menu anchored to the List view', children: [
              { t: 'stack', gap: 1, pad: 1, frame: 'card', w: '220px', note: 'View actions menu', children: [
                { t: 'text', size: 'sm', label: 'Rename view' },
                { t: 'text', size: 'sm', label: 'Copy link to view' },
                { t: 'text', size: 'sm', label: 'Pin' },
                { t: 'text', size: 'sm', label: 'Private view' },
                { t: 'text', size: 'sm', label: 'Protect view' },
                { t: 'text', size: 'sm', label: 'Autosave for me' },
                { t: 'text', size: 'sm', label: 'Set as default view' },
                { t: 'text', size: 'sm', label: 'Delete view' },
              ] },
            ] },
          ],
        },
        anatomy: ['Location header', 'Views Bar', 'Pinned views', 'More views', 'Add view', 'View actions menu'],
        do: [
          'Keep Overview first and pinned views next',
          'Show the hidden-view count on the overflow',
          'Let people make a view private or protected',
        ],
        dont: [
          'Let overflow views vanish without a count',
          'Let anyone edit a protected team view',
          'Make every new view public without a choice',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/19063083658135-Intro-to-the-Views-Bar',
      },
      {
        id: 'airtable-views-sidebar',
        source: 'airtable',
        variation: 'Sidebar list',
        name: 'Views sidebar sections',
        summary: 'Airtable: a views sidebar splits My views from All views, supports custom sections, and marks each view collaborative, personal or locked.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 1, w: '24%', frame: 'panel', note: 'Views sidebar', subject: true, children: [
              { t: 'input', placeholder: 'Find a view', icon: 'search' },
              { t: 'stack', gap: 1, note: 'My views', children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'My views ⌄' },
                { t: 'text', size: 'sm', label: '👤 My open deals' },
                { t: 'text', size: 'sm', label: '★ Closing this month' },
              ] },
              { t: 'stack', gap: 1, note: 'All views', children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'All views ⌄' },
                { t: 'text', size: 'sm', label: '▦ Grid view' },
                { t: 'text', size: 'sm', label: '▥ Pipeline (Kanban)' },
                { t: 'text', size: 'sm', label: '🔒 Board report' },
                { t: 'text', size: 'sm', label: '📅 Renewals calendar' },
              ] },
              { t: 'stack', gap: 1, note: 'Create view', children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'Create…' },
                { t: 'text', size: 'sm', label: '+ Grid' },
                { t: 'text', size: 'sm', label: '+ Calendar' },
                { t: 'text', size: 'sm', label: '+ Kanban' },
                { t: 'text', size: 'sm', label: '+ Form' },
              ] },
              { t: 'button', label: '+ New section', variant: 'link' },
            ] },
            { t: 'stack', gap: 1, grow: true, pad: 1, children: [
              { t: 'row', gap: 1, frame: 'bar', align: 'center', children: [
                { t: 'row', note: 'View name', children: [{ t: 'text', size: 'sm', label: 'My open deals' }] },
                { t: 'row', note: 'Sharing scope', children: [{ t: 'badge', label: 'Personal view' }] },
                { t: 'spacer', grow: true },
                { t: 'button', label: 'Filter', variant: 'ghost' },
                { t: 'button', label: 'Sort', variant: 'ghost' },
              ] },
              { t: 'stack', note: 'Results grid', children: [
                { t: 'table', cols: 5, rows: 9, header: ['Deal', 'Stage', 'Owner', 'Amount', 'Close date'] },
              ] },
            ] },
          ],
        },
        anatomy: ['Views sidebar', 'My views', 'All views', 'Create view', 'View name', 'Sharing scope', 'Results grid'],
        do: [
          'Separate personal views from shared ones',
          'Lock reporting views so filters stay intact',
          'Let people search the view list',
        ],
        dont: [
          'Show an empty My views section',
          'Let editors unlock locked views',
          'Bury view type behind a hover only',
        ],
        sourceUrl: 'https://support.airtable.com/docs/view-sections',
      },
      {
        id: 'jira-saved-filters',
        source: 'jira',
        variation: 'Sidebar list',
        name: 'Starred and system filters',
        summary: 'Jira: "Save as" above results stores a search as a filter, starred by default; the sidebar lists starred and system filters with "View all filters".',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 1, w: '22%', frame: 'panel', note: 'Filters sidebar', subject: true, children: [
              { t: 'text', size: 'sm', label: 'Filters' },
              { t: 'stack', gap: 1, note: 'Starred filters', children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'Starred' },
                { t: 'text', size: 'sm', label: '★ PAY sprint blockers' },
                { t: 'text', size: 'sm', label: '★ Unassigned P1' },
              ] },
              { t: 'stack', gap: 1, note: 'System filters', children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'System' },
                { t: 'text', size: 'sm', label: 'My open work items' },
                { t: 'text', size: 'sm', label: 'Reported by me' },
                { t: 'text', size: 'sm', label: 'All work items' },
                { t: 'text', size: 'sm', label: 'Viewed recently' },
                { t: 'text', size: 'sm', label: 'Updated recently' },
              ] },
              { t: 'button', label: 'View all filters', variant: 'link' },
            ] },
            { t: 'stack', gap: 2, grow: true, pad: 2, children: [
              { t: 'row', gap: 1, align: 'center', note: 'Query bar', children: [
                { t: 'tabs', items: ['Basic', 'JQL'], active: 1, style: 'pill' },
                { t: 'input', placeholder: 'project = PAY AND priority = Highest AND assignee is EMPTY', grow: true },
                { t: 'row', note: 'Save button', children: [{ t: 'button', label: 'Save as', variant: 'secondary' }] },
              ] },
              { t: 'stack', note: 'Results table', children: [
                { t: 'table', cols: 5, rows: 8, header: ['Key', 'Summary', 'Assignee', 'Status', 'Updated'] },
              ] },
            ] },
          ],
        },
        anatomy: ['Filters sidebar', 'Starred filters', 'System filters', 'Query bar', 'Save button', 'Results table'],
        do: [
          'Star a filter automatically when it is saved',
          'Ship useful system filters out of the box',
          'Let owners share filters with users, groups or spaces',
        ],
        dont: [
          'Hide private filters’ owner from admins',
          'Switch to JQL without telling people why',
          'Show every filter in the sidebar; link to a full list',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-software-cloud/docs/what-is-a-saved-search',
      },
      {
        id: 'salesforce-list-views',
        source: 'salesforce',
        variation: 'View dropdown',
        name: 'List view dropdown',
        summary: 'Salesforce: the list view title is a dropdown with a pin for the default; List View Controls hold New, Clone, Rename, Sharing and fields.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', note: 'Navigation bar', children: [
              { t: 'row', note: 'App Launcher', children: [{ t: 'button', label: '⋮⋮⋮', variant: 'icon' }] },
              { t: 'text', size: 'sm', label: 'Sales' },
              { t: 'tabs', items: ['Home', 'Opportunities', 'Leads', 'Accounts', 'Contacts', 'Reports'], active: 1 },
            ] },
            { t: 'row', gap: 2, pad: 2, align: 'center', frame: 'panel', subject: true, children: [
              { t: 'stack', gap: 0, children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'Opportunities' },
                { t: 'row', gap: 1, align: 'center', children: [
                  { t: 'row', note: 'List view dropdown', children: [{ t: 'text', size: 'lg', label: 'All Open Opportunities ▾' }] },
                  { t: 'row', note: 'Pin list', children: [{ t: 'button', label: '📌', variant: 'icon' }] },
                ] },
                { t: 'text', size: 'xs', tone: 'muted', label: '48 items · Sorted by Close Date · Filtered by All opportunities' },
              ] },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 1, note: 'List View Controls', children: [
                { t: 'button', label: '⚙ ▾', variant: 'icon' },
                { t: 'button', label: '▦ ▾', variant: 'icon' },
                { t: 'button', label: '↻', variant: 'icon' },
                { t: 'button', label: '✎', variant: 'icon' },
                { t: 'button', label: '◔', variant: 'icon' },
                { t: 'button', label: '⛉', variant: 'icon' },
              ] },
            ] },
            { t: 'row', gap: 0, children: [
              { t: 'stack', grow: true, note: 'Results table', children: [
                { t: 'table', cols: 6, rows: 8, select: true, header: ['Opportunity Name', 'Account Name', 'Amount', 'Close Date', 'Stage', 'Owner'] },
              ] },
              { t: 'stack', gap: 1, pad: 2, w: '26%', frame: 'panel', note: 'Filter panel', children: [
                { t: 'text', size: 'sm', label: 'Filters' },
                { t: 'text', size: 'xs', label: 'Filter by Owner: All opportunities' },
                { t: 'text', size: 'xs', label: 'Stage: not equal to Closed Won, Closed Lost' },
                { t: 'text', size: 'xs', label: 'Close Date: This fiscal year' },
                { t: 'button', label: 'Add Filter', variant: 'link' },
                { t: 'row', gap: 1, children: [
                  { t: 'button', label: 'Cancel', variant: 'secondary' },
                  { t: 'button', label: 'Save', variant: 'primary' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['App Launcher', 'List view dropdown', 'Pin list', 'List View Controls', 'Filter panel', 'Results table'],
        do: [
          'Let people pin a list as the object default',
          'Show item count, sort and filter under the title',
          'Preview results live while editing filters',
        ],
        dont: [
          'Default to a filterable list nobody chose',
          'Hide clone and share behind admin-only setup',
          'Close the filter panel without saving changes',
        ],
        sourceUrl: 'https://trailhead.salesforce.com/content/learn/modules/lightning-experience-for-salesforce-classic-users/work-with-list-views',
      },
    ],
  },
]
