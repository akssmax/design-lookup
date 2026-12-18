import { defineExamples } from './types'

const SELECT = ['Default', 'Selected', 'Loading', 'Empty']

export default defineExamples({
  slug: 'data-table',
  load: () => import('./data-table'),
  examples: [
    // Variations: neutral skin
    { id: 'paginated-index-table', component: 'PaginatedIndexTable', title: 'Paginated index table', caption: 'Search, a Status and Plan filter menu with removable chips, sortable headers, bulk actions, rows per page; rows stack on phones.', uiSdk: ['checkbox', 'menu', 'pagination', 'select', 'toolbar', 'input'], frame: 'desktop', states: SELECT },
    { id: 'dense-data-grid', component: 'DenseDataGrid', title: 'Dense data grid', caption: 'Filter menus in headers, a column chooser and density switch; SKU and product frozen, columns resize, reorder points edit in place.', uiSdk: ['checkbox', 'menu', 'pagination', 'select', 'input', 'toolbar'], frame: 'desktop', states: ['Default', 'Editing', 'Selected'] },
    { id: 'spreadsheet-style-grid', component: 'SpreadsheetStyleGrid', title: 'Spreadsheet-style grid', caption: 'A view bar with Hide fields, Filter, Sort and Group over a keyboard grid: arrows between cells, Enter to edit, folding groups, a sum row.', uiSdk: ['input', 'menu', 'toolbar'], frame: 'desktop' },
    // Variants: system skins
    { id: 'carbon-data-table', component: 'CarbonDataTable', title: 'Data table with toolbar', caption: 'Pattern as seen in Carbon: expandable search, a filter panel, settings and the primary button; a blue batch bar on selection; expandable rows; a page picker.', uiSdk: ['checkbox', 'toolbar', 'pagination', 'select', 'input'], frame: 'desktop', states: ['Default', 'Selected', 'Expanded', 'Loading', 'Empty'] },
    { id: 'polaris-table', component: 'ShopifyAdminTable', title: 'Table with filters slot', caption: 'Pattern as seen in the Shopify admin: saved-view tabs, search with filter pills and Save as, a sort menu, bulk actions and previous and next.', uiSdk: ['tabs', 'menu', 'popover', 'checkbox', 'pagination', 'input'], frame: 'desktop', states: ['Default', 'Selected', 'Loading'] },
    { id: 'ant-fixed-columns', component: 'AntFixedColumns', title: 'Table with fixed columns', caption: 'Pattern as seen in Ant Design: key columns fixed at both ends with scroll shadows, sorter carets, and funnel filters with Reset and OK.', uiSdk: ['checkbox', 'menu', 'pagination', 'select'], frame: 'desktop', states: ['Default', 'Selected'] },
    { id: 'salesforce-list-view', component: 'SalesforceListView', title: 'List view with inline edit', caption: 'Pattern as seen in Salesforce: list view picker and controls, a Filters panel, charts, inline edit with a Save bar.', uiSdk: ['menu', 'checkbox', 'input', 'toolbar', 'popover', 'radio', 'select', 'dialog', 'switch'], frame: 'desktop', states: ['Default', 'Editing'] },
    { id: 'airtable-grid', component: 'AirtableGrid', title: 'Grid view', caption: 'Pattern as seen in Airtable: hide, filter, group, sort, color and row height; add fields and records.', uiSdk: ['toolbar', 'menu', 'input', 'popover', 'select', 'switch'], frame: 'desktop' },
    { id: 'stripe-invoices', component: 'StripeInvoices', title: 'Invoices list', caption: 'Pattern as seen in Stripe: status tabs with counts, filter chips with Apply, Edit columns, CSV Export, bulk actions.', uiSdk: ['tabs', 'menu', 'checkbox', 'pagination', 'popover', 'select', 'dialog'], frame: 'desktop', states: ['Default', 'Selected', 'Empty'] },
  ],
})
