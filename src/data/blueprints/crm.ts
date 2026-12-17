import type { Blueprint } from '#/lib/types'
import { aside, badge, btn, bulkBar, chartCard, chip, column, field, kpi, row, shell, stack, toast, txt } from './_shell'
import type { SidebarSpec } from './_shell'

const nav = (active: number): SidebarSpec => ({
  switcher: 'Northwind sales',
  primary: ['Home', 'Inbox', 'Tasks', 'Contacts', 'Companies', 'Deals', 'Reports'],
  active,
  groups: [
    {
      label: 'Saved lists',
      items: ['My open deals', 'Enterprise EMEA', 'Renewals Q4'],
    },
  ],
  footer: ['Settings'],
})

export const crm: Blueprint = {
  slug: 'crm',
  name: 'CRM (Salesforce / HubSpot class)',
  domain: 'crm',
  description:
    'A system of record for customers and revenue — people, the companies they work for, the deals being negotiated with them, and every email, call and meeting along the way. Sales reps live in it all day, so record pages and pipelines must be fast to update, while managers need forecasts they can trust and admins need to shape objects, fields and rules without code.',
  examples: ['Salesforce Sales Cloud', 'HubSpot CRM', 'Pipedrive', 'Microsoft Dynamics 365 Sales', 'Zoho CRM', 'Attio', 'Close'],
  entities: [
    'Organisation → Business unit / territory → Team → User',
    'Lead → (convert) → Contact + Company (account) + Deal (opportunity)',
    'Company → Contacts; Company → Deals → Line items (products, quantity, price, discount) → Quote',
    'Deal: amount, stage, probability, close date, owner, forecast category, next step, source',
    'Pipeline → stages (with required fields per stage and win probability)',
    'Activity timeline: email, call (with recording/notes), meeting, note, task — linked to many records',
    'Custom objects and fields; picklists; record types; page layouts per role',
    'Sequence / cadence → steps (email, call, task) → enrolled contacts',
    'Forecast — period → owner hierarchy → commit / best case / pipeline, with manager overrides',
    'Ownership, sharing rules, territories; duplicate rules and merge history; field history',
  ],
  navigationModel:
    'Object sidebar; every object has an index and a record page; search jumps anywhere. — Object-centric IA. The left sidebar (or top tabs in older suites) lists the core objects: Contacts, Companies, Deals, plus Home, Inbox, Tasks and Reports, with saved lists underneath. Every object has the same two screens: an index (table or pipeline board with saved views) and a record page (summary header, key fields, activity timeline in the middle, related records on the right). Global search spans all objects and is the main way people jump to a record. A "+ Create" menu creates any object. Related lists make the graph navigable: from a company to its deals to a deal\'s contacts. Admin setup is a separate area with its own navigation for objects, fields, layouts, automation and users.',
  roles: [
    'System admin: objects, fields, layouts, automation, users, security, integrations',
    "Sales manager: sees team's records, edits forecasts, reassigns, runs reports",
    "Account executive / rep — owns records, works pipeline, logs activity; sees others' records per sharing rules",
    'SDR / BDR: works leads and sequences; limited deal access',
    'Read-only (finance, exec): dashboards and reports',
    'Partner / portal user: their own deals and companies only',
  ],
  screens: [
    {
      id: 'deals-pipeline',
      name: 'Deals pipeline (board)',
      purpose:
        'Deals as cards by stage, with stage totals. — Deals as cards by stage, with totals per stage, so a rep can move deals forward and a manager can see the shape of the pipeline.',
      layout: shell({
        overlay: toast('Globex renewal moved to Proposal', 'Undo', 'bottom-right'),
        sidebar: nav(5),
        header: {
          title: 'Deals',
          tabs: ['Board', 'Table', 'Forecast'],
          actions: [btn('Pipeline: New business ▾', 'ghost'), btn('+ Deal', 'primary')],
          toolbar: [
            chip('Owner: My team', true),
            chip('Close date: This quarter', true),
            btn('+ Filter', 'ghost'),
            { t: 'spacer', grow: true },
            txt(25, 'xs', 'Weighted: $1.24M'),
          ],
        },
        content: row(
          [
            column('Qualified · $420k', [
              { title: 'Globex renewal', tag: '$48k', meta: '12d' },
              {
                title: 'Initech data platform',
                tag: '$210k',
                meta: '4d',
              },
              {
                title: 'Umbrella pilot',
                tag: '$162k',
                meta: '21d idle',
              },
            ]),
            column('Demo · $310k', [
              { title: 'Hooli analytics seats', tag: '$95k', meta: 'Thu' },
              { title: 'Stark logistics', tag: '$140k', meta: '6d' },
              {
                title: 'Wayne security add-on',
                tag: '$75k',
                meta: '2d',
              },
            ]),
            column('Proposal · $280k', [
              { title: 'Acme expansion', tag: '$180k', meta: 'Oct 2' },
              {
                title: 'Soylent EU rollout',
                tag: '$100k',
                meta: '9d',
              },
            ]),
            column('Negotiation · $230k', [
              {
                title: 'Cyberdyne enterprise',
                tag: '$190k',
                meta: 'Legal',
              },
              {
                title: 'Tyrell support plan',
                tag: '$40k',
                meta: 'Oct 31',
              },
            ]),
          ],
          { align: 'start', gap: 3 },
        ),
      }),
      patterns: ['toast', 'side-navigation', 'view-switcher', 'filters', 'saved-views', 'kanban-board', 'kanban-card', 'status-badge'],
      states: [
        'Stage requires fields — dropping a deal into Proposal opens a small form for amount and close date',
        'Rotting deal (no activity in N days — card marked, not only by colour)',
        'Closed won / lost — drop zones at bottom; lost asks for a reason',
        'Empty pipeline (import deals or create first)',
        'Loading',
      ],
      notes: [
        'Column header shows count, total and weighted amount — currency per user with conversion.',
        'Cards show amount, close date, owner, next step and days in stage.',
        'Large pipelines: virtualize cards per column; table view for bulk edits.',
        'Every stage change is recorded in field history for funnel reports.',
      ],
    },
    {
      id: 'record-page',
      name: 'Company / deal record page',
      purpose:
        'The 360° view of one record — highlights, key fields, the activity timeline and related records, with fast logging of calls, emails and notes.',
      layout: shell({
        sidebar: nav(4),
        header: {
          crumbs: ['Companies'],
          title: 'Globex Corporation',
          actions: [btn('Follow', 'ghost'), btn('Log activity', 'secondary'), btn('+ Deal', 'primary')],
          toolbar: [badge('Customer'), txt(15, 'xs', 'Owner: R. Ali'), txt(15, 'xs', 'ARR $240k'), txt(15, 'xs', 'Renewal: Mar 1')],
        },
        content: row(
          [
            stack(
              [
                txt(40, 'sm', 'About'),
                field('Industry', 'Manufacturing', 'chevron'),
                field('Employees', '4,200'),
                field('Domain', 'globex.example'),
                field('Tier (custom)', 'Enterprise', 'chevron'),
                btn('Show all fields', 'link'),
              ],
              {
                w: '260px',
                frame: 'card',
                pad: 3,
              },
            ),
            stack(
              [
                {
                  t: 'tabs',
                  items: ['Activity', 'Emails', 'Calls', 'Notes', 'Tasks'],
                  active: 0,
                  style: 'underline',
                },
                row([btn('Note', 'ghost'), btn('Email', 'ghost'), btn('Call', 'ghost'), btn('Meeting', 'ghost'), btn('Task', 'ghost')]),
                txt(20, 'xs', 'Upcoming'),
                { t: 'list', rows: 1, leading: 'icon', lines: 2 },
                txt(20, 'xs', 'October'),
                { t: 'list', rows: 4, leading: 'icon', lines: 2 },
              ],
              { grow: true, frame: 'card', pad: 3, note: 'Activity timeline' },
            ),
          ],
          { align: 'start', gap: 3 },
        ),
        aside: aside(
          [
            txt(40, 'sm', 'Contacts (6)'),
            { t: 'list', rows: 3, leading: 'avatar', lines: 2 },
            txt(40, 'sm', 'Deals (2)'),
            {
              t: 'list',
              rows: 2,
              leading: 'icon',
              trailing: 'badge',
              lines: 2,
            },
            txt(40, 'sm', 'Tickets (1)'),
            { t: 'list', rows: 1, leading: 'icon', lines: 1 },
          ],
          'Related records',
          '300px',
        ),
      }),
      patterns: [
        'page-header',
        'breadcrumbs',
        'inline-edit',
        'custom-fields',
        'tabs',
        'activity-feed',
        'master-detail',
        'comments-mentions',
      ],
      states: [
        'Duplicate detected (banner: "Possible duplicate of Globex Corp. — Review merge")',
        'Field locked by validation or approval',
        'Restricted fields hidden by role',
        'Email not synced (connect inbox prompt)',
        'Loading related lists independently',
      ],
      notes: [
        'Page layouts differ by record type and role — admins arrange sections without code.',
        'Field history on every change — Every field change is kept in field history (old value, new value, who, when).',
        'One timeline across related records — Timeline merges activity from all related records with filters by type and person.',
        'Inline edit with validation rules; dependent picklists.',
      ],
    },
    {
      id: 'contacts-table',
      name: 'Contacts list (table)',
      purpose:
        'Spreadsheet-like index with saved views and bulk actions. — Spreadsheet-like index for any object with saved views, inline edit, and bulk actions such as reassign, enrol in sequence or export.',
      layout: shell({
        sidebar: nav(3),
        header: {
          title: 'Contacts',
          tabs: ['All contacts', 'My contacts', 'Unassigned', 'Newsletter', '+'],
          actions: [btn('Import', 'ghost'), btn('+ Contact', 'primary')],
          toolbar: [
            {
              t: 'input',
              placeholder: 'Search name, email, phone',
              icon: 'search',
              w: '240px',
            },
            chip('Lifecycle: Lead', true),
            chip('Country'),
            btn('+ Filter', 'ghost'),
            { t: 'spacer', grow: true },
            btn('Columns', 'ghost'),
          ],
        },
        content: stack([
          {
            t: 'table',
            cols: 7,
            rows: 11,
            select: true,
            header: ['Name', 'Email', 'Company', 'Owner', 'Lifecycle', 'Last activity', 'Lead score'],
          },
          bulkBar('25 selected', ['Assign owner', 'Enrol in sequence', 'Edit field', 'Export', 'Delete']),
        ]),
      }),
      patterns: ['tabs', 'saved-views', 'search', 'filters', 'data-table', 'inline-edit', 'bulk-actions', 'csv-import'],
      states: [
        'Empty (import, connect inbox, or add manually)',
        'Bulk-selected with "select all 18,402"',
        'Export too large (emailed when ready)',
        'No permission to delete (action hidden)',
        'Loading',
      ],
      notes: [
        'Server-side paging and sorting for millions of rows — counts may be approximate past 10k.',
        'GDPR: consent fields, "forget this person" with audit.',
        'Pinned first column and sticky header; column resize and reorder per view.',
      ],
    },
    {
      id: 'forecast',
      name: 'Forecast',
      purpose:
        "Roll up the team's numbers for the period and adjust. — Managers roll up their team's numbers for the period by category and adjust them, with quota attainment and changes since last week.",
      layout: shell({
        sidebar: nav(5),
        header: {
          title: 'Forecast',
          tabs: ['Board', 'Table', 'Forecast'],
          activeTab: 2,
          actions: [btn('Q4 FY26 ▾', 'ghost'), btn('Submit forecast', 'primary')],
        },
        content: stack([
          {
            t: 'grid',
            cols: 4,
            gap: 3,
            children: [kpi('Quota'), kpi('Closed won'), kpi('Commit'), kpi('Best case')],
          },
          {
            t: 'table',
            cols: 6,
            rows: 7,
            header: ['Rep', 'Quota', 'Closed', 'Commit', 'Best case', 'Manager adj.'],
          },
        ]),
      }),
      patterns: ['tabs', 'dashboard', 'data-table', 'inline-edit', 'status-badge'],
      states: ['Submitted (locked, shows timestamp)', 'Changed since last snapshot (arrows with deltas)', 'Rep view (only own row)'],
      notes: [
        'Snapshots weekly for trend; overrides keep the original value visible.',
        'Drill from a cell into the deals that make it up.',
      ],
    },
    {
      id: 'reports',
      name: 'Reports and dashboards',
      purpose:
        'Self-serve reports and dashboards across objects. — Self-serve reports across objects (deals by stage, activities by rep, conversion funnels) and dashboards built from them.',
      layout: shell({
        sidebar: nav(6),
        header: {
          title: 'Sales dashboard',
          actions: [btn('This quarter', 'ghost'), btn('Share', 'secondary'), btn('+ Report', 'primary')],
        },
        content: stack([
          {
            t: 'grid',
            cols: 4,
            gap: 3,
            children: [kpi('New pipeline'), kpi('Win rate'), kpi('Avg deal size'), kpi('Sales cycle')],
          },
          {
            t: 'grid',
            cols: 2,
            gap: 3,
            children: [
              chartCard('Funnel by stage'),
              chartCard('Closed won by rep'),
              chartCard('Activities this week'),
              chartCard('Pipeline by source'),
            ],
          },
        ]),
      }),
      patterns: ['dashboard', 'report-builder', 'filters', 'date-range-picker', 'skeleton-loading'],
      states: ['Report building (field picker, grouping, chart type)', 'Large report running', 'Partial access'],
      notes: ['Reports respect record-level sharing.', 'Scheduled email delivery and export.'],
    },
    {
      id: 'sequences',
      name: 'Sequences',
      purpose: 'Automated outreach — a sequence of emails, calls and tasks with delays, and the contacts enrolled in it.',
      layout: shell({
        sidebar: nav(-1),
        header: {
          crumbs: ['Sequences'],
          title: 'Enterprise outbound v3',
          tabs: ['Steps', 'Enrolled', 'Performance'],
          actions: [btn('Enrol contacts', 'primary')],
        },
        content: stack([
          ...['Day 1 · Email: intro', 'Day 3 · Call', 'Day 5 · Email: case study', 'Day 9 · LinkedIn task', 'Day 12 · Email: breakup'].map(
            (s) =>
              row(
                [{ t: 'icon', size: 'md' }, txt(40, 'sm', s), { t: 'spacer', grow: true }, txt(15, 'xs', '42% open'), btn('Edit', 'ghost')],
                { frame: 'card', pad: 2 },
              ),
          ),
          btn('+ Add step', 'secondary'),
        ]),
      }),
      patterns: ['tabs', 'list-view', 'stepper-wizard', 'form-layout', 'toast'],
      states: ['Contact replied (auto-unenrol)', 'Sending limits reached (queued)', 'Unsubscribed contact (blocked with reason)'],
      notes: [
        'Honour unsubscribes and sending windows by recipient time zone.',
        'Preview merge fields with a real contact before enrolling.',
      ],
    },
    {
      id: 'admin-setup',
      name: 'Admin: objects and fields',
      purpose: 'Admins define objects, fields, picklists, validation, page layouts and sharing without code.',
      layout: shell({
        sidebar: {
          switcher: 'Northwind sales',
          primary: ['← Back'],
          groups: [
            {
              label: 'Data model',
              items: ['Objects', 'Fields', 'Pipelines', 'Record types'],
            },
            {
              label: 'Access',
              items: ['Users', 'Roles', 'Sharing rules', 'Territories'],
            },
            { label: 'Automation', items: ['Workflows', 'Duplicate rules'] },
            { label: 'Security', items: ['SSO', 'Audit trail'] },
          ],
        },
        header: {
          crumbs: ['Setup', 'Objects', 'Deal'],
          title: 'Fields',
          actions: [btn('+ Field', 'primary')],
        },
        content: {
          t: 'table',
          cols: 5,
          rows: 10,
          header: ['Label', 'API name', 'Type', 'Required', 'Used in layouts'],
        },
      }),
      patterns: ['settings-page', 'side-navigation', 'breadcrumbs', 'data-table', 'custom-fields', 'permissions-matrix', 'audit-log'],
      states: ['Deleting a field with data (export first, typed confirm)', 'Sandbox vs production', 'Change pending deployment'],
      notes: ['Field-level security per role.', 'Setup audit trail for every config change.'],
    },
  ],
  flows: [
    {
      name: 'Convert a lead to a deal',
      steps: [
        'Rep opens a qualified lead and chooses Convert.',
        'Match or create company and contact — System matches an existing company and contact (or creates new ones), flagging duplicates.',
        'Name the deal, set stage, amount, close date — Rep names the deal, picks pipeline and stage, sets amount and close date.',
        "Records are linked; the lead's activity history carries over; owner is notified.",
      ],
      patterns: ['modal-dialog', 'form-layout', 'inline-validation', 'toast'],
    },
    {
      name: 'Move a deal through stages',
      steps: [
        'Drag the card to the next stage.',
        'Fill stage-required fields in the small dialog.',
        'Log the meeting that triggered it.',
        'Probability and forecast category update; history records it.',
      ],
      patterns: ['kanban-board', 'modal-dialog', 'activity-feed', 'toast'],
    },
    {
      name: 'Reassign a territory',
      steps: [
        'Manager filters companies by territory and owner.',
        'Selects all matching and chooses "Assign owner".',
        'Chooses whether open deals, contacts and tasks move too.',
        'Background job runs; summary and undo; audit entries per record.',
      ],
      patterns: ['filters', 'data-table', 'bulk-actions', 'progress-indicator', 'audit-log'],
    },
    {
      name: 'Submit the weekly forecast',
      steps: [
        'Rep reviews commit deals and updates close dates.',
        'Manager reviews team roll-up and adds an adjustment with a note.',
        'Submit locks the snapshot; leadership sees the roll-up.',
      ],
      patterns: ['data-table', 'inline-edit', 'dashboard', 'toast'],
    },
  ],
  rules: [
    'information-density',
    'progressive-disclosure',
    'visual-hierarchy',
    'recognition-over-recall',
    'error-prevention',
    'defaults-matter',
    'color-not-only',
    'consistency',
    'responsive-tables',
    'realistic-sample-content',
    'roach-motel',
  ],
}
