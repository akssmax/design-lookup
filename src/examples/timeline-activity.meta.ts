import { defineExamples } from './types'

export default defineExamples({
  slug: 'timeline-activity',
  load: () => import('./timeline-activity'),
  examples: [
    { id: 'crm-activity-timeline', component: 'CrmActivityTimeline', title: 'CRM activity timeline', caption: 'Logging buttons, a type filter and expand-all over upcoming and monthly groups; tasks complete in place.', uiSdk: ['timeline', 'collapsible', 'checkbox', 'popover', 'button'], frame: 'component' },
    { id: 'conversation-timeline', component: 'ConversationTimeline', title: 'Conversation timeline', caption: 'Comments in boxes with one-line system events between them, and the comment box at the end.', uiSdk: ['timeline', 'textarea', 'avatar', 'button'], frame: 'desktop' },
    { id: 'plain-event-timeline', component: 'PlainEventTimeline', title: 'Plain event timeline', caption: 'A purchase order’s delivery as dots, labels and times: done, now and next.', uiSdk: ['timeline'], frame: 'component' },
    { id: 'salesforce-activity-timeline', component: 'SalesforceActivityTimeline', title: 'Activity timeline', caption: 'Pattern as seen in Salesforce: composer tabs over a filter sentence, Upcoming & Overdue pinned above month groups.', uiSdk: ['tabs', 'input', 'timeline', 'collapsible', 'checkbox'], frame: 'component' },
    { id: 'hubspot-record-timeline', component: 'HubspotRecordTimeline', title: 'Record activity', caption: 'Pattern as seen in HubSpot: one-click type tabs plus a Filter activity menu that counts selected types, and a user filter.', uiSdk: ['tabs', 'menu', 'select', 'timeline', 'collapsible'], frame: 'component' },
    { id: 'github-pr-conversation', component: 'GithubPrConversation', title: 'Pull request conversation', caption: 'Pattern as seen in GitHub: description and review boxes, muted one-line events, a merge box and the comment box last.', uiSdk: ['tabs', 'timeline', 'textarea'], frame: 'desktop' },
    { id: 'primer-timeline', component: 'PrimerTimeline', title: 'Timeline with condensed items', caption: 'Pattern as seen in Primer: full items with bodies, condensed minor events, a break, and a line clipped at both ends.', uiSdk: [], frame: 'component' },
    { id: 'ant-timeline', component: 'AntTimeline', title: 'Dot timeline', caption: 'Pattern as seen in Ant Design: dots backed by text, a reverse switch, an alternate layout and a pending last item.', uiSdk: ['timeline', 'switch', 'segmented-control'], frame: 'component' },
  ],
})
