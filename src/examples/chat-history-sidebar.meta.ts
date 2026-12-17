import { defineExamples } from './types'

export default defineExamples({
  slug: 'chat-history-sidebar',
  load: () => import('./chat-history-sidebar'),
  examples: [
    { id: 'chronological-sidebar', component: 'ChronologicalSidebar', title: 'Chronological sidebar', caption: 'New chat, search, projects and chats grouped by recency; each row menu pins, archives with undo, or deletes after a confirm.', uiSdk: ['menu', 'alert-dialog', 'collapsible', 'input', 'toast'], frame: 'desktop', subject: 'Sidebar' },
    { id: 'session-list-with-status', component: 'SessionListWithStatus', title: 'Session list with status', caption: 'Background agent sessions grouped by workspace, each showing its state and progress; filter to active or finished.', uiSdk: ['segmented-control', 'progress', 'menu', 'alert-dialog', 'toast'], frame: 'desktop', subject: 'Sidebar' },
    { id: 'messenger-conversation-list', component: 'MessengerConversationList', title: 'Messenger conversation list', caption: 'A support widget lists past conversations, newest first, with the start button always in reach.', uiSdk: ['button'], frame: 'mobile', subject: 'Chat list' },
    { id: 'chatgpt-sidebar', component: 'ChatgptSidebar', title: 'Search, projects and chats', caption: 'Pattern as seen in ChatGPT: ⌘K opens a search over titles and messages that still finds archived chats.', uiSdk: ['dialog', 'command', 'menu', 'alert-dialog', 'toast'], frame: 'desktop', subject: 'Sidebar' },
    { id: 'vscode-sessions-list', component: 'VscodeSessionsList', title: 'Agent sessions list', caption: 'Pattern as seen in VS Code: sessions grouped by time or workspace show state and line changes; pin or archive as done on hover.', uiSdk: ['menu', 'collapsible', 'input', 'tooltip'], frame: 'desktop', subject: 'Sidebar' },
    { id: 'intercom-messenger-messages', component: 'IntercomMessengerMessages', title: 'Messages space', caption: 'Pattern as seen in Intercom: a Messages space labels each conversation as AI agent or support team, with a floating start button.', uiSdk: ['button'], frame: 'mobile', subject: 'Chat list' },
  ],
})
