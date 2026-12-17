import { defineExamples } from './types'

export default defineExamples({
  slug: 'popover-menu',
  load: () => import('./popover-menu'),
  examples: [
    { id: 'action-menu', component: 'ActionMenu', title: 'Action menu', caption: 'The ⋯ button on each document opens its actions; the risky one sits last, after a divider.', uiSdk: ['menu'], frame: 'component' },
    { id: 'context-menu', component: 'ContextMenu', title: 'Context menu', caption: 'Right-click a file (or focus it and press Shift+F10) for actions, shortcuts and a Share submenu.', uiSdk: ['menu'], frame: 'desktop' },
    { id: 'searchable-menu', component: 'SearchableMenu', title: 'Searchable menu', caption: 'The status pill opens grouped statuses with a filter field; type to narrow, Enter to pick.', uiSdk: ['popover', 'command'], frame: 'component' },
    { id: 'primer-action-menu', component: 'PrimerActionMenu', title: 'Row action menu', caption: 'Pattern as seen in Primer: a kebab on each row opens grouped actions with leading icons and the closing action last.', uiSdk: ['menu'], frame: 'desktop', subject: 'Menu surface', states: ['Open', 'Closed'] },
    { id: 'linear-context-menu', component: 'LinearContextMenu', title: 'Issue context menu', caption: 'Pattern as seen in Linear: right-click an issue for Status, Assignee and Priority submenus, each with its one-key shortcut.', uiSdk: ['menu'], frame: 'desktop' },
    { id: 'notion-block-menu', component: 'NotionBlockMenu', title: 'Block menu', caption: 'Pattern as seen in Notion: the handle beside a block opens a menu that starts with search; Turn into opens its own page.', uiSdk: ['popover', 'command'], frame: 'desktop' },
  ],
})
