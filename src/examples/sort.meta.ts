import { defineExamples } from './types'

export default defineExamples({
  slug: 'sort',
  load: () => import('./sort'),
  examples: [
    { id: 'sort-menu', component: 'SortMenu', title: 'Sort menu', caption: 'A Sort button opens fields and plain-word directions, plus a "folders on top" secondary sort, over a grid of files.', uiSdk: ['menu', 'avatar'], frame: 'desktop' },
    { id: 'column-header-sort', component: 'ColumnHeaderSort', title: 'Column header sort', caption: 'Click a header to order invoices by it and again to reverse; aria-sort tells screen readers the order.', uiSdk: ['button', 'badge'], frame: 'desktop' },
    { id: 'multi-level-sort', component: 'MultiLevelSort', title: 'Multi-level sort', caption: 'Stacked rules (stage, then value) applied in priority order; add, remove, reorder and flip each rule.', uiSdk: ['collapsible', 'select', 'segmented-control', 'menu'], frame: 'desktop' },
    { id: 'polaris-sort-popover', component: 'ShopifyAdminSortPopover', title: 'Sort popover', caption: 'Pattern as seen in the Shopify admin: an icon button opens sort keys with worded directions; the page resets to 1 when the order changes.', uiSdk: ['popover', 'radio', 'segmented-control', 'pagination', 'tooltip'], frame: 'desktop' },
    { id: 'carbon-header-sort', component: 'CarbonHeaderSort', title: 'Sortable headers', caption: 'Pattern as seen in Carbon: headers cycle ascending, descending and unsorted; idle arrows appear on hover and focus.', uiSdk: ['button', 'input'], frame: 'desktop' },
    { id: 'ant-table-sorter', component: 'AntTableSorter', title: 'Sorter with tooltip', caption: 'Pattern as seen in Ant Design: stacked carets, a tooltip naming the next step, and multi-sort by fixed column priority.', uiSdk: ['button', 'tooltip'], frame: 'desktop' },
    { id: 'airtable-multi-sort', component: 'AirtableMultiSort', title: 'Stacked sort rules', caption: 'Pattern as seen in Airtable: a Sort popover of field rules with drag handles, type-aware orders and "Copy from a view".', uiSdk: ['popover', 'select', 'segmented-control', 'menu', 'tooltip'], frame: 'desktop' },
    { id: 'linear-display-ordering', component: 'LinearDisplayOrdering', title: 'Display options ordering', caption: 'Pattern as seen in Linear: Display options set grouping, ordering and a reverse toggle, kept personal until set as default.', uiSdk: ['popover', 'select', 'toggle', 'tooltip'], frame: 'desktop' },
  ],
})
