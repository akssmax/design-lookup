import { defineExamples } from './types'

export default defineExamples({
  slug: 'minimized-tray',
  load: () => import('./minimized-tray/gmail-minimized-compose'),
  examples: [
    {
      id: 'gmail-minimized-compose',
      component: 'GmailMinimizedCompose',
      title: 'Compose windows',
      caption: 'Pattern as seen in Gmail: a draft docks bottom-right over the inbox; other drafts shrink to title bars beside it, and clicking one swaps it in while the open one minimizes.',
      uiSdk: ['button', 'input', 'textarea', 'tooltip'],
      frame: 'desktop',
      subject: 'Tray bar',
      states: ['Open', 'Minimized'],
    },
  ],
})
