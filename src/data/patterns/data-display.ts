import type { Pattern, Tone, WireNode } from '#/lib/types'

/* ---------- small wireframe helpers (keep layouts readable) ---------- */

const txt = (label: string, size: 'xs' | 'sm' | 'md' | 'lg' = 'sm', tone?: Tone): WireNode =>
  tone ? { t: 'text', label, size, tone } : { t: 'text', label, size }

/** Wrap children in a row carrying an annotation, so anatomy markers land on it. */
const mark = (note: string, ...children: WireNode[]): WireNode => ({ t: 'row', gap: 1, align: 'center', note, children })

/** An empty row used as a horizontal offset inside timeline lanes. */
const gap = (w: string): WireNode => ({ t: 'row', w, children: [] })

/** A Gantt / timeline bar positioned by an offset and width (both % of the time area). */
const bar = (offset: string, width: string, label: string, tone: Tone = 'accent', note?: string): WireNode => ({
  t: 'row',
  children: [
    gap(offset),
    { t: 'row', w: width, frame: 'panel', tone, pad: 1, children: [txt(label, 'xs')], ...(note ? { note } : {}) },
  ],
})

/** A milestone marker positioned on a lane. */
const milestone = (offset: string, label: string, note?: string): WireNode => ({
  t: 'row',
  align: 'center',
  ...(note ? { note } : {}),
  children: [gap(offset), { t: 'badge', label: `◆ ${label}`, tone: 'inverse' }],
})

/** A compact kanban card. */
const card = (key: string, title: string, extra: WireNode[] = [], note?: string): WireNode => ({
  t: 'stack',
  gap: 1,
  pad: 1,
  frame: 'card',
  ...(note ? { note } : {}),
  children: [
    txt(key, 'xs', 'muted'),
    txt(title, 'sm'),
    { t: 'row', gap: 1, align: 'center', justify: 'between', children: [...extra, { t: 'avatar', size: 'sm' }] },
  ],
})

/** A month-grid day cell. */
const day = (n: string, events: string[] = [], tone?: Tone, note?: string): WireNode => ({
  t: 'stack',
  gap: 1,
  pad: 1,
  frame: 'card',
  ...(tone ? { tone } : {}),
  ...(note ? { note } : {}),
  children: [txt(n, 'xs', 'muted'), ...events.map((e): WireNode => ({ t: 'badge', label: e }))],
})

/** A table-like row of cells laid out on a grid. */
const cells = (cols: string, items: WireNode[], note?: string, tone?: Tone): WireNode => ({
  t: 'stack',
  pad: 1,
  ...(tone ? { tone, frame: 'panel' as const } : {}),
  ...(note ? { note } : {}),
  children: [{ t: 'grid', cols, gap: 1, children: items }],
})

/** A bordered spreadsheet cell. */
const box = (...children: WireNode[]): WireNode => ({ t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children })

/** A populated board card: title, meta row (assignee, date, flag), one field row and an optional subtask count. */
const taskCard = (title: string, date: string, overdue: boolean, field: string, band: string, subtasks?: string, notes = false): WireNode => ({
  t: 'stack',
  gap: 1,
  pad: 1,
  frame: 'card',
  ...(notes ? { note: 'Task card' } : {}),
  children: [
    txt(title, 'sm'),
    {
      t: 'row', gap: 1, align: 'center', ...(notes ? { note: 'Card meta row' } : {}),
      children: [{ t: 'avatar', size: 'sm' }, txt(date, 'xs', overdue ? 'accent' : 'muted'), txt('⚑', 'xs', 'muted')],
    },
    { t: 'row', gap: 1, align: 'center', children: [txt(field, 'xs', 'muted'), { t: 'badge', label: band }] },
    ...(subtasks ? [notes ? mark('Subtask count', txt(subtasks, 'xs', 'muted')) : txt(subtasks, 'xs', 'muted')] : []),
  ],
})

