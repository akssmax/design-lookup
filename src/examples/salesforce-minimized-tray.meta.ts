import { defineExamples } from './types'

export default defineExamples({
  slug: 'minimized-tray',
  load: () => import('./minimized-tray/salesforce-utility-bar'),
  examples: [
    {
      id: 'salesforce-utility-bar',
      component: 'SalesforceUtilityBar',
      title: 'Utility bar',
      caption:
        'Pattern as seen in Salesforce Lightning: a fixed footer of short utilities on every record page; one opens a panel docked above its button, with minimize and pop-out, and a dot or count flags unsaved or missed work.',
      uiSdk: ['button', 'toolbar', 'input', 'textarea', 'tooltip'],
      frame: 'desktop',
      subject: 'Tray bar',
      states: ['Closed', 'Open'],
    },
  ],
})
