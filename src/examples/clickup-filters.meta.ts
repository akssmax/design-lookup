import { defineExamples } from './types'

export default defineExamples({
  slug: 'filters',
  load: () => import('./filters/clickup-filter-builder'),
  examples: [
    {
      id: 'clickup-filter-builder',
      component: 'ClickupFilterBuilder',
      title: 'Filter builder popover',
      caption: 'Pattern as seen in ClickUp: field, operator and value rows with an and/or join, nested groups, saved filters and an AI prompt on top.',
      uiSdk: ['popover', 'select', 'menu', 'input', 'button'],
      frame: 'desktop',
      focus: { x: 0.45, w: 0.55 },
      states: ['Two rules', 'Empty'],
    },
  ],
})
