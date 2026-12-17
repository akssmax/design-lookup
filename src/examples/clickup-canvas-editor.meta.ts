import { defineExamples } from './types'

export default defineExamples({
  slug: 'canvas-editor',
  load: () => import('./canvas-editor/clickup-whiteboard'),
  examples: [
    {
      id: 'clickup-whiteboard',
      component: 'ClickupWhiteboard',
      title: 'Whiteboard with floating toolbar',
      caption: 'Pattern as seen in ClickUp: a dot-grid board with a pill toolbar at the bottom, zoom bottom-left and collaborators top-right.',
      uiSdk: ['toolbar', 'toggle', 'tooltip', 'menu'],
      frame: 'desktop',
      subject: 'Floating toolbar',
      states: ['Select', 'Sticky'],
    },
  ],
})
