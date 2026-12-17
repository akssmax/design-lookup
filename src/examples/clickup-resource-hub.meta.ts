import { defineExamples } from './types'

export default defineExamples({
  slug: 'resource-hub',
  load: () => import('./resource-hub/clickup-hub'),
  examples: [
    {
      id: 'clickup-docs-hub',
      component: 'ClickupResourceHub',
      title: 'Hub with templates and AI create',
      caption: 'Pattern as seen in ClickUp: one hub layout per object type, with a split New button, an AI prompt, template cards and a searchable table.',
      uiSdk: ['menu', 'input', 'button', 'tooltip'],
      frame: 'desktop',
      subject: 'Template cards',
      states: ['Docs', 'Forms', 'Whiteboards'],
    },
  ],
})
