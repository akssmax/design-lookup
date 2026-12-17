import type { Blueprint } from '#/lib/types'
import { aside, badge, btn, bulkBar, chartCard, chip, column, field, kpi, popover, row, shell, stack, txt } from './_shell'
import type { SidebarSpec } from './_shell'

const nav = (active: number): SidebarSpec => ({
  switcher: 'Acme engineering',
  primary: ['Inbox', 'My issues', 'Views', 'Roadmap'],
  active,
  groups: [
    {
      label: 'Your teams',
      items: ['Platform', '  Issues', '  Cycles', '  Backlog', 'Mobile', 'Web'],
    },
    { label: 'Favourites', items: ['Bugs: P0/P1', 'Release 4.2'] },
  ],
  footer: ['Invite', 'Settings'],
})

export const issueTracker: Blueprint = {
  slug: 'issue-tracker',
  name: 'Issue tracking (Jira / Linear class)',
  domain: 'dev-tools',
  description:
    'Track bugs and features through workflows, cycles and a roadmap, linked to code. — bugs, features and chores move through a defined workflow, are planned into time-boxed cycles or sprints, and roll up into projects and a roadmap. Speed and keyboard control matter more here than anywhere else, and the tool must connect to code: branches, pull requests and deployments update issues automatically.',
  examples: ['Jira', 'Linear', 'GitHub Issues & Projects', 'Azure Boards', 'YouTrack', 'Shortcut'],
  entities: [
    'Organisation → Team (or Project in some tools) → Issue → Sub-issue',
    'Issue — key (PLAT-1234), title, description, type (bug / feature / task / epic), status, priority, assignee, reporter, labels, estimate, cycle, project, components, fix version',
    'Workflow — statuses grouped into backlog / unstarted / started / completed / cancelled, with allowed transitions and transition rules (required fields, approvals)',
    'Cycle / sprint — time box per team → committed issues → scope changes → velocity',
    'Project / epic → milestones → issues; Initiative → projects (roadmap)',
    'Issue links — blocks / blocked by / duplicates / relates to; parent ↔ sub-issue',
    'Integration links: branch, pull request, commit, deployment, error-tracking event, support ticket',
    'Custom fields and issue type schemes per team — screen (field layout) per type',
    'Saved filter / view — query language or builder), dashboard gadget, SLA timer (for service desks',
    'Comment, attachment, worklog, history (change log), watcher, vote',
  ],
  navigationModel:
    'Team sections in the sidebar, ⌘K for everything, single-key shortcuts, issues as full pages. — org switcher, search, then personal entries (Inbox, My issues, saved Views, Roadmap) and a section per team the person belongs to, each expanding to Issues, Cycles/Sprints, Backlog, Projects. A global command palette (⌘K) is the primary way to navigate and act: open an issue by key, change status, assign, move to cycle. Single-key shortcuts work everywhere (C create, A assign, S status, L label). Issue lists offer list/board toggles and display options on the header; opening an issue opens a full page with a split layout (content left, properties right) that peeks over the list, so back returns to the same scroll position. A query language (or a structured filter builder) sits behind every view for power users.',
  roles: [
    'Org admin: billing, SSO/SCIM, security, all teams, workflow and field schemes',
    'Team lead / project admin — team settings, workflow, cycles, labels, membership of their team',
    'Member: create and edit issues in their teams, manage own views',
    'Viewer / stakeholder: read and comment, vote; cannot change state',
    'Guest / external contributor: access to specific teams or issues only',
    'Service account / integration bot — acts via API; its changes are labelled in history',
  ],
  screens: [
    {
      id: 'issue-list',
      name: 'Team issues (list)',
      purpose: 'All issues of a team, grouped by status, dense and scannable, with fast keyboard triage.',
      layout: shell({
        overlay: popover('Set status  S', ['Todo', 'In progress', 'In review', 'Done'], 'top-right', 'Status popover from the S shortcut'),
        sidebar: nav(-1),
        header: {
          crumbs: ['Platform'],
          title: 'Issues',
          tabs: ['All', 'Active', 'Backlog', '+ View'],
          actions: [btn('List / Board', 'ghost'), btn('Display', 'ghost'), btn('New issue  C', 'primary')],
          toolbar: [
            chip('Type: Bug', true),
            chip('Priority ≥ High', true),
            btn('+ Filter', 'ghost'),
            { t: 'spacer', grow: true },
            txt(15, 'xs', '312 issues'),
          ],
        },
        content: stack([
          row([badge('In progress', 'accent'), txt(8, 'xs', '12')]),
          {
            t: 'table',
            cols: 6,
            rows: 5,
            select: true,
            header: ['Key', 'Title', 'Priority', 'Labels', 'Assignee', 'Updated'],
          },
          row([badge('Todo'), txt(8, 'xs', '48')]),
          {
            t: 'table',
            cols: 6,
            rows: 4,
            select: true,
            header: ['Key', 'Title', 'Priority', 'Labels', 'Assignee', 'Updated'],
          },
          bulkBar('5 selected', ['Status', 'Assign', 'Cycle', 'Labels', 'Delete']),
        ]),
      }),
      patterns: [
        'popover-menu',
        'side-navigation',
        'view-switcher',
        'saved-views',
        'filters',
        'data-table',
        'status-badge',
        'bulk-actions',
        'keyboard-shortcuts',
        'command-palette',
      ],
      states: [
        'Empty team (create first issue, import from another tracker, connect repository)',
        'Filter matches nothing (show query, clear)',
        'Loading / syncing (local-first cache shows instantly, sync indicator)',
        'Bulk-selected',
        'Offline (edits queued and replayed; conflict notice if server changed)',
        'Viewer role (status/assign actions hidden, comment allowed)',
      ],
      notes: [
        "Sub-200ms interactions — keep a local cache of the team's issues and sync deltas in real time.",
        'Rows are one line by default — display options choose visible properties, grouping, ordering and sub-issue nesting.',
        'Keyboard — J/K, X select, Shift+X range, then S/A/L/P to change status/assignee/label/priority for all selected.',
        'Virtualized lists for teams with 50k+ historic issues — completed issues hidden after N days by default.',
        'Query language plus visual builder — Query language for power users with autocomplete, and a visual builder that round-trips to it.',
      ],
    },
    {
      id: 'sprint-board',
      name: 'Cycle / sprint board',
      purpose:
        'The active cycle as a board, with scope and days left. — The active cycle as a board by status, with swimlanes and a cycle header showing scope, progress and days left.',
      layout: shell({
        sidebar: nav(-1),
        header: {
          crumbs: ['Platform', 'Cycles'],
          title: 'Cycle 42 · Oct 7 – Oct 20',
          actions: [btn('Complete cycle', 'secondary')],
          toolbar: [
            { t: 'progress', value: 58 },
            txt(25, 'xs', '58% · 6 days left · scope +4'),
            { t: 'spacer', grow: true },
            chip('Swimlanes: Assignee', true),
            chip('Only my issues'),
          ],
        },
        content: row(
          [
            column('Todo', [
              {
                title: 'PLAT-1251 Rate-limit export API',
                tag: 'Feature',
                meta: '3 pts',
              },
              { title: 'PLAT-1260 Flaky login test', tag: 'Bug', meta: '1 pt' },
              {
                title: 'PLAT-1262 Upgrade queue client',
                tag: 'Chore',
                meta: '2 pts',
              },
            ]),
            column('In progress', [
              {
                title: 'PLAT-1234 Checkout fails at 100+ items',
                tag: 'Urgent',
                meta: 'PR open',
              },
              {
                title: 'PLAT-1240 Cart pagination',
                tag: 'Feature',
                meta: '5 pts',
              },
              { title: 'PLAT-1247 Retry webhooks', tag: 'Bug', meta: '2 pts' },
            ]),
            column('In review', [
              {
                title: 'PLAT-1228 Audit log export',
                tag: 'Feature',
                meta: '2 ✓',
              },
              {
                title: 'PLAT-1231 Fix timezone in invoices',
                tag: 'Bug',
                meta: 'CI ✓',
              },
            ]),
            column('Done', [
              {
                title: 'PLAT-1210 SSO session refresh',
                tag: 'Feature',
                meta: 'v4.1.2',
              },
              {
                title: 'PLAT-1215 Slow search on orders',
                tag: 'Bug',
                meta: 'Merged',
              },
              {
                title: 'PLAT-1219 Remove legacy flags',
                tag: 'Chore',
                meta: 'Merged',
              },
            ]),
          ],
          { align: 'start', gap: 3 },
        ),
      }),
      patterns: ['page-header', 'progress-indicator', 'kanban-board', 'kanban-card', 'filters', 'avatar-group'],
      states: [
        'No active cycle (plan one from backlog)',
        'Transition blocked by workflow rule (e.g. "Resolution required") — drop opens a small required-fields dialog',
        'Cycle ending with unfinished work (choose: move to next cycle or backlog)',
        'Scope added mid-cycle (flagged on card and in burn-up)',
      ],
      notes: [
        'Columns map to statuses; several statuses can share a column.',
        'Cards show key, title, priority icon, estimate, assignee avatar, linked PR state.',
        'PR merged → issue moves to Done automatically (configurable per team).',
        'Drag is mirrored by keyboard "Move to" for accessibility.',
      ],
    },
    {
      id: 'backlog-planning',
      name: 'Backlog and cycle planning',
      purpose: 'Order the backlog by priority and drag issues into upcoming cycles while watching capacity.',
      layout: shell({
        sidebar: nav(-1),
        header: {
          crumbs: ['Platform'],
          title: 'Backlog',
          actions: [btn('+ Create cycle', 'secondary')],
        },
        content: row(
          [
            stack(
              [
                txt(30, 'sm', 'Backlog · 214'),
                { t: 'input', placeholder: 'Filter backlog', icon: 'search' },
                {
                  t: 'list',
                  rows: 10,
                  leading: 'icon',
                  trailing: 'badge',
                  lines: 1,
                },
              ],
              {
                grow: true,
                frame: 'card',
                pad: 2,
                note: 'Drag handle to rank',
              },
            ),
            stack(
              [
                stack(
                  [
                    row([txt(40, 'sm', 'Cycle 43'), { t: 'spacer', grow: true }, txt(30, 'xs', '21 / 30 pts')]),
                    { t: 'progress', value: 70 },
                    { t: 'list', rows: 4, leading: 'icon', lines: 1 },
                  ],
                  {
                    frame: 'card',
                    pad: 2,
                  },
                ),
                stack(
                  [
                    row([txt(40, 'sm', 'Cycle 44'), { t: 'spacer', grow: true }, txt(30, 'xs', '0 / 30 pts')]),
                    { t: 'progress', value: 0 },
                    txt(60, 'xs', 'Drop issues here'),
                  ],
                  {
                    frame: 'card',
                    pad: 2,
                  },
                ),
              ],
              { w: '42%' },
            ),
          ],
          { align: 'stretch', gap: 3 },
        ),
      }),
      patterns: ['list-view', 'search', 'progress-indicator', 'kanban-card', 'empty-state'],
      states: [
        'Over capacity (cycle header warns, still allowed)',
        'Unestimated issues (counted separately)',
        'Ranking conflict while another lead reorders (live update)',
      ],
      notes: [
        'Capacity from team velocity over last 3 cycles — show estimate totals per person.',
        'Ranking is a stable fractional order so concurrent drags do not collide.',
        'Bulk move to cycle with Shift-select and a single command.',
      ],
    },
    {
      id: 'issue-detail',
      name: 'Issue detail',
      purpose: 'One issue — description, sub-issues, links to code, discussion and history on the left; properties on the right.',
      layout: shell({
        sidebar: nav(-1),
        header: {
          crumbs: ['Platform', 'PLAT-1234'],
          title: 'Checkout fails when cart has 100+ items',
          actions: [btn('Copy link', 'icon'), btn('…', 'icon')],
        },
        content: stack([
          {
            t: 'input',
            label: 'Description',
            multiline: true,
            placeholder: 'Steps to reproduce, expected, actual',
          },
          txt(25, 'sm', 'Sub-issues 1/3'),
          {
            t: 'list',
            rows: 3,
            leading: 'checkbox',
            trailing: 'badge',
            lines: 1,
          },
          txt(25, 'sm', 'Development'),
          { t: 'list', rows: 2, leading: 'icon', trailing: 'badge', lines: 1 },
          {
            t: 'tabs',
            items: ['Comments', 'History', 'Worklog'],
            active: 0,
            style: 'underline',
          },
          { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
          {
            t: 'input',
            placeholder: 'Leave a comment… (Markdown, @, #issue)',
            multiline: true,
          },
        ]),
        aside: aside(
          [
            field('Status', 'In progress', 'chevron'),
            field('Priority', 'Urgent', 'chevron'),
            field('Assignee', 'Dana K.'),
            field('Labels', 'bug, payments'),
            field('Cycle', 'Cycle 42', 'chevron'),
            field('Project', 'Checkout reliability', 'chevron'),
            field('Estimate', '3 pts'),
            txt(30, 'xs', 'Links: blocks PLAT-1240'),
            txt(40, 'xs', 'Created by Sam · 3 days ago'),
          ],
          'Properties panel; every field also reachable by single-key shortcut',
          '300px',
        ),
      }),
      patterns: [
        'breadcrumbs',
        'master-detail',
        'inline-edit',
        'status-badge',
        'assignee-picker',
        'custom-fields',
        'comments-mentions',
        'activity-feed',
        'audit-log',
        'presence',
      ],
      states: [
        'Duplicate detection while creating (suggest similar issues)',
        'Moved to another team (redirect from old key)',
        'Restricted issue (security bug visible only to a group)',
        'Mentioned issue does not exist / no access (rendered as plain text)',
        'Edit conflict on description (merge shown)',
      ],
      notes: [
        'Issue keys stay stable and resolvable forever, even after moves.',
        'History lists every field change with actor (person or integration) and time.',
        'Pasted links become live typed links — Pasting a PR or error link creates a typed link with live status.',
        'Rich text with code blocks, checklists, images; templates per issue type.',
      ],
    },
    {
      id: 'roadmap',
      name: 'Roadmap and projects',
      purpose:
        'Cross-team projects on a timeline, with health and owner. — Projects across teams on a timeline with progress, health and owner, for planning and stakeholder updates.',
      layout: shell({
        sidebar: nav(3),
        header: {
          title: 'Roadmap',
          tabs: ['Timeline', 'List'],
          actions: [btn('Quarter ▾', 'ghost'), btn('+ Project', 'primary')],
          toolbar: [chip('Initiative: Payments', true), chip('Health: At risk')],
        },
        content: stack([
          row([txt(15, 'xs', 'Project'), { t: 'spacer', grow: true }, txt(8, 'xs', 'Oct'), txt(8, 'xs', 'Nov'), txt(8, 'xs', 'Dec')]),
          ...[60, 40, 75, 30, 55].map((v) =>
            row([{ t: 'avatar', size: 'sm' }, txt(20, 'sm'), badge('On track'), { t: 'spacer', grow: true }, { t: 'progress', value: v }]),
          ),
        ]),
      }),
      patterns: ['tabs', 'filters', 'timeline-gantt', 'status-badge', 'progress-indicator', 'avatar-group'],
      states: [
        'No target date (shown in an "unscheduled" lane)',
        'Project at risk (health set by owner with a written update)',
        'Stakeholder view (read-only share link)',
      ],
      notes: [
        'Progress is computed from issue completion, weighted by estimate.',
        'Weekly written project updates — Project updates (weekly written status) are part of the record and notify followers.',
      ],
    },
    {
      id: 'dashboards',
      name: 'Dashboards and insights',
      purpose: 'Velocity, cycle time, bug inflow vs. resolution and SLA breaches for leads and managers.',
      layout: shell({
        sidebar: nav(-1),
        header: {
          title: 'Platform insights',
          actions: [btn('Last 6 cycles', 'ghost'), btn('+ Gadget', 'primary')],
        },
        content: stack([
          {
            t: 'grid',
            cols: 4,
            gap: 3,
            children: [kpi('Velocity (avg)'), kpi('Cycle time p50'), kpi('Open bugs'), kpi('SLA breaches')],
          },
          {
            t: 'grid',
            cols: 2,
            gap: 3,
            children: [
              chartCard('Velocity per cycle'),
              chartCard('Bugs created vs resolved'),
              chartCard('Cycle time distribution'),
              chartCard('Issues by status'),
            ],
          },
        ]),
      }),
      patterns: ['dashboard', 'report-builder', 'date-range-picker', 'skeleton-loading'],
      states: ['Not enough history (needs 3 cycles)', 'Gadget error', 'Loading'],
      notes: ['Every chart drills into the issue query behind it.', 'Do not rank individuals by velocity; report at team level.'],
    },
    {
      id: 'workflow-settings',
      name: 'Workflow and team settings',
      purpose: 'Define statuses, transitions, required fields, issue types, labels, and automation per team.',
      layout: shell({
        sidebar: {
          switcher: 'Acme engineering',
          primary: ['← Back'],
          groups: [
            {
              label: 'Team: Platform',
              items: ['General', 'Members', 'Workflow', 'Issue types', 'Labels', 'Cycles', 'Automations'],
            },
            {
              label: 'Organisation',
              items: ['Security', 'Integrations', 'Audit log', 'Billing'],
            },
          ],
        },
        header: {
          crumbs: ['Settings', 'Platform'],
          title: 'Workflow',
          actions: [btn('Publish changes', 'primary')],
        },
        content: row(
          [
            stack(
              [
                row(
                  [
                    badge('Backlog', 'muted'),
                    txt(5, 'xs', '→'),
                    badge('Todo'),
                    txt(5, 'xs', '→'),
                    badge('In progress', 'accent'),
                    txt(5, 'xs', '→'),
                    badge('In review'),
                    txt(5, 'xs', '→'),
                    badge('Done'),
                  ],
                  {
                    wrap: true,
                    note: 'Status diagram; click an arrow to edit a transition',
                  },
                ),
                {
                  t: 'table',
                  cols: 4,
                  rows: 6,
                  header: ['Status', 'Category', 'Issues', 'Used by'],
                },
              ],
              { grow: true },
            ),
            stack(
              [
                txt(50, 'sm', 'Transition: In review → Done'),
                field('Required fields', 'Resolution, Fix version'),
                field('Who can move', 'Team members', 'chevron'),
                { t: 'switch', on: true, label: 'Auto when PR merged' },
              ],
              {
                w: '300px',
                frame: 'card',
                pad: 3,
              },
            ),
          ],
          { align: 'start', gap: 3 },
        ),
      }),
      patterns: [
        'settings-page',
        'side-navigation',
        'status-badge',
        'data-table',
        'form-layout',
        'permissions-matrix',
        'confirm-destructive',
      ],
      states: [
        'Draft workflow not yet published',
        'Deleting a status that has issues (must map them to another status)',
        'Non-admin read-only',
      ],
      notes: [
        'Changes to workflows are versioned and audited; publishing migrates issues safely.',
        'Show impact before publish — "212 issues will move from Testing to In review".',
      ],
    },
    {
      id: 'create-issue',
      name: 'Create issue',
      purpose:
        'Fast capture from anywhere; keeps drafts. — Fast capture from anywhere with a modal that keeps drafts and supports creating several in a row.',
      layout: shell({
        sidebar: nav(-1),
        header: { crumbs: ['Platform'], title: 'Issues' },
        content: {
          t: 'table',
          cols: 5,
          rows: 10,
          header: ['Key', 'Title', 'Priority', 'Assignee', 'Updated'],
        },
        overlay: {
          t: 'overlay',
          place: 'center',
          note: 'Create modal (C from anywhere)',
          children: [
            stack(
              [
                row([chip('Platform ▾', true), txt(20, 'xs', 'New issue'), { t: 'spacer', grow: true }, btn('Expand', 'icon')]),
                { t: 'input', placeholder: 'Issue title' },
                {
                  t: 'input',
                  multiline: true,
                  placeholder: 'Add description…',
                },
                row([chip('Todo'), chip('Priority'), chip('Assignee'), chip('Labels'), chip('Cycle'), chip('Estimate')], { wrap: true }),
                txt(60, 'xs', 'Similar: PLAT-1102 Checkout timeout on large carts'),
                row([
                  { t: 'switch', label: 'Create more' },
                  { t: 'spacer', grow: true },
                  btn('Cancel', 'ghost'),
                  btn('Create issue', 'primary'),
                ]),
              ],
              { w: '560px', frame: 'card', pad: 3, gap: 3 },
            ),
          ],
        },
      }),
      patterns: ['modal-dialog', 'form-layout', 'popover-menu', 'assignee-picker', 'inline-validation', 'toast'],
      states: [
        'Draft restored after accidental close',
        'Duplicate suggestion',
        'Required field for this issue type',
        'Created (toast with key and "Open")',
      ],
      notes: [
        'Cmd+Enter submits; "Create more" keeps the modal open with properties remembered.',
        'Templates per issue type pre-fill description sections.',
      ],
    },
  ],
  flows: [
    {
      name: 'Report and triage a bug',
      steps: [
        'Anyone presses C, chooses type Bug, fills title and steps — duplicates are suggested.',
        "Issue lands in the team's Triage queue.",
        'Triage owner sets priority, labels, assignee — Triage owner sets priority, labels and assignee with keyboard shortcuts, or marks duplicate / declines with a reason.',
        'Accepted issues move to backlog or the current cycle; reporter is notified.',
      ],
      patterns: ['modal-dialog', 'notifications-inbox', 'keyboard-shortcuts', 'assignee-picker', 'status-badge'],
    },
    {
      name: 'Plan a cycle',
      steps: [
        'Open Backlog with next cycle on the side.',
        'Filter by priority and project; drag or bulk-move issues into the cycle.',
        'Watch capacity against estimated points; resolve over-commitment.',
        'Start the cycle; board becomes active and burn-up begins.',
      ],
      patterns: ['filters', 'list-view', 'bulk-actions', 'progress-indicator', 'kanban-board'],
    },
    {
      name: 'Ship a fix from branch to done',
      steps: [
        'Developer copies the branch name from the issue (shortcut).',
        'Opening a PR links it and moves the issue to In review.',
        'Merging moves it to Done; deployment adds a "Released in" link.',
        "History records each automated change under the integration's name.",
      ],
      patterns: ['master-detail', 'activity-feed', 'status-badge', 'audit-log'],
    },
    {
      name: 'Change a workflow safely',
      steps: [
        'Team lead edits the workflow draft — adds a "QA" status between review and done.',
        'Sets transition rules and who may move issues.',
        'Previews impact on existing issues, then publishes.',
        'Change is audited and announced to the team.',
      ],
      patterns: ['settings-page', 'form-layout', 'confirm-destructive', 'audit-log'],
    },
  ],
  rules: [
    'keyboard-first',
    'doherty-threshold',
    'information-density',
    'optimistic-ui',
    'recognition-over-recall',
    'consistency',
    'error-prevention',
    'feedback-and-system-status',
    'hicks-law',
    'color-not-only',
    'undo-over-confirm',
    'jakobs-law',
  ],
}
