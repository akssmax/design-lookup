import { defineExamples } from './types'

export default defineExamples({
  slug: 'tooltip',
  load: () => import('./tooltip'),
  examples: [
    { id: 'label-tooltip', component: 'LabelTooltip', title: 'Label tooltip', caption: 'Icon-only toolbar buttons name themselves in a small bubble after a short delay, on hover or focus.', uiSdk: ['tooltip', 'button'], frame: 'component', subject: 'Tooltip bubble' },
    { id: 'shortcut-tooltip', component: 'ShortcutTooltip', title: 'Shortcut tooltip', caption: 'Each bubble adds the keys for its action, shown for your platform.', uiSdk: ['tooltip', 'button'], frame: 'component', subject: 'Tooltip bubble' },
    { id: 'info-toggletip', component: 'InfoToggletip', title: 'Info toggletip', caption: 'An ⓘ beside a metric explains it; a press opens it too, so it works on touch.', uiSdk: ['tooltip'], frame: 'component', subject: 'Tooltip bubble' },
    { id: 'hover-card', component: 'HoverCardExample', title: 'Hover card', caption: 'Resting on a linked issue previews its status, owner and due date without leaving the thread.', uiSdk: ['hover-card'], frame: 'component', subject: 'Tooltip bubble' },
    { id: 'linear-shortcut-tooltip', component: 'LinearShortcutTooltip', title: 'Shortcut keycaps', caption: 'Pattern as seen in Linear: toolbar controls show their name with the keys drawn as small keycaps.', uiSdk: ['tooltip', 'button'], frame: 'component', subject: 'Tooltip bubble' },
    { id: 'carbon-toggletip', component: 'CarbonToggletip', title: 'Toggletip', caption: 'Pattern as seen in Carbon: an ⓘ by a field label opens a click-triggered bubble with a sentence and a link.', uiSdk: ['popover', 'field', 'input'], frame: 'component', subject: 'Tooltip bubble' },
    { id: 'github-user-hovercard', component: 'GithubUserHovercard', title: 'User hovercard', caption: 'Pattern as seen in GitHub: resting on a username shows avatar, bio, organisation and a Follow button.', uiSdk: ['hover-card', 'button'], frame: 'component', subject: 'Tooltip bubble' },
  ],
})
