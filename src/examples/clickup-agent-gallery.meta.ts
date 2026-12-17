import { defineExamples } from './types'

export default defineExamples({
  slug: 'agent-gallery',
  load: () => import('./agent-gallery/clickup-agent-gallery'),
  examples: [
    {
      id: 'clickup-agent-gallery',
      component: 'ClickupAgentGallery',
      title: 'Agent catalogue',
      caption: 'Pattern as seen in ClickUp: a Delegate prompt tops the catalogue, department chips filter template cards, and top agents show runs, value and a 7-day activity grid.',
      uiSdk: ['toggle', 'textarea', 'button'],
      frame: 'desktop',
      subject: 'Category chips',
    },
  ],
})
