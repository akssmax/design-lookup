import { defineExamples } from './types'

export default defineExamples({
  slug: 'bulk-actions',
  load: () => import('./bulk-actions/clickup-bulk'),
  examples: [
    {
      id: 'clickup-floating-bulk-bar',
      component: 'ClickupBulkToolbar',
      title: 'Floating bottom bar',
      caption:
        'Pattern as seen in ClickUp: checkboxes appear in the row gutter on hover, and a dark bar floats at the bottom with the count, a clear button and icon-and-label actions; Status and Assignees apply to every selected row.',
      uiSdk: ['toolbar', 'menu', 'checkbox', 'collapsible'],
      frame: 'desktop',
      subject: 'Bulk Action Toolbar',
    },
  ],
})
