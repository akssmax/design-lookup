import { defineExamples } from './types'

export default defineExamples({
  slug: 'document-editor',
  load: () => import('./document-editor/clickup-doc'),
  examples: [
    {
      id: 'clickup-doc-editor',
      component: 'ClickupDocEditor',
      title: 'Doc with page styles',
      caption: 'Pattern as seen in ClickUp: a pages tree, a doc with a cover, a tool rail, and a Page styles panel whose font, size, width and header toggles restyle the page live.',
      uiSdk: ['radio', 'segmented-control', 'switch', 'button', 'tooltip'],
      frame: 'desktop',
      subject: 'Page styles panel',
      states: ['Page styles open', 'Writing'],
    },
  ],
})
