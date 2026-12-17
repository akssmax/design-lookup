import { defineExamples } from './types'

const SELECT = ['Default', 'Selected', 'Loading', 'Empty']

export default defineExamples({
  slug: 'data-table',
  load: () => import('./data-table'),
  examples: [
    // Variations: neutral skin
    { id: 'paginated-index-table', component: 'PaginatedIndexTable', title: 'Paginated index table', caption: 'Customers ten to a page; each name is a link and the whole row follows it. Rows stack on phones.', uiSdk: ['checkbox', 'pagination', 'select', 'toolbar', 'input'], frame: 'desktop', states: SELECT },
    { id: 'dense-data-grid', component: 'DenseDataGrid', title: 'Dense data grid', caption: '32px rows and eleven columns: SKU and product stay put, Actions stays right, reorder points edit in place.', uiSdk: ['checkbox', 'menu', 'pagination', 'select', 'input'], frame: 'desktop', states: ['Default', 'Editing', 'Selected'] },
    { id: 'spreadsheet-style-grid', component: 'SpreadsheetStyleGrid', title: 'Spreadsheet-style grid', caption: 'One Tab stop, arrow keys between cells, Enter to edit; grouped by status with a sum at the bottom.', uiSdk: ['input'], frame: 'desktop' },
    // Variants: system skins
    { id: 'carbon-data-table', component: 'CarbonDataTable', title: 'Data table with toolbar', caption: 'Pattern as seen in Carbon: title, toolbar, batch actions on selection, expandable rows and a pagination bar.', uiSdk: ['checkbox', 'toolbar', 'pagination', 'select', 'input'], frame: 'desktop', states: ['Default', 'Selected', 'Expanded', 'Loading', 'Empty'] },
    { id: 'polaris-table', component: 'ShopifyAdminTable', title: 'Table with filters slot', caption: 'Pattern as seen in the Shopify admin: search above, a link per row, previous and next; rows stack below 640px.', uiSdk: ['checkbox', 'pagination', 'input'], frame: 'desktop', states: ['Default', 'Selected', 'Loading'] },
    { id: 'ant-fixed-columns', component: 'AntFixedColumns', title: 'Table with fixed columns', caption: 'Pattern as seen in Ant Design: Company and Contact fixed left, Action fixed right, sorters and filter menus in headers.', uiSdk: ['checkbox', 'menu', 'pagination', 'select'], frame: 'desktop', states: ['Default', 'Selected'] },
    { id: 'salesforce-list-view', component: 'SalesforceListView', title: 'List view with inline edit', caption: 'Pattern as seen in Salesforce: a list view picker, pencils on editable cells, locks on read-only ones, and a Save bar.', uiSdk: ['menu', 'checkbox', 'input', 'toolbar'], frame: 'desktop', states: ['Default', 'Editing'] },
    { id: 'airtable-grid', component: 'AirtableGrid', title: 'Grid view', caption: 'Pattern as seen in Airtable: a view bar, the primary field frozen, records grouped with counts and a summary bar.', uiSdk: ['toolbar', 'menu', 'input'], frame: 'desktop' },
    { id: 'stripe-invoices', component: 'StripeInvoices', title: 'Invoices list', caption: 'Pattern as seen in Stripe: status tabs with counts, filter chips, Edit columns and Export, and a menu on every row.', uiSdk: ['tabs', 'menu', 'checkbox', 'pagination'], frame: 'desktop', states: ['Default', 'Selected', 'Empty'] },
  ],
})
