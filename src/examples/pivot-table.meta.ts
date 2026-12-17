import { defineExamples } from './types'

export default defineExamples({
  slug: 'pivot-table',
  load: () => import('./pivot-table'),
  examples: [
    { id: 'drag-to-configure-pivot', component: 'DragToConfigurePivot', title: 'Drag-to-configure pivot', caption: 'An editor beside the grid places fields in rows, columns, values and filters; each chip has a menu to move or remove it.', uiSdk: ['menu', 'select', 'popover'], frame: 'desktop' },
    { id: 'breakdown-table', component: 'BreakdownTable', title: 'Breakdown table', caption: 'Invoices paid split by region, then supplier tier; sort any metric and switch between grouped and ungrouped rows.', uiSdk: ['segmented-control', 'button'], frame: 'desktop' },
    { id: 'grouped-analytical-table', component: 'GroupedAnalyticalTable', title: 'Grouped analytical table', caption: 'GL postings grouped by company code and cost centre, with subtotals per group and a grand total that stays in view.', uiSdk: ['menu', 'button', 'tooltip'], frame: 'desktop' },
    { id: 'google-sheets-pivot', component: 'GoogleSheetsPivot', title: 'Sheets pivot table', caption: 'Pattern as seen in Google Sheets: the pivot sits on its own sheet, built from an editor with Add buttons and per-field totals.', uiSdk: ['menu', 'select', 'checkbox'], frame: 'desktop' },
    { id: 'salesforce-matrix-report', component: 'SalesforceMatrixReport', title: 'Matrix report', caption: 'Pattern as seen in Salesforce: rows and columns grouped by menu, record counts on groups, and toggles for detail rows and totals.', uiSdk: ['menu', 'switch'], frame: 'desktop' },
  ],
})
