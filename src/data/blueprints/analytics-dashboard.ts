import type { Blueprint } from '#/lib/types'
import { aside, badge, btn, chartCard, chip, field, kpi, popover, row, shell, stack, txt } from './_shell'
import type { SidebarSpec } from './_shell'

const nav = (active: number): SidebarSpec => ({
  switcher: 'Acme · Production ▾',
  primary: ['Home', 'Dashboards', 'Insights', 'Funnels', 'Retention', 'Users', 'Events'],
  active,
  groups: [{ label: 'Favourites', items: ['Weekly KPIs', 'Activation funnel'] }],
  footer: ['Data management', 'Settings'],
})

const queryBar = [
  chip('Event: Signed up', true),
  btn('+ Event', 'ghost'),
  chip('Where: plan = Pro', true),
  btn('Breakdown: Country', 'ghost'),
  { t: 'spacer' as const, grow: true },
  btn('Last 30 days', 'ghost'),
  btn('Line ▾', 'ghost'),
]

export const analyticsDashboard: Blueprint = {
  slug: 'analytics-dashboard',
  name: 'Product analytics (Mixpanel / Amplitude class)',
  domain: 'analytics',
  description:
    'Ask questions of product events without SQL; save as charts and dashboards. — A tool that collects events from a product and lets people ask questions of them without SQL: how many did X, in what order, who came back, which segment differs. The core is a query builder that turns event + filter + breakdown + time into a chart, then saves it as a report and pins it to dashboards. Trust in numbers, speed of exploration and a clean data dictionary matter most.',
  examples: ['Mixpanel', 'Amplitude', 'PostHog', 'Heap', 'Pendo', 'Google Analytics 4'],
  entities: [
    'Organisation → Project (environment: production / staging) → Data source',
    'Event (name, timestamp, properties) → user / device / group (account)',
    'User profile → properties (plan, country), cohorts the user belongs to',
    'Data dictionary: event definitions, property types, owners, verified / deprecated status',
    'Report (insight) — type (trends, funnel, retention, flow, table) + query + chart settings',
    'Dashboard → tiles (reports, text, KPI) → shared filters and date range',
    'Cohort — saved rule ("did X at least 3 times in 7 days") → can be synced to other tools',
    'Alert: report + threshold → recipients; annotation on a date (release, incident)',
    'Access: project role, report/dashboard sharing, PII-restricted properties',
  ],
  navigationModel:
    'Environment switcher, then analysis types; every report is a shareable URL. — Sidebar with a project/environment switcher at the top (so nobody reads staging data by mistake), global search over reports, dashboards, events and cohorts, then entries by analysis type (Insights/Trends, Funnels, Retention, Flows), plus Dashboards, Users and Events. Analysis screens share one layout: a query builder panel on the left or top, the chart in the centre, and a results table below. Every report has a shareable URL that encodes the full query. Dashboards are collections of saved reports with shared filters. Data management (dictionary, governance, ingestion health) is a separate area for data owners.',
  roles: [
    'Org owner/admin: billing, SSO, projects, data deletion requests',
    'Project admin: data dictionary, access, PII controls, integrations',
    'Analyst / editor: build and save reports, dashboards, cohorts, alerts',
    "Viewer (consumer): open dashboards and change filters, cannot save over others' work",
    'Restricted viewer: cannot see PII properties or raw user profiles',
  ],
  screens: [
    {
      id: 'dashboard',
      name: 'Dashboard',
      purpose:
        "A team's KPIs and charts, readable in seconds. — A curated set of KPIs and charts for a team, with shared date range and filters, readable in seconds.",
      layout: shell({
        sidebar: nav(1),
        header: {
          crumbs: ['Dashboards'],
          title: 'Weekly product KPIs',
          actions: [btn('Subscribe', 'ghost'), btn('Share', 'secondary'), btn('Edit', 'primary')],
          toolbar: [
            btn('Last 7 days vs prior', 'ghost'),
            chip('Platform: All', true),
            chip('Plan'),
            btn('+ Filter', 'ghost'),
            { t: 'spacer', grow: true },
            txt(20, 'xs', 'Data as of 09:42 UTC'),
          ],
        },
        content: stack([
          {
            t: 'grid',
            cols: 4,
            gap: 3,
            children: [kpi('Weekly active users'), kpi('New signups'), kpi('Activation rate'), kpi('Week-4 retention')],
          },
          {
            t: 'grid',
            cols: 2,
            gap: 3,
            children: [
              chartCard('WAU by platform'),
              chartCard('Signup → activation funnel'),
              chartCard('Retention by cohort week'),
              chartCard('Top features used'),
            ],
          },
        ]),
      }),
      patterns: ['page-header', 'breadcrumbs', 'date-range-picker', 'filters', 'dashboard', 'skeleton-loading', 'tooltip'],
      states: [
        'Empty dashboard (add saved reports or start from a template)',
        'Tile loading independently',
        'Tile query timeout (retry, simplify)',
        'Data delayed (ingestion lag banner)',
        'Viewer mode vs edit mode (drag, resize tiles)',
      ],
      notes: [
        'Compare periods with words and arrows — KPIs show comparison to previous period with direction words and arrows, not colour alone.',
        'Hover tooltips show exact values and sample size — definitions available on each metric name.',
        'Tiles cached with staleness indicator; manual refresh per tile.',
        'Scheduled delivery to email/chat as images with links back.',
      ],
    },
    {
      id: 'trends-builder',
      name: 'Insights / trends query builder',
      purpose: 'Build a chart from events, filters, breakdowns and formulas, then save it as a report.',
      layout: shell({
        overlay: popover(
          'Pick an event',
          ['Signed up', 'Completed onboarding', 'Invited teammate'],
          'top-left',
          'Event picker popover with search',
        ),
        sidebar: nav(2),
        header: {
          crumbs: ['Insights'],
          title: 'Untitled report',
          actions: [btn('Add to dashboard', 'ghost'), btn('Save', 'primary')],
          toolbar: queryBar,
        },
        content: stack([
          { t: 'image', h: '260px' },
          row([
            chip('Compare to previous period'),
            chip('Show annotations', true),
            { t: 'spacer', grow: true },
            btn('Export CSV', 'ghost'),
          ]),
          {
            t: 'table',
            cols: 5,
            rows: 5,
            header: ['Country', 'Total', 'Avg / day', 'Change', 'Share'],
          },
        ]),
        aside: aside(
          [
            txt(40, 'sm', 'Metrics'),
            row([badge('A'), field('', 'Signed up', 'chevron')]),
            row([badge('B'), field('', 'Completed onboarding', 'chevron')]),
            field('Formula', 'B / A'),
            txt(40, 'sm', 'Filters'),
            chip('plan = Pro', true),
            txt(40, 'sm', 'Breakdown'),
            chip('Country', true),
            btn('+ Add', 'link'),
          ],
          'Query panel (event and property pickers with search and descriptions)',
          '300px',
        ),
      }),
      patterns: ['report-builder', 'filters', 'popover-menu', 'search', 'date-range-picker', 'data-table', 'tooltip', 'ai-prompt-input'],
      states: [
        'Blank query (suggested starting questions)',
        'Query running (progress, cancel)',
        'Too many breakdown values (top N + other)',
        'Unverified event selected (badge and owner)',
        'Sampled result (notice with precision)',
      ],
      notes: [
        'Pickers show descriptions and verified status — Event and property pickers show descriptions, volume and verified status from the dictionary.',
        'URL encodes the query so any state can be shared or bookmarked.',
        'Ask in plain words, get an editable query — Natural-language "ask a question" drafts a query that the user can inspect and edit.',
        'Doherty threshold: show partial results quickly; heavy queries run async.',
      ],
    },
    {
      id: 'funnel',
      name: 'Funnel analysis',
      purpose:
        'Conversion through ordered steps, and where people drop off. — See conversion through an ordered set of steps, where people drop off, and how segments differ.',
      layout: shell({
        sidebar: nav(3),
        header: {
          crumbs: ['Funnels'],
          title: 'Activation funnel',
          actions: [btn('Save', 'primary')],
          toolbar: [
            chip('1 Signed up', true),
            chip('2 Created project', true),
            chip('3 Invited teammate', true),
            btn('+ Step', 'ghost'),
            { t: 'spacer', grow: true },
            btn('Within 7 days', 'ghost'),
          ],
        },
        content: stack([
          row(
            [80, 52, 31].map((v) => stack([txt(30, 'xs', `${v}%`), { t: 'image', h: `${v * 2.6}px` }], { grow: true, justify: 'end' })),
            {
              align: 'end',
              gap: 3,
              h: '240px',
              note: 'Bars per step; click a drop-off to see those users',
            },
          ),
          {
            t: 'table',
            cols: 5,
            rows: 4,
            header: ['Segment', 'Step 1', 'Step 2', 'Step 3', 'Overall'],
          },
        ]),
      }),
      patterns: ['report-builder', 'filters', 'dashboard', 'data-table', 'tooltip'],
      states: ['Not enough data', 'Step order ambiguity explained', 'Drill into dropped users (opens cohort)'],
      notes: ['Show time-to-convert distribution.', 'Explain counting method (unique users, any order vs strict).'],
    },
    {
      id: 'retention',
      name: 'Retention',
      purpose: 'Cohort table and curve — of people who started in a week, how many came back in following weeks.',
      layout: shell({
        sidebar: nav(4),
        header: {
          crumbs: ['Retention'],
          title: 'Weekly retention',
          actions: [btn('Save', 'primary')],
          toolbar: [
            chip('Start: Signed up', true),
            chip('Return: Any active event', true),
            { t: 'spacer', grow: true },
            btn('Last 12 weeks', 'ghost'),
          ],
        },
        content: stack([
          chartCard('Retention curve', '160px'),
          {
            t: 'table',
            cols: 9,
            rows: 8,
            header: ['Cohort', 'Users', 'W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'],
          },
        ]),
      }),
      patterns: ['report-builder', 'data-table', 'dashboard', 'tooltip'],
      states: ['Incomplete periods (hatched, labelled)', 'Loading'],
      notes: ['Heat-map cells include the number, so colour is not the only signal.'],
    },
    {
      id: 'user-profile',
      name: 'Users and profile',
      purpose:
        "One person's properties, cohorts and event stream. — Look up a person or account and see their properties, cohorts and event stream for debugging and support.",
      layout: shell({
        sidebar: nav(5),
        header: {
          crumbs: ['Users'],
          title: 'user_8f21…',
          actions: [btn('Delete data', 'ghost')],
        },
        content: row(
          [
            stack([field('Plan', 'Pro'), field('Country', 'DE'), field('First seen', 'Mar 3'), field('Email', '•••• (restricted)')], {
              w: '260px',
              frame: 'card',
              pad: 3,
            }),
            stack(
              [
                { t: 'input', placeholder: 'Filter events', icon: 'search' },
                {
                  t: 'list',
                  rows: 10,
                  leading: 'icon',
                  trailing: 'none',
                  lines: 2,
                },
              ],
              {
                grow: true,
                frame: 'card',
                pad: 3,
                note: 'Event stream, newest first',
              },
            ),
          ],
          { align: 'start', gap: 3 },
        ),
      }),
      patterns: ['search', 'master-detail', 'activity-feed', 'filters', 'confirm-destructive'],
      states: ['PII hidden for restricted viewers', 'Deletion request pending (privacy)', 'Anonymous user merged with identified user'],
      notes: ['Privacy: data deletion is audited and confirmed with the exact scope.', 'Large event streams paginate by time.'],
    },
    {
      id: 'data-dictionary',
      name: 'Data dictionary',
      purpose: 'Govern events and properties: descriptions, owners, verified or deprecated, volume and schema issues.',
      layout: shell({
        sidebar: nav(6),
        header: {
          title: 'Events',
          tabs: ['Events', 'Properties', 'Issues (4)'],
          actions: [btn('Import tracking plan', 'ghost')],
        },
        content: {
          t: 'table',
          cols: 6,
          rows: 11,
          select: true,
          header: ['Event', 'Description', 'Status', 'Owner', '30-day volume', 'Last seen'],
        },
      }),
      patterns: ['tabs', 'search', 'data-table', 'inline-edit', 'status-badge', 'bulk-actions'],
      states: ['Unexpected new event (review queue)', 'Type mismatch on property', 'Deprecated event still being sent'],
      notes: ['Verified badge appears wherever the event is picked, building trust in reports.'],
    },
  ],
  flows: [
    {
      name: 'Answer an ad-hoc question',
      steps: [
        'Open Insights from search or ⌘K.',
        'Pick an event; add a filter and a breakdown.',
        'Adjust the date range; compare to previous period.',
        'Save as report and add to a dashboard or share the link.',
      ],
      patterns: ['command-palette', 'report-builder', 'filters', 'date-range-picker', 'toast'],
    },
    {
      name: 'Investigate a drop-off',
      steps: [
        'Build a funnel of the onboarding steps.',
        'Break down by platform to find the weak segment.',
        'Click the drop-off to save those users as a cohort.',
        'Open individual profiles to see what they did instead.',
      ],
      patterns: ['report-builder', 'data-table', 'master-detail', 'activity-feed'],
    },
    {
      name: 'Set up a metric alert',
      steps: [
        'From a saved report choose "Alert".',
        'Set condition (drops more than 20% day over day) and recipients.',
        'Receive alert with a chart and link back to the report.',
      ],
      patterns: ['modal-dialog', 'form-layout', 'notifications-inbox'],
    },
  ],
  rules: [
    'visual-hierarchy',
    'information-density',
    'color-not-only',
    'contrast-ratio',
    'doherty-threshold',
    'skeletons-over-spinners',
    'feedback-and-system-status',
    'progressive-disclosure',
    'recognition-over-recall',
    'microcopy-clarity',
    'empty-state-design',
  ],
}
