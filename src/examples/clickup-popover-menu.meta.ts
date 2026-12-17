import { defineExamples } from './types'

const OPEN = ['Open', 'Closed']

export default defineExamples({
  slug: 'popover-menu',
  load: () => import('./popover-menu/clickup-menus'),
  examples: [
    {
      id: 'clickup-row-context-menu',
      component: 'ClickupRowMenu',
      title: 'Row context menu',
      caption:
        'Pattern as seen in ClickUp: right-click a row or press its … for one long menu: quick copy actions on top, grouped commands with submenus, destructive actions last and a Sharing & permissions button at the foot.',
      uiSdk: ['menu', 'collapsible', 'button'],
      frame: 'desktop',
      subject: 'Quick action row',
      states: OPEN,
    },
    {
      id: 'clickup-status-dropdown',
      component: 'ClickupStatusMenu',
      title: 'Status dropdown',
      caption: 'Pattern as seen in ClickUp: the status pill opens a searchable list of statuses with progress icons, the current one ticked, and closed statuses in their own group.',
      uiSdk: ['popover', 'command'],
      frame: 'component',
      subject: 'Status group',
      states: OPEN,
    },
  ],
})
