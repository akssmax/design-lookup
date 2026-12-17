import { defineExamples } from './types'

export default defineExamples({
  slug: 'minimized-tray',
  load: () => import('./minimized-tray/clickup-minimized-tray'),
  examples: [
    {
      id: 'clickup-minimized-tray',
      component: 'ClickupMinimizedTray',
      title: 'Task Tray',
      caption: 'Pattern as seen in ClickUp: parked tasks and Docs sit as chips along the bottom on every page; a chip restores its item, × unpins it and "+N" holds the rest.',
      uiSdk: ['button', 'menu', 'tooltip'],
      frame: 'desktop',
      subject: 'Tray bar',
      states: ['Minimized', 'Restored'],
    },
  ],
})
