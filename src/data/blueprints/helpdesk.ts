import type { Blueprint } from '#/lib/types'
import { aside, badge, btn, bulkBar, chartCard, chip, field, kpi, row, shell, stack, toast, txt } from './_shell'
import type { SidebarSpec } from './_shell'

const nav = (active: number): SidebarSpec => ({
  switcher: 'Acme Support',
  primary: ['Inbox', 'Mine', 'Unassigned', 'All open', 'Customers', 'Knowledge base', 'Reports'],
  active,
  groups: [
    {
      label: 'Views',
      items: ['Urgent · SLA < 1h (4)', 'Billing (12)', 'Enterprise accounts (7)', 'Waiting on customer'],
    },
  ],
  footer: ['Status: Online ▾', 'Admin'],
})

export const helpdesk: Blueprint = {
  slug: 'helpdesk',
  name: 'Helpdesk and support inbox (Zendesk / Intercom class)',
  domain: 'saas',
  description:
    'Shared inbox where agents answer customers across channels, against SLAs. — A shared inbox where support agents answer customers across email, chat, social and phone. Conversations become tickets with status, priority and SLAs; agents work queues, use macros and knowledge articles, collaborate with internal notes, and hand off to other teams. Managers watch backlog and SLA health in real time; customers get a help centre and a chat widget.',
  examples: ['Zendesk', 'Intercom', 'Freshdesk', 'Help Scout', 'Front', 'Salesforce Service Cloud', 'Jira Service Management'],
  entities: [
    'Account → Brand → Channel (email address, chat widget, phone number, social page)',
    'Ticket / conversation → messages (public reply or internal note) → attachments',
    'Ticket fields — status (new, open, pending, on-hold, solved, closed), priority, type, group, assignee, tags, custom fields',
    'Requester (end user) → organisation (customer company) → plan, SLA policy, health',
    'SLA policy → targets (first reply, next reply, resolution) per priority → breach events',
    'Group / team → agents (skills, capacity, status online/away) → routing rules',
    'Macro — saved reply + field changes), trigger and automation (event / time-based rules',
    'Knowledge base → categories → articles (drafts, translations, feedback)',
    'Side conversations / linked issues (to engineering tracker), CSAT survey response',
  ],
  navigationModel:
    "Three panes: queues, conversation list, open conversation with context. — Three-pane workspace. The left sidebar holds the agent's queues (Inbox, Mine, Unassigned, All open) and saved views with live counts, plus customer directory, knowledge base and reports. The middle pane is the conversation list of the selected view; the right/main pane is the open conversation with the composer at the bottom, and a context sidebar for customer details, ticket fields and linked items. Agents can open several tickets as tabs. A global search and ⌘K let agents jump to tickets, customers or macros. Admin settings (channels, routing, SLAs, macros, triggers) are a separate area.",
  roles: [
    'Admin: channels, routing, SLAs, macros, triggers, roles, integrations, billing',
    'Team lead: manage group queues, reassign, view team reports, edit shared macros',
    'Agent — work assigned and group tickets, reply, add notes, use macros, edit some fields',
    'Light agent — collaborator from other teams: read tickets and add internal notes only',
    'Knowledge author: write and publish articles',
    'End user (customer) — sees own tickets in the help centre, chats via widget',
  ],
  screens: [
    {
      id: 'inbox',
      name: 'Agent inbox (three-pane)',
      purpose:
        'Work through the queue — list of conversations, the open one in the middle, customer context on the right, reply without leaving.',
      layout: shell({
        sidebar: nav(1),
        header: {
          title: 'Mine · 14 open',
          actions: [btn('Sort: SLA due', 'ghost'), btn('+ New', 'secondary')],
          toolbar: [
            chip('Open', true),
            chip('Pending'),
            chip('Snoozed'),
            { t: 'spacer', grow: true },
            { t: 'input', placeholder: 'Search', icon: 'search', w: '180px' },
          ],
        },
        content: row(
          [
            stack(
              [
                {
                  t: 'list',
                  rows: 9,
                  leading: 'avatar',
                  trailing: 'badge',
                  lines: 2,
                },
              ],
              {
                w: '280px',
                frame: 'card',
                pad: 1,
                note: 'Conversation list: SLA countdown badge per row',
              },
            ),
            stack(
              [
                row([
                  txt(50, 'md', 'Refund not received'),
                  { t: 'spacer', grow: true },
                  badge('SLA 42m', 'accent'),
                  btn('Snooze', 'ghost'),
                  btn('Solve', 'primary'),
                ]),
                { t: 'list', rows: 4, leading: 'avatar', lines: 2 },
                stack([txt(30, 'xs', 'Internal note · only agents see this'), { t: 'text', w: 80, lines: 2 }], {
                  frame: 'panel',
                  pad: 2,
                  tone: 'muted',
                  note: 'Internal notes are visually distinct (colour + label)',
                }),
                stack(
                  [
                    {
                      t: 'tabs',
                      items: ['Reply', 'Internal note'],
                      active: 0,
                      style: 'pill',
                    },
                    {
                      t: 'input',
                      multiline: true,
                      placeholder: 'Write a reply… # for macros, / for articles',
                    },
                    row([
                      btn('Macro', 'ghost'),
                      btn('Article', 'ghost'),
                      btn('Attach', 'icon'),
                      { t: 'spacer', grow: true },
                      btn('Send and set Pending ▾', 'primary'),
                    ]),
                  ],
                  { frame: 'card', pad: 2 },
                ),
              ],
              { grow: true },
            ),
          ],
          { align: 'stretch', gap: 3 },
        ),
        aside: aside(
          [
            row([{ t: 'avatar', size: 'md' }, stack([txt(60, 'sm', 'Maria Lopez'), txt(50, 'xs', 'Globex · Enterprise')], { gap: 1 })]),
            field('Priority', 'High', 'chevron'),
            field('Group', 'Billing', 'chevron'),
            field('Assignee', 'You'),
            field('Type (custom)', 'Refund', 'chevron'),
            txt(40, 'sm', 'Recent tickets (3)'),
            { t: 'list', rows: 2, leading: 'icon', lines: 1 },
            txt(40, 'sm', 'Linked: ENG-221 (open)'),
          ],
          'Customer and ticket context',
          '280px',
        ),
      }),
      patterns: [
        'side-navigation',
        'saved-views',
        'master-detail',
        'list-view',
        'status-badge',
        'comments-mentions',
        'assignee-picker',
        'custom-fields',
        'presence',
        'ai-assistant-panel',
      ],
      states: [
        'Collision — another agent is viewing or replying (presence banner, reply locked or warned)',
        'Customer replied while drafting (new message inserted above composer)',
        'SLA breached (badge text "Breached 12m ago", not colour alone)',
        'Empty queue (calm empty state)',
        'Agent away (new assignments paused)',
        'Offline / reconnecting (drafts kept locally)',
      ],
      notes: [
        'Keyboard — J/K through list, R reply, N note, ⌘Enter send, ⌥S solve; macros via #.',
        'Drafts autosave per ticket; send-and-set-status combined button reduces clicks.',
        'Real-time list updates without reordering under the cursor; "3 new" pill.',
        'AI suggestions — draft reply from knowledge base, summarise long threads; agent always reviews before sending.',
        "Internal notes can't be mistaken for replies — Internal notes must never be sent to the customer by mistake: distinct colour, label, and composer mode.",
      ],
    },
    {
      id: 'ticket-views',
      name: 'Ticket views (table)',
      purpose:
        'Queues as a table to sort, filter and bulk-update. — Leads and agents review queues in a table to sort by SLA, filter, and bulk-update or reassign.',
      layout: shell({
        overlay: toast('12 tickets updated', 'Undo'),
        sidebar: nav(4),
        header: {
          title: 'All open',
          actions: [btn('Edit view', 'ghost')],
          toolbar: [
            chip('Group: Billing', true),
            chip('Priority: High+', true),
            btn('+ Filter', 'ghost'),
            { t: 'spacer', grow: true },
            txt(15, 'xs', '186 tickets'),
          ],
        },
        content: stack([
          {
            t: 'table',
            cols: 7,
            rows: 11,
            select: true,
            header: ['Subject', 'Requester', 'Status', 'Priority', 'Assignee', 'SLA', 'Updated'],
          },
          bulkBar('12 selected', ['Assign', 'Status', 'Apply macro', 'Merge', 'Mark spam']),
        ]),
      }),
      patterns: ['toast', 'saved-views', 'filters', 'data-table', 'bulk-actions', 'status-badge', 'assignee-picker'],
      states: ['Bulk apply macro preview (shows what will change)', 'Merge tickets confirmation', 'Loading', 'No access to group'],
      notes: ['Sort by SLA remaining by default for queues — counts in sidebar update live.'],
    },
    {
      id: 'customer-profile',
      name: 'Customer profile',
      purpose: 'Everything about one customer or company: tickets, conversations, plan, health and notes.',
      layout: shell({
        sidebar: nav(5),
        header: {
          crumbs: ['Customers'],
          title: 'Globex Corporation',
          tabs: ['Tickets', 'Users', 'Notes', 'Details'],
          actions: [btn('+ Ticket', 'primary')],
        },
        content: row([
          stack(
            [
              {
                t: 'grid',
                cols: 3,
                gap: 2,
                children: [kpi('Open tickets'), kpi('CSAT 90d'), kpi('Plan')],
              },
              {
                t: 'table',
                cols: 5,
                rows: 7,
                header: ['Subject', 'Status', 'Assignee', 'Created', 'CSAT'],
              },
            ],
            { grow: true },
          ),
        ]),
      }),
      patterns: ['page-header', 'tabs', 'dashboard', 'data-table', 'activity-feed'],
      states: ['VIP / at-risk flag', 'Merged duplicate users'],
      notes: ['Data from CRM and billing shown read-only with source labels.'],
    },
    {
      id: 'knowledge-base',
      name: 'Knowledge base editor',
      purpose: 'Write, review and publish help articles that both customers and agents use.',
      layout: shell({
        sidebar: nav(6),
        header: {
          crumbs: ['Knowledge base', 'Billing'],
          title: 'How refunds work',
          actions: [badge('Draft', 'muted'), btn('Preview', 'ghost'), btn('Publish', 'primary')],
        },
        content: row(
          [
            stack(
              [
                { t: 'input', placeholder: 'Title' },
                {
                  t: 'input',
                  multiline: true,
                  placeholder: 'Write… / for blocks',
                },
                { t: 'image', ratio: '16/6' },
              ],
              { grow: true },
            ),
            stack(
              [
                field('Category', 'Billing', 'chevron'),
                field('Visibility', 'Everyone', 'chevron'),
                field('Languages', 'EN, DE (outdated)'),
                txt(60, 'xs', 'Helpful: 82% · 1.2k views'),
              ],
              { w: '260px', frame: 'card', pad: 3 },
            ),
          ],
          { align: 'start', gap: 3 },
        ),
      }),
      patterns: ['breadcrumbs', 'form-layout', 'file-upload', 'status-badge', 'approval-workflow'],
      states: ['Unsaved changes', 'Translation outdated', 'In review', 'Published with scheduled update'],
      notes: ['Version history with restore.', 'Search terms with no results inform which articles to write.'],
    },
    {
      id: 'support-reports',
      name: 'Live operations and reports',
      purpose:
        'Queue health now, and trends over time. — Leads watch queue health now (backlog, waiting, agents online) and trends (first reply time, resolution, CSAT).',
      layout: shell({
        sidebar: nav(7),
        header: {
          title: 'Support overview',
          tabs: ['Live', 'Trends', 'Agents', 'CSAT'],
          actions: [btn('Last 7 days', 'ghost')],
        },
        content: stack([
          {
            t: 'grid',
            cols: 4,
            gap: 3,
            children: [kpi('Open backlog'), kpi('SLA at risk'), kpi('Median first reply'), kpi('CSAT')],
          },
          {
            t: 'grid',
            cols: 2,
            gap: 3,
            children: [
              chartCard('Tickets created vs solved'),
              chartCard('SLA attainment by priority'),
              chartCard('Volume by channel'),
              chartCard('Agents online by hour'),
            ],
          },
        ]),
      }),
      patterns: ['tabs', 'dashboard', 'date-range-picker', 'report-builder', 'skeleton-loading'],
      states: ['Live view auto-refreshing', 'No data for new channel'],
      notes: ['Avoid ranking agents only by speed; pair with quality (CSAT, reopen rate).'],
    },
    {
      id: 'admin-routing',
      name: 'Admin: routing, SLAs and macros',
      purpose:
        'Routing, SLAs, macros and triggers. — Define how tickets reach the right group and agent, what SLA applies, and shared macros and triggers.',
      layout: shell({
        sidebar: {
          switcher: 'Acme Support',
          primary: ['← Back'],
          groups: [
            { label: 'Channels', items: ['Email', 'Chat widget', 'Phone'] },
            {
              label: 'Workflow',
              items: ['Routing', 'SLA policies', 'Triggers', 'Macros', 'Fields'],
            },
            { label: 'People', items: ['Agents', 'Groups', 'Roles'] },
            { label: 'Account', items: ['Security', 'Audit log', 'Billing'] },
          ],
        },
        header: {
          crumbs: ['Admin'],
          title: 'SLA policies',
          actions: [btn('+ Policy', 'primary')],
        },
        content: stack([
          {
            t: 'table',
            cols: 5,
            rows: 5,
            header: ['Policy', 'Applies when', 'First reply', 'Resolution', 'Order'],
          },
          stack(
            [
              txt(40, 'sm', 'Enterprise · Urgent'),
              row([field('First reply', '30 min'), field('Next reply', '1 h'), field('Resolution', '8 h')]),
              field('Business hours', '24/7', 'chevron'),
            ],
            { frame: 'card', pad: 3 },
          ),
        ]),
      }),
      patterns: ['settings-page', 'side-navigation', 'data-table', 'form-layout', 'permissions-matrix', 'audit-log'],
      states: ['Policy order conflict', 'Test a rule against a sample ticket', 'Unsaved changes'],
      notes: ['Rules are evaluated in order — show which rule fired on each ticket for debugging.', 'Config changes are audited.'],
    },
  ],
  flows: [
    {
      name: 'Answer and solve a ticket',
      steps: [
        'Agent opens Mine sorted by SLA.',
        'Reads thread and customer context; AI summary for long threads.',
        'Inserts a macro or article, edits, and sends with status Pending.',
        'Customer confirms; ticket is solved; CSAT survey goes out.',
      ],
      patterns: ['saved-views', 'master-detail', 'ai-assistant-panel', 'comments-mentions', 'status-badge', 'toast'],
    },
    {
      name: 'Escalate to engineering',
      steps: [
        'Agent adds an internal note with findings and @mentions a lead.',
        'Creates a linked issue in the tracker from the ticket.',
        'Ticket goes On-hold; when the issue closes, agent is notified.',
        'Agent replies to the customer with the fix.',
      ],
      patterns: ['comments-mentions', 'modal-dialog', 'status-badge', 'notifications-inbox'],
    },
    {
      name: 'Bulk handle an outage',
      steps: [
        'Lead filters tickets mentioning the outage.',
        'Selects all and applies a macro (tag, group, public update).',
        'Previews changes, confirms; background job with progress.',
        'Later, one bulk solve with a follow-up message.',
      ],
      patterns: ['search', 'filters', 'data-table', 'bulk-actions', 'progress-indicator', 'toast'],
    },
  ],
  rules: [
    'keyboard-first',
    'feedback-and-system-status',
    'color-not-only',
    'error-prevention',
    'information-density',
    'recognition-over-recall',
    'tools-open-mid-use',
    'optimistic-ui',
    'microcopy-clarity',
    'empty-state-design',
  ],
}
