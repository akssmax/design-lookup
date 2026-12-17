import { defineExamples } from './types'

export default defineExamples({
  slug: 'chat-history-sidebar',
  load: () => import('./chat-history-sidebar/clickup-ai-flyout'),
  examples: [
    {
      id: 'clickup-ai-flyout',
      component: 'ClickupAiFlyout',
      title: 'AI sidebar',
      caption: 'Pattern as seen in ClickUp: creation entries come first, then a quiet Manage group, recent chats by day with a row menu, and AI credits at the foot.',
      uiSdk: ['menu', 'meter', 'textarea'],
      frame: 'desktop',
      subject: 'Sidebar',
    },
  ],
})
