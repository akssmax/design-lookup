import { defineExamples } from './types'

export default defineExamples({
  slug: 'agent-gallery',
  load: () => import('./agent-gallery/zapier-agent-templates'),
  examples: [
    {
      id: 'zapier-agent-templates',
      component: 'ZapierAgentTemplates',
      title: 'New agent dialog',
      caption:
        'Pattern as seen in Zapier: New agent opens one dialog where you write instructions or pick a template card; a template fills in the instructions and the apps to connect, and all of it stays editable. Neutral look.',
      uiSdk: ['dialog', 'textarea', 'field', 'button'],
      frame: 'desktop',
      subject: 'Template card',
      states: ['Open', 'Closed'],
    },
  ],
})
