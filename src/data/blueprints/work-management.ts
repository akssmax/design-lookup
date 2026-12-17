import type { Blueprint, WireNode } from '#/lib/types'
import {
  aside,
  badge,
  btn,
  bulkBar,
  chartCard,
  chip,
  column,
  field,
  kpi,
  popover,
  row,
  shell,
  sideSheet,
  stack,
  toast,
  txt,
} from './_shell'
import type { SidebarSpec } from './_shell'

const nav = (active: number): SidebarSpec => ({
  switcher: 'Acme workspace',
  primary: ['Home', 'Inbox', 'My tasks', 'Dashboards'],
  active,
  groups: [
    { label: 'Favourites', items: ['Q3 launch', 'Design sprint'] },
    {
      label: 'Spaces',
      items: ['Marketing', '› Campaigns folder', '  › Q3 launch list', 'Engineering', 'Operations'],
    },
  ],
  footer: ['Invite people', 'Settings'],
})

const listViews = ['List', 'Board', 'Calendar', 'Gantt', 'Table', '+ View']

const listToolbar: WireNode[] = [
  { t: 'input', placeholder: 'Search tasks', icon: 'search', w: '200px' },
  chip('Status: Open', true),
  chip('Assignee: Me', true),
  btn('+ Filter', 'ghost'),
  btn('Group: Status', 'ghost'),
  btn('Sort', 'ghost'),
  { t: 'spacer', grow: true },
  btn('Density', 'icon'),
  btn('Columns', 'ghost'),
]

const taskGroup = (label: string, rows: number): WireNode =>
  stack(
    [
      row([{ t: 'icon', size: 'sm' }, badge(label), txt(10, 'xs', String(rows)), { t: 'spacer', grow: true }]),
      {
        t: 'table',
        cols: 7,
        rows,
        select: true,
        header: ['Task', 'Assignee', 'Due', 'Priority', 'Status', 'Sprint pts', 'Client (custom)'],
      },
      btn('+ Add task', 'ghost'),
    ],
    { gap: 1 },
  )

