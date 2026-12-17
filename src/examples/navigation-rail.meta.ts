import { defineExamples } from './types'

export default defineExamples({
  slug: 'navigation-rail',
  load: () => import('./navigation-rail'),
  examples: [
    { id: 'collapsed-rail', component: 'CollapsedRail', title: 'Collapsed rail', caption: 'Icons with short labels, a compose button on top and unread badges.', uiSdk: ['button', 'tooltip'], frame: 'desktop', subject: 'Icon rail' },
    { id: 'expanded-rail', component: 'ExpandedRail', title: 'Expanded rail', caption: 'The menu button widens the rail to show full labels and counts.', uiSdk: ['button', 'tooltip'], frame: 'desktop', subject: 'Icon rail' },
    { id: 'activity-bar', component: 'ActivityBarRail', title: 'Activity bar', caption: 'A thin icon bar switches the side panel; account and settings sit at the bottom.', uiSdk: ['button', 'tooltip', 'tree'], frame: 'desktop', subject: 'Icon rail' },
    { id: 'material-expanded-modal-rail', component: 'MaterialExpandedModalRail', title: 'Modal expanded rail', caption: 'Pattern as seen in Material 3: the expanded rail opens over the page with a scrim.', uiSdk: ['dialog', 'button'], frame: 'desktop', subject: 'Icon rail' },
    { id: 'slack-tab-rail', component: 'SlackTabRail', title: 'Tab rail', caption: 'Pattern as seen in Slack: a narrow rail of workspace tabs beside the channel list.', uiSdk: ['button', 'tooltip'], frame: 'desktop', subject: 'Icon rail' },
  ],
})
