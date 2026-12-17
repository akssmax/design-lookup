import { defineExamples } from './types'

export default defineExamples({
  slug: 'automation-builder',
  load: () => import('./automation-builder/clickup-automations'),
  examples: [
    {
      id: 'clickup-automations',
      component: 'ClickupAutomations',
      title: 'First automation, with recipes',
      caption: 'Pattern as seen in ClickUp: an empty Automations panel says what to create first, offers one Add automation button, and lists ready-made recipes below.',
      uiSdk: ['dialog', 'tabs', 'button'],
      frame: 'desktop',
      subject: 'Empty state',
    },
  ],
})
