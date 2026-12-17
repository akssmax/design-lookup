import { defineExamples } from './types'

export default defineExamples({
  slug: 'ai-assistant-panel',
  load: () => import('./ai-assistant-panel'),
  examples: [
    { id: 'full-page-chat', component: 'FullPageChat', title: 'Full-page chat', caption: 'A finance chat fills the page beside its history; answers stream in with sources, actions and next-step prompts.', uiSdk: ['textarea', 'menu', 'toggle', 'tooltip', 'toast'], frame: 'desktop', subject: 'Conversation thread' },
    { id: 'docked-side-panel', component: 'DockedSidePanel', title: 'Docked side panel', caption: 'The assistant docks beside a CRM opportunity and uses the record as context.', uiSdk: ['textarea', 'toggle', 'tooltip', 'toast'], frame: 'desktop', subject: 'Conversation thread' },
    { id: 'floating-messenger', component: 'FloatingMessenger', title: 'Floating messenger', caption: 'A corner launcher opens a small billing help chat over the invoices page.', uiSdk: ['popover', 'textarea', 'toggle'], frame: 'desktop', subject: 'Conversation thread' },
    { id: 'agent-with-approvals', component: 'AgentWithApprovals', title: 'Agent with approvals', caption: 'The agent stages CRM edits as old → new values; keep or undo each record, or all at once.', uiSdk: ['button', 'textarea'], frame: 'desktop', subject: 'Conversation thread' },
    { id: 'notion-agent-panel', component: 'NotionAgentPanel', title: 'Agent chat', caption: 'Pattern as seen in Notion: the current page is default context, sources and model sit in the prompt, and writes like email wait for approval.', uiSdk: ['textarea', 'menu', 'tooltip'], frame: 'desktop', subject: 'Conversation thread' },
    { id: 'intercom-fin-messenger', component: 'IntercomFinMessenger', title: 'AI agent with handoff', caption: 'Pattern as seen in Intercom: the AI agent asks a clarifying question, cites help content, then hands off to a person.', uiSdk: ['popover', 'textarea'], frame: 'desktop', subject: 'Conversation thread' },
    { id: 'carbon-ai-chat', component: 'CarbonAiChat', title: 'Float chat with starters', caption: 'Pattern as seen in Carbon: a home screen with starter buttons and a disclaimer; AI content carries an AI label.', uiSdk: ['popover', 'menu', 'tooltip', 'textarea'], frame: 'desktop', subject: 'Suggested prompts' },
    { id: 'vscode-agent-review', component: 'VscodeAgentReview', title: 'Keep or undo agent edits', caption: 'Pattern as seen in VS Code: pending edits get Keep and Undo per edit, file and all; step through edits and restore a checkpoint.', uiSdk: ['button', 'tooltip', 'textarea'], frame: 'desktop', subject: 'Conversation thread' },
  ],
})
