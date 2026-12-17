import { defineExamples } from './types'

export default defineExamples({
  slug: 'audit-log',
  load: () => import('./audit-log'),
  examples: [
    { id: 'organisation-audit-table', component: 'OrganisationAuditTable', title: 'Organisation audit table', caption: 'Admin and finance events filtered by actor, category and range; open a row to see what changed.', uiSdk: ['select', 'input', 'collapsible', 'menu'], frame: 'desktop' },
    { id: 'event-stream-with-inspector', component: 'EventStreamWithInspector', title: 'Event stream with inspector', caption: 'ERP sync events in a list; arrow through them and the inspector shows changed fields and payload.', uiSdk: ['listbox', 'select', 'input'], frame: 'desktop' },
    { id: 'export-and-stream', component: 'ExportAndStream', title: 'Export and stream', caption: 'Export a time range as CSV or JSON, or stream events to your own security tools.', uiSdk: ['select', 'segmented-control', 'switch', 'button'], frame: 'desktop' },
    { id: 'record-history', component: 'RecordHistory', title: 'Record history', caption: 'Field changes on one opportunity, filterable by field, newest or oldest first.', uiSdk: ['timeline', 'select', 'segmented-control'], frame: 'desktop' },
    { id: 'github-org-audit-log', component: 'GithubOrgAuditLog', title: 'Qualifier search', caption: 'Pattern as seen in GitHub: filter with actor:, action:, repo: and country: qualifiers, exclude with a minus, export what you see.', uiSdk: ['input', 'menu'], frame: 'desktop' },
    { id: 'salesforce-setup-audit-trail', component: 'SalesforceSetupAuditTrail', title: 'Setup audit trail', caption: 'Pattern as seen in Salesforce: recent configuration changes written as sentences, with the delegate user and a 180-day CSV download.', uiSdk: ['select'], frame: 'desktop' },
    { id: 'stripe-workbench-events', component: 'StripeWorkbenchEvents', title: 'Workbench events', caption: 'Pattern as seen in Stripe: wildcard type filter, delivery attempts with Resend, and previous attributes beside the list.', uiSdk: ['tabs', 'listbox', 'select', 'input'], frame: 'desktop', subject: 'Event detail' },
    { id: 'jira-work-item-history', component: 'JiraWorkItemHistory', title: 'Work item history', caption: 'Pattern as seen in Jira: History sits apart from comments and work log, with old and new values and a sort toggle.', uiSdk: ['tabs', 'button'], frame: 'desktop' },
    { id: 'primer-timeline-history', component: 'PrimerTimelineHistory', title: 'History timeline', caption: 'Pattern as seen in Primer: an ordered list with icon badges, condensed minor events, a break and permalinked times.', uiSdk: [], frame: 'component', subject: 'Timeline' },
  ],
})