export const dataDisplayPatterns: Pattern[] = [
  /* =====================================================================
   * DATA TABLE (deep)
   * ===================================================================== */
  {
    slug: 'data-table',
    name: 'Data table',
    category: 'data-display',
    level: 'component',
    domains: ['saas', 'enterprise', 'erp', 'crm', 'project-management', 'analytics', 'commerce'],
    composedOf: ['filters', 'sort', 'bulk-actions', 'inline-edit', 'saved-views', 'status-badge'],
    aliases: ['data grid', 'table view', 'grid view', 'spreadsheet view', 'records table', 'index table'],
    names: [
      { source: 'carbon', name: 'Data table', url: 'https://carbondesignsystem.com/components/data-table/usage/' },
      { source: 'shopify', name: 'Table', url: 'https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/table' },
      { source: 'atlassian', name: 'Dynamic table', url: 'https://atlassian.design/components/dynamic-table/' },
      { source: 'ant', name: 'Table', url: 'https://ant.design/components/table' },
      { source: 'primer', name: 'DataTable', url: 'https://primer.style/product/components/data-table/' },
      { source: 'shadcn', name: 'Data Table', url: 'https://ui.shadcn.com/docs/components/data-table' },
      { source: 'geist', name: 'Table', url: 'https://vercel.com/geist/table' },
      { source: 'govuk', name: 'Table', url: 'https://design-system.service.gov.uk/components/table/' },
      { source: 'material', name: 'Data tables', url: 'https://m2.material.io/components/data-tables' },
      { source: 'fluent', name: 'Table', url: 'https://fluent2.microsoft.design/components/web/react/core/table/usage' },
      { source: 'fiori', name: 'Responsive table', url: 'https://experience.sap.com/fiori-design-web/responsive-table' },
    ],
    description: 'Rows of records and columns of fields to scan, sort, select and edit.',
    beginner: {
      what: 'A grid like a spreadsheet: each row is one thing, each column one fact. You can sort, pick rows and edit cells.',
      analogy: 'Like a train timetable: one train per line, one fact per column.',
      parts: [
        { name: 'Table toolbar', what: 'Strip above the grid with search, filters and table-wide buttons.' },
        { name: 'Column headers', what: 'Top row naming each column; clicking one usually sorts.' },
        { name: 'Row selection', what: 'Tick boxes at the row start for picking several rows.' },
        { name: 'Frozen columns', what: 'Key columns that stay put while you scroll sideways.' },
        { name: 'Group header', what: 'A row labelling rows that share a value; it can fold.' },
        { name: 'Inline edit cell', what: 'A cell you change directly, without opening a form.' },
        { name: 'Pagination footer', what: 'Bottom strip with row counts and page controls.' },
      ],
    },
    variations: [
      { name: 'Paginated index table', what: 'Clean record list split into pages; clicking a row opens the record.', bestFor: 'Admin lists: find and open', example: 'data-table/paginated-index-table' },
      { name: 'Dense data grid', what: 'Compact rows, many columns, frozen key columns, inline edit and resizing.', bestFor: 'CRM and ERP operators, all day', example: 'data-table/dense-data-grid' },
      { name: 'Spreadsheet-style grid', what: 'Typed fields, editable cells, grouping and smooth scrolling through large sets.', bestFor: 'Flexible databases, bulk data entry', example: 'data-table/spreadsheet-style-grid' },
    ],
    useWhen: [
      'Compare several attributes across many records',
      'Sort, filter and select records for bulk actions',
      'Process queues of hundreds to tens of thousands of rows',
      'Edit values too often to open a form each time',
    ],
    avoidWhen: [
      'Each item is mostly one rich block of text or media',
      'Only two or three attributes matter; use a list',
      'Phone users would face more than three columns',
    ],
    a11y: [
      'Use real table markup; reserve role="grid" for arrow-key cell navigation',
      'Make sortable headers buttons and set aria-sort on them',
      'Label checkboxes with the row name; header shows mixed state',
      'Announce loading, row counts and save failures in a live region',
    ],
    uiSdk: ['checkbox', 'menu', 'pagination', 'toolbar', 'input', 'select', 'popover', 'tooltip', 'scroll-area', 'resizable'],
    related: ['list-view', 'bulk-actions', 'filters', 'master-detail', 'saved-views', 'tree-table'],
    rules: ['information-density', 'responsive-tables', 'alignment-grid', 'keyboard-first', 'skeletons-over-spinners', 'color-not-only', 'craft-baseline'],
    variants: [
      {
        id: 'carbon-data-table',
        example: 'data-table/carbon-data-table',
        source: 'carbon',
        variation: 'Paginated index table',
        name: 'Data table with toolbar',
        summary: 'Carbon: title, description and toolbar sit above sortable headers; selecting rows swaps in batch actions, rows expand, and a pagination bar sits below.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 0,
          pad: 2,
          subject: true,
          children: [
            { t: 'stack', gap: 1, pad: 1, note: 'Table title', children: [txt('Virtual servers', 'lg'), txt('Instances in your account, refreshed every minute.', 'xs', 'muted')] },
            {
              t: 'row', gap: 1, pad: 1, frame: 'panel', align: 'center', note: 'Table toolbar',
              children: [
                { t: 'input', placeholder: 'Search servers', icon: 'search', w: '40%' },
                { t: 'spacer', grow: true },
                { t: 'button', variant: 'icon', label: 'Table settings' },
                { t: 'button', variant: 'primary', label: 'Create server' },
              ],
            },
            cells('24px 24px 1.6fr 1fr 1fr 0.7fr 0.7fr 1fr', [{ t: 'checkbox' }, txt(''), txt('Name', 'xs'), txt('Status', 'xs'), txt('Zone', 'xs'), txt('vCPU', 'xs'), txt('Memory', 'xs'), txt('Private IP', 'xs')], 'Column headers', 'muted'),
            {
              t: 'stack', gap: 0, note: 'Row selection',
              children: [
                cells('24px 24px 1.6fr 1fr 1fr 0.7fr 0.7fr 1fr', [{ t: 'checkbox' }, txt('▾'), { t: 'text', size: 'sm', w: 70 }, { t: 'badge', label: 'Running' }, txt('us-south-1'), txt('2 vCPU'), txt('8 GB'), { t: 'text', size: 'sm', w: 70 }]),
                {
                  t: 'grid', cols: 'auto 1fr', gap: 1, pad: 2, note: 'Expanded row',
                  children: [txt('Image', 'xs', 'muted'), txt('Ubuntu 24.04', 'xs'), txt('Size', 'xs', 'muted'), { t: 'row', gap: 1, children: [txt('2 vCPU', 'xs'), txt('8 GB', 'xs')] }, txt('Created', 'xs', 'muted'), { t: 'text', size: 'xs', w: 20 }, txt('Boot volume', 'xs', 'muted'), txt('100 GB general purpose', 'xs')],
                },
                cells('24px 24px 1.6fr 1fr 1fr 0.7fr 0.7fr 1fr', [{ t: 'checkbox' }, txt('›'), { t: 'text', size: 'sm', w: 70 }, { t: 'badge', label: 'Running' }, txt('eu-de-1'), txt('16 vCPU'), txt('64 GB'), { t: 'text', size: 'sm', w: 70 }]),
                cells('24px 24px 1.6fr 1fr 1fr 0.7fr 0.7fr 1fr', [{ t: 'checkbox' }, txt('›'), { t: 'text', size: 'sm', w: 70 }, { t: 'badge', label: 'Failed', tone: 'accent' }, txt('jp-tok-1'), txt('8 vCPU'), txt('32 GB'), { t: 'text', size: 'sm', w: 70 }]),
                cells('24px 24px 1.6fr 1fr 1fr 0.7fr 0.7fr 1fr', [{ t: 'checkbox' }, txt('›'), { t: 'text', size: 'sm', w: 70 }, { t: 'badge', label: 'Stopped' }, txt('us-south-2'), txt('4 vCPU'), txt('16 GB'), { t: 'text', size: 'sm', w: 70 }]),
              ],
            },
            {
              t: 'row', pad: 1, gap: 2, frame: 'bar', align: 'center', note: 'Pagination footer',
              children: [{ t: 'text', size: 'xs', w: 10 }, { t: 'input', placeholder: '10', icon: 'chevron', w: '64px' }, { t: 'text', size: 'xs', w: 15 }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', w: 10 }, { t: 'row', gap: 1, children: [{ t: 'button', variant: 'icon', label: '‹' }, { t: 'button', variant: 'icon', label: '›' }] }],
            },
          ],
        },
        anatomy: ['Table title', 'Table toolbar', 'Column headers', 'Row selection', 'Expanded row', 'Pagination footer'],
        do: [
          'Match header row height to the body row size',
          'Keep toolbar to five actions; overflow the rest',
          'Show skeleton rows while data loads, not spinners',
        ],
        dont: [
          'Nest a data table inside another table or cramped container',
          'Expand all rows by default; it defeats deferred loading',
          'Mix tall and short row heights in one table',
        ],
        sourceUrl: 'https://carbondesignsystem.com/components/data-table/usage/',
      },
      {
        id: 'polaris-table',
        example: 'data-table/polaris-table',
        source: 'shopify',
        variation: 'Paginated index table',
        name: 'Table with filters slot',
        summary: 'Shopify admin: filter controls sit above the table; on narrow screens rows become stacked lists, with previous and next paging.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 2,
          pad: 2,
          children: [
            txt('Orders', 'lg'),
            {
              t: 'stack', frame: 'card', gap: 0,
              subject: true,
              children: [
                mark('Table toolbar', { t: 'input', placeholder: 'Search all orders', icon: 'search', w: '40%' }),
                cells('24px 0.7fr 1.3fr 1.2fr 1fr 0.8fr 1.1fr 1.1fr 0.7fr', [{ t: 'checkbox' }, txt('Order', 'xs'), txt('Date', 'xs'), txt('Customer', 'xs'), txt('Channel', 'xs'), txt('Total', 'xs'), txt('Payment status', 'xs'), txt('Fulfillment status', 'xs'), txt('Items', 'xs')], 'Column headers', 'muted'),
                cells('24px 0.7fr 1.3fr 1.2fr 1fr 0.8fr 1.1fr 1.1fr 0.7fr', [{ t: 'checkbox' }, mark('Row click target', txt('#1042')), { t: 'text', size: 'sm', w: 80 }, { t: 'text', size: 'sm', w: 60 }, txt('Online Store'), txt('$18.95'), { t: 'badge', label: 'Paid' }, { t: 'badge', label: 'Unfulfilled' }, { t: 'text', size: 'sm', w: 50 }]),
                cells('24px 0.7fr 1.3fr 1.2fr 1fr 0.8fr 1.1fr 1.1fr 0.7fr', [{ t: 'checkbox' }, { t: 'text', size: 'sm', w: 50 }, { t: 'text', size: 'sm', w: 80 }, { t: 'text', size: 'sm', w: 60 }, txt('Shop app'), txt('$55.95'), { t: 'badge', label: 'Paid' }, { t: 'badge', label: 'Fulfilled' }, { t: 'text', size: 'sm', w: 50 }]),
                cells('24px 0.7fr 1.3fr 1.2fr 1fr 0.8fr 1.1fr 1.1fr 0.7fr', [{ t: 'checkbox' }, { t: 'text', size: 'sm', w: 50 }, { t: 'text', size: 'sm', w: 80 }, { t: 'text', size: 'sm', w: 60 }, txt('Online Store'), txt('$92.95'), { t: 'badge', label: 'Partially paid' }, { t: 'badge', label: 'Fulfilled' }, { t: 'text', size: 'sm', w: 50 }]),
                cells('24px 0.7fr 1.3fr 1.2fr 1fr 0.8fr 1.1fr 1.1fr 0.7fr', [{ t: 'checkbox' }, { t: 'text', size: 'sm', w: 50 }, { t: 'text', size: 'sm', w: 80 }, { t: 'text', size: 'sm', w: 60 }, txt('Point of Sale'), txt('$129.95'), { t: 'badge', label: 'Payment pending' }, { t: 'badge', label: 'On hold', tone: 'accent' }, { t: 'text', size: 'sm', w: 50 }]),
                {
                  t: 'row', pad: 1, gap: 1, align: 'center', note: 'Pagination footer',
                  children: [{ t: 'text', size: 'xs', tone: 'muted', w: 25 }, { t: 'spacer', grow: true }, { t: 'button', variant: 'secondary', label: '‹' }, { t: 'button', variant: 'secondary', label: '›' }],
                },
              ],
            },
          ],
        },
        anatomy: ['Table toolbar', 'Column headers', 'Row click target', 'Pagination footer'],
        do: [
          'Assign list slots so columns read well as stacked rows',
          'Paginate once results pass about 50–100 rows',
          'Make one link in each row its click target',
        ],
        dont: [
          'Add more columns than the task needs',
          'Expect sticky headers; keep pages short instead',
          'Assume built-in sorting; implement it yourself',
        ],
        sourceUrl: 'https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/table',
      },
      {
        id: 'ant-fixed-columns',
        example: 'data-table/ant-fixed-columns',
        source: 'ant',
        variation: 'Dense data grid',
        name: 'Table with fixed columns',
        summary: 'Ant Design: left key columns and a right Action column stay fixed while the middle scrolls; headers carry sorters and filter dropdowns.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            {
              t: 'row', gap: 0, frame: 'card',
              subject: true,
              children: [
                {
                  t: 'stack', gap: 0, w: '30%', frame: 'panel', note: 'Frozen columns',
                  children: [
                    cells('24px 1.2fr 1fr', [mark('Row selection', { t: 'checkbox' }), txt('Company', 'xs'), txt('Contact', 'xs')], 'Column headers', 'muted'),
                    cells('24px 1.2fr 1fr', [{ t: 'checkbox' }, { t: 'text', size: 'sm', w: 70 }, { t: 'text', size: 'sm', w: 70 }]),
                    cells('24px 1.2fr 1fr', [{ t: 'checkbox' }, { t: 'text', size: 'sm', w: 70 }, { t: 'text', size: 'sm', w: 70 }]),
                    cells('24px 1.2fr 1fr', [{ t: 'checkbox' }, { t: 'text', size: 'sm', w: 70 }, { t: 'text', size: 'sm', w: 70 }]),
                    cells('24px 1.2fr 1fr', [{ t: 'checkbox' }, { t: 'text', size: 'sm', w: 70 }, { t: 'text', size: 'sm', w: 70 }]),
                  ],
                },
                {
                  t: 'stack', gap: 0, grow: true, note: 'Scrolling columns',
                  children: [
                    cells('1fr 1fr 0.6fr 0.6fr 1fr', [txt('Country', 'xs'), txt('Category', 'xs'), txt('Rating', 'xs'), txt('Orders', 'xs'), txt('Spend', 'xs')], undefined, 'muted'),
                    cells('1fr 1fr 0.6fr 0.6fr 1fr', [txt('Portugal'), txt('Packaging'), txt('3.0'), txt('4'), txt('$1,648.00')]),
                    cells('1fr 1fr 0.6fr 0.6fr 1fr', [txt('Poland'), txt('Ceramics'), txt('3.7'), txt('15'), txt('$6,180.00')]),
                    cells('1fr 1fr 0.6fr 0.6fr 1fr', [txt('India'), txt('Food'), txt('4.4'), txt('26'), txt('$10,712.00')]),
                    cells('1fr 1fr 0.6fr 0.6fr 1fr', [txt('Vietnam'), txt('Furniture'), txt('3.1'), txt('37'), txt('$15,244.00')]),
                  ],
                },
                {
                  t: 'stack', gap: 0, w: '16%', frame: 'panel', note: 'Fixed action column',
                  children: [
                    cells('1fr', [txt('Action', 'xs')], undefined, 'muted'),
                    cells('1fr 1fr', [{ t: 'button', variant: 'link', label: 'Edit' }, { t: 'button', variant: 'link', label: 'Archive' }]),
                    cells('1fr 1fr', [{ t: 'button', variant: 'link', label: 'Edit' }, { t: 'button', variant: 'link', label: 'Archive' }]),
                    cells('1fr 1fr', [{ t: 'button', variant: 'link', label: 'Edit' }, { t: 'button', variant: 'link', label: 'Archive' }]),
                    cells('1fr 1fr', [{ t: 'button', variant: 'link', label: 'Edit' }, { t: 'button', variant: 'link', label: 'Archive' }]),
                  ],
                },
              ],
            },
            {
              t: 'row', gap: 1, align: 'center', note: 'Pagination footer',
              children: [{ t: 'text', size: 'xs', tone: 'muted', w: 12 }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: '‹' }, { t: 'button', variant: 'ghost', label: '1' }, { t: 'button', variant: 'ghost', label: '2' }, { t: 'button', variant: 'ghost', label: '3' }, { t: 'button', variant: 'ghost', label: '4' }, { t: 'button', variant: 'ghost', label: '5' }, { t: 'button', variant: 'ghost', label: '6' }, { t: 'button', variant: 'icon', label: '›' }, { t: 'input', placeholder: '10 / page', icon: 'chevron', w: '110px' }],
            },
          ],
        },
        anatomy: ['Frozen columns', 'Column headers', 'Row selection', 'Scrolling columns', 'Fixed action column', 'Pagination footer'],
        do: [
          'Set an explicit scroll width when fixing columns',
          'Leave one column without a width so layout stays fluid',
          'Add a page-size changer once totals pass 50',
        ],
        dont: [
          'Let fixed columns float over overlays; manage stacking order',
          'Fix so many columns that the middle cannot scroll',
          'Use the small table size outside modals',
        ],
        sourceUrl: 'https://ant.design/components/table',
      },
      {
        id: 'salesforce-list-view',
        example: 'data-table/salesforce-list-view',
        source: 'salesforce',
        variation: 'Dense data grid',
        name: 'List view with inline edit',
        summary: 'Salesforce: hover a cell for a pencil and edit several cells; a Save button appears at the bottom, and locked cells show a lock.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 0,
          children: [
            {
              t: 'stack', gap: 1, pad: 2,
              children: [
                {
                  t: 'row', gap: 1, align: 'center',
                  children: [
                    { t: 'icon', size: 'md' },
                    { t: 'stack', gap: 0, grow: true, children: [txt('Opportunities', 'xs', 'muted'), mark('List view picker', txt('All Opportunities ▾', 'lg'))] },
                    { t: 'row', gap: 0, children: [{ t: 'button', variant: 'secondary', label: 'New' }, { t: 'button', variant: 'secondary', label: 'Import' }] },
                  ],
                },
                {
                  t: 'row', gap: 1, align: 'center', note: 'Table toolbar',
                  children: [
                    txt('12', 'xs', 'muted'),
                    txt('items · Sorted by Close Date · Updated a few seconds ago', 'xs', 'muted'),
                    { t: 'spacer', grow: true },
                    { t: 'input', placeholder: 'Search this list…', icon: 'search', w: '200px' },
                    { t: 'button', variant: 'icon', label: 'List view controls' },
                    { t: 'button', variant: 'icon', label: 'Refresh' },
                    { t: 'button', variant: 'icon', label: 'Charts' },
                  ],
                },
                {
                  t: 'stack', gap: 0, frame: 'card',
                  subject: true,
                  children: [
                    cells('24px 2fr 1.4fr 1fr 1fr 1fr 1fr', [{ t: 'checkbox' }, txt('Opportunity Name', 'xs'), txt('Account Name', 'xs'), txt('Stage', 'xs'), txt('Close Date', 'xs'), txt('Amount', 'xs'), txt('Owner Alias', 'xs')], 'Column headers', 'muted'),
                    {
                      t: 'stack', gap: 0, note: 'Row selection',
                      children: [
                        cells('24px 2fr 1.4fr 1fr 1fr 1fr 1fr', [{ t: 'checkbox' }, { t: 'text', size: 'sm', w: 80 }, txt('Halcyon Freight'), mark('Inline edit cell', txt('Negotiation'), txt('✎')), { t: 'text', size: 'sm', w: 60 }, txt('$10,000.00'), mark('Locked cell', txt('mokafor'), txt('🔒'))], undefined, 'accent'),
                        cells('24px 2fr 1.4fr 1fr 1fr 1fr 1fr', [{ t: 'checkbox' }, { t: 'text', size: 'sm', w: 80 }, txt('Copperleaf Foods'), txt('Closed Won'), { t: 'text', size: 'sm', w: 60 }, txt('$47,000.00'), txt('jlind')]),
                        cells('24px 2fr 1.4fr 1fr 1fr 1fr 1fr', [{ t: 'checkbox' }, { t: 'text', size: 'sm', w: 80 }, txt('Juniper Schools'), txt('Negotiation'), { t: 'text', size: 'sm', w: 60 }, txt('$84,000.00'), txt('cmoreau')]),
                        cells('24px 2fr 1.4fr 1fr 1fr 1fr 1fr', [{ t: 'checkbox' }, { t: 'text', size: 'sm', w: 80 }, txt('Northwind Clinics'), txt('Proposal'), { t: 'text', size: 'sm', w: 60 }, txt('$31,000.00'), txt('dhadd')]),
                      ],
                    },
                  ],
                },
                {
                  t: 'row', pad: 1, frame: 'bar', justify: 'center', align: 'center', gap: 1, note: 'Save bar',
                  children: [{ t: 'row', note: '1 item edited', children: [{ t: 'text', size: 'xs', tone: 'muted', w: 60 }] }, { t: 'row', note: 'Cancel', children: [{ t: 'button', variant: 'secondary' }] }, { t: 'button', variant: 'primary', label: 'Save' }],
                },
              ],
            },
          ],
        },
        anatomy: ['List view picker', 'Table toolbar', 'Column headers', 'Row selection', 'Inline edit cell', 'Locked cell', 'Save bar'],
        do: [
          'Show a pencil on hover so editable cells are discoverable',
          'Mark read-only cells with a lock icon',
          'Batch cell edits behind one Save and Cancel',
        ],
        dont: [
          'Allow inline edit across mixed record types without filtering',
          'Expect one mass edit to update over 200 rows',
          'Offer edit affordances on fields users cannot edit',
        ],
        sourceUrl: 'https://help.salesforce.com/s/articleView?id=xcloud.customviews_edit_inline_listview_lex.htm&type=5',
      },
      {
        id: 'airtable-grid',
        example: 'data-table/airtable-grid',
        source: 'airtable',
        variation: 'Spreadsheet-style grid',
        name: 'Grid view',
        summary: 'Airtable: a view bar of Hide fields, Group, Filter, Sort, Color and Share view; the primary field stays frozen and grouped records show counts.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 0,
          children: [
            {
              t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', note: 'Table toolbar',
              children: [
                txt('Grid view', 'sm'),
                { t: 'divider', vertical: true },
                { t: 'button', variant: 'ghost', label: 'Hide fields' },
                { t: 'button', variant: 'ghost', label: 'Grouped by 1 field' },
                { t: 'button', variant: 'ghost', label: 'Filter' },
                { t: 'button', variant: 'ghost', label: 'Sort' },
                { t: 'button', variant: 'ghost', label: 'Color' },
                { t: 'button', variant: 'ghost', label: 'Share view' },
              ],
            },
            {
              t: 'row', gap: 0,
              subject: true,
              children: [
                {
                  t: 'stack', gap: 0, w: '34%', frame: 'panel', note: 'Frozen columns',
                  children: [
                    cells('36px 1fr', [txt('', 'xs'), txt('Feature', 'xs')], 'Column headers', 'muted'),
                    cells('36px 1fr', [txt('▾'), { t: 'row', gap: 1, align: 'center', children: [txt('Status', 'xs', 'muted'), txt('In progress'), { t: 'badge', label: '5' }] }], 'Group header'),
                    cells('36px 1fr', [mark('Row selection', txt('1', 'xs', 'muted')), txt('Bulk export to CSV')]),
                    cells('36px 1fr', [txt('4', 'xs', 'muted'), txt('Mobile offline mode')]),
                    cells('36px 1fr', [txt('7', 'xs', 'muted'), txt('Dark mode')]),
                    cells('36px 1fr', [txt('10', 'xs', 'muted'), txt('Team permissions')]),
                    cells('36px 1fr', [txt('13', 'xs', 'muted'), txt('Slack alerts')]),
                    cells('36px 1fr', [txt('▾'), { t: 'row', gap: 1, align: 'center', children: [txt('Status', 'xs', 'muted'), txt('Planned'), { t: 'badge', label: '7' }] }]),
                  ],
                },
                {
                  t: 'stack', gap: 0, grow: true,
                  children: [
                    cells('1fr 1fr 1fr 1fr 1fr', [txt('Status', 'xs'), txt('Priority', 'xs'), txt('Owner', 'xs'), txt('Target', 'xs'), txt('Effort (pts)', 'xs')], undefined, 'muted'),
                    cells('1fr 1fr 1fr 1fr 1fr', [txt(''), txt(''), txt(''), txt(''), txt('')]),
                    cells('1fr 1fr 1fr 1fr 1fr', [{ t: 'badge', label: 'In progress' }, { t: 'badge', label: 'High', tone: 'accent' }, txt('Amara'), txt('Q1 2027'), txt('2')]),
                    cells('1fr 1fr 1fr 1fr 1fr', [{ t: 'badge', label: 'In progress' }, { t: 'badge', label: 'Medium' }, txt('Priya'), txt('Q1 2027'), txt('4')]),
                    cells('1fr 1fr 1fr 1fr 1fr', [{ t: 'badge', label: 'In progress' }, { t: 'badge', label: 'Low' }, txt('Gus'), txt('Q1 2027'), txt('6')]),
                    cells('1fr 1fr 1fr 1fr 1fr', [{ t: 'badge', label: 'In progress' }, { t: 'badge', label: 'High', tone: 'accent' }, txt('Vik'), txt('Q1 2027'), txt('8')]),
                    cells('1fr 1fr 1fr 1fr 1fr', [{ t: 'badge', label: 'In progress' }, { t: 'badge', label: 'Medium' }, txt('Milo'), txt('Q1 2027'), txt('10')]),
                    cells('1fr 1fr 1fr 1fr 1fr', [txt(''), txt(''), txt(''), txt(''), txt('')]),
                  ],
                },
              ],
            },
            { t: 'row', pad: 1, frame: 'bar', gap: 3, note: 'Summary bar', children: [{ t: 'row', note: '14 records', children: [{ t: 'text', size: 'xs', w: 60 }] }, { t: 'spacer', grow: true }, { t: 'row', note: 'Sum 106 (Effort)', children: [{ t: 'text', size: 'xs', tone: 'muted', w: 60 }] }] },
          ],
        },
        anatomy: ['Table toolbar', 'Frozen columns', 'Column headers', 'Group header', 'Row selection', 'Summary bar'],
        do: [
          'Drag the freeze divider to keep key fields visible',
          'Open the full record with Space from any cell',
          'Show a count on every group header',
        ],
        dont: [
          'Freeze so many fields that little room remains',
          'Hide fields without saying how many are hidden',
          'Use record colour as the only grouping signal',
        ],
        sourceUrl: 'https://support.airtable.com/articles/7905594155-airtable-grid-view',
      },
      {
        id: 'stripe-invoices',
        example: 'data-table/stripe-invoices',
        source: 'stripe',
        variation: 'Paginated index table',
        name: 'Invoices list',
        summary: "Stripe Dashboard: status tabs and filter chips narrow invoices; Edit columns and Export sit above, and each row's overflow menu downloads a PDF.",
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          subject: true,
          children: [
            txt('Invoices', 'lg'),
            {
              t: 'grid', cols: 5, gap: 1, note: 'Status tabs',
              children: [
                { t: 'stack', gap: 0, pad: 1, frame: 'card', tone: 'accent', children: [txt('All', 'xs'), txt('64', 'md')] },
                { t: 'stack', gap: 0, pad: 1, frame: 'card', children: [txt('Draft', 'xs', 'muted'), txt('7', 'md')] },
                { t: 'stack', gap: 0, pad: 1, frame: 'card', children: [txt('Outstanding', 'xs', 'muted'), txt('21', 'md')] },
                { t: 'stack', gap: 0, pad: 1, frame: 'card', children: [txt('Past due', 'xs', 'muted'), txt('7', 'md')] },
                { t: 'stack', gap: 0, pad: 1, frame: 'card', children: [txt('Paid', 'xs', 'muted'), txt('22', 'md')] },
              ],
            },
            mark('Filter chips', { t: 'chip', label: 'Amount' }, { t: 'chip', label: 'Created date' }, { t: 'chip', label: 'Due date' }, { t: 'chip', label: 'Customer' }),
            mark('Table toolbar', { t: 'spacer', grow: true }, { t: 'button', variant: 'secondary', label: 'Edit columns' }, { t: 'button', variant: 'secondary', label: 'Export' }),
            cells('24px 1fr 1fr 1.6fr 1.6fr 0.8fr 0.8fr 32px', [{ t: 'checkbox' }, txt('Amount', 'xs'), txt('Status', 'xs'), txt('Invoice number', 'xs'), txt('Customer email', 'xs'), txt('Due', 'xs'), txt('Created', 'xs'), txt('')], 'Column headers', 'muted'),
            cells('24px 1fr 1fr 1.6fr 1.6fr 0.8fr 0.8fr 32px', [{ t: 'checkbox' }, txt('$49.00'), { t: 'badge', label: 'Paid' }, { t: 'text', size: 'sm', w: 80 }, { t: 'text', size: 'sm', w: 70 }, { t: 'text', size: 'sm', w: 60 }, { t: 'text', size: 'sm', w: 60 }, mark('Row overflow menu', { t: 'button', variant: 'icon', label: '⋯' })]),
            cells('24px 1fr 1fr 1.6fr 1.6fr 0.8fr 0.8fr 32px', [{ t: 'checkbox' }, txt('$102.00'), { t: 'badge', label: 'Draft' }, { t: 'text', size: 'sm', w: 80 }, { t: 'text', size: 'sm', w: 70 }, { t: 'text', size: 'sm', w: 60 }, { t: 'text', size: 'sm', w: 60 }, { t: 'button', variant: 'icon', label: '⋯' }]),
            cells('24px 1fr 1fr 1.6fr 1.6fr 0.8fr 0.8fr 32px', [{ t: 'checkbox' }, txt('$155.00'), { t: 'badge', label: 'Uncollectible', tone: 'accent' }, { t: 'text', size: 'sm', w: 80 }, { t: 'text', size: 'sm', w: 70 }, { t: 'text', size: 'sm', w: 60 }, { t: 'text', size: 'sm', w: 60 }, { t: 'button', variant: 'icon', label: '⋯' }]),
            cells('24px 1fr 1fr 1.6fr 1.6fr 0.8fr 0.8fr 32px', [{ t: 'checkbox' }, txt('$208.00'), { t: 'badge', label: 'Past due' }, { t: 'text', size: 'sm', w: 80 }, { t: 'text', size: 'sm', w: 70 }, { t: 'text', size: 'sm', w: 60 }, { t: 'text', size: 'sm', w: 60 }, { t: 'button', variant: 'icon', label: '⋯' }]),
            {
              t: 'row', justify: 'between', align: 'center', note: 'Pagination footer',
              children: [{ t: 'text', size: 'xs', tone: 'muted', w: 25 }, { t: 'row', gap: 1, children: [{ t: 'button', variant: 'secondary', label: '‹' }, { t: 'button', variant: 'secondary', label: '›' }] }],
            },
          ],
        },
        anatomy: ['Status tabs', 'Filter chips', 'Table toolbar', 'Column headers', 'Row overflow menu', 'Pagination footer'],
        do: [
          'Pair status tabs with chips for finer filters',
          'Let people choose visible columns with Edit columns',
          'Export the full filtered set, not only the page',
        ],
        dont: [
          'Change badge wording between list and detail without a tooltip',
          'Hide per-row actions; keep a visible overflow menu',
          'Reset chosen columns when people switch tabs',
        ],
        sourceUrl: 'https://docs.stripe.com/invoicing/dashboard/manage-invoices',
      },
      {
        id: 'clickup-table-view',
        source: 'clickup',
        variation: 'Spreadsheet-style grid',
        name: 'Table view',
        summary: 'ClickUp: fixed-height numbered rows with full cell borders and status pills; the header + adds a column and a + row adds a task.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            { t: 'row', gap: 1, align: 'center', children: [txt('Northwind Hiring / Q1 roles', 'sm'), { t: 'tabs', items: ['List', 'Board', 'Table'], active: 2 }, { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Filter' }, { t: 'button', variant: 'ghost', label: 'Customize' }, { t: 'button', variant: 'primary', label: 'Add task' }] },
            {
              t: 'stack', gap: 0,
              subject: true,
              children: [
                { t: 'grid', cols: '36px 1.4fr 1fr 1fr 80px 80px 36px', gap: 0, children: [
                  box(txt('#', 'xs', 'muted')), box(txt('Name', 'xs')), box(txt('Status', 'xs')), box(txt('Role', 'xs')), box(txt('Applied', 'xs')), box(txt('Experience', 'xs')), mark('Add column', box(txt('+', 'xs'))),
                  box(mark('Row number', txt('1', 'xs', 'muted'))), box(txt('Maya Okafor')), box(mark('Status cell', { t: 'badge', label: 'INTERVIEW', tone: 'accent' })), box(txt('Senior designer', 'xs')), box(txt('Nov 28', 'xs')), box(txt('5–8 yrs', 'xs')), box(txt('')),
                  box(txt('2', 'xs', 'muted')), box(txt('Leo Brandt')), box({ t: 'badge', label: 'INTERVIEW', tone: 'accent' }), box(txt('Backend engineer', 'xs')), box(txt('Dec 1', 'xs')), box(txt('2–4 yrs', 'xs')), box(txt('')),
                  box(txt('3', 'xs', 'muted')), box(txt('Tomas Reyes')), box({ t: 'badge', label: 'SCREEN' }), box(txt('Senior designer', 'xs')), box(txt('Dec 3', 'xs')), box(txt('5–8 yrs', 'xs')), box(txt('')),
                  box(txt('4', 'xs', 'muted')), box(txt('Ana Silva')), box({ t: 'badge', label: 'SCREEN' }), box(txt('Backend engineer', 'xs')), box(txt('Dec 5', 'xs')), box(txt('2–4 yrs', 'xs')), box(txt('')),
                  box(txt('5', 'xs', 'muted')), box(txt('Ines Varga')), box({ t: 'badge', label: 'OFFER', tone: 'inverse' }), box(txt('Product manager', 'xs')), box(txt('Nov 20', 'xs')), box(txt('8+ yrs', 'xs')), box(txt('')),
                  box(txt('6', 'xs', 'muted')), box(txt('Sam Ortiz')), box({ t: 'badge', label: 'APPLIED', tone: 'muted' }), box(txt('Senior designer', 'xs')), box(txt('Dec 14', 'xs')), box(txt('2–4 yrs', 'xs')), box(txt('')),
                ] },
                mark('Add row', txt('+ New task', 'sm', 'muted')),
              ],
            },
          ],
        },
        anatomy: ['Row number', 'Status cell', 'Add column', 'Add row'],
        do: [
          'Keep every row the same height',
          'Let arrow keys move between cells',
          'Pin the name column when the table scrolls sideways',
          'Drag a cell corner to copy its value down',
        ],
        dont: [
          'Group rows by status unless people ask for it',
          'Hide the add-column button once fields exist',
          'Use the table for formulas; use a real sheet',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6329890854935-Create-and-share-a-Table-view',
      },
    ],
  },

  /* =====================================================================
   * BULK ACTIONS (deep)
   * ===================================================================== */
  {
    slug: 'bulk-actions',
    name: 'Bulk actions',
    category: 'data-display',
    level: 'pattern',
    domains: ['saas', 'enterprise', 'crm', 'project-management', 'dev-tools', 'commerce', 'erp'],
    composedOf: ['popover-menu', 'confirm-destructive', 'toast'],
    aliases: ['batch actions', 'multi-select actions', 'selection bar', 'mass edit', 'bulk edit'],
    names: [
      { source: 'carbon', name: 'Batch actions', url: 'https://carbondesignsystem.com/components/data-table/usage/' },
      { source: 'clickup', name: 'Bulk Action Toolbar', url: 'https://help.clickup.com/hc/en-us/articles/6309768265495-Manage-tasks-with-the-Bulk-Action-Toolbar' },
      { source: 'jira', name: 'Bulk edit', url: 'https://support.atlassian.com/jira-software-cloud/docs/edit-multiple-issues' },
    ],
    description: 'Select many items and apply one action to all of them at once.',
    beginner: {
      what: 'Tick several items, then do one thing to all of them, such as archive, assign or change status.',
      analogy: 'Like picking ten photos and tapping Delete once.',
      parts: [
        { name: 'Row checkboxes', what: 'Tick boxes beside each item that build the selection.' },
        { name: 'Select-all control', what: 'Header tick box that picks every item on the page.' },
        { name: 'Selection count', what: 'Text saying how many items are picked, like "12 selected".' },
        { name: 'Select all matching link', what: 'Link that extends the selection to every filtered result.' },
        { name: 'Bulk action buttons', what: 'Buttons that act on everything selected, like Assign or Archive.' },
        { name: 'More actions menu', what: 'A "…" menu holding less common actions.' },
        { name: 'Clear selection', what: 'Button that unticks everything and exits selection.' },
      ],
    },
    variations: [
      { name: 'Top action bar', what: 'Selecting rows swaps the toolbar or header for a count and actions.', bestFor: 'Tables and admin lists' },
      { name: 'Floating bottom bar', what: 'A compact bar docks at the bottom while a selection exists.', bestFor: 'Long lists and boards' },
      { name: 'Bulk edit panel', what: 'Selection opens a side panel to set shared fields, review, then confirm.', bestFor: 'Large, permission-checked changes' },
      { name: 'Spreadsheet range edit', what: 'Select a range of cells, then paste, fill or clear in one go.', bestFor: 'Grid tables with typed fields' },
    ],
    useWhen: [
      'Repeat the same action on many items, like triage',
      'Apply a change to a whole filtered result',
      'Save time on long lists where one-by-one edits drag',
    ],
    avoidWhen: [
      'Items rarely share an action',
      'Each change is irreversible and needs per-item review',
      'The list is tiny; a row menu is enough',
    ],
    a11y: [
      'Announce the selection count in a polite live region',
      'Expose aria-checked="mixed" on a partly selected header checkbox',
      'Put the count in destructive labels, like "Delete 24 issues"',
      'Support Shift+click and Shift+arrow to extend a range',
    ],
    uiSdk: ['checkbox', 'toolbar', 'button', 'menu', 'alert-dialog', 'toast', 'tooltip', 'drawer'],
    related: ['data-table', 'list-view', 'confirm-destructive', 'toast', 'kanban-board'],
    rules: ['undo-over-confirm', 'feedback-and-system-status', 'error-prevention', 'fitts-law', 'keyboard-first', 'common-fate', 'flexibility-efficiency', 'pareto-principle'],
    variants: [
      {
        id: 'carbon-batch-actions',
        source: 'carbon',
        variation: 'Top action bar',
        name: 'Batch action bar',
        summary: 'Carbon: selecting a row brings a batch action bar over the table toolbar; row overflow menus disable, and Cancel on the far right exits.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 0,
          pad: 2,
          subject: true,
          children: [
            { t: 'stack', pad: 1, children: [txt('Deployments', 'lg'), txt('Production services across three regions', 'xs', 'muted')] },
            {
              t: 'row', gap: 1, pad: 1, frame: 'bar', tone: 'accent', align: 'center', note: 'Batch action bar',
              children: [
                mark('Selection count', txt('3 items selected')),
                { t: 'spacer', grow: true },
                mark('Bulk action buttons', { t: 'button', variant: 'ghost', label: 'Delete' }, { t: 'button', variant: 'ghost', label: 'Restart' }, { t: 'button', variant: 'ghost', label: 'Download' }),
                { t: 'divider', vertical: true },
                mark('Clear selection', { t: 'button', variant: 'ghost', label: 'Cancel' }),
              ],
            },
            cells('24px 2fr 1fr 1fr 1fr 32px', [mark('Select-all control', { t: 'checkbox', on: true }), txt('Name', 'xs'), txt('Status', 'xs'), txt('Region', 'xs'), txt('Updated', 'xs'), txt('')], undefined, 'muted'),
            {
              t: 'stack', gap: 0, note: 'Row checkboxes',
              children: [
                cells('24px 2fr 1fr 1fr 1fr 32px', [{ t: 'checkbox', on: true }, txt('billing-api'), { t: 'badge', label: 'Running' }, txt('us-south'), txt('2 min ago'), txt('⋮', 'sm', 'muted')]),
                cells('24px 2fr 1fr 1fr 1fr 32px', [{ t: 'checkbox', on: true }, txt('auth-gateway'), { t: 'badge', label: 'Degraded' }, txt('eu-de'), txt('14 min ago'), txt('⋮', 'sm', 'muted')]),
                cells('24px 2fr 1fr 1fr 1fr 32px', [{ t: 'checkbox' }, txt('search-indexer'), { t: 'badge', label: 'Running' }, txt('jp-tok'), txt('1 h ago'), txt('⋮', 'sm', 'muted')]),
                cells('24px 2fr 1fr 1fr 1fr 32px', [{ t: 'checkbox', on: true }, txt('report-worker'), { t: 'badge', label: 'Stopped' }, txt('us-east'), txt('3 h ago'), txt('⋮', 'sm', 'muted')]),
              ],
            },
          ],
        },
        anatomy: ['Selection count', 'Bulk action buttons', 'Clear selection', 'Select-all control', 'Row checkboxes'],
        do: [
          'Show the bar only once a row is selected',
          'Disable row overflow menus while batch mode is on',
          'Place Cancel at the far right to exit',
        ],
        dont: [
          'Keep single-row actions active during batch mode',
          'Crowd the bar; move extra actions into a menu',
          'Leave batch mode open after every row is deselected',
        ],
        sourceUrl: 'https://carbondesignsystem.com/components/data-table/usage/',
      },
      {
        id: 'shopify-orders-bulk',
        source: 'shopify',
        variation: 'Top action bar',
        name: 'Orders bulk actions',
        summary: 'Shopify Admin: ticking orders shows common actions as buttons, app and other actions under …; the "50 selected" dropdown offers Select all results.',
        frame: 'desktop',
        layout: {
          t: 'row',
          gap: 0,
          children: [
            {
              t: 'stack', gap: 1, pad: 2, w: '18%', frame: 'panel',
              children: [txt('Home'), txt('Orders', 'sm', 'accent'), txt('Products'), txt('Customers'), txt('Content'), txt('Analytics'), txt('Marketing'), txt('Discounts')],
            },
            {
              t: 'stack', gap: 1, pad: 2, grow: true,
              subject: true,
              children: [
                { t: 'row', justify: 'between', align: 'center', children: [txt('Orders', 'lg'), { t: 'row', gap: 1, children: [{ t: 'button', variant: 'secondary', label: 'Export' }, { t: 'button', variant: 'primary', label: 'Create order' }] }] },
                {
                  t: 'stack', gap: 0, frame: 'card',
                  children: [
                    {
                      t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center',
                      children: [
                        mark('Select-all control', { t: 'checkbox', on: true }),
                        mark('Selection count', txt('50 selected ▾')),
                        mark('Bulk action buttons', { t: 'button', variant: 'secondary', label: 'Fulfill orders' }, { t: 'button', variant: 'secondary', label: 'Capture payments' }, { t: 'button', variant: 'secondary', label: 'Print packing slips' }),
                        mark('More actions menu', { t: 'button', variant: 'icon', label: '⋯' }),
                      ],
                    },
                    {
                      t: 'stack', gap: 0, note: 'Row checkboxes',
                      children: [
                        cells('24px 1fr 1fr 1.6fr 1fr 1fr 1fr', [{ t: 'checkbox', on: true }, txt('#1042'), txt('Today 9:14'), txt('Ava Thompson'), txt('$128.00'), { t: 'badge', label: 'Paid' }, { t: 'badge', label: 'Unfulfilled' }]),
                        cells('24px 1fr 1fr 1.6fr 1fr 1fr 1fr', [{ t: 'checkbox', on: true }, { t: 'text', size: 'sm', w: 50 }, txt('Today 8:51'), txt('Liam Chen'), txt('$64.50'), { t: 'badge', label: 'Pending' }, { t: 'badge', label: 'Unfulfilled' }]),
                        cells('24px 1fr 1fr 1.6fr 1fr 1fr 1fr', [{ t: 'checkbox', on: true }, { t: 'text', size: 'sm', w: 50 }, txt('Yesterday'), txt('Sofia Rossi'), txt('$212.90'), { t: 'badge', label: 'Paid' }, { t: 'badge', label: 'Fulfilled' }]),
                        cells('24px 1fr 1fr 1.6fr 1fr 1fr 1fr', [{ t: 'checkbox', on: true }, { t: 'text', size: 'sm', w: 50 }, txt('Yesterday'), txt('Noah Patel'), txt('$39.00'), { t: 'badge', label: 'Paid' }, { t: 'badge', label: 'Unfulfilled' }]),
                      ],
                    },
                  ],
                },
                {
                  t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'anchored below the "50 selected ▾" button',
                  children: [
                    {
                      t: 'stack', gap: 0, pad: 1, frame: 'card', w: '200px',
                      children: [mark('Select all matching link', { t: 'button', variant: 'link', label: 'Select all results' }), txt('Matches the current filter', 'xs', 'muted')],
                    },
                  ],
                },
              ],
            },
          ],
        },
        anatomy: ['Select-all control', 'Selection count', 'Bulk action buttons', 'More actions menu', 'Select all matching link', 'Row checkboxes'],
        do: [
          'Promote the three most common actions as buttons',
          'Let Shift+click select a range of rows',
          'Confirm deletions with an explicit Delete button',
        ],
        dont: [
          'Stop selection at the page edge without offering all results',
          'Mix app-provided actions into the promoted buttons',
          'Exceed a mobile selection cap without saying so',
        ],
        sourceUrl: 'https://help.shopify.com/en/manual/shopify-admin/productivity-tools/bulk-actions',
      },
      {
        id: 'linear-floating-bar',
        source: 'linear',
        variation: 'Floating bottom bar',
        name: 'Selection toolbar',
        summary: 'Linear: X, Shift-click or Cmd-A builds a selection; common actions dock at the bottom, Cmd-K opens the command bar, and Esc clears.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 0,
          subject: true,
          children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', children: [txt('Engineering', 'md'), { t: 'tabs', items: ['All issues', 'Active', 'Backlog'], active: 1, style: 'pill' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Filter' }, { t: 'button', variant: 'ghost', label: 'Display' }] },
            { t: 'row', pad: 1, frame: 'panel', children: [txt('◐ In Progress  6', 'xs')] },
            {
              t: 'stack', gap: 0, note: 'Row checkboxes',
              children: [
                cells('24px 70px 1fr 90px 28px', [{ t: 'checkbox', on: true }, txt('ENG-2143', 'xs', 'muted'), txt('Retry webhook deliveries on 5xx'), { t: 'chip', label: 'Bug' }, { t: 'avatar', size: 'sm' }], undefined, 'accent'),
                cells('24px 70px 1fr 90px 28px', [{ t: 'checkbox', on: true }, txt('ENG-2138', 'xs', 'muted'), txt('Move rate limits to edge config'), { t: 'chip', label: 'Infra' }, { t: 'avatar', size: 'sm' }], undefined, 'accent'),
                cells('24px 70px 1fr 90px 28px', [{ t: 'checkbox' }, txt('ENG-2121', 'xs', 'muted'), txt('SAML metadata refresh job'), { t: 'chip', label: 'Auth' }, { t: 'avatar', size: 'sm' }]),
                cells('24px 70px 1fr 90px 28px', [{ t: 'checkbox', on: true }, txt('ENG-2119', 'xs', 'muted'), txt('Dark mode contrast on charts'), { t: 'chip', label: 'UI' }, { t: 'avatar', size: 'sm' }], undefined, 'accent'),
                cells('24px 70px 1fr 90px 28px', [{ t: 'checkbox' }, txt('ENG-2107', 'xs', 'muted'), txt('Flaky e2e: invite flow'), { t: 'chip', label: 'Test' }, { t: 'avatar', size: 'sm' }]),
              ],
            },
            {
              t: 'overlay', place: 'bottom-center', scrim: false, size: 'floating', note: 'Floating bulk bar',
              children: [
                {
                  t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center',
                  children: [
                    mark('Selection count', txt('3 selected')),
                    { t: 'divider', vertical: true },
                    mark('Bulk action buttons', { t: 'button', variant: 'ghost', label: 'Status' }, { t: 'button', variant: 'ghost', label: 'Assignee' }, { t: 'button', variant: 'ghost', label: 'Priority' }, { t: 'button', variant: 'ghost', label: 'Labels' }),
                    mark('More actions menu', { t: 'button', variant: 'ghost', label: '⌘K' }),
                    mark('Clear selection', { t: 'button', variant: 'icon', label: 'Esc' }),
                  ],
                },
              ],
            },
          ],
        },
        anatomy: ['Row checkboxes', 'Floating bulk bar', 'Selection count', 'Bulk action buttons', 'More actions menu', 'Clear selection'],
        do: [
          'Reveal row checkboxes on hover near the left edge',
          'Let Cmd-K act on the whole selection',
          'Clear the selection with Escape',
        ],
        dont: [
          'Cover the last rows with the bar; pad the list',
          'Make selection mouse-only; keep X and Shift+arrows',
          'Select items hidden by filters with select all',
        ],
        sourceUrl: 'https://linear.app/docs/select-issues',
      },
      {
        id: 'clickup-floating-bulk-bar', idAliases: ['clickup-bulk-toolbar'],
        source: 'clickup',
        variation: 'Floating bottom bar',
        name: 'Floating selection bar',
        summary: 'ClickUp: a hover checkbox starts a selection; a dark bar floats up with the count, ✕, AI, Status, Dates and More, in any task view.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 0,
          subject: true,
          children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', children: [txt('Northwind Hiring / Q1 roles', 'xs', 'muted'), { t: 'tabs', items: ['List', 'Board', 'Table', 'Gantt'], active: 0 }, { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Filter' }] },
            mark('Group select-all', { t: 'checkbox' }, { t: 'badge', label: 'SCREEN', tone: 'accent' }, txt('4', 'xs', 'muted')),
            cells('24px 1fr 40px 64px 72px', [txt(''), txt('Name', 'xs'), txt('Owner', 'xs'), txt('Due date', 'xs'), txt('Experience', 'xs')], undefined, 'muted'),
            cells('24px 1fr 40px 64px 72px', [mark('Row checkbox', { t: 'checkbox', on: true }), txt('Tomas Reyes · Senior designer'), { t: 'avatar', size: 'sm' }, txt('Dec 16', 'xs', 'accent'), { t: 'badge', label: '5–8 yrs', tone: 'accent' }], undefined, 'accent'),
            cells('24px 1fr 40px 64px 72px', [txt(''), txt('Ana Silva · Backend engineer'), { t: 'avatar', size: 'sm' }, txt('Dec 22', 'xs', 'muted'), { t: 'badge', label: '2–4 yrs' }]),
            cells('24px 1fr 40px 64px 72px', [txt(''), txt('Priya Shah · Product manager'), { t: 'avatar', size: 'sm' }, txt('Dec 23', 'xs', 'muted'), { t: 'badge', label: '8+ yrs', tone: 'inverse' }]),
            cells('24px 1fr 40px 64px 72px', [txt(''), txt('Sam Ortiz · Senior designer'), { t: 'avatar', size: 'sm' }, txt('Jan 4', 'xs', 'muted'), { t: 'badge', label: '2–4 yrs' }]),
            { t: 'spacer', h: '48px' },
            {
              t: 'overlay', place: 'bottom-center', scrim: false, size: 'floating', note: 'Floats over the list while a selection exists',
              children: [
                {
                  t: 'row', gap: 1, pad: 1, frame: 'card', tone: 'inverse', align: 'center',
                  children: [
                    mark('Selection count', txt('1 task selected')),
                    mark('Clear selection', { t: 'button', variant: 'icon', label: '✕' }),
                    { t: 'divider', vertical: true },
                    mark('Bulk action buttons', { t: 'button', variant: 'ghost', label: '✦ AI' }, { t: 'button', variant: 'ghost', label: 'Status' }, { t: 'button', variant: 'ghost', label: 'Assignees' }, { t: 'button', variant: 'ghost', label: 'Dates' }, { t: 'button', variant: 'ghost', label: 'Custom fields' }, { t: 'button', variant: 'ghost', label: 'Tags' }, { t: 'button', variant: 'ghost', label: 'Move/Add' }),
                    { t: 'button', variant: 'ghost', label: 'Duplicate' },
                    { t: 'button', variant: 'ghost', label: 'Delete' },
                    { t: 'button', variant: 'ghost', label: '… More' },
                  ],
                },
              ],
            },
          ],
        },
        anatomy: ['Selection count', 'Clear selection', 'Bulk action buttons', 'Row checkbox', 'Group select-all'],
        do: ['Reveal the row checkbox in the gutter on hover', 'Put a select-all checkbox on each group header', 'Keep rare actions under … More', 'Offer a Send notifications toggle for mass edits'],
        dont: ['Show checkboxes on every row before anyone hovers', 'Cover the last row; leave room under the list', 'Allow guests to run bulk edits'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6309768265495-Manage-tasks-with-the-Bulk-Action-Toolbar',
      },
      {
        id: 'jira-bulk-edit',
        source: 'jira',
        variation: 'Bulk edit panel',
        name: 'Bulk edit sidebar',
        summary: 'Jira: select up to 1,000 work items and choose Edit; a sidebar lists shared fields with keep, add, replace or remove options, then confirms.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          subject: true,
          children: [
            { t: 'row', justify: 'between', align: 'center', children: [txt('Payments · List', 'lg'), { t: 'input', placeholder: 'Search list', icon: 'search', w: '200px' }] },
            {
              t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center',
              children: [mark('Selection count', txt('24 selected')), mark('Bulk action buttons', { t: 'button', variant: 'secondary', label: 'Edit' }), mark('Clear selection', { t: 'button', variant: 'ghost', label: 'Clear' })],
            },
            cells('24px 80px 2fr 1fr 1fr', [{ t: 'checkbox', on: true }, txt('Key', 'xs'), txt('Summary', 'xs'), txt('Status', 'xs'), txt('Assignee', 'xs')], undefined, 'muted'),
            {
              t: 'stack', gap: 0, note: 'Row checkboxes',
              children: [
                cells('24px 80px 2fr 1fr 1fr', [{ t: 'checkbox', on: true }, txt('PAY-981'), txt('Retry failed webhook deliveries'), { t: 'badge', label: 'In progress' }, { t: 'avatar', size: 'sm' }]),
                cells('24px 80px 2fr 1fr 1fr', [{ t: 'checkbox', on: true }, txt('PAY-977'), txt('3DS fallback for saved cards'), { t: 'badge', label: 'To do' }, { t: 'avatar', size: 'sm' }]),
                cells('24px 80px 2fr 1fr 1fr', [{ t: 'checkbox', on: true }, txt('PAY-970'), txt('Refund reason codes in export'), { t: 'badge', label: 'To do' }, { t: 'avatar', size: 'sm' }]),
              ],
            },
            {
              t: 'overlay', place: 'right', scrim: false, note: 'Bulk edit sidebar',
              children: [
                {
                  t: 'stack', gap: 2, pad: 2, frame: 'panel', w: '340px',
                  children: [
                    txt('Edit 24 work items', 'md'),
                    txt('Fields shared by all selected items', 'xs', 'muted'),
                    { t: 'input', label: 'Assignee', placeholder: 'Replace all · Dana Ito', icon: 'chevron' },
                    { t: 'input', label: 'Labels', placeholder: 'Add new · billing', icon: 'chevron' },
                    { t: 'input', label: 'Fix versions', placeholder: 'Keep as is', icon: 'chevron' },
                    { t: 'input', label: 'Sprint', placeholder: 'Keep as is', icon: 'chevron' },
                    { t: 'input', placeholder: 'Search for a field to add', icon: 'search' },
                    { t: 'row', gap: 1, justify: 'end', children: [{ t: 'button', variant: 'ghost', label: 'Cancel' }, { t: 'button', variant: 'primary', label: 'Next' }] },
                  ],
                },
              ],
            },
          ],
        },
        anatomy: ['Selection count', 'Bulk action buttons', 'Clear selection', 'Row checkboxes', 'Bulk edit sidebar'],
        do: [
          'Show only fields shared by every selected item',
          'Offer keep, add, replace and remove per field',
          'Show a confirmation screen before applying changes',
        ],
        dont: [
          'List fields the user lacks permission to edit',
          'Allow bulk edits to summary or description',
          'Exceed the 1,000-item limit without a clear message',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-software-cloud/docs/edit-multiple-issues',
      },
      {
        id: 'github-projects-range',
        source: 'github',
        variation: 'Spreadsheet range edit',
        name: 'Project table bulk edit',
        summary: 'GitHub Projects: drag or Shift-select cells, then paste, drag-fill or delete across items; an Undo notice appears at the lower right afterwards.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          subject: true,
          children: [
            { t: 'row', justify: 'between', align: 'center', children: [txt('Q1 Platform roadmap', 'lg'), { t: 'tabs', items: ['Backlog', 'Board', 'Team capacity'], active: 0 }] },
            cells('2fr 1fr 1fr 1fr 70px', [txt('Title', 'xs'), txt('Assignees', 'xs'), txt('Status', 'xs'), txt('Iteration', 'xs'), txt('Estimate', 'xs')], undefined, 'muted'),
            cells('2fr 1fr 1fr 1fr 70px', [txt('Cache invalidation for org settings'), { t: 'avatar', size: 'sm' }, mark('Selected cell range', { t: 'chip', label: 'In progress', active: true }), txt('Iteration 7'), txt('3')]),
            cells('2fr 1fr 1fr 1fr 70px', [txt('Audit log export to S3'), { t: 'avatar', size: 'sm' }, { t: 'chip', label: 'In progress', active: true }, txt('Iteration 7'), txt('5')]),
            cells('2fr 1fr 1fr 1fr 70px', [txt('Token scopes UI'), { t: 'avatar', size: 'sm' }, { t: 'chip', label: 'In progress', active: true }, txt('Iteration 7'), txt('2')]),
            cells('2fr 1fr 1fr 1fr 70px', [txt('Webhook retry dashboard'), { t: 'avatar', size: 'sm' }, mark('Fill handle', { t: 'chip', label: 'In progress', active: true }, { t: 'badge', label: '■', tone: 'accent' }), txt('Iteration 8'), txt('3')]),
            cells('2fr 1fr 1fr 1fr 70px', [txt('Rate limit headers doc'), { t: 'avatar', size: 'sm' }, { t: 'chip', label: 'Todo' }, txt('Iteration 8'), txt('1')]),
            mark('Selection count', txt('4 cells selected · Status', 'xs', 'muted')),
            {
              t: 'overlay', place: 'bottom-right', scrim: false, size: 'floating', note: 'Undo notice',
              children: [{ t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [txt('Updated 4 items'), { t: 'button', variant: 'link', label: 'Undo' }] }],
            },
          ],
        },
        anatomy: ['Selected cell range', 'Fill handle', 'Selection count', 'Undo notice'],
        do: [
          'Offer undo right after any multi-row change',
          'Show a fill handle only when copying is possible',
          'Support Shift+arrow to extend a cell range',
        ],
        dont: [
          'Paste into cells of an incompatible field type',
          'Dismiss the undo notice before people can react',
          'Make range selection mouse-only',
        ],
        sourceUrl: 'https://docs.github.com/en/issues/planning-and-tracking-with-projects/managing-items-in-your-project/editing-items-in-your-project',
      },
    ],
  },

  /* =====================================================================
   * LIST VIEW
   * ===================================================================== */
  {
    slug: 'list-view',
    name: 'List view',
    category: 'data-display',
    level: 'component',
    domains: ['saas', 'project-management', 'dev-tools', 'consumer', 'crm'],
    composedOf: ['status-badge', 'avatar-group', 'bulk-actions'],
    aliases: ['list', 'item list', 'issue list', 'rows', 'feed list'],
    names: [
      { source: 'material', name: 'Lists', url: 'https://m3.material.io/components/lists/guidelines' },
      { source: 'apple', name: 'Lists and tables', url: 'https://developer.apple.com/design/human-interface-guidelines/lists-and-tables' },
      { source: 'carbon', name: 'Structured list', url: 'https://carbondesignsystem.com/components/structured-list/usage/' },
      { source: 'primer', name: 'ActionList', url: 'https://primer.style/product/components/action-list/' },
      { source: 'ant', name: 'List', url: 'https://ant.design/components/list' },
      { source: 'govuk', name: 'Summary list', url: 'https://design-system.service.gov.uk/components/summary-list/' },
    ],
    description: 'Items stacked one per row with a title and a few key details.',
    beginner: {
      what: 'Items stacked one per row, each with a name and a few details. Click a row to open it.',
      analogy: 'Like your email inbox or phone contacts.',
      parts: [
        { name: 'List row', what: 'One item; usually the whole row is clickable.' },
        { name: 'Leading visual', what: 'Icon, avatar or tick box at the row start.' },
        { name: 'Primary text', what: "The item's main name, read first." },
        { name: 'Metadata', what: 'Small details like date, owner or count.' },
        { name: 'Trailing actions', what: 'Buttons, badges or a chevron at the row end.' },
        { name: 'Section header', what: 'Label splitting the list into groups, like "Today".' },
      ],
    },
    variations: [
      { name: 'Simple list', what: 'Rows with an icon, a title and one or two detail lines.', bestFor: 'Settings, contacts, files, mobile' },
      { name: 'Dense work list', what: 'Single-line rows packed with ID, status, priority, labels and assignee.', bestFor: 'Issue trackers and triage queues' },
      { name: 'Grouped list', what: 'Rows under section headers or inside rounded section cards.', bestFor: 'Settings and grouped detail screens' },
    ],
    useWhen: [
      'Show one main label with a few supporting details',
      'Let people find and open items rather than compare',
      'Fit phone to desktop without horizontal scroll',
    ],
    avoidWhen: [
      'People compare many attributes side by side',
      'Items are mainly images; use a grid',
      'Rows need more than three lines of text',
    ],
    a11y: [
      'Use a list with one link per row as the main target',
      'Use roving focus with arrow keys in keyboard-driven lists',
      'Make section headers real headings for quick jumping',
      'Pair status icons with text, never colour alone',
    ],
    uiSdk: ['listbox', 'checkbox', 'avatar', 'menu', 'collapsible', 'tooltip'],
    related: ['data-table', 'master-detail', 'kanban-board', 'bulk-actions', 'search-results'],
    rules: ['similarity', 'proximity', 'information-density', 'keyboard-first', 'no-horizontal-scroll', 'closure', 'common-fate'],
    variants: [
      {
        id: 'material-list',
        source: 'material',
        variation: 'Simple list',
        name: 'List with gaps',
        summary: 'Material 3: label text is required, with optional supporting text, leading media and trailing text, icon or selection control; gaps group contained lists.',
        frame: 'mobile',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          subject: true,
          children: [
            txt('Downloads', 'lg'),
            {
              t: 'row', gap: 2, pad: 2, frame: 'panel', align: 'center', note: 'List row',
              children: [
                mark('Leading visual', { t: 'avatar', size: 'md' }),
                { t: 'stack', gap: 0, grow: true, children: [mark('Primary text', txt('Quarterly report.pdf', 'md')), mark('Metadata', txt('Shared by Ines Duarte · Today', 'xs', 'muted'))] },
                mark('Trailing actions', txt('2.4 MB', 'xs', 'muted')),
              ],
            },
            { t: 'row', gap: 2, pad: 2, frame: 'panel', align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'stack', gap: 0, grow: true, children: [txt('Team offsite photos', 'md'), txt('48 items · Yesterday', 'xs', 'muted')] }, { t: 'icon' }] },
            { t: 'row', gap: 2, pad: 2, frame: 'panel', align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'stack', gap: 0, grow: true, children: [txt('Invoice 2026-118.pdf', 'md'), txt('Accounts · Dec 12', 'xs', 'muted')] }, { t: 'checkbox', on: true }] },
            { t: 'row', gap: 2, pad: 2, frame: 'panel', align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'stack', gap: 0, grow: true, children: [txt('Onboarding deck.key', 'md'), txt('Shared by Leo Park · Dec 9', 'xs', 'muted')] }, { t: 'checkbox' }] },
            { t: 'row', gap: 2, pad: 2, frame: 'panel', align: 'center', children: [{ t: 'avatar', size: 'md' }, { t: 'stack', gap: 0, grow: true, children: [txt('Budget model.xlsx', 'md'), txt('Finance · Dec 2', 'xs', 'muted')] }, txt('880 KB', 'xs', 'muted')] },
          ],
        },
        anatomy: ['List row', 'Leading visual', 'Primary text', 'Metadata', 'Trailing actions'],
        do: [
          'Align leading visuals and primary text in every row',
          'Limit supporting text to one to three lines',
          'Use gaps for contained lists; dividers only when needed',
        ],
        dont: [
          'Use trailing icons as buttons; use icon buttons instead',
          'Place visuals in the middle of a row',
          'Mix radio buttons into a multi-select list',
        ],
        sourceUrl: 'https://m3.material.io/components/lists/guidelines',
      },
      {
        id: 'linear-issue-list',
        source: 'linear',
        variation: 'Dense work list',
        name: 'Issue list',
        summary: 'Linear: single-line rows grouped by status; Display options choose grouping, ordering and visible properties, and J/K, X and Space drive it.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 0,
          subject: true,
          children: [
            {
              t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center',
              children: [txt('Engineering', 'md'), { t: 'tabs', items: ['All issues', 'Active', 'Backlog'], active: 1, style: 'pill' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Filter' }, mark('Display options', { t: 'button', variant: 'ghost', label: 'Display' })],
            },
            mark('Section header', txt('◐ In Progress', 'xs'), txt('4', 'xs', 'muted')),
            cells('24px 74px 1fr 140px 64px 28px', [mark('Leading visual', txt('▲▲', 'xs')), txt('ENG-2143', 'xs', 'muted'), mark('Primary text', txt('Retry webhook deliveries on 5xx')), mark('Metadata', { t: 'chip', label: 'Bug' }, { t: 'chip', label: 'Payments' }), txt('Dec 12', 'xs', 'muted'), mark('Trailing actions', { t: 'avatar', size: 'sm' })], 'List row'),
            cells('24px 74px 1fr 140px 64px 28px', [txt('▲▲▲', 'xs'), txt('ENG-2138', 'xs', 'muted'), txt('Move rate limits to edge config'), { t: 'chip', label: 'Infra' }, txt('Dec 11', 'xs', 'muted'), { t: 'avatar', size: 'sm' }]),
            cells('24px 74px 1fr 140px 64px 28px', [txt('▲', 'xs'), txt('ENG-2121', 'xs', 'muted'), txt('SAML metadata refresh job'), { t: 'chip', label: 'Auth' }, txt('Dec 9', 'xs', 'muted'), { t: 'avatar', size: 'sm' }]),
            cells('24px 74px 1fr 140px 64px 28px', [txt('▲▲', 'xs'), txt('ENG-2119', 'xs', 'muted'), txt('Dark mode contrast on charts'), { t: 'chip', label: 'UI' }, txt('Dec 8', 'xs', 'muted'), { t: 'avatar', size: 'sm' }]),
            { t: 'row', gap: 1, pad: 1, frame: 'panel', children: [txt('○ Todo', 'xs'), txt('7', 'xs', 'muted')] },
            cells('24px 74px 1fr 140px 64px 28px', [txt('▲▲', 'xs'), txt('ENG-2150', 'xs', 'muted'), txt('Invoice PDF fonts on Windows'), { t: 'chip', label: 'Bug' }, txt('Dec 14', 'xs', 'muted'), { t: 'avatar', size: 'sm' }]),
            cells('24px 74px 1fr 140px 64px 28px', [txt('▲', 'xs'), txt('ENG-2149', 'xs', 'muted'), txt('Bulk archive for stale projects'), { t: 'chip', label: 'Feature' }, txt('Dec 14', 'xs', 'muted'), { t: 'avatar', size: 'sm' }]),
          ],
        },
        anatomy: ['Display options', 'Section header', 'List row', 'Leading visual', 'Primary text', 'Metadata', 'Trailing actions'],
        do: [
          'Let Display options control which properties rows show',
          'Support J/K to move and X to select',
          'Peek an issue with Space without leaving the list',
        ],
        dont: [
          'Wrap rows onto two lines; keep them single-line',
          'Show empty groups unless the user turns them on',
          'Let list and board drift to different orderings',
        ],
        sourceUrl: 'https://linear.app/docs/display-options',
      },
      {
        id: 'github-issue-list',
        source: 'github',
        variation: 'Simple list',
        name: 'Issues list',
        summary: 'GitHub: a query field and Filters menu sit above Open and Closed toggles, with Assignee, Labels, Types and Sort menus on the list header.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            { t: 'row', gap: 1, align: 'center', children: [{ t: 'button', variant: 'secondary', label: 'Filters ▾' }, { t: 'input', placeholder: 'is:issue state:open', icon: 'search', grow: true }, { t: 'button', variant: 'secondary', label: 'Labels' }, { t: 'button', variant: 'primary', label: 'New issue' }] },
            {
              t: 'stack', gap: 0, frame: 'card',
              subject: true,
              children: [
                {
                  t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', note: 'List header',
                  children: [txt('◉ Open 128'), txt('✓ Closed 2,041', 'sm', 'muted'), { t: 'spacer', grow: true }, txt('Assignee ▾', 'xs'), txt('Labels ▾', 'xs'), txt('Types ▾', 'xs'), txt('Sort ▾', 'xs')],
                },
                {
                  t: 'row', gap: 2, pad: 1, align: 'center', note: 'List row',
                  children: [
                    mark('Leading visual', txt('◉', 'sm', 'accent')),
                    {
                      t: 'stack', gap: 0, grow: true,
                      children: [
                        mark('Primary text', txt('Dropdown closes when scrolling inside a dialog'), { t: 'chip', label: 'bug' }, { t: 'chip', label: 'a11y' }),
                        mark('Metadata', txt('#4821 · opened 3 days ago by mkhan', 'xs', 'muted')),
                      ],
                    },
                    mark('Trailing actions', txt('💬 7', 'xs', 'muted'), { t: 'avatar', size: 'sm' }),
                  ],
                },
                { t: 'divider' },
                { t: 'row', gap: 2, pad: 1, align: 'center', children: [txt('◉', 'sm', 'accent'), { t: 'stack', gap: 0, grow: true, children: [{ t: 'row', gap: 1, children: [txt('Support pnpm workspaces in release script'), { t: 'chip', label: 'enhancement' }] }, txt('#4817 · opened 5 days ago by ldaw', 'xs', 'muted')] }, txt('💬 2', 'xs', 'muted')] },
                { t: 'divider' },
                { t: 'row', gap: 2, pad: 1, align: 'center', children: [txt('◉', 'sm', 'accent'), { t: 'stack', gap: 0, grow: true, children: [{ t: 'row', gap: 1, children: [txt('Docs: clarify token expiry for apps'), { t: 'chip', label: 'docs' }] }, txt('#4809 · opened last week by sraman', 'xs', 'muted')] }, { t: 'avatar', size: 'sm' }] },
                { t: 'divider' },
                { t: 'row', gap: 2, pad: 1, align: 'center', children: [txt('◉', 'sm', 'accent'), { t: 'stack', gap: 0, grow: true, children: [{ t: 'row', gap: 1, children: [txt('Flaky test: cache warmup on CI'), { t: 'chip', label: 'ci' }] }, txt('#4802 · opened 2 weeks ago by tvo', 'xs', 'muted')] }, txt('💬 11', 'xs', 'muted')] },
              ],
            },
          ],
        },
        anatomy: ['List header', 'List row', 'Leading visual', 'Primary text', 'Metadata', 'Trailing actions'],
        do: [
          'Keep the query editable so active filters stay visible',
          'Show labels inline beside the title',
          'Offer sorting by created, updated, comments and reactions',
        ],
        dont: [
          'Hide the active query once menus change it',
          'Swallow inner links by making the whole row one link',
          'Truncate titles before labels and metadata',
        ],
        sourceUrl: 'https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/filtering-and-searching-issues-and-pull-requests',
      },
      {
        id: 'apple-grouped-list',
        source: 'apple',
        variation: 'Grouped list',
        name: 'Grouped list',
        summary: 'Apple HIG: grouped styles separate sections with headers, footers and space; a chevron means drill in, while an info button only reveals details.',
        frame: 'mobile',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          tone: 'muted',
          subject: true,
          children: [
            txt('Settings', 'lg'),
            mark('Section header', txt('NETWORK', 'xs', 'muted')),
            {
              t: 'stack', gap: 0, frame: 'card',
              children: [
                {
                  t: 'row', gap: 2, pad: 1, align: 'center', note: 'List row',
                  children: [mark('Leading visual', { t: 'icon' }), mark('Primary text', txt('Wi-Fi')), { t: 'spacer', grow: true }, mark('Metadata', txt('Home-5G', 'sm', 'muted')), mark('Trailing actions', txt('›', 'md', 'muted'))],
                },
                { t: 'divider' },
                { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'icon' }, txt('Bluetooth'), { t: 'spacer', grow: true }, txt('On', 'sm', 'muted'), txt('›', 'md', 'muted')] },
                { t: 'divider' },
                { t: 'row', gap: 2, pad: 1, align: 'center', children: [{ t: 'icon' }, txt('VPN'), { t: 'spacer', grow: true }, { t: 'switch', on: false }] },
              ],
            },
            mark('Section footer', txt('VPN routes traffic through your work network.', 'xs', 'muted')),
            txt('PAIRED DEVICES', 'xs', 'muted'),
            {
              t: 'stack', gap: 0, frame: 'card',
              children: [
                { t: 'row', gap: 2, pad: 1, align: 'center', children: [txt('AirPods Pro'), { t: 'spacer', grow: true }, txt('Connected', 'sm', 'muted'), { t: 'button', variant: 'icon', label: 'ⓘ' }] },
                { t: 'divider' },
                { t: 'row', gap: 2, pad: 1, align: 'center', children: [txt('Magic Keyboard'), { t: 'spacer', grow: true }, txt('Not connected', 'sm', 'muted'), { t: 'button', variant: 'icon', label: 'ⓘ' }] },
              ],
            },
          ],
        },
        anatomy: ['Section header', 'List row', 'Leading visual', 'Primary text', 'Metadata', 'Trailing actions', 'Section footer'],
        do: [
          'Use a disclosure chevron when a row opens a subview',
          'Keep row text short to avoid truncation',
          'Keep the chosen row highlighted in navigation lists',
        ],
        dont: [
          'Use an info button for navigation',
          'Add an alphabet index beside trailing chevrons',
          'Pack long paragraphs into rows; open a detail view',
        ],
        sourceUrl: 'https://developer.apple.com/design/human-interface-guidelines/lists-and-tables',
      },
      {
        id: 'clickup-list-populated', idAliases: ['clickup-grouped-list'],
        source: 'clickup',
        variation: 'Grouped list',
        name: 'Populated List view',
        summary: 'ClickUp: tasks group under collapsible status pills with counts; dense rows carry tag chips, subtask counts, red past-due dates, and Add task closes each group.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 1, pad: 2, children: [
            { t: 'row', gap: 1, align: 'center', children: [
              txt('Northwind Hiring / Q1 roles', 'sm'),
              { t: 'spacer', grow: true },
              { t: 'button', variant: 'ghost', label: 'Group: Status' },
              { t: 'button', variant: 'ghost', label: 'Filter' },
              { t: 'input', placeholder: 'Search', icon: 'search', w: '140px' },
              { t: 'button', variant: 'primary', label: 'Add task' },
            ] },
            { t: 'stack', gap: 0, subject: true, children: [
              mark('Status group header', txt('▾', 'sm'), { t: 'badge', label: 'INTERVIEW', tone: 'accent' }, txt('3', 'xs', 'muted'), txt('+  …', 'xs', 'muted')),
              cells('1fr 40px 64px 72px 64px 24px', [txt('Name', 'xs'), txt('Owner', 'xs'), txt('Due date', 'xs'), txt('Experience', 'xs'), txt('Portfolio', 'xs'), txt('+', 'xs')], undefined, 'muted'),
              cells('1fr 40px 64px 72px 64px 24px', [
                { t: 'row', gap: 1, align: 'center', children: [txt('●', 'xs', 'accent'), txt('Maya Okafor · Senior designer'), mark('Tag chip', { t: 'chip', label: 'referral' }), mark('Subtask count', txt('⤷ 2', 'xs', 'muted'))] },
                { t: 'avatar', size: 'sm' },
                mark('Overdue date', txt('Dec 12', 'xs', 'accent')),
                mark('Label chip', { t: 'badge', label: '5–8 yrs', tone: 'accent' }),
                txt('↗ link', 'xs', 'muted'),
                txt(''),
              ], 'Task row'),
              cells('1fr 40px 64px 72px 64px 24px', [
                { t: 'row', gap: 1, align: 'center', children: [txt('●', 'xs', 'accent'), txt('Leo Brandt · Backend engineer'), txt('⤷ 1', 'xs', 'muted')] },
                { t: 'avatar', size: 'sm' }, txt('Dec 19', 'xs', 'muted'), { t: 'badge', label: '2–4 yrs' }, txt('↗ link', 'xs', 'muted'), txt(''),
              ]),
              cells('1fr 40px 64px 72px 64px 24px', [
                { t: 'row', gap: 1, align: 'center', children: [txt('●', 'xs', 'accent'), txt('Ines Varga · Product manager'), { t: 'chip', label: 'internal' }] },
                { t: 'avatar', size: 'sm' }, txt('Dec 15', 'xs', 'accent'), { t: 'badge', label: '8+ yrs', tone: 'inverse' }, txt('↗ link', 'xs', 'muted'), txt(''),
              ]),
              mark('Add task row', txt('+ Add task', 'sm', 'muted')),
              { t: 'spacer', h: '8px' },
              { t: 'row', gap: 1, align: 'center', children: [txt('▾', 'sm'), { t: 'badge', label: 'SCREEN' }, txt('4', 'xs', 'muted')] },
              cells('1fr 40px 64px 72px 64px 24px', [
                { t: 'row', gap: 1, align: 'center', children: [txt('○', 'xs', 'muted'), txt('Tomas Reyes · Senior designer'), txt('⤷ 3', 'xs', 'muted')] },
                { t: 'avatar', size: 'sm' }, txt('Dec 21', 'xs', 'muted'), { t: 'badge', label: '5–8 yrs', tone: 'accent' }, txt('↗ link', 'xs', 'muted'), txt(''),
              ]),
              cells('1fr 40px 64px 72px 64px 24px', [
                { t: 'row', gap: 1, align: 'center', children: [txt('○', 'xs', 'muted'), txt('Ana Silva · Backend engineer'), { t: 'chip', label: 'referral' }] },
                { t: 'avatar', size: 'sm' }, txt('Dec 22', 'xs', 'muted'), { t: 'badge', label: '2–4 yrs' }, txt('↗ link', 'xs', 'muted'), txt(''),
              ]),
              txt('+ Add task', 'sm', 'muted'),
              { t: 'spacer', h: '8px' },
              { t: 'row', gap: 1, align: 'center', children: [txt('▸', 'sm'), { t: 'badge', label: 'OFFER', tone: 'inverse' }, txt('1', 'xs', 'muted')] },
            ] },
          ],
        },
        anatomy: ['Status group header', 'Task row', 'Tag chip', 'Subtask count', 'Overdue date', 'Label chip', 'Add task row'],
        do: ['Show a count beside each group’s status pill', 'Show past-due dates in the danger colour', 'Show a subtask count beside the task name', 'Let people add columns from the header’s +'],
        dont: ['Repeat status as a column when grouping by status', 'Spell out every subtask inline; show a count', 'Rely on the red date alone; keep the date text'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6310260883351-Intro-to-List-view',
      },
      {
        id: 'clickup-scorecard-list',
        source: 'clickup',
        variation: 'Dense work list',
        name: 'Scorecard list with ratings',
        summary: 'ClickUp: a List grouped by a role dropdown shows Rating fields as inline stars on a 1–5 scale, beside number and short text columns.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 1, pad: 2, children: [
            { t: 'row', gap: 1, align: 'center', children: [
              txt('Northwind Hiring / Interview scorecards', 'sm'),
              { t: 'spacer', grow: true },
              { t: 'button', variant: 'ghost', label: 'Group: Role' },
              { t: 'button', variant: 'ghost', label: 'Sort: Score' },
              { t: 'button', variant: 'primary', label: 'Add task' },
            ] },
            { t: 'stack', gap: 0, subject: true, children: [
              mark('Group header', txt('▾', 'sm'), { t: 'badge', label: 'SENIOR DESIGNER', tone: 'accent' }, txt('3', 'xs', 'muted')),
              cells('1fr 90px 90px 56px 1.2fr', [txt('Candidate', 'xs'), txt('Portfolio', 'xs'), txt('Craft', 'xs'), txt('Score', 'xs'), txt('Panel note', 'xs')], undefined, 'muted'),
              cells('1fr 90px 90px 56px 1.2fr', [txt('Maya Okafor'), mark('Rating cell', txt('★★★★☆', 'sm', 'accent')), txt('★★★★★', 'sm', 'accent'), mark('Number cell', txt('4.5')), mark('Text cell', txt('Clear systems thinking', 'xs', 'muted'))]),
              cells('1fr 90px 90px 56px 1.2fr', [txt('Tomas Reyes'), txt('★★★☆☆', 'sm', 'accent'), txt('★★★★☆', 'sm', 'accent'), txt('3.5'), txt('Strong visuals, light research', 'xs', 'muted')]),
              cells('1fr 90px 90px 56px 1.2fr', [txt('Jonas Weber'), txt('★★★☆☆', 'sm', 'accent'), txt('★★★☆☆', 'sm', 'accent'), txt('3.0'), txt('Needs a second panel', 'xs', 'muted')]),
              txt('+ Add task', 'sm', 'muted'),
              { t: 'spacer', h: '8px' },
              { t: 'row', gap: 1, align: 'center', children: [txt('▾', 'sm'), { t: 'badge', label: 'BACKEND ENGINEER', tone: 'inverse' }, txt('2', 'xs', 'muted')] },
              cells('1fr 90px 90px 56px 1.2fr', [txt('Leo Brandt'), txt('★★★★☆', 'sm', 'accent'), txt('★★★★☆', 'sm', 'accent'), txt('4.0'), txt('Good API design answers', 'xs', 'muted')]),
              cells('1fr 90px 90px 56px 1.2fr', [txt('Ana Silva'), txt('★★☆☆☆', 'sm', 'accent'), txt('★★★☆☆', 'sm', 'accent'), txt('2.5'), txt('Rushed the take-home', 'xs', 'muted')]),
              txt('+ Add task', 'sm', 'muted'),
            ] },
          ],
        },
        anatomy: ['Group header', 'Rating cell', 'Number cell', 'Text cell'],
        do: [
          'Use a Rating field for quick 1–5 judgements',
          'Pair star cells with a numeric total to sort by',
          'Keep note cells to one short line',
          'Group rows by the role being scored',
        ],
        dont: [
          'Show ratings as stars alone; expose the number to readers',
          'Mix rating scales across columns',
          'Wrap long notes inside the row; open the task',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6303499162647-Custom-Field-types',
      },
    ],
  },

  /* =====================================================================
   * KANBAN BOARD (deep)
   * ===================================================================== */
  {
    slug: 'kanban-board',
    name: 'Kanban board',
    category: 'data-display',
    level: 'screen',
    domains: ['project-management', 'saas', 'enterprise', 'crm', 'dev-tools'],
    composedOf: ['kanban-card', 'filters', 'view-switcher', 'bulk-actions', 'avatar-group'],
    aliases: ['board view', 'kanban', 'task board', 'pipeline board', 'scrum board', 'swimlanes'],
    names: [
      { source: 'linear', name: 'Board layout', url: 'https://linear.app/docs/board-layout' },
      { source: 'monday', name: 'Kanban view', url: 'https://support.monday.com/hc/en-us/articles/360000661379-The-Kanban-View' },
      { source: 'clickup', name: 'Board view', url: 'https://help.clickup.com/hc/en-us/articles/35342044832279-Customize-Board-view' },
      { source: 'jira', name: 'Board', url: 'https://support.atlassian.com/jira-software-cloud/docs/configure-columns/' },
      { source: 'asana', name: 'Board view', url: 'https://help.asana.com/s/article/board-view' },
    ],
    description: 'Stage columns with cards that move across as work progresses.',
    beginner: {
      what: 'Columns for stages like To do, Doing and Done. Each task is a card you drag to the next column.',
      analogy: 'Like sticky notes moved across a whiteboard.',
      parts: [
        { name: 'Board toolbar', what: 'Strip with search, filters, grouping and the view switch.' },
        { name: 'Column header', what: 'Stage name and card count at a column top.' },
        { name: 'WIP limit', what: 'Most cards a column should hold; header warns when over.' },
        { name: 'Card', what: 'One task or deal with its title and key details.' },
        { name: 'Swimlane', what: 'Horizontal band grouping cards by person, epic or group.' },
        { name: 'Add card', what: 'Button in a column for creating a card there.' },
        { name: 'Collapsed column', what: 'Column folded into a thin strip with name and count.' },
      ],
    },
    variations: [
      { name: 'Simple status board', what: 'One row of columns, one per status; cards drag between them.', bestFor: 'Small teams, personal tracking' },
      { name: 'Swimlane board', what: 'Status columns crossed by lanes for assignee, epic or group.', bestFor: 'Seeing which stream is blocked' },
      { name: 'WIP-limited flow board', what: 'Columns carry work-in-progress limits that warn or block when exceeded.', bestFor: 'Kanban, support and ops queues' },
    ],
    useWhen: [
      'Move work through three to eight known stages',
      'Spot bottlenecks at a glance',
      'Change status more often than any other field',
    ],
    avoidWhen: [
      'Columns would hold hundreds of cards; use a grouped list',
      'People compare many fields across items',
      'The work is not stage-based',
    ],
    a11y: [
      'Offer a Move menu on every card as a drag alternative',
      'Announce moves with item name, old and new position',
      'Label each column with its name and card count',
      'Show WIP breaches as text, not colour alone',
    ],
    uiSdk: ['button', 'menu', 'popover', 'avatar', 'scroll-area', 'tooltip', 'collapsible', 'segmented-control'],
    related: ['kanban-card', 'list-view', 'data-table', 'timeline-gantt', 'view-switcher', 'filters'],
    rules: ['common-region', 'proximity', 'feedback-and-system-status', 'optimistic-ui', 'millers-law', 'color-not-only', 'common-fate'],
    variants: [
      {
        id: 'jira-board-swimlanes',
        source: 'jira',
        variation: 'Swimlane board',
        name: 'Board with swimlanes and constraints',
        summary: 'Jira: columns map workflow statuses; swimlanes come from Queries, Stories, Assignees, Epics or Spaces, and headers turn red over max, yellow under min.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          subject: true,
          children: [
            txt('PAY board', 'lg'),
            mark('Board toolbar', { t: 'input', placeholder: 'Search board', icon: 'search', w: '180px' }, { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }, { t: 'button', variant: 'secondary', label: 'Epic' }, { t: 'button', variant: 'secondary', label: 'Type' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'secondary', label: 'Group: Epic' }),
            {
              t: 'grid', cols: 4, gap: 1,
              children: [
                mark('Column header', txt('TO DO 6', 'xs')),
                { t: 'row', gap: 1, pad: 1, frame: 'panel', tone: 'accent', note: 'WIP limit', children: [txt('IN PROGRESS 5', 'xs'), { t: 'badge', label: 'Max 4' }] },
                { t: 'row', pad: 1, children: [txt('IN REVIEW 2', 'xs')] },
                { t: 'row', pad: 1, children: [txt('DONE 14', 'xs')] },
              ],
            },
            {
              t: 'stack', gap: 1, frame: 'panel', pad: 1, note: 'Swimlane',
              children: [
                txt('▾ PAY-120 Checkout redesign · 7 work items', 'xs'),
                {
                  t: 'grid', cols: 4, gap: 1,
                  children: [
                    { t: 'stack', gap: 1, children: [card('PAY-981', 'Retry failed webhook deliveries', [{ t: 'badge', label: '5' }], 'Card'), card('PAY-990', 'Apple Pay domain check')] },
                    { t: 'stack', gap: 1, children: [card('PAY-977', '3DS fallback for saved cards'), card('PAY-975', 'Address autocomplete'), card('PAY-972', 'Tax line rounding')] },
                    { t: 'stack', gap: 1, children: [card('PAY-966', 'Express checkout button')] },
                    { t: 'stack', gap: 1, children: [card('PAY-950', 'Cart totals API')] },
                  ],
                },
                mark('Add card', { t: 'button', variant: 'ghost', label: '+ Create' }),
              ],
            },
            { t: 'row', pad: 1, frame: 'panel', children: [txt('▸ Everything else · 18 work items', 'xs')] },
          ],
        },
        anatomy: ['Board toolbar', 'Column header', 'WIP limit', 'Swimlane', 'Card', 'Add card'],
        do: [
          'Map every status to a column so nothing hides',
          'Keep done-like statuses in the rightmost column',
          'Set min and max constraints on bottleneck columns',
        ],
        dont: [
          'Leave statuses unmapped; their items vanish from the board',
          'Rely on header colour alone to signal a breach',
          'Hide that limits count items filtered out of view',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-software-cloud/docs/configure-columns/',
      },
      {
        id: 'linear-board',
        source: 'linear',
        variation: 'Simple status board',
        name: 'Board layout',
        summary: 'Linear: Cmd-B toggles list and board; + in a column header creates an issue, and hidden columns gather far right yet accept drops.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            mark('Board toolbar', txt('Active issues', 'md'), { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Filter' }, { t: 'button', variant: 'ghost', label: 'Display' }),
            {
              t: 'row', gap: 1,
              subject: true,
              children: [
                {
                  t: 'stack', gap: 1, grow: true,
                  children: [mark('Column header', txt('○ Todo  7', 'xs'), { t: 'spacer', grow: true }, mark('Add card', { t: 'button', variant: 'icon', label: '+' })), card('ENG-2150', 'Invoice PDF fonts on Windows', [{ t: 'chip', label: 'Bug' }], 'Card'), card('ENG-2149', 'Bulk archive for stale projects', [{ t: 'chip', label: 'Feature' }])],
                },
                {
                  t: 'stack', gap: 1, grow: true,
                  children: [{ t: 'row', children: [txt('◐ In Progress  4', 'xs')] }, card('ENG-2143', 'Retry webhook deliveries on 5xx', [{ t: 'chip', label: 'Bug' }]), card('ENG-2138', 'Move rate limits to edge config'), card('ENG-2121', 'SAML metadata refresh job')],
                },
                {
                  t: 'stack', gap: 1, grow: true,
                  children: [{ t: 'row', children: [txt('◑ In Review  2', 'xs')] }, card('ENG-2119', 'Dark mode contrast on charts', [{ t: 'chip', label: 'UI' }]), card('ENG-2102', 'Audit log CSV export')],
                },
                {
                  t: 'stack', gap: 1, grow: true,
                  children: [{ t: 'row', children: [txt('● Done  23', 'xs')] }, card('ENG-2097', 'Session timeout banner'), card('ENG-2090', 'OAuth scopes copy')],
                },
                {
                  t: 'stack', gap: 1, w: '120px', frame: 'panel', pad: 1, note: 'Collapsed column',
                  children: [txt('Hidden columns', 'xs', 'muted'), txt('Canceled  3', 'xs'), txt('Duplicate  1', 'xs')],
                },
              ],
            },
          ],
        },
        anatomy: ['Board toolbar', 'Column header', 'Add card', 'Card', 'Collapsed column'],
        do: [
          'Share grouping and ordering between list and board',
          'Keep hidden columns usable as drop targets',
          'Create issues from the + in a column header',
        ],
        dont: [
          'Show descriptions on cards; peek with Space instead',
          'Force every property onto every card',
          'Make dragging the only way to reorder cards',
        ],
        sourceUrl: 'https://linear.app/docs/board-layout',
      },
      {
        id: 'clickup-board',
        source: 'clickup',
        variation: 'WIP-limited flow board',
        name: 'Board view',
        summary: 'ClickUp: each status is a tinted column with pill and count, an Add task row at its foot, and a ghost Add group column last.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            { t: 'row', gap: 1, align: 'center', note: 'same toolbar as List view', children: [{ t: 'tabs', items: ['List', 'Board', 'Calendar', '+ View'], active: 1 }, { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Group: Status' }, { t: 'button', variant: 'ghost', label: 'Filter' }, { t: 'button', variant: 'ghost', label: 'Customize' }, { t: 'button', variant: 'primary', label: 'Add Task' }] },
            {
              t: 'row', gap: 1,
              subject: true,
              children: [
                {
                  t: 'stack', gap: 1, pad: 1, grow: true, frame: 'panel', tone: 'muted', note: 'Status column',
                  children: [mark('Column header', { t: 'badge', label: 'TO DO' }, txt('4', 'xs', 'muted'), { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: '+' }), card('Northwind / Website', 'Update pricing page', [{ t: 'badge', label: 'High', tone: 'accent' }], 'Card'), card('Northwind / Website', 'Refresh team photos'), mark('Add task', { t: 'button', variant: 'ghost', label: '+ Add task' })],
                },
                {
                  t: 'stack', gap: 1, pad: 1, grow: true, frame: 'panel', tone: 'muted',
                  children: [{ t: 'row', gap: 1, align: 'center', note: 'WIP limit', children: [{ t: 'badge', label: 'IN PROGRESS', tone: 'accent' }, txt('5 / 4', 'xs'), { t: 'badge', label: 'Over limit', tone: 'inverse' }] }, card('Northwind / Launch', 'Q3 launch checklist', [{ t: 'badge', label: 'Urgent' }]), card('Northwind / Launch', 'Draft partner email'), card('Northwind / Ops', 'Fix invoice export'), { t: 'button', variant: 'ghost', label: '+ Add task' }],
                },
                {
                  t: 'stack', gap: 1, pad: 1, grow: true, frame: 'panel', tone: 'muted',
                  children: [{ t: 'row', gap: 1, children: [{ t: 'badge', label: 'REVIEW' }, txt('2', 'xs', 'muted')] }, card('Northwind / Website', 'Pricing FAQ copy'), { t: 'button', variant: 'ghost', label: '+ Add task' }],
                },
                {
                  t: 'stack', gap: 1, pad: 1, grow: true, frame: 'panel', tone: 'muted',
                  children: [{ t: 'row', gap: 1, children: [{ t: 'badge', label: 'COMPLETE', tone: 'inverse' }, txt('12', 'xs', 'muted')] }, card('Northwind / Ops', 'Onboarding notes'), { t: 'button', variant: 'ghost', label: '+ Add task' }],
                },
                { t: 'stack', gap: 1, pad: 1, w: '130px', note: 'Add group', children: [{ t: 'button', variant: 'ghost', label: '+ Add group' }] },
              ],
            },
          ],
        },
        anatomy: ['Column header', 'Status column', 'Add task', 'Add group', 'Card', 'WIP limit'],
        do: [
          'Tint each column so stages read at a glance',
          'Keep an Add task row at the foot of every column',
          'Offer Add group to create a status in place',
        ],
        dont: [
          'Use the tint as the only status cue; keep the label',
          'Let one column grow wider than a card',
          'Hide over-limit columns; flag them in the header',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6310080798615-Create-and-share-a-Board-view',
      },
      {
        id: 'clickup-board-populated',
        source: 'clickup',
        variation: 'Simple status board',
        name: 'Populated Board view',
        summary: 'ClickUp: column colours wash each status; cards show assignee, a red overdue date, priority flag, field rows and a subtask count.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            { t: 'row', gap: 1, align: 'center', children: [txt('Northwind Hiring / Q1 roles', 'sm'), { t: 'tabs', items: ['List', 'Board', 'Calendar'], active: 1 }, { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Group: Status' }, { t: 'button', variant: 'ghost', label: 'Customize' }] },
            {
              t: 'grid', cols: 4, gap: 1,
              subject: true,
              children: [
                {
                  t: 'stack', gap: 1, pad: 1, frame: 'panel', tone: 'muted', note: 'Tinted column',
                  children: [
                    mark('Column header', { t: 'badge', label: 'APPLIED', tone: 'muted' }, txt('6', 'xs', 'muted')),
                    taskCard('Sam Ortiz', 'Dec 12', true, 'Senior designer', '2–4 yrs', '⤷ 2 subtasks', true),
                    taskCard('Priya Shah', 'Dec 20', false, 'Product manager', '8+ yrs'),
                    mark('Add task', txt('+ Add task', 'sm', 'muted')),
                  ],
                },
                {
                  t: 'stack', gap: 1, pad: 1, frame: 'panel', tone: 'accent',
                  children: [
                    { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: 'SCREEN', tone: 'accent' }, txt('3', 'xs', 'muted')] },
                    taskCard('Tomas Reyes', 'Dec 16', true, 'Senior designer', '5–8 yrs', '⤷ 1 subtask'),
                    taskCard('Ana Silva', 'Dec 22', false, 'Backend engineer', '2–4 yrs'),
                    txt('+ Add task', 'sm', 'accent'),
                  ],
                },
                {
                  t: 'stack', gap: 1, pad: 1, frame: 'panel', tone: 'accent',
                  children: [
                    { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: 'INTERVIEW', tone: 'accent' }, txt('2', 'xs', 'muted')] },
                    taskCard('Maya Okafor', 'Dec 17', false, 'Senior designer', '5–8 yrs', '⤷ 3 subtasks'),
                    taskCard('Leo Brandt', 'Dec 19', false, 'Backend engineer', '2–4 yrs'),
                    txt('+ Add task', 'sm', 'accent'),
                  ],
                },
                {
                  t: 'stack', gap: 1, pad: 1, frame: 'panel', tone: 'muted',
                  children: [
                    { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: 'OFFER', tone: 'inverse' }, txt('1', 'xs', 'muted')] },
                    taskCard('Ines Varga', 'Dec 18', false, 'Product manager', '8+ yrs', '⤷ 1 subtask'),
                    txt('+ Add task', 'sm', 'muted'),
                  ],
                },
              ],
            },
          ],
        },
        anatomy: ['Tinted column', 'Column header', 'Task card', 'Card meta row', 'Subtask count', 'Add task'],
        do: [
          'Tint columns lightly in their status colour',
          'Keep assignee, date and priority on one meta row',
          'Show past-due dates in red on the card',
          'Ghost the Add task button in the column colour',
        ],
        dont: [
          'Saturate the column wash; cards must stay readable',
          'Show empty fields on every card by default',
          'List subtasks on the card; show a count',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/35342044832279-Customize-Board-view',
      },
      {
        id: 'asana-board',
        source: 'asana',
        variation: 'Simple status board',
        name: 'Board with sections',
        summary: 'Asana: each column is a project section; cards can show a cover image chosen by right-click, and field values edit right on the card.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            { t: 'row', gap: 2, align: 'center', children: [txt('Website relaunch', 'lg'), { t: 'tabs', items: ['Overview', 'List', 'Board', 'Timeline', 'Calendar'], active: 2 }] },
            mark('Board toolbar', { t: 'button', variant: 'primary', label: '+ Add task' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Filter' }, { t: 'button', variant: 'ghost', label: 'Sort' }, { t: 'button', variant: 'ghost', label: 'Group' }, { t: 'button', variant: 'ghost', label: 'Options' }),
            {
              t: 'row', gap: 1,
              subject: true,
              children: [
                {
                  t: 'stack', gap: 1, grow: true,
                  children: [
                    mark('Column header', txt('Design', 'sm'), txt('4', 'xs', 'muted')),
                    { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Card', children: [{ t: 'image', ratio: '16/9' }, { t: 'row', gap: 1, children: [{ t: 'checkbox' }, txt('Homepage hero concepts')] }, { t: 'chip', label: 'Priority: High' }, { t: 'row', justify: 'between', children: [{ t: 'avatar', size: 'sm' }, txt('Dec 19', 'xs', 'muted')] }] },
                    card('', 'Icon set for features', [txt('Jan 6', 'xs', 'muted')]),
                    mark('Add card', { t: 'button', variant: 'ghost', label: '+ Add task' }),
                  ],
                },
                { t: 'stack', gap: 1, grow: true, children: [{ t: 'row', gap: 1, children: [txt('Build', 'sm'), txt('3', 'xs', 'muted')] }, card('', 'CMS content model', [txt('Jan 9', 'xs', 'muted')]), card('', 'Pricing page components'), card('', 'Analytics events')] },
                { t: 'stack', gap: 1, grow: true, children: [{ t: 'row', gap: 1, children: [txt('QA', 'sm'), txt('2', 'xs', 'muted')] }, card('', 'Cross-browser pass', [txt('Jan 16', 'xs', 'muted')]), card('', 'Accessibility audit')] },
                { t: 'stack', gap: 1, w: '140px', children: [{ t: 'button', variant: 'ghost', label: '+ Add section' }] },
              ],
            },
          ],
        },
        anatomy: ['Board toolbar', 'Column header', 'Card', 'Add card'],
        do: [
          'Let sections double as columns and list headings',
          'Edit field values directly on the card',
          'Let people choose or remove a card cover',
        ],
        dont: [
          'Turn every pasted screenshot into a cover without an opt-out',
          'Hide how to add a new section',
          'Overload cards with every custom field',
        ],
        sourceUrl: 'https://help.asana.com/s/article/board-view',
      },
      {
        id: 'monday-kanban',
        source: 'monday',
        variation: 'Swimlane board',
        name: 'Kanban view',
        summary: 'monday.com: a Status column drives the columns, Card Columns pick card fields, Divide by adds lanes, and each column can take a limit.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            { t: 'row', gap: 2, align: 'center', children: [txt('Content pipeline', 'lg'), { t: 'tabs', items: ['Main table', 'Kanban'], active: 1 }] },
            mark('Board toolbar', { t: 'button', variant: 'primary', label: 'New item' }, { t: 'button', variant: 'ghost', label: 'Search' }, { t: 'button', variant: 'ghost', label: 'Person' }, { t: 'button', variant: 'ghost', label: 'Filter' }, { t: 'button', variant: 'ghost', label: 'Hide' }, { t: 'spacer', grow: true }, mark('Overview widget', { t: 'progress', value: 55 }), { t: 'button', variant: 'icon', label: '⚙' }),
            { t: 'row', pad: 1, frame: 'panel', note: 'Swimlane', children: [txt('Divided by group: Q1 campaigns · 14 items', 'xs')] },
            {
              t: 'grid', cols: 4, gap: 1,
              subject: true,
              children: [
                {
                  t: 'stack', gap: 1,
                  children: [mark('Column header', { t: 'badge', label: 'Working on it / 6', tone: 'accent' }), { t: 'row', note: 'WIP limit', children: [txt('Limit 6', 'xs', 'muted')] }, card('Owner · Due Jan 8 · Blog', 'Customer story: Lumen', [], 'Card'), card('Owner · Due Jan 9 · Email', 'January newsletter')],
                },
                { t: 'stack', gap: 1, children: [{ t: 'badge', label: 'Stuck / 2', tone: 'inverse' }, card('Owner · Due Jan 4 · Video', 'Product tour recut')] },
                { t: 'stack', gap: 1, children: [{ t: 'badge', label: 'Not started / 4' }, card('Owner · Due Jan 20 · Social', 'Launch teaser posts'), card('Owner · Due Jan 22 · Blog', 'SSO how-to')] },
                { t: 'stack', gap: 1, children: [{ t: 'badge', label: 'Done / 12' }, card('Owner · Dec 15 · Web', 'Pricing page refresh')] },
              ],
            },
          ],
        },
        anatomy: ['Board toolbar', 'Overview widget', 'Swimlane', 'Column header', 'WIP limit', 'Card'],
        do: [
          'Pick only the card fields people need at a glance',
          'Hide empty lanes once Divide by is set',
          'Open the full item pop-up from any card click',
        ],
        dont: [
          'Expect non-status columns to generate Kanban columns',
          'Show every board column on the card face',
          'Leave busy columns without a limit',
        ],
        sourceUrl: 'https://support.monday.com/hc/en-us/articles/360000661379-The-Kanban-View',
      },
      {
        id: 'atlassian-board-dnd',
        source: 'atlassian',
        variation: 'Simple status board',
        name: 'Accessible drag-and-drop board',
        summary: 'Atlassian Design: draggable cards also get a More menu with move options; moves are announced with old and new position, and focus returns.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          subject: true,
          children: [
            {
              t: 'grid', cols: 3, gap: 2,
              children: [
                {
                  t: 'stack', gap: 1,
                  children: [
                    mark('Column header', txt('To do', 'sm'), txt('3', 'xs', 'muted')),
                    {
                      t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Card',
                      children: [{ t: 'row', justify: 'between', children: [txt('Fix SSO timeout'), { t: 'button', variant: 'icon', label: '•••' }] }, { t: 'avatar', size: 'sm' }],
                    },
                    card('', 'Rotate API keys'),
                  ],
                },
                {
                  t: 'stack', gap: 1,
                  children: [{ t: 'row', gap: 1, children: [txt('In progress', 'sm'), txt('2', 'xs', 'muted')] }, { t: 'row', h: '4px', frame: 'panel', tone: 'accent', note: 'Drop indicator', children: [] }, card('', 'Billing alerts'), card('', 'Usage dashboard')],
                },
                { t: 'stack', gap: 1, children: [{ t: 'row', gap: 1, children: [txt('Done', 'sm'), txt('5', 'xs', 'muted')] }, card('', 'Status page'), card('', 'Audit log filters')] },
              ],
            },
            {
              t: 'row', pad: 1, frame: 'panel', note: 'Live announcement',
              children: [txt('Moved "Fix SSO timeout" from To do, position 1, to In progress, position 1.', 'xs', 'muted')],
            },
            {
              t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'anchored below the ••• button on Fix SSO timeout',
              children: [
                {
                  t: 'stack', gap: 0, frame: 'card', pad: 1, w: '220px', note: 'Move menu',
                  children: [txt('Move to top', 'xs'), txt('Move up', 'xs'), txt('Move down', 'xs'), txt('Move to column: In progress ›', 'xs')],
                },
              ],
            },
          ],
        },
        anatomy: ['Column header', 'Card', 'Move menu', 'Drop indicator', 'Live announcement'],
        do: [
          'Give every draggable card a More menu with moves',
          'Name the item and destination in control labels',
          'Return focus to the trigger after a move',
        ],
        dont: [
          'Rely on arrow-key dragging as the keyboard method',
          'Give one card both a More button and handle menu',
          'Label menu items just "Move"',
        ],
        sourceUrl: 'https://atlassian.design/components/pragmatic-drag-and-drop/accessibility-guidelines',
      },
    ],
  },

  /* =====================================================================
   * KANBAN CARD
   * ===================================================================== */
  {
    slug: 'kanban-card',
    name: 'Kanban card',
    category: 'data-display',
    level: 'component',
    domains: ['project-management', 'saas', 'crm', 'dev-tools'],
    composedOf: ['status-badge', 'avatar-group'],
    aliases: ['board card', 'task card', 'issue card', 'deal card', 'ticket card'],
    names: [
      { source: 'jira', name: 'Work item card', url: 'https://support.atlassian.com/jira-software-cloud/docs/customize-cards/' },
      { source: 'clickup', name: 'Task card', url: 'https://help.clickup.com/hc/en-us/articles/35342044832279-Customize-Board-view' },
    ],
    description: 'A compact card for one work item, showing just enough to triage.',
    beginner: {
      what: 'A small box standing for one task, showing its name, owner and due date. Click to open, drag to move.',
      analogy: 'Like a sticky note with initials in the corner.',
      parts: [
        { name: 'Card title', what: 'Task name, the biggest text on the card.' },
        { name: 'Item key', what: 'Short code like "PAY-981" naming the task.' },
        { name: 'Labels', what: 'Small coloured tags for type or area.' },
        { name: 'Assignee avatar', what: 'Tiny picture of the person doing it.' },
        { name: 'Due date', what: 'When it is due; often red when late.' },
        { name: 'Priority indicator', what: 'Icon or bars showing urgency.' },
        { name: 'Progress', what: 'Bar or count of finished sub-steps.' },
      ],
    },
    variations: [
      { name: 'Minimal card', what: 'Title, key and a few chosen properties only.', bestFor: 'Busy boards, many cards' },
      { name: 'Rich card', what: 'Adds dates, priority, estimates, progress and chosen custom fields.', bestFor: 'Triage from the board' },
      { name: 'Cover card', what: 'Shows an image preview at the top of the card.', bestFor: 'Design, content, marketing work' },
    ],
    useWhen: ['Recognise board items at a glance', 'Drag items between stages', 'Triage without opening each item'],
    avoidWhen: ['Items need long text to understand', 'Decisions need more than six fields', 'Items have no meaningful stage'],
    a11y: [
      "Make the title the card's one main link",
      'Pair due-date and priority colours with text',
      'Name avatars, like "Assigned to Priya Raman"',
      'Show a visible focus ring on draggable cards',
    ],
    uiSdk: ['avatar', 'tooltip', 'menu', 'progress', 'hover-card', 'checkbox'],
    related: ['kanban-board', 'status-badge', 'avatar-group', 'list-view'],
    rules: ['visual-hierarchy', 'progressive-disclosure', 'similarity', 'color-not-only', 'target-size', 'proximity'],
    variants: [
      {
        id: 'jira-card',
        source: 'jira',
        variation: 'Rich card',
        name: 'Board card',
        summary: 'Jira: the summary sits at the top, then work type, priority, estimate and assignee; up to three extra fields, days-in-column dots and a colour strip.',
        frame: 'component',
        layout: {
          t: 'row',
          gap: 0,
          frame: 'card',
          w: '300px',
          subject: true,
          children: [
            { t: 'stack', w: '4px', frame: 'panel', tone: 'accent', note: 'Card colour strip', children: [] },
            {
              t: 'stack', gap: 1, pad: 2, grow: true,
              children: [
                mark('Card title', txt('Retry failed webhook deliveries with backoff')),
                mark('Extra fields', { t: 'chip', label: 'Fix version: 3.4' }, { t: 'chip', label: 'Billing' }),
                {
                  t: 'row', gap: 1, align: 'center',
                  children: [{ t: 'icon', size: 'sm' }, mark('Item key', txt('PAY-981', 'xs', 'muted')), { t: 'spacer', grow: true }, mark('Days in column', txt('•••', 'xs', 'muted')), mark('Priority indicator', txt('⇈', 'sm', 'accent')), { t: 'badge', label: '5' }, mark('Assignee avatar', { t: 'avatar', size: 'sm' })],
                },
              ],
            },
          ],
        },
        anatomy: ['Card colour strip', 'Card title', 'Extra fields', 'Item key', 'Days in column', 'Priority indicator', 'Assignee avatar'],
        do: [
          'Keep the summary first on every card',
          'Limit extra fields to three per board',
          'Colour by type, priority, assignee or a query',
        ],
        dont: [
          'Let the colour strip be the only status signal',
          'Keep days-in-column on very large instances',
          'Add fields that repeat the column status',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-software-cloud/docs/customize-cards/',
      },
      {
        id: 'linear-card',
        source: 'linear',
        variation: 'Minimal card',
        name: 'Issue card',
        summary: 'Linear: cards show the ID, title and only the display properties chosen for the view; descriptions never appear, so Space peeks the issue.',
        frame: 'component',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          frame: 'card',
          w: '280px',
          subject: true,
          children: [
            { t: 'row', justify: 'between', align: 'center', children: [mark('Item key', txt('ENG-2143', 'xs', 'muted')), mark('Assignee avatar', { t: 'avatar', size: 'sm' })] },
            mark('Card title', txt('Retry webhook deliveries on 5xx')),
            mark('Labels', mark('Priority indicator', txt('▲▲', 'xs')), { t: 'chip', label: 'Bug' }, { t: 'chip', label: 'Payments' }, txt('3', 'xs', 'muted')),
          ],
        },
        anatomy: ['Item key', 'Assignee avatar', 'Card title', 'Priority indicator', 'Labels'],
        do: [
          'Let teams pick card properties per view',
          'Keep the ID and assignee on the top line',
          'Offer a peek preview instead of long text',
        ],
        dont: [
          'Show descriptions on board cards',
          'Cram every property; cards cannot fit them all',
          'Hide the properties the board is grouped by',
        ],
        sourceUrl: 'https://linear.app/docs/board-layout',
      },
      {
        id: 'asana-cover-card',
        source: 'asana',
        variation: 'Cover card',
        name: 'Card with cover image',
        summary: 'Asana: right-click a card to add a cover image or show none; a subtask count sits beside the name, and fields edit on the card.',
        frame: 'component',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 1,
          frame: 'card',
          w: '280px',
          subject: true,
          children: [
            mark('Cover image', { t: 'image', ratio: '16/9', w: '100%' }),
            mark('Card title', { t: 'checkbox' }, txt('Homepage hero concepts'), mark('Progress', txt('2 ↳', 'xs', 'muted'))),
            mark('Custom fields', { t: 'chip', label: 'Priority: High' }, { t: 'chip', label: 'Stage: Draft' }, { t: 'button', variant: 'icon', label: '✎' }),
            { t: 'row', justify: 'between', align: 'center', children: [mark('Assignee avatar', { t: 'avatar', size: 'sm' }), mark('Due date', txt('Dec 19', 'xs', 'accent'))] },
          ],
        },
        anatomy: ['Cover image', 'Card title', 'Custom fields', 'Assignee avatar', 'Due date', 'Progress'],
        do: [
          'Let people choose which image becomes the cover',
          'Offer a no-image option for clutter-free boards',
          'Edit field values directly on the card',
        ],
        dont: [
          'Auto-cover every pasted screenshot with no opt-out',
          'Use covers on dense engineering boards',
          'Hide the completion tick behind a menu',
        ],
        sourceUrl: 'https://help.asana.com/s/article/board-view',
      },
      {
        id: 'clickup-card',
        source: 'clickup',
        variation: 'Rich card',
        name: 'Task card',
        summary: 'ClickUp: Customize sets card size, cover (image or description) and stacked fields; cards can show location breadcrumbs and task property icons.',
        frame: 'component',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          frame: 'card',
          w: '300px',
          subject: true,
          children: [
            mark('Location breadcrumb', txt('Marketing / Q1 Launch / Assets', 'xs', 'muted')),
            mark('Card title', txt('Press kit refresh')),
            mark('Task properties', { t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }, txt('3/5 checklist', 'xs', 'muted')),
            { t: 'stack', gap: 0, note: 'Custom fields', children: [txt('Budget  $4,200', 'xs'), txt('Channel  Paid social', 'xs')] },
            mark('Progress', { t: 'progress', value: 60 }, txt('3/5', 'xs', 'muted')),
            {
              t: 'row', gap: 1, align: 'center', justify: 'between',
              children: [mark('Assignee avatar', { t: 'avatar', size: 'sm' }, { t: 'avatar', size: 'sm' }), mark('Due date', txt('Jan 12', 'xs')), mark('Priority indicator', { t: 'badge', label: '⚑ Urgent' }), mark('Labels', { t: 'chip', label: 'launch' })],
            },
          ],
        },
        anatomy: ['Location breadcrumb', 'Card title', 'Task properties', 'Custom fields', 'Progress', 'Assignee avatar', 'Due date', 'Priority indicator', 'Labels'],
        do: [
          'Pick card size to match how full columns get',
          'Stack fields on separate lines for scanning',
          'Show location breadcrumbs when tasks span many Lists',
        ],
        dont: [
          'Show empty custom fields by default',
          'Use description covers on dense boards',
          'Turn on every card option at once',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/35342044832279-Customize-Board-view',
      },
    ],
  },

  /* =====================================================================
   * CALENDAR VIEW
   * ===================================================================== */
  {
    slug: 'calendar-view',
    name: 'Calendar view',
    category: 'data-display',
    level: 'screen',
    domains: ['project-management', 'saas', 'enterprise', 'crm', 'consumer', 'erp'],
    composedOf: ['view-switcher', 'filters', 'popover-menu'],
    aliases: ['calendar', 'schedule view', 'month view', 'week view', 'planner', 'scheduler'],
    names: [
      { source: 'ant', name: 'Calendar', url: 'https://ant.design/components/calendar' },
      { source: 'fiori', name: 'Planning calendar', url: 'https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/planning-calendar/usage' },
    ],
    description: 'Items placed on days and times so people see what happens when.',
    beginner: {
      what: 'A calendar with tasks or meetings drawn on their days. You see busy and free days and drag items to reschedule.',
      analogy: 'Like a wall calendar with notes on the days.',
      parts: [
        { name: 'Date navigation', what: 'Arrows and a Today button to move in time.' },
        { name: 'View switcher', what: 'Buttons switching between Month, Week and Day layouts.' },
        { name: 'Day grid', what: 'Boxes or columns standing for each day.' },
        { name: 'Event block', what: 'Coloured bar or box for one item.' },
        { name: 'Today marker', what: 'Highlight on today or a current-time line.' },
        { name: 'Unscheduled tray', what: 'Side list of undated items to drag onto days.' },
      ],
    },
    variations: [
      { name: 'Month grid', what: 'Seven columns of day boxes with items as small bars.', bestFor: 'Deadlines and content calendars' },
      { name: 'Week time grid', what: 'Days as columns, hours as rows, blocks sized by duration.', bestFor: 'Meetings, shifts, time blocking' },
      { name: 'Resource planning calendar', what: 'People or resources as rows, time as columns, bookings inside.', bestFor: 'Staffing, rooms and equipment' },
    ],
    useWhen: ['Think about items mainly by date', 'Reschedule by dragging to save effort', 'Spot clashes and gaps across days'],
    avoidWhen: ['Most items have no date', 'Work spans long ranges with dependencies; use Gantt', 'People compare many fields'],
    a11y: [
      'Use a grid with arrow keys between days',
      'Label cells like "Tuesday 14 May, 3 items"',
      'Offer a date picker alternative to dragging',
      'Announce range changes like "Week of 12 May"',
    ],
    uiSdk: ['calendar', 'segmented-control', 'button', 'popover', 'date-picker', 'tooltip', 'scroll-area'],
    related: ['timeline-gantt', 'kanban-board', 'date-range-picker', 'list-view', 'view-switcher'],
    rules: ['jakobs-law', 'information-density', 'proximity', 'color-not-only', 'recognition-over-recall', 'tools-open-mid-use'],
    variants: [
      {
        id: 'ant-calendar',
        source: 'ant',
        variation: 'Month grid',
        name: 'Calendar (full screen)',
        summary: 'Ant Design: a full-screen month grid with year and month selects plus a Month/Year switch in the header; cell content can list notices.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          subject: true,
          children: [
            {
              t: 'row', justify: 'end', gap: 1, align: 'center',
              children: [mark('Date navigation', { t: 'input', placeholder: '2026', icon: 'chevron', w: '90px' }, { t: 'input', placeholder: 'Dec', icon: 'chevron', w: '80px' }), mark('View switcher', { t: 'chip', label: 'Month', active: true }, { t: 'chip', label: 'Year' })],
            },
            { t: 'grid', cols: 7, gap: 1, children: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => txt(d, 'xs', 'muted')) },
            {
              t: 'grid', cols: 7, gap: 1,
              children: [
                day('29'), day('30'), day('01', ['● Release 4.2']), day('02'), day('03', ['● Vendor call']), day('04'), day('05'),
                day('06'), day('07'), mark('Event block', day('08', ['● Audit prep', '● 1:1 Maya'])), day('09'), day('10', ['● Board deck']), day('11'), day('12'),
                day('13'), day('14'), day('15', ['● Sprint review']), day('16'), mark('Today marker', day('17', ['● Payroll run'], 'accent')), day('18', ['● Holiday party']), day('19'),
              ],
            },
          ],
        },
        anatomy: ['Date navigation', 'View switcher', 'Event block', 'Today marker'],
        do: [
          'Use the card mode when space is limited',
          'Render short notices in cells, not full details',
          'Switch to Year mode for month-level overviews',
        ],
        dont: [
          'Crowd cells with more than a few notices',
          'Rely on dot colour alone for notice type',
          'Use it for time-of-day scheduling',
        ],
        sourceUrl: 'https://ant.design/components/calendar',
      },
      {
        id: 'asana-calendar',
        source: 'asana',
        variation: 'Month grid',
        name: 'Project calendar',
        summary: "Asana: a project's Calendar tab places tasks on due dates; Color tasks by uses fields or sections, and clicking a date creates a task.",
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          subject: true,
          children: [
            { t: 'row', gap: 2, align: 'center', children: [txt('Website relaunch', 'lg'), { t: 'tabs', items: ['Overview', 'List', 'Board', 'Timeline', 'Calendar'], active: 4 }] },
            {
              t: 'row', justify: 'between', align: 'center',
              children: [
                mark('Date navigation', { t: 'button', variant: 'secondary', label: 'Today' }, { t: 'button', variant: 'icon', label: '‹' }, { t: 'button', variant: 'icon', label: '›' }, txt('January 2027', 'md')),
                mark('Color tasks by', { t: 'button', variant: 'ghost', label: 'Options · Color tasks by: Priority' }),
              ],
            },
            { t: 'grid', cols: 7, gap: 1, children: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => txt(d, 'xs', 'muted')) },
            {
              t: 'grid', cols: 7, gap: 1,
              children: [
                day('4'), mark('Event block', day('5', ['Icon set for features'])), day('6', ['CMS content model']), day('7'), day('8', ['Pricing page components', 'Analytics events']), day('9'), day('10'),
                day('11', ['Cross-browser pass']), day('12'), mark('Inline task creation', { t: 'stack', gap: 1, pad: 1, frame: 'card', tone: 'accent', children: [txt('13', 'xs', 'muted'), { t: 'input', placeholder: 'Write a task name' }] }), day('14', ['Accessibility audit']), day('15'), day('16'), day('17'),
                day('18', ['Launch rehearsal']), day('19'), day('20', ['◆ Go live']), day('21'), day('22', ['Retro']), day('23'), day('24'),
              ],
            },
          ],
        },
        anatomy: ['Date navigation', 'Color tasks by', 'Event block', 'Inline task creation'],
        do: [
          'Colour tasks by a field people actually filter by',
          'Create tasks by clicking a date',
          'Keep task names short enough to read in cells',
        ],
        dont: [
          'Use colour without naming the field behind it',
          'Lose undated tasks; point people to List view',
          'Mix colours across projects without shared meaning',
        ],
        sourceUrl: 'https://help.asana.com/s/article/calendar-view',
      },
      {
        id: 'clickup-calendar-week',
        source: 'clickup',
        variation: 'Week time grid',
        name: 'Calendar view',
        summary: 'ClickUp: Day, 4 days, Week or Month periods; drag tasks to new dates, and pull from the Unscheduled and overdue tasks panel on the right.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          subject: true,
          children: [
            {
              t: 'row', justify: 'between', align: 'center',
              children: [
                { t: 'row', gap: 1, align: 'center', children: [mark('View switcher', { t: 'button', variant: 'secondary', label: 'Week ▾' }), mark('Date navigation', { t: 'button', variant: 'icon', label: '‹' }, { t: 'button', variant: 'icon', label: '›' }, { t: 'button', variant: 'secondary', label: 'Today' }, txt('Dec 14 – 20, 2026', 'md'))] },
                { t: 'row', gap: 1, children: [{ t: 'button', variant: 'ghost', label: 'Me mode' }, { t: 'button', variant: 'ghost', label: 'Customize' }] },
              ],
            },
            { t: 'grid', cols: '56px repeat(5, 1fr)', gap: 1, children: [txt(''), txt('Mon 14', 'xs', 'muted'), txt('Tue 15', 'xs', 'muted'), txt('Wed 16', 'xs', 'muted'), mark('Today marker', txt('Thu 17', 'xs', 'accent')), txt('Fri 18', 'xs', 'muted')] },
            {
              t: 'grid', cols: '56px repeat(5, 1fr)', gap: 1, note: 'Day grid',
              children: [
                txt('9 am', 'xs', 'muted'), mark('Event block', { t: 'badge', label: 'Standup prep · 30m' }), txt(''), { t: 'badge', label: 'Vendor review' }, { t: 'badge', label: 'Press kit refresh', tone: 'accent' }, txt(''),
                txt('10 am', 'xs', 'muted'), txt(''), { t: 'badge', label: 'Landing page copy v2' }, txt(''), txt(''), { t: 'badge', label: '◆ Launch brief sign-off' },
                txt('11 am', 'xs', 'muted'), { t: 'badge', label: 'Paid social creatives' }, txt(''), txt(''), { t: 'badge', label: 'Webinar run of show' }, txt(''),
                txt('1 pm', 'xs', 'muted'), txt(''), txt(''), { t: 'badge', label: 'Partner emails' }, txt(''), txt(''),
                txt('2 pm', 'xs', 'muted'), txt(''), { t: 'badge', label: 'Brand video cutdowns' }, txt(''), txt(''), { t: 'badge', label: 'Pricing FAQ' },
              ],
            },
            {
              t: 'overlay', place: 'right', scrim: false, note: 'Unscheduled tray',
              children: [
                {
                  t: 'stack', gap: 1, pad: 2, frame: 'panel', w: '260px',
                  children: [txt('Unscheduled and overdue tasks', 'sm'), { t: 'tabs', items: ['Unscheduled 6', 'Overdue 2'], active: 0, style: 'pill' }, { t: 'list', rows: 4, leading: 'icon', lines: 1 }, txt('Drag a task onto the calendar to set its date', 'xs', 'muted')],
                },
              ],
            },
          ],
        },
        anatomy: ['Date navigation', 'View switcher', 'Today marker', 'Day grid', 'Event block', 'Unscheduled tray'],
        do: [
          'Size blocks by time estimate in day and week views',
          'Let people drag undated tasks onto the grid',
          'Mark milestones with a diamond icon',
        ],
        dont: [
          'Hide scheduled upcoming tasks from the side panel',
          'Create tasks on click without showing the chosen time',
          'Rely on status colour alone',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6310085740183-Intro-to-Calendar-view',
      },
      {
        id: 'clickup-calendar-month',
        source: 'clickup',
        variation: 'Month grid',
        name: 'Calendar month view',
        summary: 'ClickUp: a Sunday-first month grid rings today; Unscheduled and Overdue sit as vertical tabs on the edge, and a corner card promotes a new calendar.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            {
              t: 'row', gap: 1, align: 'center', note: 'Calendar toolbar',
              children: [{ t: 'button', variant: 'secondary', label: 'Today' }, { t: 'button', variant: 'ghost', label: 'Month ▾' }, { t: 'button', variant: 'icon', label: '‹' }, { t: 'button', variant: 'icon', label: '›' }, txt('December 2026', 'md'), { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Me mode' }, { t: 'button', variant: 'ghost', label: 'Customize' }],
            },
            {
              t: 'row', gap: 1,
              subject: true,
              children: [
                {
                  t: 'grid', cols: 7, gap: 1, grow: true, note: 'Month grid',
                  children: [
                    txt('Sun', 'xs', 'muted'), txt('Mon', 'xs', 'muted'), txt('Tue', 'xs', 'muted'), txt('Wed', 'xs', 'muted'), txt('Thu', 'xs', 'muted'), txt('Fri', 'xs', 'muted'), txt('Sat', 'xs', 'muted'),
                    day('6'), day('7', ['Screen: Ana Silva']), day('8'), day('9', ['Panel: Leo Brandt']), day('10'), day('11', ['Refs: Ines Varga']), day('12'),
                    day('13'), day('14', ['Screen: Sam Ortiz']), day('15', ['Portfolio: Tomas Reyes']), day('16'), day('17', ['Panel: Maya Okafor', 'Debrief'], 'accent', 'Today ring'), day('18', ['Offer call']), day('19'),
                    day('20'), day('21', ['Screen: Priya Shah']), day('22'), day('23', ['Panel: Jonas Weber']), day('24'), day('25'), day('26'),
                  ],
                },
                {
                  t: 'stack', gap: 1, pad: 1, w: '72px', frame: 'panel', note: 'Side tabs',
                  children: [txt('Unscheduled 0', 'xs', 'muted'), txt('Overdue 4', 'xs', 'accent')],
                },
              ],
            },
            {
              t: 'overlay', place: 'bottom-left', scrim: false, size: 'floating', note: 'Promo card',
              children: [
                {
                  t: 'stack', gap: 1, pad: 2, frame: 'card', w: '240px',
                  children: [txt('A new calendar view is here', 'sm'), txt('Plan meetings and tasks side by side.', 'xs', 'muted'), { t: 'row', gap: 1, children: [{ t: 'button', variant: 'ghost', label: "Don't show again" }, { t: 'button', variant: 'primary', label: 'Try now' }] }],
                },
              ],
            },
          ],
        },
        anatomy: ['Calendar toolbar', 'Month grid', 'Today ring', 'Side tabs', 'Promo card'],
        do: [
          'Ring today so it stands out in the month',
          'Keep undated and overdue work one click away',
          'Let people add a task from a hovered day',
          'Offer a way to dismiss promos for good',
        ],
        dont: [
          'Cram more than two or three items in a cell',
          'Hide overdue tasks just because they lack space',
          'Let a promo card cover today or the toolbar',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6310085740183-Intro-to-Calendar-view',
      },
      {
        id: 'fiori-planning-calendar',
        source: 'fiori',
        variation: 'Resource planning calendar',
        name: 'Planning calendar',
        summary: 'SAP Fiori: rows are people or resources with optional row headers; the toolbar holds actions and the view switch, and interval appointments sit atop rows.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          subject: true,
          children: [
            mark('Toolbar', txt('Field service team', 'md'), { t: 'spacer', grow: true }, { t: 'input', placeholder: 'Search', icon: 'search', w: '160px' }, { t: 'button', variant: 'secondary', label: 'Create' }, { t: 'button', variant: 'icon', label: 'Legend' }, mark('View switcher', { t: 'chip', label: 'Hours' }, { t: 'chip', label: 'Days', active: true }, { t: 'chip', label: '1 Week' }, { t: 'chip', label: '1 Month' })),
            mark('Date navigation', { t: 'button', variant: 'icon', label: '‹' }, { t: 'button', variant: 'ghost', label: 'Today' }, { t: 'button', variant: 'icon', label: '›' }, { t: 'button', variant: 'link', label: 'December 14 – 18, 2026' }),
            { t: 'grid', cols: '180px repeat(5, 1fr)', gap: 1, note: 'Day grid', children: [txt(''), txt('Mon 14', 'xs', 'muted'), txt('Tue 15', 'xs', 'muted'), txt('Wed 16', 'xs', 'muted'), txt('Thu 17', 'xs', 'muted'), txt('Fri 18', 'xs', 'muted')] },
            {
              t: 'grid', cols: '180px repeat(5, 1fr)', gap: 1,
              children: [
                mark('Row header', { t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [txt('Lena Fischer'), txt('Technician', 'xs', 'muted')] }),
                mark('Event block', { t: 'badge', label: 'Install · Plant 2' }), txt(''), { t: 'badge', label: 'Inspection' }, txt(''), { t: 'badge', label: 'Repair · Line 4' },
                { t: 'row', gap: 1, children: [{ t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [txt('Marco Silva'), txt('Technician', 'xs', 'muted')] }] },
                mark('Interval appointment', { t: 'badge', label: 'Training · Mon–Wed', tone: 'accent' }), txt(''), txt(''), { t: 'badge', label: 'Inspection' }, txt(''),
                { t: 'row', gap: 1, children: [{ t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [txt('Aisha Bello'), txt('Supervisor', 'xs', 'muted')] }] },
                { t: 'badge', label: 'Site audit' }, { t: 'badge', label: 'Site audit' }, txt(''), txt(''), { t: 'badge', label: 'Vacation', tone: 'muted' },
                { t: 'row', gap: 1, children: [{ t: 'avatar', size: 'sm' }, { t: 'stack', gap: 0, children: [txt('Tomas Novak'), txt('Technician', 'xs', 'muted')] }] },
                txt(''), { t: 'badge', label: 'Repair · Line 1' }, { t: 'badge', label: 'Install · Plant 3' }, txt(''), txt(''),
              ],
            },
          ],
        },
        anatomy: ['Toolbar', 'Date navigation', 'View switcher', 'Day grid', 'Row header', 'Event block', 'Interval appointment'],
        do: [
          'Keep under about 100 rows; switch to Gantt beyond',
          'Show row headers with name and role',
          'Let users create appointments from the toolbar',
        ],
        dont: [
          'Use it when relationships or milestones matter',
          'Drop row headers when rows need identifying',
          'Rely on colour alone for appointment type',
        ],
        sourceUrl: 'https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/planning-calendar/usage',
      },
    ],
  },

  /* =====================================================================
   * TIMELINE / GANTT (deep)
   * ===================================================================== */
  {
    slug: 'timeline-gantt',
    name: 'Timeline / Gantt',
    category: 'data-display',
    level: 'screen',
    domains: ['project-management', 'enterprise', 'erp', 'saas', 'dev-tools'],
    composedOf: ['view-switcher', 'filters', 'drawer'],
    aliases: ['gantt chart', 'roadmap', 'timeline view', 'project schedule', 'swimlane timeline'],
    names: [
      { source: 'fiori', name: 'Gantt chart', url: 'https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/gantt-chart/usage' },
      { source: 'monday', name: 'Gantt chart view', url: 'https://support.monday.com/hc/en-us/articles/360015643840-The-Gantt-Chart-View-and-Widget' },
      { source: 'clickup', name: 'Gantt chart', url: 'https://help.clickup.com/hc/en-us/articles/40982447293207-How-to-use-Gantt-charts-for-project-planning' },
      { source: 'jira', name: 'Timeline', url: 'https://support.atlassian.com/jira-software-cloud/docs/what-is-the-timeline-and-how-do-i-use-it' },
      { source: 'linear', name: 'Timeline', url: 'https://linear.app/docs/timeline' },
      { source: 'asana', name: 'Timeline', url: 'https://help.asana.com/s/article/timeline' },
    ],
    description: 'Bars on a time axis showing when work starts, ends and depends.',
    beginner: {
      what: 'Time runs left to right and each task is a bar. Lines link dependent tasks; diamonds mark key dates.',
      analogy: 'Like a train plan where each leg waits for the last.',
      parts: [
        { name: 'Task list', what: 'Left column naming tasks, indented for sub-tasks.' },
        { name: 'Time scale', what: 'Header of days, weeks, months or quarters.' },
        { name: 'Task bar', what: "Bar whose ends are a task's start and end." },
        { name: 'Dependency line', what: 'Arrow meaning one task must finish first.' },
        { name: 'Milestone', what: 'Diamond marking a key date with no length.' },
        { name: 'Today line', what: 'Vertical line marking today.' },
        { name: 'Zoom control', what: 'Buttons switching between days, weeks, months or quarters.' },
      ],
    },
    variations: [
      { name: 'Roadmap timeline', what: 'High-level bars for epics or projects over months and quarters.', bestFor: 'Roadmaps and stakeholder views' },
      { name: 'Full Gantt chart', what: 'Task grid plus bars, dependencies, milestones, critical path and baselines.', bestFor: 'Delivery plans, PMO, ERP scheduling' },
      { name: 'Grouped swimlane timeline', what: 'Bars grouped by section, team or owner to spot overlaps.', bestFor: 'Cross-team planning' },
    ],
    useWhen: [
      'Show order and overlap of work over time',
      'Reveal knock-on effects when dependent tasks slip',
      'Compare a dated plan with actuals',
    ],
    avoidWhen: ['Work is undated or changes daily', 'Most viewers are on phones', 'Hundreds of tiny tasks lack hierarchy'],
    a11y: [
      'Pair the chart with a task grid holding the same data',
      'Label bars with name, dates, progress and dependencies',
      'Offer date fields as an alternative to dragging',
      'Announce cascaded moves like "4 tasks moved 2 days"',
    ],
    uiSdk: ['segmented-control', 'tree', 'scroll-area', 'resizable', 'tooltip', 'popover', 'date-picker', 'menu'],
    related: ['calendar-view', 'kanban-board', 'data-table', 'dashboard', 'view-switcher'],
    rules: ['information-density', 'progressive-disclosure', 'feedback-and-system-status', 'undo-over-confirm', 'color-not-only', 'keyboard-first'],
    variants: [
      {
        id: 'clickup-gantt-split', idAliases: ['clickup-gantt'],
        source: 'clickup',
        variation: 'Full Gantt chart',
        name: 'Gantt split view',
        summary: 'ClickUp: a task tree sits beside a day scale with grey weekends and a red today line; connectors link tasks and reveal the critical path.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            {
              t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', note: 'Gantt toolbar',
              children: [{ t: 'button', variant: 'secondary', label: 'Today' }, { t: 'button', variant: 'ghost', label: 'Week ▾' }, { t: 'button', variant: 'ghost', label: 'Auto fit' }, { t: 'button', variant: 'ghost', label: 'Export' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Customize' }],
            },
            {
              t: 'row', gap: 0,
              subject: true,
              children: [
                {
                  t: 'stack', gap: 1, w: '30%', frame: 'panel', pad: 1, note: 'Task tree',
                  children: [
                    txt('Name', 'xs', 'muted'),
                    txt('▾ Senior designer hire', 'sm'),
                    { t: 'row', gap: 1, align: 'center', children: [txt('   ●', 'xs', 'muted'), txt('Source applicants', 'xs')] },
                    { t: 'row', gap: 1, align: 'center', children: [txt('   ●', 'xs', 'accent'), txt('Phone screens', 'xs')] },
                    { t: 'row', gap: 1, align: 'center', children: [txt('   ●', 'xs', 'accent'), txt('Portfolio reviews', 'xs')] },
                    { t: 'row', gap: 1, align: 'center', children: [txt('   ○', 'xs', 'muted'), txt('Panel interviews', 'xs')] },
                    { t: 'row', gap: 1, align: 'center', children: [txt('   ◆', 'xs', 'muted'), txt('Offer sent', 'xs')] },
                    txt('   + Add task', 'xs', 'muted'),
                  ],
                },
                {
                  t: 'stack', gap: 1, grow: true, pad: 1,
                  children: [
                    {
                      t: 'stack', gap: 0, note: 'Time scale',
                      children: [
                        txt('W51 · Dec 14 – 20', 'xs', 'muted'),
                        { t: 'grid', cols: 7, gap: 0, children: [
                          txt('Mon 14', 'xs', 'muted'), txt('Tue 15', 'xs', 'muted'), txt('Wed 16', 'xs', 'muted'),
                          { t: 'row', children: [{ t: 'badge', label: 'Thu 17', tone: 'accent' }] },
                          txt('Fri 18', 'xs', 'muted'),
                          { t: 'row', frame: 'panel', tone: 'muted', note: 'Weekend shading', children: [txt('Sat 19', 'xs', 'muted')] },
                          { t: 'row', frame: 'panel', tone: 'muted', children: [txt('Sun 20', 'xs', 'muted')] },
                        ] },
                      ],
                    },
                    bar('0%', '70%', 'Senior designer hire', 'muted'),
                    bar('0%', '28%', 'Source applicants', 'muted'),
                    bar('14%', '30%', 'Phone screens', 'accent'),
                    bar('28%', '30%', 'Portfolio reviews', 'accent'),
                    { t: 'row', note: 'Today line', children: [gap('46%'), { t: 'badge', label: '| 17', tone: 'accent' }] },
                    bar('58%', '28%', 'Panel interviews', 'muted'),
                    milestone('86%', 'Offer sent'),
                  ],
                },
                {
                  t: 'stack', gap: 1, pad: 1, note: 'Zoom control',
                  children: [{ t: 'button', variant: 'icon', label: '+' }, { t: 'button', variant: 'icon', label: '−' }],
                },
              ],
            },
          ],
        },
        anatomy: ['Task tree', 'Time scale', 'Today line', 'Weekend shading', 'Zoom control', 'Gantt toolbar'],
        do: ['Grey out non-working days in the week scale', 'Mark today with a line and a date bubble', 'Set dependencies first, then turn on critical path', 'Offer Auto fit to frame every bar at once'],
        dont: ['Hide the tree; names belong beside their bars', 'Expect tasks lacking start and due dates to draw bars', 'Zoom with tiny targets only; support Cmd plus scroll'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6310249474967-Create-and-share-a-Gantt-view',
      },
      {
        id: 'asana-timeline', example: null,
        source: 'asana',
        variation: 'Grouped swimlane timeline',
        name: 'Timeline',
        summary: "Asana: list sections become timeline groups, a bar's end connector creates dependencies, and undated tasks wait in an Unscheduled panel on the right.",
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          subject: true,
          children: [
            { t: 'row', gap: 2, align: 'center', children: [txt('Website relaunch', 'lg'), { t: 'tabs', items: ['Overview', 'List', 'Board', 'Timeline', 'Calendar'], active: 3 }] },
            { t: 'row', gap: 1, children: [{ t: 'button', variant: 'primary', label: '+ Add task' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Unscheduled' }] },
            { t: 'grid', cols: 4, note: 'Time scale', children: [txt('Week 1', 'xs', 'muted'), txt('Week 2', 'xs', 'muted'), txt('Week 3', 'xs', 'muted'), txt('Week 4', 'xs', 'muted')] },
            {
              t: 'stack', gap: 1, frame: 'panel', pad: 1, note: 'Section lane',
              children: [txt('Design', 'xs'), bar('0%', '30%', 'Homepage hero concepts', 'accent', 'Task bar'), mark('Dependency line', gap('30%'), txt('→', 'xs', 'muted')), bar('32%', '24%', 'Icon set for features')],
            },
            { t: 'stack', gap: 1, frame: 'panel', pad: 1, children: [txt('Build', 'xs'), bar('34%', '30%', 'CMS content model'), bar('50%', '28%', 'Pricing page components')] },
            { t: 'stack', gap: 1, frame: 'panel', pad: 1, children: [txt('QA', 'xs'), bar('70%', '20%', 'Cross-browser pass'), milestone('92%', 'Go live')] },
            {
              t: 'overlay', place: 'right', scrim: false, note: 'Unscheduled panel',
              children: [{ t: 'stack', gap: 1, pad: 2, frame: 'panel', w: '220px', children: [txt('Unscheduled', 'sm'), txt('Analytics events', 'xs'), txt('Accessibility audit', 'xs'), txt('Launch email', 'xs'), txt('Drag onto the timeline to schedule', 'xs', 'muted')] }],
            },
          ],
        },
        anatomy: ['Time scale', 'Section lane', 'Task bar', 'Dependency line', 'Unscheduled panel'],
        do: [
          'Group bars by the same sections as the list',
          'Show dependency conflicts right on the timeline',
          'Let people drag unscheduled tasks onto dates',
        ],
        dont: [
          'Drop undated tasks silently from the plan',
          'Let completed tasks bloat section height',
          'Assume subtasks inherit links; give them their own',
        ],
        sourceUrl: 'https://help.asana.com/s/article/timeline',
      },
      {
        id: 'monday-gantt',
        source: 'monday',
        variation: 'Full Gantt chart',
        name: 'Gantt with baseline',
        summary: 'monday.com: a baseline snapshot freezes bars in grey; on-track items show green, delayed ones and their dependents red, with a blue today line.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            { t: 'row', gap: 1, align: 'center', children: [txt('Office move', 'lg'), { t: 'spacer', grow: true }, { t: 'button', variant: 'secondary', label: 'Baseline' }, mark('Zoom control', { t: 'button', variant: 'ghost', label: 'Auto Fit' }, { t: 'button', variant: 'icon', label: '−' }, { t: 'button', variant: 'icon', label: '+' }, { t: 'button', variant: 'secondary', label: 'Weeks ▾' })] },
            {
              t: 'row', gap: 1,
              subject: true,
              children: [
                {
                  t: 'stack', gap: 1, w: '24%', frame: 'panel', pad: 1, note: 'Task list',
                  children: [txt('▾ Planning', 'xs'), txt('    Floor plan', 'xs'), txt('    Vendor quotes', 'xs'), txt('▾ Execution', 'xs'), txt('    Network install', 'xs'), txt('    Furniture delivery', 'xs')],
                },
                {
                  t: 'stack', gap: 1, grow: true,
                  children: [
                    { t: 'grid', cols: 4, note: 'Time scale', children: [txt('W49', 'xs', 'muted'), txt('W50', 'xs', 'muted'), txt('W51', 'xs', 'muted'), txt('W52', 'xs', 'muted')] },
                    bar('0%', '42%', 'Planning · 12 days', 'muted', 'Group summary'),
                    bar('0%', '20%', 'Floor plan', 'accent', 'Task bar'),
                    bar('0%', '20%', 'baseline', 'muted', 'Baseline bar'),
                    bar('18%', '28%', 'Vendor quotes · delayed', 'inverse'),
                    bar('14%', '24%', 'baseline', 'muted'),
                    { t: 'row', note: 'Today line', children: [gap('40%'), { t: 'badge', label: '| Today', tone: 'accent' }] },
                    bar('48%', '26%', 'Network install · delayed', 'inverse'),
                    bar('70%', '20%', 'Furniture delivery', 'accent'),
                  ],
                },
              ],
            },
          ],
        },
        anatomy: ['Zoom control', 'Task list', 'Time scale', 'Group summary', 'Task bar', 'Baseline bar', 'Today line'],
        do: [
          'Snapshot a baseline once the plan is agreed',
          'Turn on the colour legend when colouring bars',
          'Shift dependents together when one item slips',
        ],
        dont: [
          'Draw baseline and live bars in identical styles',
          'Export more than 640 items or ten years',
          'Rely on red and green alone; label slips',
        ],
        sourceUrl: 'https://support.monday.com/hc/en-us/articles/360015643840-The-Gantt-Chart-View-and-Widget',
      },
      {
        id: 'jira-timeline',
        source: 'jira',
        variation: 'Roadmap timeline',
        name: 'Timeline',
        summary: 'Jira: parents in the Work list roll up child dates and progress; bars colour by status, Today sits top right, Weeks/Months/Quarters bottom right.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            { t: 'row', gap: 1, align: 'center', children: [txt('Timeline', 'lg'), { t: 'input', placeholder: 'Search timeline', icon: 'search', w: '180px' }, { t: 'button', variant: 'ghost', label: 'Filter' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'secondary', label: 'Today' }, { t: 'button', variant: 'ghost', label: 'View settings' }] },
            {
              t: 'row', gap: 1,
              subject: true,
              children: [
                {
                  t: 'stack', gap: 1, w: '30%', frame: 'panel', pad: 1, note: 'Task list',
                  children: [{ t: 'row', justify: 'between', children: [txt('Work', 'xs', 'muted'), txt('Columns', 'xs', 'muted')] }, txt('▾ PAY-120 Checkout redesign'), txt('    PAY-981 Webhook retries', 'xs'), txt('    PAY-977 3DS fallback', 'xs'), txt('▸ PAY-140 Payouts v2'), txt('▸ PAY-151 Tax engine', 'sm', 'muted')],
                },
                {
                  t: 'stack', gap: 1, grow: true,
                  children: [
                    { t: 'grid', cols: 3, note: 'Time scale', children: [txt('JAN', 'xs', 'muted'), txt('FEB', 'xs', 'muted'), txt('MAR', 'xs', 'muted')] },
                    { t: 'stack', gap: 0, children: [bar('4%', '50%', 'Checkout redesign', 'accent', 'Task bar'), mark('Progress bar', gap('4%'), { t: 'progress', value: 45 })] },
                    bar('6%', '18%', 'In progress', 'accent'),
                    mark('Dependency line', gap('24%'), txt('↘', 'xs', 'muted')),
                    bar('26%', '20%', 'To do', 'muted'),
                    { t: 'row', note: 'Today line', children: [gap('30%'), { t: 'badge', label: '| Today', tone: 'accent' }] },
                    bar('40%', '45%', 'Payouts v2', 'muted'),
                    bar('60%', '35%', 'Tax engine', 'muted'),
                  ],
                },
              ],
            },
            mark('Zoom control', { t: 'spacer', grow: true }, { t: 'chip', label: 'Weeks' }, { t: 'chip', label: 'Months', active: true }, { t: 'chip', label: 'Quarters' }),
          ],
        },
        anatomy: ['Task list', 'Time scale', 'Task bar', 'Progress bar', 'Dependency line', 'Today line', 'Zoom control'],
        do: [
          'Roll parent dates up from child items',
          'Add status and assignee columns beside the Work list',
          'Show a progress bar built from child statuses',
        ],
        dont: [
          'Set parent dates by hand when children drive them',
          'Remove the Today jump; people scroll far',
          'Colour bars by status without a legend',
        ],
        sourceUrl: 'https://support.atlassian.com/jira-software-cloud/docs/what-is-the-timeline-and-how-do-i-use-it',
      },
      {
        id: 'fiori-gantt',
        source: 'fiori',
        variation: 'Full Gantt chart',
        name: 'Gantt chart',
        summary: 'SAP Fiori: a global toolbar with Legend, Settings and a zoom slider spans a tree table and chart whose rows share height, selection and scrolling.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          children: [
            {
              t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', note: 'Global toolbar',
              children: [txt('Maintenance plan · Plant 2', 'md'), { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Legend' }, { t: 'button', variant: 'icon', label: 'Settings' }, mark('Zoom control', { t: 'button', variant: 'icon', label: '−' }, { t: 'progress', value: 50 }, { t: 'button', variant: 'icon', label: '+' })],
            },
            {
              t: 'row', gap: 0,
              subject: true,
              children: [
                {
                  t: 'stack', gap: 0, w: '40%', note: 'Task list',
                  children: [
                    cells('50px 1.6fr 1fr 1fr', [txt('ID', 'xs'), txt('Name', 'xs'), txt('Start', 'xs'), txt('End', 'xs')], undefined, 'muted'),
                    cells('50px 1.6fr 1fr 1fr', [txt('100'), txt('▾ Line 4 overhaul'), txt('Oct 6'), txt('Dec 19')]),
                    cells('50px 1.6fr 1fr 1fr', [txt('110'), txt('    Disassembly'), txt('Oct 6'), txt('Oct 24')]),
                    cells('50px 1.6fr 1fr 1fr', [txt('120'), txt('    Parts delivery'), txt('Oct 20'), txt('Nov 7')]),
                    cells('50px 1.6fr 1fr 1fr', [txt('130'), txt('    Reassembly'), txt('Nov 10'), txt('Dec 12')]),
                    cells('50px 1.6fr 1fr 1fr', [txt('140'), txt('    Acceptance'), txt('Dec 19'), txt('Dec 19')]),
                  ],
                },
                { t: 'stack', w: '6px', frame: 'panel', note: 'Splitter', children: [] },
                {
                  t: 'stack', gap: 1, grow: true, pad: 1,
                  children: [
                    { t: 'stack', gap: 0, note: 'Time scale', children: [txt('Q4 2026', 'xs', 'muted'), { t: 'grid', cols: 3, children: [txt('Oct', 'xs', 'muted'), txt('Nov', 'xs', 'muted'), txt('Dec', 'xs', 'muted')] }] },
                    bar('0%', '90%', 'Line 4 overhaul · 55%', 'muted'),
                    bar('0%', '22%', 'Disassembly', 'accent', 'Task bar'),
                    mark('Dependency line', gap('22%'), txt('→ finish-to-start', 'xs', 'muted')),
                    bar('16%', '22%', 'Parts delivery', 'accent'),
                    bar('42%', '38%', 'Reassembly', 'accent'),
                    milestone('88%', 'Acceptance', 'Milestone'),
                    mark('Utilization chart', { t: 'progress', value: 82 }, txt('Crew load 82%', 'xs', 'muted')),
                  ],
                },
              ],
            },
          ],
        },
        anatomy: ['Global toolbar', 'Zoom control', 'Task list', 'Splitter', 'Time scale', 'Task bar', 'Dependency line', 'Milestone', 'Utilization chart'],
        do: [
          'Keep table and chart rows in exact sync',
          'Show completion as a darker overlay inside the bar',
          'Give the time axis two levels, like quarter and month',
        ],
        dont: [
          'Stack two bars in one row',
          'Use dotted or dashed relationship lines',
          'Put essential details only in tooltips',
        ],
        sourceUrl: 'https://www.sap.com/design-system/fiori-design-web/v1-136/ui-elements/gantt-chart/usage',
      },
      {
        id: 'linear-timeline',
        source: 'linear',
        variation: 'Roadmap timeline',
        name: 'Projects timeline',
        summary: 'Linear: Display > Timeline lays out projects only, grouped by initiative, showing milestones, dependencies and health, with optional team cycle overlays.',
        frame: 'desktop',
        layout: {
          t: 'stack',
          gap: 1,
          pad: 2,
          subject: true,
          children: [
            { t: 'row', gap: 1, align: 'center', children: [txt('Projects', 'lg'), { t: 'spacer', grow: true }, mark('Zoom control', { t: 'chip', label: 'Weeks' }, { t: 'chip', label: 'Months', active: true }, { t: 'chip', label: 'Quarters' }), { t: 'button', variant: 'ghost', label: 'Display' }] },
            { t: 'grid', cols: 3, note: 'Time scale', children: [txt('January', 'xs', 'muted'), txt('February', 'xs', 'muted'), txt('March', 'xs', 'muted')] },
            mark('Cycle overlay', { t: 'row', w: '33%', frame: 'panel', pad: 1, children: [txt('Cycle 42', 'xs', 'muted')] }, { t: 'row', w: '33%', frame: 'panel', pad: 1, children: [txt('Cycle 43', 'xs', 'muted')] }),
            {
              t: 'stack', gap: 1, frame: 'panel', pad: 1, note: 'Initiative group',
              children: [
                txt('Initiative · Self-serve billing', 'xs'),
                { t: 'row', gap: 1, align: 'center', children: [txt('Usage-based pricing', 'xs'), { t: 'badge', label: 'On track' }] },
                bar('4%', '56%', 'Usage-based pricing · 62%', 'accent', 'Task bar'),
                milestone('30%', 'Beta', 'Milestone'),
                { t: 'row', gap: 1, align: 'center', children: [txt('Invoice redesign', 'xs'), { t: 'badge', label: 'At risk', tone: 'inverse' }] },
                bar('40%', '45%', 'Invoice redesign · 20%', 'muted'),
              ],
            },
            {
              t: 'stack', gap: 1, frame: 'panel', pad: 1,
              children: [txt('Initiative · Enterprise readiness', 'xs'), bar('10%', '60%', 'SCIM provisioning · 40%', 'accent'), milestone('68%', 'GA')],
            },
          ],
        },
        anatomy: ['Zoom control', 'Time scale', 'Cycle overlay', 'Initiative group', 'Task bar', 'Milestone'],
        do: [
          'Keep the timeline at project level, not issues',
          'Overlay team cycles to line projects up with sprints',
          'Group projects by initiative for leadership reviews',
        ],
        dont: [
          'Mix individual issues into a project roadmap',
          'Hide project health; show it beside the bar',
          'Skip dependencies between projects that block each other',
        ],
        sourceUrl: 'https://linear.app/docs/timeline',
      },
    ],
  },
]