export const workManagement: Blueprint = {
  slug: 'work-management',
  name: 'Work management (ClickUp / Asana class)',
  domain: 'project-management',
  description:
    'Plan, assign and track team work as tasks, seen through many views. — A shared place where teams plan, assign and track work. Every piece of work is a task that lives in a list inside a deep hierarchy, and the same tasks can be seen through many views: a list, a board, a calendar, a timeline, a dashboard. The hard parts are the hierarchy, custom fields that each team defines for itself, permissions that inherit down the tree, and keeping thousands of tasks fast and live for many people at once.',
  examples: ['ClickUp', 'Asana', 'Monday.com', 'Wrike', 'Smartsheet', 'Notion projects', 'Teamwork'],
  entities: [
    'Organisation → Workspace → Space → Folder → List → Task → Subtask → Checklist item',
    'Task — title, description (rich text), status, assignees, watchers, due/start date, priority, estimate, time tracked, tags, attachments',
    'Status workflow per Space or List — open → in progress → review → done (custom statuses grouped into "not started / active / closed")',
    'Custom field definition (text, number, money, dropdown, people, date, formula, relationship) attached at Space, Folder or List level → value per task',
    'Relationships — task ↔ task (blocks / waiting on / related), task → parent task, task in multiple lists',
    'View — saved configuration (type, filters, grouping, sort, visible columns) owned by a List, Folder, Space or person',
    'Comment → thread → reaction, @mention, assigned comment (a comment that is also a to-do)',
    'Goal → target → linked tasks or numbers; Dashboard → widget → data source (a query over tasks)',
    'Automation — trigger → condition → action (e.g. "when status becomes Review, assign QA lead")',
    'Member, guest, team (user group) — permission grant on any node of the hierarchy',
    'Notification → inbox item; activity/audit event per task and per workspace',
    'Template: task, list, folder or space template with default fields and views',
  ],
  navigationModel:
    'Sidebar tree (Space → Folder → List); views are tabs on a List; tasks open in a side panel. — Left sidebar is the backbone. At the top a workspace switcher (for people in several organisations), then a global search that doubles as a ⌘K command palette (jump to any task, list or person; run actions like "create task" or "assign to me"). Below it fixed personal entries: Home, Inbox, My tasks, Dashboards. Then Favourites (pinned lists, views or tasks, drag to reorder) and the Space tree: Space → Folder → List, expandable, with a "+" on hover at each level and a context menu for settings, sharing and templates. Views are not in the sidebar; they attach to a List (or Folder/Space for roll-ups) and appear as tabs across the top of the content area, with a "+ View" tab to add one. Opening a task never leaves the view: it opens as a side panel (or a full-screen modal on demand) with its own URL so it can be shared. Breadcrumbs above the title show Space / Folder / List. Settings, members and billing live under the workspace menu, not in the main tree.',
  roles: [
    'Owner: everything, including billing, deleting the workspace and transferring ownership',
    'Admin — manage members, teams, permissions, integrations, custom field definitions and workspace-wide settings; cannot delete the workspace',
    'Member — create Spaces/Lists they are allowed to, create and edit tasks, build views and dashboards; sees only what is shared with them or public in the workspace',
    'Limited member — works only in Spaces they are invited to; cannot create Spaces or see the member directory',
    'Guest (external client or contractor) — sees only items shared with them; permission per item is view, comment, edit or full; cannot see the people list or private fields',
    'Permission levels on any node — Space, Folder, List, Task): full, edit, comment, view; inherited down the tree unless overridden ("private list"',
  ],
  screens: [
    {
      id: 'home-inbox',
      name: 'Home and inbox',
      purpose:
        'The start of the day — what changed on things I care about, what is assigned to me, and what is due. The inbox is a triage queue that can be cleared, not a feed.',
      layout: shell({
        sidebar: nav(1),
        header: {
          title: 'Inbox',
          tabs: ['Important', 'Other', 'Later', 'Cleared'],
          actions: [btn('Filter', 'ghost'), btn('Clear all', 'secondary')],
        },
        content: row(
          [
            stack(
              [
                txt(20, 'xs', 'Today'),
                {
                  t: 'list',
                  rows: 4,
                  leading: 'avatar',
                  trailing: 'button',
                  lines: 2,
                },
                txt(20, 'xs', 'Yesterday'),
                {
                  t: 'list',
                  rows: 3,
                  leading: 'avatar',
                  trailing: 'button',
                  lines: 2,
                },
              ],
              {
                grow: true,
                note: 'Notification items grouped by day; hover shows Clear / Snooze / Open',
              },
            ),
          ],
          { align: 'stretch' },
        ),
        aside: aside(
          [
            txt(50, 'sm', 'Task preview'),
            row([badge('In review'), { t: 'avatar', size: 'sm' }, txt(30, 'xs', 'Due Fri')]),
            { t: 'text', w: 90, lines: 3 },
            txt(30, 'xs', 'Latest comment'),
            row(
              [
                { t: 'avatar', size: 'sm' },
                { t: 'text', w: 80, lines: 2 },
              ],
              { align: 'start' },
            ),
            {
              t: 'input',
              placeholder: 'Reply… (@ to mention)',
              multiline: true,
            },
          ],
          'Preview of the selected item, reply without leaving the inbox',
        ),
      }),
      patterns: [
        'app-shell',
        'side-navigation',
        'notifications-inbox',
        'tabs',
        'list-view',
        'master-detail',
        'comments-mentions',
        'keyboard-shortcuts',
      ],
      states: [
        'Inbox zero (designed celebration, not a blank list; link to "My tasks")',
        'Loading (skeleton rows)',
        'New items arrived while reading (non-jumping "3 new" pill at the top)',
        'Snoozed item returns at the chosen time',
        'Item refers to a task you lost access to — row shows "No longer shared with you"',
        'Offline (cached items readable, actions queued)',
      ],
      notes: [
        'Bundle events per task into one row — Group many events on one task into a single row ("5 updates on Homepage copy") to avoid noise.',
        'Keyboard triage — J/K to move, E to clear, S to snooze, Enter to open; undo toast after clear instead of a confirm.',
        'Notification settings per event and channel — Per-user notification settings by event type and by channel (in-app, email, mobile push).',
        'Home can add widgets — "My work" by due bucket (overdue, today, next 7 days, later), recent items, agenda.',
      ],
    },
    {
      id: 'list-view',
      name: 'List view',
      purpose:
        'The workhorse view — tasks of a List (or a whole Folder/Space roll-up) as grouped rows with inline-editable columns, including custom fields.',
      layout: shell({
        overlay: toast('3 tasks moved to Done', 'Undo'),
        sidebar: nav(-1),
        header: {
          crumbs: ['Marketing', 'Campaigns'],
          title: 'Q3 launch',
          actions: [{ t: 'avatar', size: 'sm' }, btn('Share', 'secondary'), btn('Automate', 'ghost'), btn('+ Task', 'primary')],
          tabs: listViews,
          activeTab: 0,
          toolbar: listToolbar,
        },
        content: stack(
          [taskGroup('In progress', 4), taskGroup('To do', 5), bulkBar('3 selected', ['Status', 'Assignee', 'Due date', 'Move', 'More'])],
          {
            gap: 3,
          },
        ),
      }),
      patterns: [
        'app-shell',
        'side-navigation',
        'breadcrumbs',
        'page-header',
        'view-switcher',
        'search',
        'filters',
        'sort',
        'saved-views',
        'data-table',
        'inline-edit',
        'custom-fields',
        'status-badge',
        'assignee-picker',
        'bulk-actions',
        'toast',
      ],
      states: [
        'Empty list — explain what a list is, offer "Add task", "Import" and a template',
        'No results for these filters — show active filters and a "Clear filters" action',
        'Loading (skeleton rows keep column widths stable)',
        'Bulk-selected (action bar replaces the toolbar; "Select all 2,340 matching" link)',
        'Read-only (view or comment permission: inline edit disabled, tooltip explains why)',
        'Someone else is editing the same cell — presence ring, last write wins with notice',
        'Saved view changed but not saved — "Save view / Save as new / Reset" appears',
        'Error saving an edit (cell reverts with an inline error and Retry)',
      ],
      notes: [
        'Virtualize rows and columns — lists with 10k+ tasks must scroll at 60fps; groups lazy-load in pages of ~50.',
        'Density toggle, saved per view — Density toggle (compact / comfortable) and per-view column widths, order and visibility saved with the view.',
        'Custom fields inherited from parents — Custom field columns come from the List and its parents; show where a field is defined on hover.',
        'Inline edit everything with optimistic updates — Cmd+Z undo for the last change; Esc cancels.',
        'Keyboard — arrows move between cells, Enter edits, Space selects row, Shift+click range, X toggles select.',
        'Big bulk edits run in the background — Bulk actions over thousands of tasks run as a background job with progress and a summary toast.',
        'Grouping by any field (status, assignee, custom dropdown) — subtasks expand inline under parents.',
        "Real-time — other people's edits stream in without reordering the row under your cursor.",
      ],
    },
    {
      id: 'board-view',
      name: 'Board view',
      purpose:
        'Tasks as cards in status columns; drag to update. — The same tasks as cards in columns, usually by status, for visual flow and drag-and-drop updates.',
      layout: shell({
        overlay: toast('Card moved out of this view', 'Show', 'bottom-right'),
        sidebar: nav(-1),
        header: {
          crumbs: ['Marketing', 'Campaigns'],
          title: 'Q3 launch',
          actions: [btn('Share', 'secondary'), btn('+ Task', 'primary')],
          tabs: listViews,
          activeTab: 1,
          toolbar: [
            { t: 'input', placeholder: 'Search', icon: 'search', w: '180px' },
            chip('Me', false),
            chip('Priority: High', true),
            btn('Group: Status', 'ghost'),
            btn('Swimlanes: Assignee', 'ghost'),
            { t: 'spacer', grow: true },
            btn('Card fields', 'ghost'),
          ],
        },
        content: row(
          [
            column('To do', [
              { title: 'Draft press release', tag: 'Copy', meta: 'Oct 9' },
              {
                title: 'Book launch webinar slot',
                tag: 'Events',
                meta: 'Oct 11',
              },
              {
                title: 'Brief paid social agency',
                tag: 'Ads',
                meta: 'Oct 14',
              },
            ]),
            column('In progress (WIP 4)', [
              {
                title: 'Write launch announcement',
                tag: 'Copy',
                meta: 'Oct 14',
              },
              {
                title: 'Pricing page refresh',
                tag: 'Web',
                meta: '3/5',
              },
              {
                title: 'Customer quote videos',
                tag: 'Video',
                meta: 'Oct 18',
              },
              {
                title: 'Sales enablement deck',
                tag: 'Sales',
                meta: 'Blocked',
              },
            ]),
            column('Review', [
              { title: 'Homepage hero copy', tag: 'Copy', meta: '2 notes' },
              {
                title: 'Launch email sequence',
                tag: 'Email',
                meta: 'Oct 10',
              },
            ]),
            column('Done', [
              {
                title: 'Final product screenshots',
                tag: 'Design',
                meta: 'Oct 3',
              },
              { title: 'Launch date agreed', tag: 'Ops', meta: 'Sep 29' },
            ]),
          ],
          {
            align: 'start',
            gap: 3,
            note: 'Columns scroll horizontally inside the content area only',
          },
        ),
      }),
      patterns: ['toast', 'view-switcher', 'filters', 'kanban-board', 'kanban-card', 'avatar-group', 'status-badge', 'presence'],
      states: [
        'Empty column (drop target with hint)',
        'WIP limit exceeded (column header turns warning, card still allowed)',
        'Dragging (ghost card, valid drop zones highlighted, auto-scroll at edges)',
        'Drop rejected by workflow rule (card snaps back with a reason)',
        'Card hidden by filter after edit (toast — "Moved out of view — Show")',
        'Loading (skeleton cards per column)',
      ],
      notes: [
        'Group columns by any single-select field, not only status — optional swimlanes by assignee or priority.',
        'Lazy-load cards per column; collapse long columns and done/closed by default.',
        'Keyboard alternative to drag — select card, then "Move to…" menu or ⌥+arrow; announce moves to screen readers.',
        'Card fields are configurable per view — cover image, tags, due date, assignees, custom fields.',
        'Show who else is viewing the board — lock a card briefly while someone drags it.',
      ],
    },
    {
      id: 'calendar-gantt',
      name: 'Calendar and Gantt',
      purpose: 'Time-based views — a calendar for due dates and a Gantt timeline for start/end ranges, dependencies and the critical path.',
      layout: shell({
        overlay: popover('Task bar', ['Open task', 'Shift dependents', 'Remove dates'], 'top-right', 'Bar context menu (right-click)'),
        sidebar: nav(-1),
        header: {
          crumbs: ['Engineering', 'Releases'],
          title: 'Platform v4',
          actions: [btn('Today', 'secondary'), btn('Week ▾', 'ghost'), btn('Export', 'ghost')],
          tabs: listViews,
          activeTab: 3,
          toolbar: [
            chip('Show dependencies', true),
            chip('Critical path'),
            chip('Baseline'),
            { t: 'spacer', grow: true },
            btn('Zoom: Weeks', 'ghost'),
          ],
        },
        content: row(
          [
            stack([txt(40, 'xs', 'Task'), { t: 'list', rows: 9, leading: 'checkbox', lines: 1 }], {
              w: '260px',
              frame: 'card',
              pad: 2,
              note: 'Frozen task list with indent for subtasks',
            }),
            stack(
              [
                row(
                  Array.from({ length: 8 }, (_, i) => txt(60, 'xs', `W${i + 30}`)),
                  { justify: 'between' },
                ),
                { t: 'divider' },
                ...[30, 55, 40, 70, 25, 45, 60, 35, 50].map((w, i): WireNode =>
                  row([{ t: 'spacer', h: '1px' } as WireNode, { t: 'progress', value: 30 + ((i * 17) % 70) }], {
                    w: `${w}%`,
                    note: i === 1 ? 'Bar: drag to move, drag edges to resize, dot to link dependency' : undefined,
                  }),
                ),
              ],
              {
                grow: true,
                frame: 'card',
                pad: 2,
                note: 'Timeline; vertical red line = today',
              },
            ),
          ],
          { align: 'stretch', gap: 2 },
        ),
      }),
      patterns: ['view-switcher', 'calendar-view', 'timeline-gantt', 'date-range-picker', 'tooltip', 'popover-menu'],
      states: [
        'Unscheduled tasks — tray of tasks without dates, drag onto the grid to schedule',
        'Dependency conflict (successor starts before predecessor ends: red link, "Reschedule dependents?" prompt)',
        'Weekend/holiday shading and non-working days per workspace',
        'Loading a long range (render visible window first)',
        'Read-only (bars not draggable; cursor and tooltip explain)',
      ],
      notes: [
        'Drag to reschedule with optimistic update and undo — shifting a parent offers to shift its subtasks.',
        'Zoom levels — day, week, month, quarter; keep the selected task in view when zooming.',
        'Dependencies: finish-to-start by default; show lag; highlight the critical path on demand.',
        'Calendar month view shows "+4 more" overflow per day — week view shows time-blocked work.',
        "Time zones — dates are calendar dates, times are stored in UTC and shown in the viewer's zone.",
        'Export to image/PDF and sync to external calendars (read-only iCal feed).',
      ],
    },
    {
      id: 'task-detail',
      name: 'Task detail',
      purpose:
        'Everything about one task — fields, description, subtasks, relations, attachments, and the conversation and history. Opens as a side panel over the current view, expandable to full screen.',
      layout: shell({
        sidebar: nav(-1),
        header: {
          crumbs: ['Marketing', 'Campaigns'],
          title: 'Q3 launch',
          tabs: listViews,
          activeTab: 0,
        },
        content: {
          t: 'table',
          cols: 4,
          rows: 10,
          select: true,
          header: ['Task', 'Assignee', 'Due', 'Status'],
        },
        overlay: [
          toast('Saved', undefined, 'bottom-left'),
          sideSheet(
            [
              row([
                txt(40, 'xs', 'Q3 launch / TASK-1482'),
                { t: 'spacer', grow: true },
                btn('Expand', 'icon'),
                btn('…', 'icon'),
                btn('Close', 'icon'),
              ]),
              txt(80, 'lg', 'Write launch announcement'),
              row([badge('In progress', 'accent'), btn('Mark complete', 'secondary')]),
              {
                t: 'grid',
                cols: 2,
                gap: 2,
                children: [
                  field('Assignees', 'Add people'),
                  field('Due date', 'Oct 14', 'calendar'),
                  field('Priority', 'High', 'chevron'),
                  field('Estimate', '5h'),
                  field('Client (custom)', 'Northwind', 'chevron'),
                  field('Budget (custom)', '$4,000'),
                ],
              },
              btn('+ Add field', 'link'),
              {
                t: 'input',
                label: 'Description',
                multiline: true,
                placeholder: 'Type / for commands',
              },
              txt(30, 'sm', 'Subtasks 2/5'),
              {
                t: 'list',
                rows: 3,
                leading: 'checkbox',
                trailing: 'none',
                lines: 1,
              },
              txt(30, 'sm', 'Relations: blocked by 1'),
              {
                t: 'tabs',
                items: ['Comments', 'Activity', 'Time'],
                active: 0,
                style: 'pill',
              },
              { t: 'list', rows: 2, leading: 'avatar', lines: 2 },
              {
                t: 'input',
                placeholder: 'Comment… @mention, attach, assign',
                multiline: true,
              },
            ],
            'Task side panel: own URL, Esc closes, ↑/↓ moves to prev/next task',
            '440px',
          ),
        ],
      }),
      patterns: [
        'toast',
        'master-detail',
        'drawer',
        'breadcrumbs',
        'status-badge',
        'assignee-picker',
        'custom-fields',
        'inline-edit',
        'date-range-picker',
        'file-upload',
        'comments-mentions',
        'activity-feed',
        'presence',
        'ai-assistant-panel',
      ],
      states: [
        'New task draft (title focused, other fields collapsed)',
        'Required custom field missing when moving to Done (blocking inline error)',
        'Another person is typing in the description — live cursors / "Priya is editing"',
        'Task was deleted or moved while open — banner with link to new location or Restore',
        'Comment-only permission (fields read-only, comment box available)',
        'Guest view (private custom fields and internal comments hidden)',
        'Attachment uploading / failed upload with retry',
      ],
      notes: [
        'List stays visible behind the panel — The panel keeps the list visible so people can work through tasks in sequence (↑/↓).',
        'Empty fields fold away — Fields shown are those defined at the task\'s List and its parents; empty ones fold under "Show empty fields".',
        'Activity tab is the audit trail — who changed which field, from what to what, when; filterable and exportable.',
        'Comments support threads, reactions, assigning a comment as a to-do, and resolving.',
        'Collaborative description editing with conflict-free merges; autosave with a subtle "Saved" status.',
        'Watchers — everyone who comments or is mentioned becomes a watcher; the bell lets them opt out.',
      ],
    },
    {
      id: 'dashboards',
      name: 'Dashboards',
      purpose: 'Roll-up reporting for managers — workload, progress, overdue work, and custom-field sums across lists, built from widgets.',
      layout: shell({
        sidebar: nav(3),
        header: {
          title: 'Marketing portfolio',
          actions: [btn('Last 30 days', 'ghost'), btn('Share', 'secondary'), btn('+ Widget', 'primary')],
          toolbar: [
            chip('Space: Marketing', true),
            chip('Team: Growth', true),
            btn('+ Filter', 'ghost'),
            { t: 'spacer', grow: true },
            txt(20, 'xs', 'Refreshed 2 min ago'),
          ],
        },
        content: stack(
          [
            {
              t: 'grid',
              cols: 4,
              gap: 3,
              children: [kpi('Open tasks'), kpi('Overdue'), kpi('Completed this week'), kpi('Budget used')],
            },
            {
              t: 'grid',
              cols: 2,
              gap: 3,
              children: [
                chartCard('Workload by assignee'),
                chartCard('Burn-up: Q3 launch'),
                chartCard('Tasks by status'),
                chartCard('Overdue by list'),
              ],
            },
          ],
          {
            gap: 3,
            note: 'Widgets are draggable and resizable on a 12-column grid',
          },
        ),
      }),
      patterns: ['page-header', 'filters', 'date-range-picker', 'dashboard', 'report-builder', 'skeleton-loading', 'empty-state'],
      states: [
        'New dashboard (template picker: sprint, portfolio, workload)',
        'Widget loading (skeleton per widget, not a page spinner)',
        'Widget error ("Couldn\'t load — Retry", rest of the dashboard still works)',
        'No data for range (axes shown, message explains)',
        'Viewer lacks access to some source lists — widget shows partial-data notice, never leaks names',
        'Edit mode vs view mode',
      ],
      notes: [
        'Every widget clicks through to the filtered list of tasks it counts.',
        "Queries respect the viewer's permissions — a shared dashboard can look different for different people.",
        'Heavy roll-ups are pre-aggregated and cached — show last-refreshed time and a manual refresh.',
        'Workload against capacity — Workload widget uses estimates or task counts per person per week with capacity lines.',
        'Export to PDF/CSV and scheduled email reports.',
      ],
    },
    {
      id: 'settings-permissions',
      name: 'Settings and permissions',
      purpose:
        'Members, roles, sharing, fields, security and audit log. — Admin area for members, teams, roles and per-node sharing, plus workspace-level custom fields, statuses, integrations, security and the audit log.',
      layout: shell({
        sidebar: {
          switcher: 'Acme workspace',
          primary: ['← Back to work'],
          groups: [
            {
              label: 'Workspace',
              items: ['General', 'Members', 'Teams', 'Permissions', 'Custom fields', 'Statuses', 'Integrations'],
            },
            {
              label: 'Security',
              items: ['SSO & SCIM', 'Audit log', 'Data export'],
            },
            { label: 'Billing', items: ['Plan', 'Invoices'] },
          ],
          footer: ['Help'],
        },
        header: {
          crumbs: ['Settings'],
          title: 'Permissions',
          tabs: ['Roles', 'Space access', 'Guests'],
          activeTab: 0,
          actions: [btn('+ Custom role', 'secondary')],
        },
        content: stack([
          {
            t: 'table',
            cols: 5,
            rows: 9,
            header: ['Capability', 'Owner', 'Admin', 'Member', 'Guest'],
          },
          row(
            [
              txt(50, 'xs', 'Changes apply immediately and are recorded in the audit log'),
              { t: 'spacer', grow: true },
              btn('Discard', 'ghost'),
              btn('Save changes', 'primary'),
            ],
            {
              frame: 'bar',
              pad: 2,
              note: 'Sticky save bar appears only when dirty',
            },
          ),
        ]),
      }),
      patterns: [
        'settings-page',
        'side-navigation',
        'tabs',
        'permissions-matrix',
        'data-table',
        'invite-members',
        'login-sso',
        'audit-log',
        'confirm-destructive',
      ],
      states: [
        'Non-admin opens settings (only personal settings visible; others say who to ask)',
        'Unsaved changes (sticky bar; leaving prompts)',
        'Removing a member who owns tasks (choose who inherits their work)',
        'SSO enforced (password login hidden; break-glass owner account noted)',
        'Seat limit reached when inviting (explain plan limits honestly, no dark pattern)',
      ],
      notes: [
        'Show effective permission — "Can edit (inherited from Marketing Space)", with a link to where it is set.',
        'Preview as role/person ("View as guest") to verify what someone can see.',
        'SCIM provisioning and group sync — deprovisioned users keep their history as "Former member".',
        'Audit log — actor, action, object, before/after, IP, time; filter, search and export; retention per plan.',
        'Typed confirm plus 30-day restore — Destructive actions (delete Space, remove member) need typed confirmation and support restore from trash for 30 days.',
      ],
    },
    {
      id: 'import',
      name: 'Import',
      purpose:
        'Import from a spreadsheet or tool, with a dry run first. — Bring existing work in from a spreadsheet or another tool, mapping columns to fields, statuses and people, with a dry run before anything is written.',
      layout: shell({
        sidebar: nav(-1),
        header: {
          crumbs: ['Settings', 'Import'],
          title: 'Import tasks',
          actions: [btn('Cancel', 'ghost')],
        },
        content: stack([
          row(
            [
              badge('1 Source', 'muted'),
              badge('2 Map fields', 'accent'),
              badge('3 Map people & statuses', 'muted'),
              badge('4 Review', 'muted'),
            ],
            {
              note: 'Stepper',
            },
          ),
          { t: 'progress', value: 50 },
          row([txt(40, 'md', 'Map columns to fields'), { t: 'spacer', grow: true }, txt(30, 'xs', 'tasks.csv · 4,812 rows')]),
          {
            t: 'table',
            cols: 3,
            rows: 8,
            header: ['Column in file', 'Sample values', 'Maps to field'],
          },
          row([chip('Create missing custom fields', true), chip('Skip empty columns', true)]),
          row([btn('Back', 'secondary'), { t: 'spacer', grow: true }, btn('Continue', 'primary')]),
        ]),
      }),
      patterns: ['stepper-wizard', 'csv-import', 'file-upload', 'form-layout', 'inline-validation', 'progress-indicator', 'toast'],
      states: [
        'Choose source — CSV, Excel, another tool via API token handled by the user, template',
        'Parsing large file (progress, cancel)',
        'Unmapped required field (Continue disabled with reason)',
        'Row-level errors (download error report, import the valid rows anyway)',
        'Import running in background (leave page; notification when done)',
        'Completed (counts created/updated/skipped; Undo import within 24h)',
      ],
      notes: [
        'Auto-map columns by name and sample values; remember mappings for next time.',
        'Map unknown people by email — offer to invite or assign to a placeholder.',
        'Dry run shows exactly what will be created — imports are idempotent on an external ID column.',
        'Large imports are chunked and resumable — the audit log records who imported what.',
      ],
    },
    {
      id: 'my-tasks',
      name: 'My tasks',
      purpose:
        'Everything assigned to me, bucketed by due date. — A personal cross-workspace list of everything assigned to me, bucketed by when it is due, regardless of which List it lives in.',
      layout: shell({
        sidebar: nav(2),
        header: {
          title: 'My tasks',
          tabs: ['List', 'Board', 'Calendar'],
          toolbar: [
            chip('Assigned to me', true),
            chip('Comments assigned'),
            chip('Watching'),
            { t: 'spacer', grow: true },
            btn('Sort: Due', 'ghost'),
          ],
        },
        content: stack([
          stack(
            [
              row([badge('Overdue', 'accent'), txt(10, 'xs', '3')]),
              {
                t: 'list',
                rows: 3,
                leading: 'checkbox',
                trailing: 'badge',
                lines: 1,
              },
            ],
            { gap: 1 },
          ),
          stack(
            [
              row([badge('Today'), txt(10, 'xs', '4')]),
              {
                t: 'list',
                rows: 4,
                leading: 'checkbox',
                trailing: 'badge',
                lines: 1,
              },
            ],
            { gap: 1 },
          ),
          stack(
            [
              row([badge('Next 7 days'), txt(10, 'xs', '6')]),
              {
                t: 'list',
                rows: 3,
                leading: 'checkbox',
                trailing: 'badge',
                lines: 1,
              },
            ],
            { gap: 1 },
          ),
          {
            t: 'input',
            placeholder: '+ Quick add: "Send deck tomorrow #marketing !high"',
          },
        ]),
      }),
      patterns: ['list-view', 'tabs', 'filters', 'status-badge', 'inline-edit', 'empty-state'],
      states: [
        'Nothing assigned (suggest browsing Spaces)',
        'All done today (light celebration)',
        'Loading',
        'Task in a List I can no longer access',
      ],
      notes: [
        'Natural-language quick add — Quick add parses natural language for dates, lists (#) and priority (!), with a preview before saving.',
        'Each row shows where it lives — Each row shows its location (Space / List) as a muted breadcrumb so context is not lost.',
        'Drag between buckets to change due date.',
      ],
    },
  ],
  flows: [
    {
      name: 'Create a task with custom fields',
      steps: [
        'Press "+ Task" (or Q / quick-add from anywhere via ⌘K).',
        'Type the title — the List defaults to the current one, changeable with a picker.',
        'Set assignee, due date and priority inline — Set assignee, due date and priority inline with pickers or typed shortcuts (@name, tomorrow, !high).',
        "Fill the List's required custom fields — Fill required custom fields defined for that List (dropdown, money, people); optional ones stay collapsed.",
        'Save — the task appears in place with an optimistic update and a toast with "Open" and "Undo".',
        'Watchers and assignees get an inbox notification.',
      ],
      patterns: ['command-palette', 'modal-dialog', 'assignee-picker', 'date-range-picker', 'custom-fields', 'inline-validation', 'toast'],
    },
    {
      name: 'Bulk reassign and reschedule',
      steps: [
        'In List view, filter to "Assignee: Sam" and "Status: not closed".',
        'Select all matching (including rows not yet loaded).',
        'Choose "Assignee" in the bulk bar → replace Sam with Priya.',
        'Choose "Due date" → shift by +3 days, keeping relative spacing.',
        'Review the summary ("Update 148 tasks"), confirm.',
        'Job runs in the background with progress — a toast offers Undo; the audit log records one bulk event.',
      ],
      patterns: ['filters', 'data-table', 'bulk-actions', 'assignee-picker', 'progress-indicator', 'toast', 'audit-log'],
    },
    {
      name: 'Set up a new team Space',
      steps: [
        'Sidebar "+" → New Space; pick a template or start blank.',
        'Name it, choose privacy (workspace-visible or private) and invite members or teams.',
        'Choose statuses and custom fields — Choose statuses and enable custom fields from the workspace library or create new ones.',
        'Pick default views (List, Board) and create the first Lists.',
        'An onboarding checklist guides the first tasks and automations.',
      ],
      patterns: ['stepper-wizard', 'invite-members', 'custom-fields', 'view-switcher', 'onboarding-checklist'],
    },
    {
      name: 'Triage the inbox',
      steps: [
        'Open Inbox; items are grouped per task and sorted by importance.',
        'Move with J/K — the preview panel shows the change and the latest comment.',
        'Reply inline or open the task; clear with E, snooze with S.',
        'Undo appears for each clear; inbox zero shows a calm empty state.',
      ],
      patterns: ['notifications-inbox', 'master-detail', 'keyboard-shortcuts', 'comments-mentions', 'toast', 'empty-state'],
    },
    {
      name: 'Import from a spreadsheet',
      steps: [
        'Settings → Import → upload CSV/Excel.',
        'Map columns to fields; create missing custom fields.',
        'Map statuses and people (invite or placeholder).',
        'Review the dry run with errors per row.',
        'Import in the background; get notified; undo within 24 hours if needed.',
      ],
      patterns: ['csv-import', 'file-upload', 'stepper-wizard', 'inline-validation', 'progress-indicator', 'notifications-inbox'],
    },
  ],
  rules: [
    'information-density',
    'progressive-disclosure',
    'jakobs-law',
    'consistency',
    'keyboard-first',
    'optimistic-ui',
    'undo-over-confirm',
    'skeletons-over-spinners',
    'recognition-over-recall',
    'defaults-matter',
    'feedback-and-system-status',
    'responsive-tables',
    'empty-state-design',
    'designed-empty-first-run',
    'tools-open-mid-use',
    'doherty-threshold',
  ],
}
