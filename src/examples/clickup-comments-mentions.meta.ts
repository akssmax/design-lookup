import { defineExamples } from './types'

export default defineExamples({
  slug: 'comments-mentions',
  load: () => import('./comments-mentions/clickup-chat-composer'),
  examples: [
    {
      id: 'clickup-chat-composer',
      component: 'ClickupChatComposer',
      title: 'Channel composer with modes',
      caption: 'Pattern as seen in ClickUp: Message, Post and Ask tabs sit right above the channel composer, whose placeholder names the AI and slash shortcuts.',
      uiSdk: ['segmented-control', 'textarea', 'menu', 'tooltip'],
      frame: 'desktop',
      subject: 'Comment composer',
    },
  ],
})
