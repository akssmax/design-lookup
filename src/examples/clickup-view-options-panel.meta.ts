import { defineExamples } from './types'

export default defineExamples({
  slug: 'view-options-panel',
  load: () => import('./view-options-panel/clickup-customize-view'),
  examples: [
    {
      id: 'clickup-customize-view',
      component: 'ClickupCustomizeView',
      title: 'Customize view side panel',
      caption:
        'Pattern as seen in ClickUp: a docked right panel with the view name, display toggles, drill-in rows that show their current value, and view-level switches; the list beside it updates live.',
      uiSdk: ['switch', 'input', 'button', 'tooltip'],
      frame: 'desktop',
      focus: { x: 0.6, w: 0.4 },
    },
  ],
})
