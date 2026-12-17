import type { Pattern, WireNode } from '#/lib/types'

/** One setting: label and help text on the left, the control on the right. */
const setting = (label: string, help: string, control: WireNode): WireNode => ({
  t: 'row', gap: 2, align: 'center', children: [
    { t: 'stack', gap: 0, grow: true, children: [
      { t: 'text', size: 'sm', label },
      { t: 'text', size: 'xs', tone: 'muted', label: help },
    ] },
    control,
  ],
})

/** A label over a value, as in a header fact strip. */
const fact = (label: string, value: string): WireNode => ({
  t: 'stack', gap: 0, children: [
    { t: 'text', size: 'xs', tone: 'muted', label },
    { t: 'text', size: 'sm', label: value },
  ],
})

export const layoutPatterns: Pattern[] = [
  // ───────────────────────────────────────── settings-page
  {
    slug: 'settings-page',
    name: 'Settings page',
    category: 'layout',
    level: 'screen',
    domains: ['saas', 'enterprise', 'dev-tools', 'consumer', 'erp', 'crm'],
    composedOf: ['side-navigation', 'page-header', 'form-layout', 'confirm-destructive', 'toast'],
    aliases: ['preferences', 'account settings', 'admin settings', 'configuration', 'workspace settings', 'options'],
    names: [
      { source: 'apple', name: 'Settings', url: 'https://developer.apple.com/design/human-interface-guidelines/settings' },
      { source: 'material', name: 'Settings', url: 'https://m1.material.io/patterns/settings.html' },
    ],
    description: 'A structured place to view and change account, workspace and product options.',
    beginner: {
      what: 'The part of an app where you change how it works: your name, notifications, billing, who has access. It is split into sections.',
      analogy: 'Like a control panel sorted into labelled drawers.',
      parts: [
        { name: 'Section navigation', what: 'A list of setting groups to jump between.' },
        { name: 'Section header', what: 'The title of the open group.' },
        { name: 'Setting row', what: 'One option: label, short help and its control.' },
        { name: 'Danger zone', what: 'A separate area for risky actions like deleting.' },
        { name: 'Settings search', what: 'A box to find an option by name.' },
        { name: 'Scope label', what: 'Says whether an option affects you or the whole workspace.' },
      ],
    },
    variations: [
      { name: 'Sidebar sections', what: 'A left list of sections; the right side shows the chosen form.', bestFor: 'Desktop SaaS, many sections' },
      { name: 'Card index', what: 'An overview of cards, each opening a focused settings page.', bestFor: 'Very different setting areas' },
      { name: 'Pane toolbar', what: 'A settings window whose toolbar switches between panes.', bestFor: 'Desktop native apps' },
    ],
    useWhen: [
      'Group many options into clearly different sections',
      'Separate personal options from workspace or org options',
      'Give admins one home for security, roles and billing',
    ],
    avoidWhen: [
      'Keep task-specific options inside the task instead',
      'Use a single dialog for two or three options',
      'Avoid copying system-wide settings into your app',
    ],
    a11y: [
      'Mark the open section with aria-current in a nav landmark',
      'Tie help text to controls with aria-describedby',
      'Announce instant-save results in a live region',
      'Explain disabled settings, e.g. "Only owners can change this"',
    ],
    uiSdk: ['navigation-menu', 'switch', 'select', 'input', 'field', 'label', 'radio', 'button', 'alert-dialog', 'toast', 'tabs'],
    related: ['form-layout', 'side-navigation', 'page-header', 'billing-plan', 'permissions-matrix', 'api-keys'],
    rules: ['progressive-disclosure', 'proximity', 'common-region', 'defaults-matter', 'error-prevention', 'microcopy-clarity', 'chunking', 'help-documentation'],
    variants: [
      {
        id: 'github-repo-settings',
        source: 'github',
        variation: 'Sidebar sections',
        name: 'Repository settings',
        summary: 'GitHub: the Settings tab opens a grouped sidebar (Access; Code, planning, and automation; Security; Integrations) beside General, which ends in a Danger Zone.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, subject: true, children: [
            { t: 'stack', gap: 1, pad: 1, frame: 'bar', children: [
              { t: 'text', size: 'sm', label: 'acme / payments-api' },
              { t: 'tabs', items: ['Code', 'Issues 24', 'Pull requests 6', 'Actions', 'Security', 'Insights', 'Settings'], active: 6 },
            ] },
            { t: 'row', gap: 3, pad: 2, children: [
              { t: 'stack', gap: 1, w: '24%', note: 'Section navigation', children: [
                { t: 'chip', label: 'General', active: true },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Access' },
                { t: 'text', size: 'sm', label: 'Collaborators and teams' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Code, planning, and automation' },
                { t: 'text', size: 'sm', label: 'Branches' },
                { t: 'text', size: 'sm', label: 'Actions' },
                { t: 'text', size: 'sm', label: 'Webhooks' },
                { t: 'text', size: 'sm', label: 'Pages' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Security' },
                { t: 'text', size: 'sm', label: 'Secrets and variables' },
                { t: 'text', size: 'xs', tone: 'muted', label: 'Integrations' },
                { t: 'text', size: 'sm', label: 'GitHub Apps' },
              ] },
              { t: 'stack', gap: 2, grow: true, children: [
                { t: 'row', note: 'Section header', children: [{ t: 'text', size: 'lg', label: 'General' }] },
                { t: 'row', gap: 1, align: 'end', note: 'Setting row', children: [
                  { t: 'input', label: 'Repository name', placeholder: 'payments-api', w: '50%' },
                  { t: 'button', label: 'Rename', variant: 'secondary' },
                ] },
                { t: 'text', size: 'sm', label: 'Features' },
                { t: 'checkbox', label: 'Wikis' },
                { t: 'checkbox', on: true, label: 'Issues' },
                { t: 'checkbox', on: true, label: 'Discussions' },
                { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Danger zone', children: [
                  setting('Change repository visibility', 'Now private; changing it affects forks and stars', { t: 'button', label: 'Change visibility', variant: 'secondary' }),
                  { t: 'divider' },
                  setting('Transfer ownership', 'Move it to another user or organization', { t: 'button', label: 'Transfer', variant: 'secondary' }),
                  { t: 'divider' },
                  setting('Archive this repository', 'Mark it archived and read-only.', { t: 'button', label: 'Archive', variant: 'secondary' }),
                  { t: 'divider' },
                  setting('Delete this repository', 'Permanent; you type the repo name to confirm', { t: 'button', label: 'Delete this repository', variant: 'secondary' }),
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Section navigation', 'Section header', 'Setting row', 'Danger zone'],
        do: [
          'Group sidebar items under short section labels',
          'Keep destructive actions in a separate bordered zone',
          'Confirm deletes by typing the repository name',
        ],
        dont: [
          'Mix destructive actions into everyday settings',
          'Rename sidebar groups without updating help docs',
          'Show settings people lack permission to change',
        ],
        sourceUrl: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility',
      },
      {
        id: 'linear-settings',
        source: 'linear',
        variation: 'Sidebar sections',
        name: 'Full-screen settings',
        summary: 'Linear: Settings replaces the app with a sidebar of Account, Administration and team sections; Preferences groups General and Interface and theme options.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 1, pad: 2, w: '24%', frame: 'panel', note: 'Section navigation', children: [
              { t: 'row', note: 'Back to app', children: [{ t: 'button', label: '← Back to app', variant: 'ghost' }] },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Account' },
              { t: 'chip', label: 'Preferences', active: true },
              { t: 'text', size: 'sm', label: 'Profile' },
              { t: 'text', size: 'sm', label: 'Notifications' },
              { t: 'text', size: 'sm', label: 'Security & access' },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Administration' },
              { t: 'text', size: 'sm', label: 'Workspace' },
              { t: 'text', size: 'sm', label: 'Members' },
              { t: 'text', size: 'sm', label: 'Billing' },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Your teams' },
              { t: 'text', size: 'sm', label: 'Payments' },
              { t: 'text', size: 'sm', label: 'Platform' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'row', note: 'Section header', children: [{ t: 'text', size: 'xl', label: 'Preferences' }] },
              { t: 'text', size: 'sm', label: 'General' },
              { t: 'stack', gap: 2, frame: 'card', pad: 2, note: 'Setting row', children: [
                setting('Default home view', 'Opens when you start Linear', { t: 'input', placeholder: 'Active issues', icon: 'chevron', w: '30%' }),
                setting('Display full names', 'Show full names instead of usernames', { t: 'switch', on: true }),
                setting('First day of the week', 'Used in calendars and cycles', { t: 'input', placeholder: 'Monday', icon: 'chevron', w: '30%' }),
                setting('Convert text emoticons into emojis', 'Turns :) into an emoji', { t: 'switch' }),
              ] },
              { t: 'text', size: 'sm', label: 'Interface and theme' },
              { t: 'stack', gap: 2, frame: 'card', pad: 2, children: [
                setting('Font size', 'Applies to the whole app', { t: 'input', placeholder: 'Default', icon: 'chevron', w: '30%' }),
                setting('Use pointer cursors', 'Show a hand over interactive elements', { t: 'switch' }),
                setting('Interface theme', 'Light, dark or follow the system', { t: 'input', placeholder: 'System preference', icon: 'chevron', w: '30%' }),
              ] },
            ] },
          ],
        },
        anatomy: ['Back to app', 'Section navigation', 'Section header', 'Setting row'],
        do: [
          'Separate Account from Administration in the sidebar',
          'Give every option one line of help text',
          'Save toggles instantly with clear feedback',
        ],
        dont: [
          'Hide the way back to the app',
          'Show admin sections to members who cannot use them',
          'Put workspace defaults under personal preferences',
        ],
        sourceUrl: 'https://linear.app/docs/account-preferences',
      },
      {
        id: 'notion-settings-modal',
        source: 'notion',
        variation: 'Sidebar sections',
        name: 'Settings modal with search',
        summary: 'Notion: Settings opens as a large modal with search at the top left, then Account and Workspace sections; results highlight the matching setting.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', children: [{ t: 'text', size: 'sm', label: 'Acme HQ' }] },
            { t: 'overlay', place: 'center', note: 'Settings modal', children: [
              { t: 'row', gap: 0, frame: 'card', w: '86%', subject: true, children: [
                { t: 'stack', gap: 1, pad: 2, w: '28%', frame: 'panel', note: 'Section navigation', children: [
                  { t: 'row', note: 'Settings search', children: [{ t: 'input', placeholder: 'Search', icon: 'search', grow: true }] },
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Account' },
                  { t: 'text', size: 'sm', label: 'Priya Nair' },
                  { t: 'text', size: 'sm', label: 'Preferences' },
                  { t: 'text', size: 'sm', label: 'Notifications' },
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Workspace' },
                  { t: 'chip', label: 'General', active: true },
                  { t: 'text', size: 'sm', label: 'People' },
                  { t: 'text', size: 'sm', label: 'Sidebar' },
                  { t: 'text', size: 'sm', label: 'Security' },
                ] },
                { t: 'stack', gap: 2, pad: 3, grow: true, children: [
                  { t: 'row', note: 'Section header', children: [{ t: 'text', size: 'lg', label: 'General' }] },
                  { t: 'stack', gap: 2, note: 'Setting row', children: [
                    { t: 'input', label: 'Name', placeholder: 'Acme HQ' },
                    setting('Icon', 'Shown in the sidebar and emails', { t: 'avatar', size: 'md' }),
                    setting('Allowed email domains', 'People with these emails join automatically', { t: 'input', placeholder: 'acme.com', w: '35%' }),
                    setting('Export all workspace content', 'HTML, Markdown and CSV', { t: 'button', label: 'Export', variant: 'secondary' }),
                  ] },
                  { t: 'row', note: 'Scope label', children: [{ t: 'badge', label: 'Workspace owners only' }] },
                  { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Danger zone', children: [
                    setting('Delete entire workspace', 'Removes all pages for every member', { t: 'button', label: 'Delete workspace', variant: 'secondary' }),
                  ] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Settings modal', 'Settings search', 'Section navigation', 'Section header', 'Setting row', 'Scope label', 'Danger zone'],
        do: [
          'Search setting names, descriptions and page titles',
          'Highlight the found setting briefly after jumping',
          'Show each result’s path, like Workspace / General',
        ],
        dont: [
          'Show settings people cannot change in search results',
          'Hide admin-only settings without saying why',
          'Put workspace deletion next to everyday options',
        ],
        sourceUrl: 'https://www.notion.com/help/workspace-settings',
      },
      {
        id: 'stripe-settings-index',
        source: 'stripe',
        variation: 'Card index',
        name: 'Settings overview',
        summary: 'Stripe: Settings is an index in three groups (Personal, Account and Product settings), each a grid of links to focused pages.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, note: 'Settings index', subject: true, children: [
            { t: 'text', size: 'xl', label: 'Settings' },
            { t: 'stack', gap: 1, note: 'Personal settings', children: [
              { t: 'text', size: 'sm', label: 'Personal settings' },
              { t: 'grid', cols: 3, gap: 2, children: [
                { t: 'stack', gap: 0, pad: 2, frame: 'card', note: 'Setting card', children: [
                  { t: 'text', size: 'sm', label: 'Personal details' },
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Password, sessions, communication preferences' },
                ] },
              ] },
            ] },
            { t: 'stack', gap: 1, note: 'Account settings', children: [
              { t: 'text', size: 'sm', label: 'Account settings' },
              { t: 'grid', cols: 3, gap: 2, children: [
                { t: 'stack', gap: 0, pad: 2, frame: 'card', children: [{ t: 'text', size: 'sm', label: 'Business' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Account details, public info, payouts' }] },
                { t: 'stack', gap: 0, pad: 2, frame: 'card', children: [{ t: 'text', size: 'sm', label: 'Team and security' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Invite members, roles, 2FA' }] },
                { t: 'stack', gap: 0, pad: 2, frame: 'card', children: [{ t: 'text', size: 'sm', label: 'Branding' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Logo, icon, colours' }] },
                { t: 'stack', gap: 0, pad: 2, frame: 'card', children: [{ t: 'text', size: 'sm', label: 'Compliance and documents' }, { t: 'text', size: 'xs', tone: 'muted', label: 'PCI details, uploads, exports' }] },
                { t: 'stack', gap: 0, pad: 2, frame: 'card', children: [{ t: 'text', size: 'sm', label: 'Beta features' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Get early access' }] },
              ] },
            ] },
            { t: 'stack', gap: 1, note: 'Product settings', children: [
              { t: 'text', size: 'sm', label: 'Product settings' },
              { t: 'grid', cols: 3, gap: 2, children: [
                { t: 'stack', gap: 0, pad: 2, frame: 'card', children: [{ t: 'text', size: 'sm', label: 'Payments' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Checkout, payment methods, currency' }] },
                { t: 'stack', gap: 0, pad: 2, frame: 'card', children: [{ t: 'text', size: 'sm', label: 'Billing' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Subscriptions, invoices, customer portal' }] },
                { t: 'stack', gap: 0, pad: 2, frame: 'card', children: [{ t: 'text', size: 'sm', label: 'Radar' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Fraud rules and reviews' }] },
                { t: 'stack', gap: 0, pad: 2, frame: 'card', children: [{ t: 'text', size: 'sm', label: 'Tax' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Head office, tax codes, behaviour' }] },
                { t: 'stack', gap: 0, pad: 2, frame: 'card', children: [{ t: 'text', size: 'sm', label: 'Connect' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Platform and connected accounts' }] },
                { t: 'stack', gap: 0, pad: 2, frame: 'card', children: [{ t: 'text', size: 'sm', label: 'Sigma' }, { t: 'text', size: 'xs', tone: 'muted', label: 'Custom reports subscription' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Settings index', 'Personal settings', 'Account settings', 'Product settings', 'Setting card'],
        do: [
          'Split personal, business and product settings',
          'Describe each card’s contents in a few words',
          'Show product settings only for products in use',
        ],
        dont: [
          'Mix personal and business options on one card',
          'Use vague card titles like "Other"',
          'Nest an index inside another index',
        ],
        sourceUrl: 'https://docs.stripe.com/dashboard/basics',
      },
      {
        id: 'apple-settings-window',
        source: 'apple',
        variation: 'Pane toolbar',
        name: 'macOS settings window',
        summary: 'Apple HIG: ⌘, opens a settings window whose fixed toolbar switches panes; the title names the pane and the last pane is restored.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 0, frame: 'card', subject: true, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', note: 'Window title', children: [
              { t: 'text', w: 10, size: 'xs', tone: 'muted', label: '● ● ●' },
              { t: 'spacer', grow: true },
              { t: 'text', size: 'sm', label: 'General' },
              { t: 'spacer', grow: true },
            ] },
            { t: 'row', gap: 3, pad: 1, justify: 'center', frame: 'bar', note: 'Pane toolbar', children: [
              { t: 'stack', gap: 0, align: 'center', note: 'Active pane', children: [{ t: 'icon', size: 'md' }, { t: 'text', size: 'xs', label: 'General' }] },
              { t: 'stack', gap: 0, align: 'center', children: [{ t: 'icon', size: 'md' }, { t: 'text', size: 'xs', label: 'Accounts' }] },
              { t: 'stack', gap: 0, align: 'center', children: [{ t: 'icon', size: 'md' }, { t: 'text', size: 'xs', label: 'Notifications' }] },
              { t: 'stack', gap: 0, align: 'center', children: [{ t: 'icon', size: 'md' }, { t: 'text', size: 'xs', label: 'Advanced' }] },
            ] },
            { t: 'stack', gap: 2, pad: 3, note: 'Setting row', children: [
              setting('Default calendar', 'New events go here', { t: 'input', placeholder: 'Work', icon: 'chevron', w: '40%' }),
              setting('Start week on', 'Used in month view', { t: 'input', placeholder: 'Monday', icon: 'chevron', w: '40%' }),
              setting('Show week numbers', 'In the sidebar calendar', { t: 'checkbox', on: true }),
              setting('Open at login', 'Launch when you sign in', { t: 'checkbox' }),
            ] },
          ],
        },
        anatomy: ['Window title', 'Pane toolbar', 'Active pane', 'Setting row'],
        do: [
          'Open settings with Command-Comma',
          'Name the window after the visible pane',
          'Reopen the pane people viewed last',
        ],
        dont: [
          'Put a settings button in the main toolbar',
          'Let people customise the settings toolbar',
          'Enable minimise and zoom on the settings window',
        ],
        sourceUrl: 'https://developer.apple.com/design/human-interface-guidelines/settings',
      },
      {
        id: 'clickup-admin-settings',
        source: 'clickup',
        variation: 'Sidebar sections',
        name: 'All settings',
        summary: 'ClickUp: one All settings sidebar groups Workspace admin, features and your own account; each page shows cards of label, value and Edit rows.',
        frame: 'desktop',
        layout: { t: 'row', gap: 0, subject: true, children: [
          { t: 'stack', gap: 1, pad: 2, w: '220px', frame: 'panel', note: 'Grouped settings nav', children: [
            { t: 'text', size: 'xs', tone: 'muted', label: 'Northwind' },
            { t: 'text', size: 'sm', label: 'Settings' }, { t: 'text', size: 'sm', tone: 'muted', label: 'People' }, { t: 'text', size: 'sm', tone: 'muted', label: 'Teams' },
            { t: 'text', size: 'sm', tone: 'muted', label: 'Security & Permissions' }, { t: 'text', size: 'sm', tone: 'muted', label: 'Billing' }, { t: 'text', size: 'sm', tone: 'muted', label: 'Trash' },
            { t: 'text', size: 'xs', tone: 'muted', label: 'Features' },
            { t: 'text', size: 'sm', tone: 'muted', label: 'Custom Fields' }, { t: 'text', size: 'sm', tone: 'muted', label: 'Tag Manager' }, { t: 'text', size: 'sm', tone: 'muted', label: 'Templates' },
            { t: 'text', size: 'xs', tone: 'muted', label: 'Ana Silva' },
            { t: 'text', size: 'sm', tone: 'muted', label: 'My Settings' }, { t: 'text', size: 'sm', tone: 'muted', label: 'Notifications' },
          ] },
          { t: 'stack', gap: 3, pad: 3, grow: true, children: [
            { t: 'text', size: 'lg', w: 30, label: 'Workspace settings' },
            { t: 'stack', gap: 2, pad: 2, frame: 'card', note: 'Settings card', children: [
              { t: 'text', size: 'sm', label: 'Workspace' },
              { t: 'stack', gap: 0, note: 'Setting row', children: [
                setting('Workspace name', 'Northwind', { t: 'row', note: 'Edit action', children: [{ t: 'button', label: 'Edit', variant: 'ghost' }] }),
              ] },
              { t: 'divider' },
              setting('Workspace URL', 'app.example.com/northwind', { t: 'button', label: 'Edit', variant: 'ghost' }),
              { t: 'divider' },
              setting('Owner', 'Ana Silva', { t: 'button', label: 'Transfer', variant: 'ghost' }),
            ] },
            { t: 'stack', gap: 2, pad: 2, frame: 'card', children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', size: 'sm', w: 40, label: 'Two-factor authentication' }, { t: 'badge', label: 'Recommended', tone: 'accent' }] },
              setting('Authenticator app', 'Ask for a code at every sign-in', { t: 'switch', on: true }),
              setting('Text message', 'Send codes by SMS', { t: 'switch', on: false }),
            ] },
            { t: 'stack', gap: 2, pad: 2, frame: 'card', children: [
              { t: 'text', size: 'sm', label: 'Danger zone' },
              setting('Delete Workspace', 'Removes all Spaces, tasks and Docs', { t: 'button', label: 'Delete', variant: 'secondary' }),
            ] },
          ] },
        ] },
        anatomy: ['Grouped settings nav', 'Settings card', 'Setting row', 'Edit action'],
        do: [
          'Group the settings nav by whose settings they are',
          'Show the current value beside each label',
          'Mark security settings with a status badge',
        ],
        dont: [
          'Show admin-only groups to people who cannot change them',
          'Hide Edit behind hover on touch screens',
          'Mix Workspace and personal settings in one card',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/10853931837335-Workspace-and-account-settings',
      },
    ],
  },

  // ───────────────────────────────────────── page-header
  {
    slug: 'page-header',
    name: 'Page header',
    category: 'layout',
    level: 'component',
    domains: ['saas', 'enterprise', 'erp', 'crm', 'dev-tools', 'project-management'],
    composedOf: ['breadcrumbs', 'tabs', 'status-badge', 'popover-menu'],
    aliases: ['title bar', 'page title', 'object header', 'record header', 'hero header', 'header actions'],
    names: [
      { source: 'primer', name: 'PageHeader', url: 'https://primer.style/product/components/page-header/' },
      { source: 'salesforce', name: 'Page Headers', url: 'https://www.lightningdesignsystem.com/components/page-headers/' },
      { source: 'shopify', name: 'Page', url: 'https://shopify.dev/docs/api/app-home/polaris-web-components/structure/page' },
      { source: 'atlassian', name: 'Page header', url: 'https://atlassian.design/components/page-header' },
      { source: 'fiori', name: 'Dynamic page header', url: 'https://www.sap.com/design-system/fiori-design-web/v1-154/page-types/floorplans/object-page/usage' },
    ],
    description: 'The top of a page: where you are, what this is, what you can do.',
    beginner: {
      what: 'The strip at the top of a page with its title, a trail back to parent pages, and the main buttons.',
      analogy: 'Like a folder label: name, drawer and an "urgent" sticker.',
      parts: [
        { name: 'Breadcrumbs', what: 'A trail of links back to parent pages.' },
        { name: 'Title', what: 'The name of the page or record.' },
        { name: 'Status badge', what: 'A small label for the state, like Draft.' },
        { name: 'Metadata', what: 'Short facts under the title: owner, dates, IDs.' },
        { name: 'Primary action', what: 'The single most important button.' },
        { name: 'Secondary actions', what: 'Less common buttons, often in a "⋯" menu.' },
        { name: 'Page tabs', what: 'Tabs switching between areas of the same thing.' },
      ],
    },
    variations: [
      { name: 'Title with actions', what: 'Title on the left; primary and secondary actions on the right.', bestFor: 'Lists and simple detail pages' },
      { name: 'Object header', what: 'A record header with status and key fields as a fact strip.', bestFor: 'ERP and CRM records' },
      { name: 'Header with tabs', what: 'Title and context above a tab row of sub-pages.', bestFor: 'Repositories, projects, multi-area objects' },
    ],
    useWhen: [
      'Give every page a clear title and action home',
      'Surface a record’s status and key facts first',
      'Offer a way back up deep hierarchies',
    ],
    avoidWhen: [
      'Skip it on full-bleed canvases like maps',
      'Use compact title bars in modals and drawers',
      'Avoid stacking two headers on one page',
    ],
    a11y: [
      'Make the title the page’s only h1',
      'Label breadcrumbs as a nav with aria-current',
      'Name overflow menus, e.g. "More actions for PO-10482"',
      'Keep sticky headers from hiding focused elements',
    ],
    uiSdk: ['button', 'menu', 'tabs', 'navigation-menu', 'tooltip', 'avatar'],
    related: ['breadcrumbs', 'tabs', 'status-badge', 'app-shell', 'record-page', 'settings-page'],
    rules: ['visual-hierarchy', 'one-primary-action', 'type-scale', 'alignment-grid', 'consistency', 'information-density', 'aesthetic-minimalist', 'focal-point'],
    variants: [
      {
        id: 'primer-page-header',
        source: 'primer',
        variation: 'Title with actions',
        name: 'PageHeader',
        summary: 'Primer: PageHeader slots a context area, leading visual, title, trailing visual, actions, description and an UnderlineNav navigation slot, reflowing by viewport.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, children: [
            { t: 'stack', gap: 2, subject: true, children: [
              { t: 'row', note: 'Context area', children: [{ t: 'button', label: '‹ Pull requests', variant: 'link' }] },
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'row', note: 'Leading visual', children: [{ t: 'icon', size: 'md' }] },
                { t: 'row', note: 'Title', children: [{ t: 'text', size: 'xl', label: 'Add retry backoff to webhook worker' }] },
                { t: 'text', size: 'xl', tone: 'muted', label: '#4821' },
                { t: 'spacer', grow: true },
                { t: 'row', gap: 1, note: 'Actions', children: [
                  { t: 'button', label: 'Edit', variant: 'secondary' },
                  { t: 'button', label: 'Code ▾', variant: 'primary' },
                ] },
              ] },
              { t: 'row', gap: 1, align: 'center', note: 'Description', children: [
                { t: 'badge', label: 'Open', tone: 'accent' },
                { t: 'text', size: 'sm', tone: 'muted', label: 'maya-chen wants to merge 3 commits into main from retry-backoff' },
              ] },
              { t: 'row', note: 'Navigation', children: [{ t: 'tabs', items: ['Conversation 12', 'Commits 3', 'Checks 14', 'Files changed 8'], active: 0 }] },
            ] },
            { t: 'grid', cols: '3fr 1fr', gap: 2, children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'text', size: 'sm', label: 'maya-chen commented 2 days ago' }, { t: 'text', lines: 3 }] },
              { t: 'stack', gap: 1, children: [fact('Reviewers', 'leo-m, ines-o'), fact('Labels', 'payments, reliability')] },
            ] },
          ],
        },
        anatomy: ['Context area', 'Leading visual', 'Title', 'Actions', 'Description', 'Navigation'],
        do: [
          'Use the large title size for user-generated titles',
          'Show a parent link on narrow screens only',
          'Put sub-page navigation in the navigation slot',
        ],
        dont: [
          'Render more than one page title',
          'Add a bottom border when navigation is shown',
          'Show leading and trailing actions on narrow screens',
        ],
        sourceUrl: 'https://primer.style/product/components/page-header/',
      },
      {
        id: 'polaris-page',
        source: 'shopify',
        variation: 'Title with actions',
        name: 'Page header',
        summary: 'Shopify admin: the page header combines a back action, title with status badge, a primary action, secondary actions, grouped "More actions" and previous/next pagination.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, children: [
            { t: 'row', gap: 1, align: 'center', subject: true, children: [
              { t: 'row', note: 'Back action', children: [{ t: 'button', label: '←', variant: 'icon' }] },
              { t: 'row', note: 'Title', children: [{ t: 'text', size: 'lg', label: 'Classic Leather Jacket' }] },
              { t: 'row', note: 'Status badge', children: [{ t: 'badge', label: 'Active', tone: 'accent' }] },
              { t: 'spacer', grow: true },
              { t: 'row', gap: 1, note: 'Secondary actions', children: [
                { t: 'button', label: 'Duplicate', variant: 'ghost' },
                { t: 'button', label: 'Preview', variant: 'ghost' },
                { t: 'button', label: 'More actions ▾', variant: 'ghost' },
              ] },
              { t: 'row', note: 'Primary action', children: [{ t: 'button', label: 'Save', variant: 'primary' }] },
              { t: 'row', gap: 0, note: 'Pagination', children: [
                { t: 'button', label: '‹', variant: 'icon' },
                { t: 'button', label: '›', variant: 'icon' },
              ] },
            ] },
            { t: 'grid', cols: '2fr 1fr', gap: 2, children: [
              { t: 'stack', gap: 2, children: [
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'input', label: 'Title', placeholder: 'Classic Leather Jacket' }, { t: 'input', label: 'Description', multiline: true }] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'text', size: 'sm', label: 'Media' }, { t: 'grid', cols: 4, gap: 1, children: [{ t: 'image', ratio: '1/1' }, { t: 'image', ratio: '1/1' }, { t: 'image', ratio: '1/1' }, { t: 'image', ratio: '1/1' }] }] },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [fact('Status', 'Active'), fact('Vendor', 'Northwind Goods'), fact('Product type', 'Outerwear')] },
            ] },
          ],
        },
        anatomy: ['Back action', 'Title', 'Status badge', 'Secondary actions', 'Primary action', 'Pagination'],
        do: [
          'Link back to the parent page by name',
          'Put status in a badge beside the title',
          'Group overflow actions under "More actions"',
        ],
        dont: [
          'Hide the page’s only heading',
          'Duplicate navigation inside action groups',
          'Offer more than one primary action',
        ],
        sourceUrl: 'https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/page',
      },
      {
        id: 'fiori-object-page-header',
        source: 'fiori',
        variation: 'Object header',
        name: 'Object page dynamic header',
        summary: 'SAP Fiori: the dynamic header holds breadcrumbs, title, subtitle, global actions and collapsible facets (form, key value, progress) above an anchor bar.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'text', size: 'sm', label: 'Northwind' },
              { t: 'text', size: 'sm', label: 'Manage Purchase Orders' },
              { t: 'spacer', grow: true },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 1, pad: 2, frame: 'panel', subject: true, children: [
              { t: 'row', note: 'Breadcrumbs', children: [{ t: 'text', size: 'xs', label: 'Purchase Orders / 4500012345' }] },
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'stack', gap: 0, note: 'Title', children: [
                  { t: 'text', size: 'lg', label: 'Office Supplies – Q3 Restock' },
                  { t: 'text', size: 'sm', tone: 'muted', label: 'Purchase Order 4500012345' },
                ] },
                { t: 'spacer', grow: true },
                { t: 'row', gap: 1, note: 'Header toolbar', children: [
                  { t: 'button', label: 'Edit', variant: 'primary' },
                  { t: 'button', label: 'Delete', variant: 'ghost' },
                  { t: 'button', label: 'Copy', variant: 'ghost' },
                  { t: 'button', label: '⋯', variant: 'icon' },
                ] },
              ] },
              { t: 'row', gap: 4, align: 'start', note: 'Header content', children: [
                { t: 'avatar', size: 'lg' },
                { t: 'stack', gap: 0, note: 'Metadata', children: [fact('Supplier', 'Contoso Office Ltd'), fact('Company code', '1010 Berlin'), fact('Purchasing group', '002 Office')] },
                { t: 'stack', gap: 0, note: 'Key value facet', children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'Open items' }, { t: 'text', size: 'xl', label: '6' }] },
                { t: 'stack', gap: 0, children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'Status' }, { t: 'badge', label: 'Awaiting approval' }] },
                { t: 'stack', gap: 0, w: '18%', children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'Delivered' }, { t: 'progress', value: 40 }, { t: 'text', size: 'xs', tone: 'muted', label: '4 of 10 items' }] },
              ] },
              { t: 'row', justify: 'center', note: 'Collapse indicator', children: [{ t: 'button', label: '⌃', variant: 'icon' }] },
            ] },
            { t: 'row', gap: 1, pad: 1, align: 'center', note: 'Anchor bar', children: [
              { t: 'tabs', items: ['General Information', 'Items', 'Delivery', 'Approvals', 'Attachments'], active: 1 },
              { t: 'spacer', grow: true },
              { t: 'button', label: '⋯', variant: 'icon' },
            ] },
            { t: 'stack', gap: 1, pad: 2, children: [
              { t: 'text', size: 'md', label: 'Items (4)' },
              { t: 'table', cols: 5, rows: 4, header: ['Item', 'Material', 'Quantity', 'Net price', 'Delivery date'] },
            ] },
            { t: 'row', gap: 1, pad: 1, frame: 'bar', note: 'Footer toolbar', children: [
              { t: 'spacer', grow: true },
              { t: 'button', label: 'Approve', variant: 'secondary' },
              { t: 'button', label: 'Reject', variant: 'secondary' },
            ] },
          ],
        },
        anatomy: ['Breadcrumbs', 'Title', 'Header toolbar', 'Header content', 'Metadata', 'Key value facet', 'Collapse indicator', 'Anchor bar', 'Footer toolbar'],
        do: [
          'Use the dynamic header, not the legacy object header',
          'Keep form facets to five label-value pairs',
          'Put Approve and Reject in the footer after review',
        ],
        dont: [
          'Truncate facet text; let facets wrap instead',
          'Add an emphasised button next to Approve and Reject',
          'Show more than one image facet',
        ],
        sourceUrl: 'https://www.sap.com/design-system/fiori-design-web/v1-154/page-types/floorplans/object-page/usage',
      },
      {
        id: 'salesforce-highlights-panel',
        source: 'salesforce',
        variation: 'Object header',
        name: 'Highlights panel',
        summary: 'Salesforce: the highlights panel shows the compact layout’s first field in bold at top, the next few fields below, and record actions.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', note: 'Navigation bar', children: [
              { t: 'button', label: '⋮⋮⋮', variant: 'icon' },
              { t: 'text', size: 'sm', label: 'Sales' },
              { t: 'tabs', items: ['Home', 'Opportunities', 'Accounts', 'Contacts', 'Reports'], active: 1 },
            ] },
            { t: 'stack', gap: 2, pad: 2, frame: 'card', subject: true, children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'icon', size: 'md' },
                { t: 'stack', gap: 0, note: 'Primary field', children: [
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Opportunity' },
                  { t: 'text', size: 'lg', label: 'Contoso – 500 Laptops' },
                ] },
                { t: 'spacer', grow: true },
                { t: 'row', gap: 1, note: 'Actions', children: [
                  { t: 'button', label: '+ Follow', variant: 'secondary' },
                  { t: 'button', label: 'Edit', variant: 'secondary' },
                  { t: 'button', label: 'New Note', variant: 'secondary' },
                  { t: 'button', label: 'Clone', variant: 'secondary' },
                  { t: 'button', label: '▾', variant: 'icon' },
                ] },
              ] },
              { t: 'grid', cols: 5, gap: 2, note: 'Compact layout fields', children: [
                fact('Account Name', 'Contoso Ltd'),
                fact('Close Date', '30/09/2026'),
                fact('Probability (%)', '60%'),
                fact('Stage', 'Proposal/Price Quote'),
                fact('Opportunity Owner', 'Priya Nair'),
              ] },
            ] },
            { t: 'grid', cols: '2fr 1fr', gap: 2, pad: 2, children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                { t: 'tabs', items: ['Activity', 'Chatter', 'Details'], active: 0 },
                { t: 'list', rows: 4, leading: 'icon', lines: 2 },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Related lists', children: [
                { t: 'text', size: 'sm', label: 'Contact Roles (3)' },
                { t: 'text', size: 'sm', label: 'Products (2)' },
                { t: 'text', size: 'sm', label: 'Quotes (1)' },
                { t: 'text', size: 'sm', label: 'Files (4)' },
              ] },
            ] },
          ],
        },
        anatomy: ['Navigation bar', 'Primary field', 'Actions', 'Compact layout fields', 'Related lists'],
        do: [
          'Put the record’s identifying field first',
          'Pick fields people check at a glance',
          'Show fewer fields on smaller screens',
        ],
        dont: [
          'Fill the panel with long text fields',
          'Repeat the same fields in the details below',
          'Hide the most common actions in the overflow',
        ],
        sourceUrl: 'https://trailhead.salesforce.com/content/learn/modules/lex_customization/lex_customization_compact_layouts',
      },
      {
        id: 'github-repo-header',
        source: 'github',
        variation: 'Header with tabs',
        name: 'Repository header',
        summary: 'GitHub: owner/name with a visibility label, Notifications, Fork and Star counts, then tabs (Code, Issues, Pull requests, Actions, Insights) with counts.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, frame: 'bar', subject: true, children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'icon' },
                { t: 'row', note: 'Title', children: [{ t: 'text', size: 'lg', label: 'vercel / next.js' }] },
                { t: 'row', note: 'Visibility label', children: [{ t: 'badge', label: 'Public' }] },
                { t: 'spacer', grow: true },
                { t: 'row', gap: 1, note: 'Repository actions', children: [
                  { t: 'button', label: '🔔 Notifications', variant: 'secondary' },
                  { t: 'button', label: 'Fork 32.2k', variant: 'secondary' },
                  { t: 'button', label: '☆ Star 144k', variant: 'secondary' },
                ] },
              ] },
              { t: 'row', note: 'Page tabs', children: [
                { t: 'tabs', items: ['Code', 'Issues 1.1k', 'Pull requests 3.1k', 'Discussions', 'Actions', 'Security and quality 87', 'Insights'], active: 0 },
              ] },
            ] },
            { t: 'grid', cols: '3fr 1fr', gap: 3, pad: 2, children: [
              { t: 'stack', gap: 1, children: [
                { t: 'row', gap: 1, children: [
                  { t: 'button', label: 'canary ▾', variant: 'secondary' },
                  { t: 'text', size: 'sm', tone: 'muted', label: 'Branches · Tags' },
                  { t: 'spacer', grow: true },
                  { t: 'button', label: 'Code ▾', variant: 'primary' },
                ] },
                { t: 'table', cols: 3, rows: 7, header: ['Name', 'Last commit message', 'Updated'] },
              ] },
              { t: 'stack', gap: 1, children: [
                { t: 'text', size: 'sm', label: 'About' },
                { t: 'text', size: 'sm', tone: 'muted', label: 'The React Framework' },
                fact('Stars', '144k'),
                fact('Watchers', '1.6k'),
                fact('Forks', '32.2k'),
              ] },
            ] },
          ],
        },
        anatomy: ['Title', 'Visibility label', 'Repository actions', 'Page tabs'],
        do: [
          'Show counts on tabs that hold work queues',
          'Keep social actions with their counts together',
          'Collapse extra tabs into an overflow menu',
        ],
        dont: [
          'Show Settings to people without admin access',
          'Hide visibility; label public and private clearly',
          'Let tab counts lag far behind reality',
        ],
        sourceUrl: 'https://github.com/vercel/next.js',
      },
      {
        id: 'clickup-location-header',
        source: 'clickup',
        variation: 'Header with tabs',
        name: 'Location header',
        summary: 'ClickUp: the location header pairs a breadcrumb title and star with quick actions such as Automations, Ask and Share, above the Views Bar.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 2, children: [
            { t: 'stack', gap: 1, subject: true, children: [
              { t: 'row', gap: 1, align: 'center', children: [
                { t: 'row', gap: 1, align: 'center', note: 'Breadcrumbs', children: [
                  { t: 'text', w: 12, size: 'sm', tone: 'muted', label: 'Marketing /' },
                  { t: 'text', w: 12, size: 'sm', tone: 'muted', label: 'Campaigns /' },
                ] },
                { t: 'row', gap: 1, align: 'center', note: 'Title', children: [
                  { t: 'text', w: 15, size: 'md', label: 'Spring launch' },
                  { t: 'button', variant: 'icon', label: 'Favorite' },
                  { t: 'button', variant: 'icon', label: 'Location settings' },
                ] },
                { t: 'spacer', grow: true },
                { t: 'row', gap: 1, align: 'center', note: 'Secondary actions', children: [
                  { t: 'button', variant: 'ghost', label: 'SyncUp' },
                  { t: 'button', variant: 'ghost', label: 'Agents' },
                  { t: 'button', variant: 'ghost', label: 'Automations' },
                  { t: 'button', variant: 'ghost', label: 'Ask' },
                ] },
                { t: 'row', gap: 0, note: 'Primary action', children: [{ t: 'button', variant: 'primary', label: 'Share' }] },
              ] },
              { t: 'row', gap: 1, align: 'center', note: 'Metadata', children: [
                { t: 'chip', label: '+ Description' },
                { t: 'chip', label: '+ Assignee' },
                { t: 'chip', label: 'Apr 2 → May 15' },
                { t: 'chip', label: 'Priority: High' },
              ] },
              { t: 'row', gap: 0, note: 'Page tabs', children: [{ t: 'tabs', items: ['Overview', 'List', 'Board', 'Calendar', '+ View'], active: 1, style: 'underline' }] },
            ] },
            { t: 'table', cols: 4, rows: 6, header: ['Name', 'Assignee', 'Due date', 'Priority'] },
          ],
        },
        anatomy: ['Breadcrumbs', 'Title', 'Metadata', 'Secondary actions', 'Primary action', 'Page tabs'],
        do: [
          'Show the parent locations as clickable crumbs',
          'Keep Share as the one filled button',
          'Open location settings from a menu beside the name',
          'Let people favourite the location from the header',
        ],
        dont: [
          'Repeat view tabs among the header actions',
          'Hide Share inside an overflow menu',
          'Truncate the current location before its parents',
        ],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/13082834865431-Intro-to-location-header',
      },
    ],
  },
]
