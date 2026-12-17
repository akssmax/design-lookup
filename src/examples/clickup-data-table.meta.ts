import { defineExamples } from './types'

export default defineExamples({
  slug: 'data-table',
  load: () => import('./data-table/clickup-table-view'),
  examples: [
    {
      id: 'clickup-table-view',
      component: 'ClickupTableView',
      title: 'Spreadsheet table view',
      caption: 'Pattern as seen in ClickUp: a spreadsheet grid with numbered rows, full cell borders, status pills in cells, a "+" column header and a new-row button under the last row.',
      uiSdk: ['input', 'button', 'avatar', 'tooltip'],
      frame: 'desktop',
      subject: 'Status cell',
    },
  ],
})
