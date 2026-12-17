import { defineExamples } from './types'

export default defineExamples({
  slug: 'view-picker',
  load: () => import('./view-picker/clickup-view-picker'),
  examples: [
    {
      id: 'clickup-add-view',
      component: 'ClickupViewPicker',
      title: 'Add-view panel',
      caption: 'Pattern as seen in ClickUp: + View opens a searchable grid of task views and file types; picking one adds it as a tab.',
      uiSdk: ['tabs', 'input', 'checkbox', 'button'],
      frame: 'desktop',
      focus: { x: 0.05, w: 0.6 },
    },
  ],
})
