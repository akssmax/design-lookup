import { defineExamples } from './types'

export default defineExamples({
  slug: 'inline-alert',
  load: () => import('./inline-alert'),
  examples: [
    { id: 'section-message', component: 'SectionMessageExample', title: 'Section message', caption: 'A locked members section says why and offers Request admin access, which turns into a sent confirmation.', uiSdk: ['button', 'tooltip'], frame: 'desktop', subject: 'Alert container' },
    { id: 'surface-message-bar', component: 'SurfaceMessageBar', title: 'Surface message bar', caption: 'Compact bars stacked atop an editor card: connection lost with Retry, and a read-only notice.', uiSdk: ['button', 'tooltip'], frame: 'desktop', subject: 'Alert container' },
    { id: 'content-callout', component: 'ContentCallout', title: 'Content callout', caption: 'An author’s tip block inside a handbook page, set apart with a rule, icon and title.', uiSdk: [], frame: 'desktop', subject: 'Alert container' },
    { id: 'atlassian-section-message', component: 'AtlassianSectionMessage', title: 'Section messages', caption: 'Pattern as seen in Atlassian: discovery, error and warning appearances with dot-separated link actions.', uiSdk: ['button'], frame: 'desktop', subject: 'Alert container' },
    { id: 'fluent-message-bar', component: 'FluentMessageBar', title: 'Stacked message bars', caption: 'Pattern as seen in Fluent 2: closable bars ordered error, warning, success, info, with the rest collapsed.', uiSdk: ['collapsible', 'button', 'tooltip'], frame: 'desktop', subject: 'Alert container' },
    { id: 'ant-alert', component: 'AntAlert', title: 'Alerts with banner mode', caption: 'Pattern as seen in Ant Design: an edge-to-edge banner alert, then typed alerts with action and close.', uiSdk: ['button', 'tooltip'], frame: 'desktop', subject: 'Alert container' },
    { id: 'github-markdown-alerts', component: 'GithubMarkdownAlerts', title: 'Markdown alerts', caption: 'Pattern as seen in GitHub: blockquote syntax renders as Note and Warning callouts; switch to Code to see the source.', uiSdk: ['tabs'], frame: 'desktop', subject: 'Alert container' },
    { id: 'notion-callout', component: 'NotionCallout', title: 'Callout block', caption: 'Pattern as seen in Notion: a callout whose icon and background the author picks from a menu, with a drag handle.', uiSdk: ['menu', 'tooltip'], frame: 'desktop', subject: 'Alert container' },
  ],
})
