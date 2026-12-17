import type { Pattern } from '#/lib/types'

// All secrets, keys and codes below are obvious placeholders (EXAMPLE / •••). Never put a real-looking secret here.

export const settingsAccountsPatterns: Pattern[] = [
  // ───────────────────────────────────────── api-keys
  {
    slug: 'api-keys',
    name: 'API keys & access tokens',
    category: 'layout',
    level: 'screen',
    domains: ['saas', 'dev-tools', 'enterprise', 'commerce'],
    composedOf: ['data-table', 'modal-dialog', 'confirm-destructive', 'popover-menu'],
    aliases: ['access tokens', 'personal access token', 'developer keys', 'secret keys', 'api credentials', 'token management'],
    names: [
      { source: 'stripe', name: 'API keys', url: 'https://docs.stripe.com/keys' },
      { source: 'github', name: 'Personal access tokens', url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens' },
      { source: 'vercel', name: 'Access tokens', url: 'https://vercel.com/docs/accounts/access-tokens' },
      { source: 'linear', name: 'Personal API keys', url: 'https://linear.app/docs/security-and-access' },
    ],
    description: 'Create, scope, show once, expire and revoke secrets that let code act for you.',
    beginner: {
      what: 'A settings screen where you make a secret password for a program, limit what it can do, and switch it off later.',
      analogy: 'Like a spare key that only opens the front door.',
      parts: [
        { name: 'Key list', what: 'Table of existing keys: name, created, last used.' },
        { name: 'Create key button', what: 'Starts making a new key.' },
        { name: 'Scope picker', what: 'Limits what the key may do, like read only or one project.' },
        { name: 'Expiry setting', what: 'When the key stops working on its own.' },
        { name: 'Reveal-once secret', what: 'The key, shown one time with a copy button.' },
        { name: 'Revoke action', what: 'Kills a key at once so it stops working.' },
      ],
    },
    variations: [
      { name: 'Keys table', what: 'All keys in one table; row menus reveal, rotate or expire them.', bestFor: 'Several key types per environment' },
      { name: 'Token generator page', what: 'Full-page form for name, expiry, resources and permissions, then one-time reveal.', bestFor: 'Many resources, careful least privilege' },
      { name: 'Compact create form', what: 'Small form or dialog: name, one scope, expiry, then token shown once.', bestFor: 'Few scopes, create in seconds' },
    ],
    useWhen: [
      'Offer an API or CLI that needs non-password credentials',
      'Give different scripts different reach, like read only',
      'Show security teams which keys exist and when they were used',
    ],
    avoidWhen: [
      'Prefer an OAuth install when users can grant access without secrets',
      'Skip it for first-party clients that can reuse the session',
      'Avoid reveal-later if you cannot store only a hash',
    ],
    a11y: [
      'Pair the secret with a labelled Copy button and announce "Copied"',
      'State in text that the secret will not be shown again',
      'Name the key in the revoke dialog; return focus afterwards',
      'Use real radio groups or selects for each permission level',
    ],
    uiSdk: ['button', 'dialog', 'alert-dialog', 'menu', 'select', 'radio', 'input', 'field', 'tooltip', 'toast'],
    related: ['settings-page', 'webhooks', 'confirm-destructive', 'audit-log', 'permissions-matrix', 'two-factor-setup'],
    rules: ['error-prevention', 'defaults-matter', 'progressive-disclosure', 'microcopy-clarity', 'feedback-and-system-status', 'undo-over-confirm'],
    variants: [
      {
        id: 'stripe-api-keys',
        source: 'stripe',
        variation: 'Keys table',
        name: 'API keys page',
        summary: 'Stripe: Create secret key steps through usage, permissions (template, custom or full access) and name; live tokens can’t be revealed again.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'row', align: 'center', justify: 'between', children: [
              { t: 'text', size: 'lg', label: 'API keys', w: 30 },
              { t: 'row', gap: 1, note: 'Create key button', children: [{ t: 'button', label: 'Create secret key', variant: 'primary' }] },
            ] },
            { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Key list', children: [
              { t: 'text', size: 'sm', label: 'API keys' },
              { t: 'table', cols: 5, rows: 4, header: ['Name', 'Token', 'Permissions', 'Last used', 'Expires'] },
            ] },
            { t: 'overlay', place: 'center', note: 'stepped create dialog', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '480px', children: [
                { t: 'text', size: 'md', label: 'Assign permissions to your key' },
                { t: 'stack', gap: 1, note: 'Scope picker', children: [
                  { t: 'radio', label: 'Permission template: One-time payments', on: true },
                  { t: 'radio', label: 'Custom permissions' },
                  { t: 'radio', label: 'Full access (except sensitive)' },
                  { t: 'radio', label: 'Full access' },
                ] },
                { t: 'row', gap: 1, justify: 'end', children: [
                  { t: 'button', label: 'Back', variant: 'ghost' },
                  { t: 'button', label: 'Continue', variant: 'primary' },
                ] },
              ] },
            ] },
            { t: 'row', gap: 2, align: 'center', frame: 'panel', pad: 2, note: 'Reveal-once secret', children: [
              { t: 'text', size: 'sm', label: 'rk_live_••••••••EXAMPLE', w: 50 },
              { t: 'button', label: 'Copy', variant: 'secondary' },
              { t: 'badge', label: 'Shown once in live mode', tone: 'accent' },
            ] },
            { t: 'row', gap: 1, justify: 'end', note: 'Revoke action', children: [
              { t: 'button', label: 'Rotate key…', variant: 'ghost' },
              { t: 'button', label: 'Expire key', variant: 'ghost' },
            ] },
          ],
        },
        anatomy: ['Key list', 'Create key button', 'Scope picker', 'Reveal-once secret', 'Revoke action'],
        do: [
          'Offer permission templates before the long custom list',
          'Separate full-access keys from restricted ones',
          'Offer rotate as well as expire for leaked keys',
        ],
        dont: [
          'Default new keys to full access',
          'Let leaked keys be widened instead of replaced',
          'Mix publishable and secret keys in one unlabeled list',
        ],
        sourceUrl: 'https://docs.stripe.com/keys',
      },
      {
        id: 'github-fine-grained-pat',
        source: 'github',
        variation: 'Token generator page',
        name: 'Fine-grained personal access token',
        summary: 'GitHub: fine-grained token form with name, expiration (default 30 days), resource owner, repository access and Read/Write/Admin per permission.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 3, pad: 3, children: [
            { t: 'stack', gap: 1, w: '22%', note: 'settings sidebar', children: [
              { t: 'text', size: 'sm', label: 'Developer settings', tone: 'muted' },
              { t: 'text', size: 'sm', label: 'GitHub Apps' },
              { t: 'text', size: 'sm', label: 'OAuth Apps' },
              { t: 'text', size: 'sm', label: 'Fine-grained tokens', tone: 'accent' },
              { t: 'text', size: 'sm', label: 'Tokens (classic)' },
            ] },
            { t: 'stack', gap: 2, grow: true, subject: true, children: [
              { t: 'text', size: 'lg', label: 'New fine-grained personal access token' },
              { t: 'input', label: 'Token name', placeholder: 'ci-release-bot' },
              { t: 'row', gap: 2, align: 'end', note: 'Expiry setting', children: [
                { t: 'input', label: 'Expiration', placeholder: '30 days', icon: 'chevron', w: '200px' },
                { t: 'text', size: 'xs', label: 'Token expires on Sat, Jan 16 2027', tone: 'muted', w: 40 },
              ] },
              { t: 'input', label: 'Resource owner', placeholder: 'acme-inc', icon: 'chevron', w: '260px' },
              { t: 'stack', gap: 1, note: 'Repository access', children: [
                { t: 'radio', label: 'Public repositories (read-only)' },
                { t: 'radio', label: 'All repositories' },
                { t: 'radio', label: 'Only select repositories', on: true },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Scope picker', children: [
                { t: 'text', size: 'sm', label: 'Repository permissions' },
                { t: 'row', justify: 'between', children: [{ t: 'text', size: 'sm', label: 'Contents', w: 30 }, { t: 'chip', label: 'Read-only' }] },
                { t: 'row', justify: 'between', children: [{ t: 'text', size: 'sm', label: 'Pull requests', w: 30 }, { t: 'chip', label: 'Read and write' }] },
                { t: 'row', justify: 'between', children: [{ t: 'text', size: 'sm', label: 'Actions', w: 30 }, { t: 'chip', label: 'No access' }] },
              ] },
              { t: 'row', gap: 1, note: 'Create key button', children: [
                { t: 'button', label: 'Generate token', variant: 'primary' },
                { t: 'button', label: 'Cancel', variant: 'ghost' },
              ] },
              { t: 'row', gap: 2, align: 'center', frame: 'panel', pad: 2, note: 'Reveal-once secret', children: [
                { t: 'text', size: 'sm', label: 'github_pat_EXAMPLE••••••••', w: 50 },
                { t: 'button', label: 'Copy', variant: 'icon' },
                { t: 'text', size: 'xs', label: 'Copy it now; it can’t be shown later.', tone: 'muted', w: 40 },
              ] },
            ] },
          ],
        },
        anatomy: ['Expiry setting', 'Repository access', 'Scope picker', 'Create key button', 'Reveal-once secret'],
        do: [
          'Default to a short expiry and print the end date',
          'Scope by resource first, then by permission level',
          'Show org lifetime policies inside the form',
        ],
        dont: [
          'Default to no expiration',
          'List dozens of permissions without a level per row',
          'Show the token again after the page is left',
        ],
        sourceUrl: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens',
      },
      {
        id: 'vercel-access-tokens',
        source: 'vercel',
        variation: 'Compact create form',
        name: 'Account tokens',
        summary: 'Vercel: Account Tokens form with name, one Scope dropdown (Full Account, team or project) and expiration; the value shows only once.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'text', size: 'lg', label: 'Account Tokens' },
            { t: 'stack', gap: 2, frame: 'card', pad: 2, note: 'Create Token', children: [
              { t: 'grid', cols: 3, gap: 2, children: [
                { t: 'input', label: 'Token name', placeholder: 'github-actions-deploy' },
                { t: 'row', note: 'Scope picker', children: [{ t: 'input', label: 'Scope', placeholder: 'Project: storefront', icon: 'chevron', grow: true }] },
                { t: 'row', note: 'Expiry setting', children: [{ t: 'input', label: 'Expiration', placeholder: '90 days', icon: 'chevron', grow: true }] },
              ] },
              { t: 'row', justify: 'end', note: 'Create key button', children: [{ t: 'button', label: 'Create', variant: 'primary' }] },
            ] },
            { t: 'stack', gap: 1, note: 'Key list', children: [
              { t: 'list', rows: 4, leading: 'icon', trailing: 'button', lines: 2 },
            ] },
            { t: 'overlay', place: 'center', note: 'token created dialog', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '440px', children: [
                { t: 'text', size: 'md', label: 'Token created' },
                { t: 'row', gap: 1, frame: 'panel', pad: 1, note: 'Reveal-once secret', children: [
                  { t: 'text', size: 'sm', label: 'vcp_••••••••EXAMPLE', w: 70 },
                  { t: 'button', label: 'Copy', variant: 'icon' },
                ] },
                { t: 'text', size: 'xs', label: 'Copy it now; it can’t be viewed later.', tone: 'muted' },
                { t: 'button', label: 'Done', variant: 'primary' },
              ] },
            ] },
          ],
        },
        anatomy: ['Create Token', 'Scope picker', 'Expiry setting', 'Create key button', 'Key list', 'Reveal-once secret'],
        do: [
          'Keep the create form on one line for three choices',
          'Offer project scope so CI tokens stay contained',
          'Show last-used details in the token list',
        ],
        dont: [
          'Hide scope inside an advanced section',
          'Close the token dialog on outside click before copying',
          'Make full-account scope the silent default',
        ],
        sourceUrl: 'https://vercel.com/docs/accounts/access-tokens',
      },
      {
        id: 'linear-personal-api-keys',
        source: 'linear',
        variation: 'Compact create form',
        name: 'Personal API keys',
        summary: 'Linear: personal keys in Security & access get full access or chosen permissions, optionally limited to teams; admins decide if members may create keys.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '22%', frame: 'panel', note: 'settings sidebar', children: [
              { t: 'text', size: 'xs', label: 'Account', tone: 'muted' },
              { t: 'text', size: 'sm', label: 'Preferences' },
              { t: 'text', size: 'sm', label: 'Security & access', tone: 'accent' },
              { t: 'text', size: 'xs', label: 'Administration', tone: 'muted' },
              { t: 'text', size: 'sm', label: 'API' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
              { t: 'text', size: 'lg', label: 'Security & access' },
              { t: 'row', justify: 'between', align: 'center', children: [
                { t: 'text', size: 'md', label: 'Personal API keys', w: 30 },
                { t: 'row', note: 'Create key button', children: [{ t: 'button', label: 'New API key', variant: 'secondary' }] },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 1, note: 'Key list', children: [
                { t: 'row', justify: 'between', align: 'center', children: [
                  { t: 'text', size: 'sm', label: 'Release notes script', w: 30 },
                  { t: 'chip', label: 'Read' },
                  { t: 'text', size: 'xs', label: 'Last used 2 days ago', tone: 'muted', w: 20 },
                  { t: 'row', note: 'Revoke action', children: [{ t: 'button', label: 'Revoke', variant: 'ghost' }] },
                ] },
                { t: 'divider' },
                { t: 'row', justify: 'between', align: 'center', children: [
                  { t: 'text', size: 'sm', label: 'Triage bot', w: 30 },
                  { t: 'chip', label: 'Create and update issues' },
                  { t: 'text', size: 'xs', label: 'Last used 4 min ago', tone: 'muted', w: 20 },
                  { t: 'button', label: '···', variant: 'icon' },
                ] },
              ] },
            ] },
            { t: 'overlay', place: 'center', note: 'new key dialog', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '420px', children: [
                { t: 'input', label: 'Label', placeholder: 'Triage bot' },
                { t: 'stack', gap: 1, note: 'Scope picker', children: [
                  { t: 'radio', label: 'Full access' },
                  { t: 'radio', label: 'Only selected permissions', on: true },
                  { t: 'row', gap: 1, wrap: true, children: [
                    { t: 'chip', label: 'Read', active: true },
                    { t: 'chip', label: 'Write' },
                    { t: 'chip', label: 'Admin' },
                    { t: 'chip', label: 'Create and update issues', active: true },
                    { t: 'chip', label: 'Create comments' },
                  ] },
                ] },
                { t: 'input', label: 'Team access', placeholder: 'Mobile, Platform', icon: 'chevron' },
                { t: 'button', label: 'Create', variant: 'primary' },
              ] },
            ] },
          ],
        },
        anatomy: ['Create key button', 'Key list', 'Scope picker', 'Revoke action'],
        do: [
          'Let admins allow or block member key creation',
          'Offer task-shaped permissions like "Create comments"',
          'Show every workspace key to admins in one list',
        ],
        dont: [
          'Mix personal keys and OAuth apps in one list',
          'Hide which person owns each key',
          'Force admins to revoke keys one at a time',
        ],
        sourceUrl: 'https://linear.app/docs/api-and-webhooks',
      },
    ],
  },

  // ───────────────────────────────────────── integrations-marketplace
  {
    slug: 'integrations-marketplace',
    name: 'Integrations marketplace',
    category: 'layout',
    level: 'screen',
    domains: ['saas', 'enterprise', 'crm', 'commerce', 'project-management', 'dev-tools'],
    composedOf: ['search', 'filters', 'empty-state', 'modal-dialog'],
    aliases: ['app directory', 'app store', 'integrations', 'app marketplace', 'connectors', 'plugins'],
    names: [
      { source: 'slack', name: 'Slack Marketplace', url: 'https://slack.com/help/articles/360001537467-Guide-to-apps-in-Slack' },
      { source: 'linear', name: 'Integrations', url: 'https://linear.app/integrations' },
      { source: 'shopify', name: 'App Store', url: 'https://apps.shopify.com/' },
      { source: 'hubspot', name: 'HubSpot Marketplace', url: 'https://ecosystem.hubspot.com/marketplace/apps' },
    ],
    description: 'A browsable catalogue of third-party apps people can find, judge and install.',
    beginner: {
      what: 'A shop page inside a product listing other apps you can plug in, each with a button to add it.',
      analogy: 'Like a phone app store, for one product’s add-ons.',
      parts: [
        { name: 'Search field', what: 'Type an app name or a job, like "invoices".' },
        { name: 'Category nav', what: 'Groups like Sales or Engineering that shorten the list.' },
        { name: 'App card', what: 'Tile with app name, maker and one-line pitch.' },
        { name: 'Trust signals', what: 'Ratings, install counts or badges that show quality.' },
        { name: 'Install button', what: 'Adds the app, often after showing what it can access.' },
      ],
    },
    variations: [
      { name: 'Curated directory', what: 'Hand-picked sections of a few cards each, with Browse all links.', bestFor: 'Tens to hundreds of integrations' },
      { name: 'Searchable catalogue', what: 'Huge searchable list with categories, a result count and popularity sort.', bestFor: 'Thousands of apps, known names' },
      { name: 'Storefront with ratings', what: 'Shop-like shelves with ratings, reviews, prices, installs and quality badges.', bestFor: 'Open ecosystems with competing vendors' },
      { name: 'Install with permission review', what: 'App page lists what the app can access; non-admins request approval.', bestFor: 'Workplace tools with company data' },
    ],
    useWhen: [
      'Position your product as a hub other tools plug into',
      'Help third-party builders get found',
      'Give admins one place to govern connected apps',
    ],
    avoidWhen: [
      'Skip it under ~8 integrations; a settings list is enough',
      'Avoid it when each integration needs custom setup by your team',
      'Avoid it if you cannot review third-party apps for safety',
    ],
    a11y: [
      'Make each card one link named after the app',
      'Write ratings as text: "4.9 out of 5, 5,924 reviews"',
      'Announce the new result count when a category changes',
      'List permissions as text with headings, not icons alone',
    ],
    uiSdk: ['input', 'tabs', 'listbox', 'button', 'dialog', 'rating', 'checkbox', 'pagination', 'avatar'],
    related: ['search', 'filters', 'settings-page', 'api-keys', 'webhooks', 'search-results'],
    rules: ['recognition-over-recall', 'hicks-law', 'information-density', 'jakobs-law', 'microcopy-clarity', 'realistic-sample-content'],
    variants: [
      {
        id: 'linear-integrations-directory',
        source: 'linear',
        variation: 'Curated directory',
        name: 'Integrations directory',
        summary: 'Linear: named sections (Essentials, Agents, AI clients, Engineering) each show six cards with maker and one line, plus Browse all.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, children: [
            { t: 'text', size: 'xl', label: 'Integrations' },
            { t: 'stack', gap: 2, note: 'Category nav', subject: true, children: [
              { t: 'row', justify: 'between', children: [{ t: 'text', size: 'md', label: 'Essentials', w: 30 }, { t: 'button', label: 'Browse all →', variant: 'link' }] },
              { t: 'grid', cols: 3, gap: 2, children: [
                { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'App card', children: [
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'GitHub', w: 40 }] },
                  { t: 'text', size: 'xs', label: 'By Linear', tone: 'muted', w: 30 },
                  { t: 'text', size: 'xs', label: 'Link pull requests and move issues on merge', lines: 2 },
                ] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Origin', w: 40 }] },
                  { t: 'text', size: 'xs', label: 'By Linear', tone: 'muted', w: 30 },
                  { t: 'text', size: 'xs', label: 'Keep issue status in step with pull requests', lines: 2 },
                ] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Slack', w: 40 }] },
                  { t: 'text', size: 'xs', label: 'By Linear', tone: 'muted', w: 30 },
                  { t: 'text', size: 'xs', label: 'Turn chat threads into tracked issues', lines: 2 },
                ] },
              ] },
              { t: 'row', justify: 'between', children: [{ t: 'text', size: 'md', label: 'Agents', w: 30 }, { t: 'button', label: 'Browse all →', variant: 'link' }] },
              { t: 'grid', cols: 3, gap: 2, children: [
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'text', size: 'sm', label: 'Codex' }, { t: 'text', size: 'xs', label: 'By OpenAI', tone: 'muted', w: 30 }] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'text', size: 'sm', label: 'Cursor' }, { t: 'text', size: 'xs', label: 'By Cursor', tone: 'muted', w: 30 }] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [{ t: 'text', size: 'sm', label: 'GitHub Copilot' }, { t: 'text', size: 'xs', label: 'By GitHub', tone: 'muted', w: 30 }] },
              ] },
              { t: 'row', justify: 'between', children: [{ t: 'text', size: 'md', label: 'AI clients', w: 30 }, { t: 'button', label: 'Browse all →', variant: 'link' }] },
            ] },
          ],
        },
        anatomy: ['Category nav', 'App card'],
        do: [
          'Show who built each integration, first-party or partner',
          'Keep each section to one or two rows',
          'End every curated section with Browse all',
        ],
        dont: [
          'Repeat the same app across many sections',
          'Hide the complete list behind curation',
          'Use logos without name text',
        ],
        sourceUrl: 'https://linear.app/integrations',
      },
      {
        id: 'zapier-app-directory',
        source: 'zapier',
        variation: 'Searchable catalogue',
        name: 'App directory',
        summary: 'Zapier: search-led list of 10,000+ apps sorted by most popular, showing "1–22 of 10,000+" and a one-line description each.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, children: [
            { t: 'text', size: 'xl', label: 'Apps and Software Integrations' },
            { t: 'row', gap: 1, note: 'Search field', children: [{ t: 'input', placeholder: 'Search 10,000+ apps', icon: 'search', grow: true }] },
            { t: 'row', gap: 3, subject: true, children: [
              { t: 'stack', gap: 1, w: '22%', note: 'Category nav', children: [
                { t: 'text', size: 'sm', label: 'All apps', tone: 'accent' },
                { t: 'text', size: 'sm', label: 'AI' },
                { t: 'text', size: 'sm', label: 'Marketing' },
                { t: 'text', size: 'sm', label: 'Sales & CRM' },
                { t: 'text', size: 'sm', label: 'Productivity' },
                { t: 'text', size: 'sm', label: 'Commerce' },
              ] },
              { t: 'stack', gap: 2, grow: true, children: [
                { t: 'row', justify: 'between', children: [{ t: 'text', size: 'xs', label: '1–22 of 10,000+ by most popular', tone: 'muted', w: 40 }, { t: 'button', label: 'Sort', variant: 'ghost' }] },
                { t: 'grid', cols: 2, gap: 2, children: [
                  { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'App card', children: [
                    { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Google Sheets', w: 50 }] },
                    { t: 'text', size: 'xs', lines: 2, label: 'Shared spreadsheets with formulas' },
                  ] },
                  { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                    { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Gmail', w: 50 }] },
                    { t: 'text', size: 'xs', lines: 2, label: 'Threaded email with labels and search' },
                  ] },
                  { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                    { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Slack', w: 50 }] },
                    { t: 'text', size: 'xs', lines: 2, label: 'Team messaging in one place' },
                  ] },
                  { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                    { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Google Calendar', w: 50 }] },
                    { t: 'text', size: 'xs', lines: 2, label: 'Events, invites and shared schedules' },
                  ] },
                ] },
                { t: 'button', label: 'Load more', variant: 'secondary' },
              ] },
            ] },
          ],
        },
        anatomy: ['Search field', 'Category nav', 'App card'],
        do: [
          'Put search first; most people arrive knowing a name',
          'Show total count and sort order',
          'Keep categories visible beside results',
        ],
        dont: [
          'Rely on browsing alone at this scale',
          'Show logos without app names',
          'Reset the search when a category changes',
        ],
        sourceUrl: 'https://zapier.com/apps',
      },
      {
        id: 'shopify-app-store',
        source: 'shopify',
        variation: 'Storefront with ratings',
        name: 'Shopify App Store',
        summary: 'Shopify App Store: cards show stars, review count and pricing; a Built for Shopify badge marks apps meeting its highest bar.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'row', gap: 2, align: 'center', note: 'Search field', children: [
              { t: 'text', size: 'md', label: 'App Store', w: 15 },
              { t: 'input', placeholder: 'Search apps', icon: 'search', grow: true },
            ] },
            { t: 'row', gap: 1, wrap: true, note: 'Category nav', children: [
              { t: 'chip', label: 'Sales channels' }, { t: 'chip', label: 'Marketing' }, { t: 'chip', label: 'Orders and shipping' }, { t: 'chip', label: 'Store design' }, { t: 'chip', label: 'Finances' },
            ] },
            { t: 'text', size: 'lg', label: 'Built for Shopify' },
            { t: 'grid', cols: 3, gap: 2, children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'App card', children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Order Printer Pro', w: 60 }] },
                { t: 'row', gap: 1, note: 'Trust signals', children: [{ t: 'text', size: 'xs', label: '4.9 ★ (3,144)', w: 40 }, { t: 'badge', label: 'Built for Shopify', tone: 'accent' }] },
                { t: 'text', size: 'xs', label: 'Free to install', tone: 'muted' },
                { t: 'text', size: 'xs', lines: 2, label: 'Printable invoices and order paperwork' },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Bundle Builder', w: 60 }] },
                { t: 'row', gap: 1, children: [{ t: 'text', size: 'xs', label: '5.0 ★ (7,137)', w: 40 }, { t: 'badge', label: 'Built for Shopify', tone: 'accent' }] },
                { t: 'text', size: 'xs', label: 'Free to install', tone: 'muted' },
                { t: 'text', size: 'xs', lines: 2, label: 'Volume discounts and bundle offers' },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Bulk Import Tool', w: 60 }] },
                { t: 'row', gap: 1, children: [{ t: 'text', size: 'xs', label: '4.9 ★ (1,992)', w: 40 }, { t: 'badge', label: 'Built for Shopify', tone: 'accent' }] },
                { t: 'text', size: 'xs', label: 'Free plan available', tone: 'muted' },
                { t: 'text', size: 'xs', lines: 2, label: 'Spreadsheet imports and bulk edits' },
              ] },
            ] },
            { t: 'text', size: 'lg', label: 'Popular with merchants across Shopify' },
            { t: 'grid', cols: 4, gap: 2, children: [
              { t: 'stack', frame: 'card', pad: 1, children: [{ t: 'text', size: 'sm', label: 'Pinterest' }, { t: 'text', size: 'xs', label: '4.1 ★ (1,686)', tone: 'muted' }] },
              { t: 'stack', frame: 'card', pad: 1, children: [{ t: 'text', size: 'sm', label: 'Point of Sale' }, { t: 'text', size: 'xs', label: '3.2 ★ (398)', tone: 'muted' }] },
              { t: 'stack', frame: 'card', pad: 1, children: [{ t: 'text', size: 'sm', label: 'Facebook & Instagram' }, { t: 'text', size: 'xs', label: '3.9 ★ (6,209)', tone: 'muted' }] },
              { t: 'stack', frame: 'card', pad: 1, children: [{ t: 'text', size: 'sm', label: 'Shop' }, { t: 'text', size: 'xs', label: '4.9 ★ (11,183)', tone: 'muted' }] },
            ] },
          ],
        },
        anatomy: ['Search field', 'Category nav', 'App card', 'Trust signals'],
        do: [
          'Show review count beside every star rating',
          'State the pricing model on each card',
          'Explain what a quality badge means',
        ],
        dont: [
          'Make paid placement look like an earned badge',
          'Hide price until after install',
          'Sort by rating alone, ignoring review counts',
        ],
        sourceUrl: 'https://apps.shopify.com/',
      },
      {
        id: 'hubspot-app-marketplace',
        source: 'hubspot',
        variation: 'Storefront with ratings',
        name: 'App Marketplace',
        summary: 'HubSpot App Marketplace: shelves like New arrivals and Most popular show maker, rounded install counts and an App or Connector tag.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'row', gap: 2, note: 'Search field', children: [{ t: 'input', placeholder: 'Search for apps', icon: 'search', grow: true }, { t: 'button', label: 'Categories', variant: 'secondary' }] },
            { t: 'text', size: 'lg', label: 'New arrivals' },
            { t: 'grid', cols: 3, gap: 2, children: [
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'App card', children: [
                { t: 'text', size: 'sm', label: 'Front MCP' },
                { t: 'row', note: 'Trust signals', children: [{ t: 'text', size: 'xs', label: 'By Front · 20+ installs', tone: 'muted' }] },
                { t: 'text', size: 'xs', lines: 2, label: 'Look up CRM records from a support conversation' },
                { t: 'badge', label: 'Connector' },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                { t: 'text', size: 'sm', label: 'Ecomail.app' },
                { t: 'text', size: 'xs', label: 'By Ecomail.cz, s.r.o. · <10 installs', tone: 'muted' },
                { t: 'text', size: 'xs', lines: 2, label: 'Email and text campaigns for CRM contacts' },
                { t: 'badge', label: 'App' },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, children: [
                { t: 'text', size: 'sm', label: 'Kylon' },
                { t: 'text', size: 'xs', label: 'By Pure Reason Inc. · <10 installs', tone: 'muted' },
                { t: 'text', size: 'xs', lines: 2, label: 'AI agents working inside the CRM' },
                { t: 'badge', label: 'Connector' },
              ] },
            ] },
            { t: 'row', justify: 'between', note: 'Category nav', children: [{ t: 'text', size: 'md', label: 'Explore collections to help you get started', w: 50 }, { t: 'button', label: 'View all collections', variant: 'link' }] },
            { t: 'text', size: 'lg', label: 'Most popular' },
            { t: 'list', rows: 4, leading: 'icon', trailing: 'badge', lines: 2 },
          ],
        },
        anatomy: ['Search field', 'App card', 'Trust signals', 'Category nav'],
        do: [
          'Label each listing as App or Connector',
          'Use rounded install bands like 100+ or 500+',
          'Offer collections grouped by goal',
        ],
        dont: [
          'Let first-party shelves crowd out partners',
          'Show exact install counts that change daily',
          'Bury categories below long shelves',
        ],
        sourceUrl: 'https://ecosystem.hubspot.com/marketplace/apps',
      },
      {
        id: 'slack-marketplace-install',
        source: 'slack',
        variation: 'Install with permission review',
        name: 'Slack Marketplace app page',
        summary: 'Slack: app pages offer Add to Slack, list permission scopes and security info; members without install rights request admin approval.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 3, pad: 3, subject: true, children: [
            { t: 'stack', gap: 2, grow: true, note: 'App card', children: [
              { t: 'row', gap: 2, align: 'center', children: [
                { t: 'image', ratio: '1/1', w: '64px' },
                { t: 'stack', gap: 0, children: [{ t: 'text', size: 'lg', label: 'Standup Bot', w: 60 }, { t: 'text', size: 'xs', label: 'Productivity · Built by a third party', tone: 'muted', w: 60 }] },
              ] },
              { t: 'tabs', items: ['Overview', 'Security & compliance', 'Privacy'], active: 0 },
              { t: 'text', size: 'sm', lines: 4, label: 'Runs daily async standups in a channel and posts a summary.' },
              { t: 'image', ratio: '16/9' },
            ] },
            { t: 'stack', gap: 2, w: '30%', frame: 'card', pad: 2, children: [
              { t: 'row', note: 'Install button', children: [{ t: 'button', label: 'Add to Slack', variant: 'primary', w: '100%' }] },
              { t: 'row', note: 'Request to Install', children: [{ t: 'button', label: 'Request to Install', variant: 'secondary', w: '100%' }] },
              { t: 'text', size: 'xs', label: 'Your workspace requires admin approval for new apps.', tone: 'muted' },
              { t: 'divider' },
              { t: 'stack', gap: 1, note: 'Permission scopes', children: [
                { t: 'text', size: 'sm', label: 'This app will be able to:' },
                { t: 'checkbox', on: true, label: 'View messages in channels it’s added to' },
                { t: 'checkbox', on: true, label: 'Send messages as Standup Bot' },
                { t: 'checkbox', on: true, label: 'View people’s names and profile photos' },
              ] },
              { t: 'divider' },
              { t: 'row', note: 'Trust signals', children: [{ t: 'badge', label: 'Security info submitted' }] },
            ] },
          ],
        },
        anatomy: ['App card', 'Install button', 'Request to Install', 'Permission scopes', 'Trust signals'],
        do: [
          'Show what the app can read and post before install',
          'Give non-admins a request path',
          'Link security and privacy details from the app page',
        ],
        dont: [
          'Hide scopes until a later OAuth screen',
          'Show a dead install button to non-admins',
          'Auto-approve apps that request broad scopes',
        ],
        sourceUrl: 'https://slack.com/help/articles/360001537467-Guide-to-apps-in-Slack',
      },
    ],
  },

  // ───────────────────────────────────────── webhooks
  {
    slug: 'webhooks',
    name: 'Webhooks',
    category: 'layout',
    level: 'screen',
    domains: ['saas', 'dev-tools', 'commerce', 'enterprise'],
    composedOf: ['form-layout', 'data-table', 'master-detail', 'status-badge'],
    aliases: ['webhook endpoints', 'event destinations', 'callbacks', 'event subscriptions', 'outgoing webhooks', 'delivery log'],
    names: [
      { source: 'stripe', name: 'Event destinations', url: 'https://docs.stripe.com/workbench/event-destinations' },
      { source: 'github', name: 'Webhooks', url: 'https://docs.github.com/en/webhooks/about-webhooks' },
      { source: 'vercel', name: 'Webhooks', url: 'https://vercel.com/docs/webhooks' },
      { source: 'linear', name: 'Webhooks', url: 'https://linear.app/developers/webhooks' },
      { source: 'shopify', name: 'Webhooks', url: 'https://shopify.dev/docs/apps/build/webhooks' },
    ],
    description: 'Register a URL, choose events to send, and inspect and retry each delivery.',
    beginner: {
      what: 'A settings screen where you give a web address, and the product messages it whenever something happens, like a payment.',
      analogy: 'Like mail forwarding with a receipt for each letter.',
      parts: [
        { name: 'Webhook list', what: 'Addresses that receive messages, and whether they work.' },
        { name: 'Endpoint URL', what: 'The web address messages are sent to.' },
        { name: 'Event picker', what: 'Checkboxes for which kinds of events to send.' },
        { name: 'Signing secret', what: 'Hidden secret that proves a message came from the product.' },
        { name: 'Delivery log', what: 'Recent messages sent, each marked delivered or failed.' },
        { name: 'Delivery detail', what: 'What was sent and what the server answered.' },
        { name: 'Retry action', what: 'Sends a failed message again.' },
      ],
    },
    variations: [
      { name: 'Endpoint detail with delivery log', what: 'Per-endpoint page: settings, delivery log with request and response, and resend.', bestFor: 'Payments and code, costly misses' },
      { name: 'Create form with event checklist', what: 'One form for URL, events and scope; secret after creation; automatic retries.', bestFor: 'Moderate event lists, set once' },
    ],
    useWhen: [
      'Let integrations react to events in near real time',
      'Replace slow or costly polling of your API',
      'Give proof of delivery and a way to replay failures',
    ],
    avoidWhen: [
      'Offer no-code integrations instead for non-technical audiences',
      'Use a stream or queue export for very high volumes',
      'Skip it if you cannot sign payloads or retry failures',
    ],
    a11y: [
      'Show delivery status as text and icon, not colour alone',
      'Group event checkboxes under headings with select-all per group',
      'Give the Reveal secret button a clear accessible name',
      'Announce resend results in a polite live region',
    ],
    uiSdk: ['input', 'checkbox', 'button', 'tabs', 'dialog', 'tooltip', 'collapsible', 'toast', 'select'],
    related: ['api-keys', 'integrations-marketplace', 'audit-log', 'settings-page', 'master-detail', 'status-badge'],
    rules: ['feedback-and-system-status', 'error-prevention', 'progressive-disclosure', 'color-not-only', 'information-density', 'microcopy-clarity'],
    variants: [
      {
        id: 'stripe-event-destinations',
        source: 'stripe',
        variation: 'Endpoint detail with delivery log',
        name: 'Event destination detail',
        summary: 'Stripe: each endpoint’s Event deliveries tab marks events Delivered, Pending or Failed, with attempt status codes, next retry and Reveal secret.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', note: 'Workbench drawer', children: [
              { t: 'tabs', items: ['Overview', 'Webhooks', 'Events', 'Logs'], active: 1, style: 'underline' },
            ] },
            { t: 'row', gap: 0, grow: true, subject: true, children: [
              { t: 'stack', gap: 1, pad: 2, w: '26%', frame: 'panel', note: 'Webhook list', children: [
                { t: 'button', label: '+ Create new destination', variant: 'secondary' },
                { t: 'row', gap: 1, children: [{ t: 'text', size: 'sm', label: 'orders-api', w: 60 }, { t: 'badge', label: 'Active' }] },
                { t: 'row', gap: 1, children: [{ t: 'text', size: 'sm', label: 'billing-sync', w: 60 }, { t: 'badge', label: '3 failing', tone: 'accent' }] },
              ] },
              { t: 'stack', gap: 2, pad: 2, grow: true, children: [
                { t: 'row', gap: 2, align: 'center', note: 'Endpoint URL', children: [
                  { t: 'text', size: 'md', label: 'https://api.example.com/stripe/webhook', w: 60 },
                ] },
                { t: 'row', gap: 2, align: 'center', note: 'Signing secret', children: [
                  { t: 'text', size: 'sm', label: 'whsec_••••••••••••', w: 30 },
                  { t: 'button', label: 'Reveal secret', variant: 'ghost' },
                ] },
                { t: 'tabs', items: ['Overview', 'Event deliveries'], active: 1 },
                { t: 'row', gap: 2, grow: true, children: [
                  { t: 'stack', gap: 1, w: '55%', note: 'Delivery log', children: [
                    { t: 'row', gap: 1, children: [{ t: 'chip', label: 'All', active: true }, { t: 'chip', label: 'Delivered' }, { t: 'chip', label: 'Pending' }, { t: 'chip', label: 'Failed' }] },
                    { t: 'table', cols: 3, rows: 6, header: ['Event', 'Status', 'Date'] },
                  ] },
                  { t: 'stack', gap: 1, grow: true, frame: 'card', pad: 2, note: 'Delivery detail', children: [
                    { t: 'text', size: 'sm', label: 'invoice.payment_failed' },
                    { t: 'text', size: 'xs', label: 'Delivery attempts', tone: 'muted' },
                    { t: 'list', rows: 3, leading: 'icon', trailing: 'badge', lines: 1 },
                    { t: 'text', size: 'xs', label: 'Next retry in 1 hour', tone: 'muted' },
                    { t: 'row', note: 'Retry action', children: [{ t: 'button', label: 'Resend', variant: 'secondary' }] },
                  ] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Webhook list', 'Endpoint URL', 'Signing secret', 'Delivery log', 'Delivery detail', 'Retry action'],
        do: [
          'Show when the next automatic retry happens',
          'Filter deliveries by Delivered, Pending and Failed',
          'Mask the signing secret until revealed',
        ],
        dont: [
          'Mark endpoints healthy while retries are pending',
          'Show payloads without your server’s response code',
          'Hide failing endpoints inside a long list',
        ],
        sourceUrl: 'https://docs.stripe.com/workbench/event-destinations',
      },
      {
        id: 'github-recent-deliveries',
        source: 'github',
        variation: 'Endpoint detail with delivery log',
        name: 'Repository webhook settings',
        summary: 'GitHub: webhook form (Payload URL, Content type, Secret, events) plus Recent Deliveries for 3 days, each with request, response and Redeliver.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 3, pad: 3, children: [
            { t: 'stack', gap: 1, w: '20%', note: 'settings sidebar', children: [
              { t: 'text', size: 'sm', label: 'General' },
              { t: 'text', size: 'sm', label: 'Branches' },
              { t: 'text', size: 'sm', label: 'Webhooks', tone: 'accent' },
              { t: 'text', size: 'sm', label: 'Environments' },
              { t: 'text', size: 'sm', label: 'Secrets and variables' },
            ] },
            { t: 'stack', gap: 2, grow: true, subject: true, children: [
              { t: 'text', size: 'lg', label: 'Webhooks / Manage webhook' },
              { t: 'tabs', items: ['Settings', 'Recent Deliveries'], active: 1 },
              { t: 'stack', gap: 1, note: 'Delivery log', children: [
                { t: 'row', gap: 2, align: 'center', frame: 'card', pad: 1, children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'push', w: 20 }, { t: 'text', size: 'xs', label: 'a3f1…e9 · 2026-12-16 14:02', tone: 'muted', w: 40 }, { t: 'badge', label: '200' }] },
                { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Delivery detail', children: [
                  { t: 'row', gap: 2, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'pull_request', w: 20 }, { t: 'badge', label: 'Failed · 502', tone: 'accent' }, { t: 'spacer', grow: true }, { t: 'row', note: 'Retry action', children: [{ t: 'button', label: 'Redeliver', variant: 'secondary' }] }] },
                  { t: 'tabs', items: ['Request', 'Response 502'], active: 1, style: 'pill' },
                  { t: 'text', size: 'xs', lines: 4, label: 'Headers and body' },
                ] },
                { t: 'row', gap: 2, align: 'center', frame: 'card', pad: 1, children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'ping', w: 20 }, { t: 'text', size: 'xs', label: 'first delivery after creation', tone: 'muted', w: 40 }, { t: 'badge', label: '200' }] },
              ] },
              { t: 'stack', gap: 1, frame: 'panel', pad: 2, note: 'Settings tab (collapsed here)', children: [
                { t: 'row', note: 'Endpoint URL', children: [{ t: 'input', label: 'Payload URL', placeholder: 'https://ci.example.com/hooks/github', grow: true }] },
                { t: 'row', note: 'Signing secret', children: [{ t: 'input', label: 'Secret', placeholder: '••••••••', w: '240px' }] },
                { t: 'stack', gap: 1, note: 'Event picker', children: [
                  { t: 'radio', label: 'Just the push event.' },
                  { t: 'radio', label: 'Send me everything.' },
                  { t: 'radio', label: 'Let me select individual events.', on: true },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Delivery log', 'Delivery detail', 'Retry action', 'Endpoint URL', 'Signing secret', 'Event picker'],
        do: [
          'Send a ping right after creation to prove the URL',
          'Show request and response for each delivery',
          'Offer default, everything, or pick-individually event choices',
        ],
        dont: [
          'Keep logs without saying how far back they go',
          'Force re-creating a webhook to resend one event',
          'Subscribe new webhooks to every event by default',
        ],
        sourceUrl: 'https://docs.github.com/en/webhooks/testing-and-troubleshooting-webhooks/viewing-webhook-deliveries',
      },
      {
        id: 'vercel-webhooks',
        source: 'vercel',
        variation: 'Create form with event checklist',
        name: 'Team webhooks',
        summary: 'Vercel: team webhooks pick grouped event checkboxes, project scope and endpoint URL; the secret shows once in a Webhook Created dialog.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', children: [{ t: 'text', size: 'lg', label: 'Webhooks', w: 30 }, { t: 'text', size: 'xs', label: '3 of 20 used', tone: 'muted', w: 15 }] },
            { t: 'stack', gap: 2, frame: 'card', pad: 2, children: [
              { t: 'grid', cols: 2, gap: 3, children: [
                { t: 'stack', gap: 1, note: 'Event picker', children: [
                  { t: 'text', size: 'sm', label: 'Deployment Events' },
                  { t: 'checkbox', on: true, label: 'Deployment Created' },
                  { t: 'checkbox', label: 'Deployment Succeeded' },
                  { t: 'checkbox', label: 'Deployment Promoted' },
                  { t: 'checkbox', on: true, label: 'Deployment Error' },
                  { t: 'text', size: 'sm', label: 'Firewall events' },
                  { t: 'checkbox', label: 'Attack Detected' },
                ] },
                { t: 'stack', gap: 2, children: [
                  { t: 'stack', gap: 1, note: 'Project scope', children: [
                    { t: 'radio', label: 'All Team Projects' },
                    { t: 'radio', label: 'Specific Projects', on: true },
                    { t: 'input', placeholder: 'storefront, docs', icon: 'chevron' },
                  ] },
                  { t: 'row', note: 'Endpoint URL', children: [{ t: 'input', label: 'Endpoint', placeholder: 'https://hooks.example.com/vercel', grow: true }] },
                  { t: 'button', label: 'Create Webhook', variant: 'primary' },
                ] },
              ] },
            ] },
            { t: 'stack', gap: 1, note: 'Webhook list', children: [{ t: 'list', rows: 3, leading: 'icon', trailing: 'button', lines: 2 }] },
            { t: 'overlay', place: 'center', note: 'Webhook Created dialog', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '420px', children: [
                { t: 'text', size: 'md', label: 'Webhook Created' },
                { t: 'row', gap: 1, frame: 'panel', pad: 1, note: 'Signing secret', children: [{ t: 'text', size: 'sm', label: '••••••••EXAMPLE', w: 70 }, { t: 'button', label: 'Copy', variant: 'icon' }] },
                { t: 'text', size: 'xs', label: 'Copy it now; it can’t be viewed later.', tone: 'muted' },
                { t: 'button', label: 'Done', variant: 'primary' },
              ] },
            ] },
          ],
        },
        anatomy: ['Event picker', 'Project scope', 'Endpoint URL', 'Webhook list', 'Signing secret'],
        do: [
          'Group events by area with a heading each',
          'Explain events that need all-projects scope',
          'Show the webhook limit and how many are used',
        ],
        dont: [
          'Show the secret again later by default',
          'Hide scope rules until creation fails',
          'Delete webhooks without naming the endpoint',
        ],
        sourceUrl: 'https://vercel.com/docs/webhooks',
      },
      {
        id: 'linear-webhooks-admin',
        source: 'linear',
        variation: 'Create form with event checklist',
        name: 'Webhooks in API settings',
        summary: 'Linear: admins set label, URL, team and data-change events; failed pushes retry after 1 minute, 1 hour and 6 hours, then may be disabled.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, subject: true, children: [
            { t: 'text', size: 'lg', label: 'Edit webhook' },
            { t: 'row', note: 'Endpoint URL', children: [{ t: 'input', label: 'URL', placeholder: 'https://bots.example.com/linear', grow: true }] },
            { t: 'input', label: 'Label', placeholder: 'Release notes bot' },
            { t: 'input', label: 'Team', placeholder: 'All public teams', icon: 'chevron', w: '260px' },
            { t: 'stack', gap: 1, note: 'Event picker', children: [
              { t: 'text', size: 'sm', label: 'Data change events' },
              { t: 'grid', cols: 3, gap: 1, children: [
                { t: 'checkbox', on: true, label: 'Issues' }, { t: 'checkbox', label: 'Issue attachments' }, { t: 'checkbox', on: true, label: 'Issue comments' },
                { t: 'checkbox', label: 'Issue labels' }, { t: 'checkbox', label: 'Projects' }, { t: 'checkbox', label: 'Project updates' },
                { t: 'checkbox', label: 'Documents' }, { t: 'checkbox', label: 'Cycles' }, { t: 'checkbox', label: 'Issue SLA' },
              ] },
            ] },
            { t: 'row', gap: 2, align: 'center', note: 'Signing secret', children: [{ t: 'text', size: 'sm', label: 'Signing secret ••••••••', w: 40 }, { t: 'button', label: 'Copy', variant: 'ghost' }] },
            { t: 'row', gap: 2, align: 'center', frame: 'panel', pad: 2, note: 'Retry action', children: [
              { t: 'badge', label: 'Disabled', tone: 'accent' },
              { t: 'text', size: 'xs', label: 'Disabled after repeated failed deliveries', tone: 'muted', w: 50 },
              { t: 'switch', label: 'Enabled' },
            ] },
            { t: 'row', gap: 1, justify: 'end', children: [{ t: 'button', label: 'Delete', variant: 'ghost' }, { t: 'button', label: 'Save', variant: 'primary' }] },
          ],
        },
        anatomy: ['Endpoint URL', 'Event picker', 'Signing secret', 'Retry action'],
        do: [
          'Document the retry schedule next to the form',
          'Say why a webhook was disabled',
          'Offer one switch to re-enable it',
        ],
        dont: [
          'Disable a webhook silently',
          'Keep retrying forever without telling the admin',
          'Let non-admins see the signing secret',
        ],
        sourceUrl: 'https://linear.app/developers/webhooks',
      },
    ],
  },

  // ───────────────────────────────────────── two-factor-setup
  {
    slug: 'two-factor-setup',
    name: 'Two-factor setup',
    category: 'layout',
    level: 'flow',
    domains: ['saas', 'enterprise', 'dev-tools', 'consumer', 'public-services'],
    composedOf: ['stepper-wizard', 'otp-verification', 'modal-dialog'],
    aliases: ['2fa', 'two-step verification', 'mfa setup', 'authenticator app', 'recovery codes', 'totp'],
    names: [
      { source: 'github', name: 'Two-factor authentication', url: 'https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication' },
      { source: 'jira', name: 'Two-step verification', url: 'https://support.atlassian.com/atlassian-account/docs/manage-two-step-verification-for-your-atlassian-account/' },
      { source: 'google-workspace', name: '2-Step Verification', url: 'https://support.google.com/accounts/answer/185839' },
      { source: 'apple', name: 'Two-factor authentication', url: 'https://support.apple.com/en-us/102660' },
      { source: 'govuk', name: 'Confirm a phone number', url: 'https://design-system.service.gov.uk/patterns/confirm-a-phone-number/' },
    ],
    description: 'Add a second sign-in step: link an app or phone, verify, save recovery codes.',
    beginner: {
      what: 'A few screens that add a second lock: after your password, you also type a code from your phone.',
      analogy: 'Like a bank card that also needs a PIN.',
      parts: [
        { name: 'Method choice', what: 'Pick authenticator app, text message, security key or passkey.' },
        { name: 'QR code', what: 'Square barcode your authenticator app scans to link the account.' },
        { name: 'Setup key', what: 'The QR code’s secret as text, for when you cannot scan.' },
        { name: 'Code field', what: 'Where you type the short code to prove it works.' },
        { name: 'Recovery codes', what: 'One-use backup codes for when you lose your phone.' },
        { name: 'Confirm button', what: 'The final button that turns the second step on.' },
      ],
    },
    variations: [
      { name: 'Authenticator app wizard', what: 'Scan a QR code, type the code, save recovery codes, then enable.', bestFor: 'Developer and work tools' },
      { name: 'Security hub', what: 'A security page lists every method and its state; each opens setup.', bestFor: 'Big consumer accounts, many methods' },
      { name: 'Text message code', what: 'Text a short code to a phone; offer a route if it never arrives.', bestFor: 'Public services, broad audiences' },
    ],
    useWhen: [
      'Protect accounts holding money, code, personal data or admin rights',
      'Let organisations require 2FA for every member',
      'Add a step to an already stable sign-in flow',
    ],
    avoidWhen: [
      'Lead with passkeys when they can replace password and second step',
      'Wait until account recovery exists, or people get locked out',
      'Avoid SMS-only setups for high-risk accounts',
    ],
    a11y: [
      'Show the setup key as text next to every QR code',
      'Use one field with autocomplete="one-time-code" and numeric input mode',
      'Avoid timing out setup while people switch to their app',
      'Make recovery codes real text people can copy, download, print',
    ],
    uiSdk: ['otp-input', 'input', 'button', 'radio', 'field', 'dialog', 'toast', 'checkbox'],
    related: ['login-sso', 'otp-verification', 'settings-page', 'api-keys', 'stepper-wizard'],
    rules: ['error-prevention', 'microcopy-clarity', 'input-font-size', 'progressive-disclosure', 'defaults-matter', 'feedback-and-system-status'],
    variants: [
      {
        id: 'github-totp-setup',
        source: 'github',
        variation: 'Authenticator app wizard',
        name: 'Enable two-factor authentication',
        summary: 'GitHub: scan QR or use setup key, verify the app code, download recovery codes, then "I have saved my recovery codes" enables 2FA.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, w: '640px', subject: true, children: [
            { t: 'text', size: 'lg', label: 'Enable two-factor authentication (2FA)' },
            { t: 'stack', gap: 2, frame: 'card', pad: 2, children: [
              { t: 'text', size: 'md', label: 'Scan the QR code' },
              { t: 'text', size: 'sm', lines: 2, label: 'Use an authenticator app or browser extension to scan.' },
              { t: 'row', gap: 3, align: 'center', children: [
                { t: 'row', note: 'QR code', children: [{ t: 'image', ratio: '1/1', w: '140px' }] },
                { t: 'stack', gap: 1, children: [
                  { t: 'text', size: 'xs', label: 'Can’t scan? Type the key by hand instead.', tone: 'muted' },
                  { t: 'row', note: 'Setup key', children: [{ t: 'button', label: 'setup key', variant: 'link' }] },
                ] },
              ] },
              { t: 'row', note: 'Code field', children: [{ t: 'input', label: 'Verify the code from the app', placeholder: 'XXXXXX', w: '200px' }] },
            ] },
            { t: 'stack', gap: 2, frame: 'card', pad: 2, note: 'Recovery codes', children: [
              { t: 'text', size: 'md', label: 'Save your recovery codes' },
              { t: 'grid', cols: 4, gap: 1, children: [
                { t: 'text', size: 'xs', label: 'xxxxx-xxxxx' }, { t: 'text', size: 'xs', label: 'xxxxx-xxxxx' }, { t: 'text', size: 'xs', label: 'xxxxx-xxxxx' }, { t: 'text', size: 'xs', label: 'xxxxx-xxxxx' },
                { t: 'text', size: 'xs', label: 'xxxxx-xxxxx' }, { t: 'text', size: 'xs', label: 'xxxxx-xxxxx' }, { t: 'text', size: 'xs', label: 'xxxxx-xxxxx' }, { t: 'text', size: 'xs', label: 'xxxxx-xxxxx' },
              ] },
              { t: 'row', gap: 1, children: [{ t: 'button', label: 'Download', variant: 'secondary' }, { t: 'button', label: 'Print', variant: 'ghost' }, { t: 'button', label: 'Copy', variant: 'ghost' }] },
            ] },
            { t: 'row', justify: 'between', align: 'center', children: [
              { t: 'row', note: 'Method choice', children: [{ t: 'button', label: 'Use SMS instead', variant: 'link' }] },
              { t: 'row', note: 'Confirm button', children: [{ t: 'button', label: 'I have saved my recovery codes', variant: 'primary' }] },
            ] },
          ],
        },
        anatomy: ['QR code', 'Setup key', 'Code field', 'Recovery codes', 'Method choice', 'Confirm button'],
        do: [
          'Recommend an authenticator app; keep SMS secondary',
          'Make saving recovery codes the step that enables 2FA',
          'Offer the setup key for a second device',
        ],
        dont: [
          'Enable 2FA before a code is verified',
          'Show recovery codes only as an image',
          'Hide the SMS fallback completely',
        ],
        sourceUrl: 'https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication',
      },
      {
        id: 'atlassian-two-step',
        source: 'jira',
        variation: 'Authenticator app wizard',
        name: 'Atlassian account two-step verification',
        summary: 'Atlassian account (Jira): re-enter password to unlock, choose authenticator, security key or SMS, then save one emergency recovery key.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, w: '600px', subject: true, children: [
            { t: 'text', size: 'lg', label: 'Two-step verification' },
            { t: 'row', gap: 2, align: 'end', frame: 'panel', pad: 2, note: 'Unlock settings', children: [
              { t: 'input', label: 'Atlassian account password', placeholder: '••••••••', grow: true },
              { t: 'button', label: 'Set up', variant: 'primary' },
            ] },
            { t: 'stack', gap: 1, note: 'Method choice', children: [
              { t: 'radio', label: 'Enable authenticator app', on: true },
              { t: 'radio', label: 'Enable security key' },
              { t: 'radio', label: 'Limited security option' },
            ] },
            { t: 'row', gap: 3, align: 'center', frame: 'card', pad: 2, children: [
              { t: 'row', note: 'QR code', children: [{ t: 'image', ratio: '1/1', w: '120px' }] },
              { t: 'stack', gap: 1, grow: true, children: [
                { t: 'text', size: 'sm', label: 'Scan with Google Authenticator, Authy or Duo' },
                { t: 'row', note: 'Code field', children: [{ t: 'input', label: 'Verification code', placeholder: '6-digit code', w: '180px' }] },
              ] },
            ] },
            { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Recovery codes', children: [
              { t: 'text', size: 'sm', label: 'Emergency recovery key' },
              { t: 'text', size: 'sm', label: 'XXXX-XXXX-XXXX-XXXX' },
              { t: 'row', gap: 1, children: [{ t: 'button', label: 'Copy', variant: 'secondary' }, { t: 'button', label: 'Print', variant: 'ghost' }] },
              { t: 'text', size: 'xs', label: 'Store it offline; each key works once.', tone: 'muted' },
            ] },
            { t: 'row', justify: 'end', note: 'Confirm button', children: [{ t: 'button', label: 'Finish', variant: 'primary' }] },
          ],
        },
        anatomy: ['Unlock settings', 'Method choice', 'QR code', 'Code field', 'Recovery codes', 'Confirm button'],
        do: [
          'Ask for the password before security changes',
          'Label the weaker SMS method honestly',
          'Explain that a used recovery key is replaced',
        ],
        dont: [
          'Sign out the current device when 2FA turns on',
          'Present SMS as equal to authenticator apps',
          'Skip the recovery key step',
        ],
        sourceUrl: 'https://support.atlassian.com/atlassian-account/docs/manage-two-step-verification-for-your-atlassian-account/',
      },
      {
        id: 'google-2sv-hub',
        source: 'google-workspace',
        variation: 'Security hub',
        name: 'Google Account 2-Step Verification',
        summary: 'Google Account: 2-Step Verification lists passkeys, Google prompt, Authenticator, phones and backup codes; prompts are preferred over typed codes.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'row', justify: 'between', align: 'center', children: [
              { t: 'text', size: 'lg', label: '2-Step Verification', w: 40 },
              { t: 'badge', label: 'On since 3 Mar 2025' },
            ] },
            { t: 'text', size: 'sm', lines: 2, label: 'Add a second step after your password.' },
            { t: 'stack', gap: 0, frame: 'card', note: 'Method choice', children: [
              { t: 'row', gap: 2, pad: 2, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Passkeys and security keys', w: 50 }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', label: '2 passkeys', tone: 'muted', w: 15 }, { t: 'icon', size: 'sm' }] },
              { t: 'divider' },
              { t: 'row', gap: 2, pad: 2, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Google prompt', w: 50 }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', label: '1 device', tone: 'muted', w: 15 }, { t: 'icon', size: 'sm' }] },
              { t: 'divider' },
              { t: 'row', gap: 2, pad: 2, align: 'center', note: 'Authenticator', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Authenticator', w: 50 }, { t: 'spacer', grow: true }, { t: 'button', label: 'Set up authenticator', variant: 'link' }] },
              { t: 'divider' },
              { t: 'row', gap: 2, pad: 2, align: 'center', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: '2-Step Verification phones', w: 50 }, { t: 'spacer', grow: true }, { t: 'text', size: 'xs', label: '07••• ••• 123', tone: 'muted', w: 15 }, { t: 'icon', size: 'sm' }] },
              { t: 'divider' },
              { t: 'row', gap: 2, pad: 2, align: 'center', note: 'Recovery codes', children: [{ t: 'icon' }, { t: 'text', size: 'sm', label: 'Backup codes', w: 50 }, { t: 'spacer', grow: true }, { t: 'button', label: 'Get backup codes', variant: 'link' }] },
            ] },
            { t: 'overlay', place: 'center', note: 'authenticator setup dialog', children: [
              { t: 'stack', gap: 2, pad: 3, frame: 'card', w: '400px', children: [
                { t: 'text', size: 'md', label: 'Set up authenticator app' },
                { t: 'row', note: 'QR code', children: [{ t: 'image', ratio: '1/1', w: '140px' }] },
                { t: 'row', note: 'Setup key', children: [{ t: 'button', label: 'Can’t scan it?', variant: 'link' }] },
                { t: 'row', note: 'Code field', children: [{ t: 'input', label: 'Enter code', placeholder: '6-digit code', w: '180px' }] },
                { t: 'row', gap: 1, justify: 'end', note: 'Confirm button', children: [{ t: 'button', label: 'Cancel', variant: 'ghost' }, { t: 'button', label: 'Verify', variant: 'primary' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Method choice', 'Authenticator', 'Recovery codes', 'QR code', 'Setup key', 'Code field', 'Confirm button'],
        do: [
          'List every method with its current state',
          'Steer people toward passkeys, keys and prompts',
          'Warn never to share codes where codes appear',
        ],
        dont: [
          'Make a phone number the only second step',
          'Bury backup codes several pages deep',
          'Turn methods off without confirming the remaining ones',
        ],
        sourceUrl: 'https://support.google.com/accounts/answer/185839',
      },
      {
        id: 'govuk-confirm-phone',
        source: 'govuk',
        variation: 'Text message code',
        name: 'Confirm a phone number',
        summary: 'GOV.UK: "Check your phone" page with one code field, Continue, and a "Not received a text message?" link to resend.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'row', pad: 1, frame: 'bar', tone: 'inverse', note: 'service header', children: [{ t: 'text', size: 'sm', label: 'Northwind service', tone: 'inverse' }] },
            { t: 'button', label: 'Back', variant: 'link' },
            { t: 'text', size: 'xl', label: 'Check your phone' },
            { t: 'text', size: 'md', lines: 2, label: 'A 5-digit code is on its way to your mobile.' },
            { t: 'row', note: 'Code field', children: [{ t: 'input', label: 'Security code', placeholder: '', w: '120px' }] },
            { t: 'row', note: 'Confirm button', children: [{ t: 'button', label: 'Continue', variant: 'primary' }] },
            { t: 'row', note: 'Not received a text message?', children: [{ t: 'button', label: 'Not received a text message?', variant: 'link' }] },
          ],
        },
        anatomy: ['Code field', 'Confirm button', 'Not received a text message?'],
        do: [
          'Use one field sized for a short numeric code',
          'Let people fix the number during setup only',
          'Say texts may take minutes before offering resend',
        ],
        dont: [
          'Reveal the full phone number when signing in',
          'Allow number changes during sign-in',
          'Split the code into one box per digit',
        ],
        sourceUrl: 'https://design-system.service.gov.uk/patterns/confirm-a-phone-number/',
      },
    ],
  },

  // ───────────────────────────────────────── theme-picker
  {
    slug: 'theme-picker',
    name: 'Theme picker',
    category: 'layout',
    level: 'component',
    domains: ['saas', 'project-management', 'dev-tools', 'consumer'],
    composedOf: ['tabs', 'segmented-control'],
    aliases: ['appearance settings', 'dark mode toggle', 'color theme', 'accent color', 'light dark auto', 'theme switcher'],
    names: [
      { source: 'clickup', name: 'Themes', url: 'https://help.clickup.com/hc/en-us/articles/35709363436823-Customize-your-ClickUp-experience' },
      { source: 'github', name: 'Theme mode', url: 'https://docs.github.com/en/get-started/accessibility/managing-your-theme-settings' },
      { source: 'slack', name: 'Themes', url: 'https://slack.com/help/articles/205166337-Change-your-Slack-theme' },
    ],
    description: 'Lets people pick light, dark or auto mode and an accent colour.',
    beginner: {
      what: 'A settings spot where you choose how the app looks: light or dark, and which colour it uses for highlights.',
      analogy: 'Like picking a phone case colour and a wallpaper.',
      parts: [
        { name: 'Dialog tabs', what: 'Tabs at the top that switch between settings groups.' },
        { name: 'Appearance card', what: 'A tiny picture of the screen in one mode.' },
        { name: 'Theme swatch', what: 'A colour dot with its name, one per theme.' },
        { name: 'Selected state', what: 'A ring or tick marking the current choice.' },
        { name: 'Mode dropdown', what: 'A menu choosing one theme or following the system.' },
      ],
    },
    variations: [
      { name: 'Appearance cards', what: 'Mini screen previews for light, dark and auto, picked like radio buttons.', bestFor: 'Light, dark and system modes' },
      { name: 'Accent swatches', what: 'A grid of named colour swatches; the chosen one shows a tick.', bestFor: 'Accent or workspace colour choice' },
    ],
    useWhen: [
      'Let people match the app to their system or eyesight',
      'Help people tell several workspaces apart by colour',
      'Offer high-contrast or colour-blind friendly themes',
    ],
    avoidWhen: [
      'Skip custom themes when one accessible default serves everyone',
      'Avoid colour choices that break contrast of text and status',
      'Avoid burying appearance inside unrelated account settings',
    ],
    a11y: [
      'Group options as a radio group with arrow-key movement',
      'Name every swatch in text, not by colour alone',
      'Mark the selection with a tick or ring, not tint only',
      'Apply the theme instantly and keep focus on the option',
    ],
    uiSdk: ['radio', 'tabs', 'select', 'dialog', 'checkbox'],
    related: ['settings-page', 'modal-dialog', 'segmented-control', 'color-picker'],
    rules: ['recognition-over-recall', 'defaults-matter', 'color-not-only', 'contrast-ratio', 'similarity'],
    variants: [
      {
        id: 'clickup-customize-themes',
        source: 'clickup',
        variation: 'Appearance cards',
        name: 'Customize › Themes',
        summary: 'ClickUp: the Customize dialog’s Themes tab shows Light, Dark and Auto as picture cards, then a grid of ten named theme colours.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [{ t: 'text', w: 12, size: 'sm', label: 'Northwind' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' }] },
            { t: 'stack', gap: 1, pad: 2, children: [{ t: 'text', w: 25, size: 'lg', label: 'Home' }, { t: 'list', rows: 6, leading: 'icon', lines: 1 }] },
            { t: 'overlay', place: 'center', note: 'Customize dialog, opened from the account menu › Themes', children: [
              { t: 'stack', gap: 2, pad: 3, w: '620px', subject: true, children: [
                { t: 'row', align: 'center', children: [{ t: 'text', w: 30, size: 'lg', label: 'Customize' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: '×' }] },
                { t: 'row', note: 'Dialog tabs', children: [{ t: 'tabs', items: ['Navigation', 'Home', 'Sections', 'Themes'], active: 3, style: 'pill' }] },
                { t: 'text', w: 20, size: 'sm', label: 'Appearance' },
                { t: 'grid', cols: 3, gap: 2, children: [
                  { t: 'stack', gap: 1, pad: 1, frame: 'card', tone: 'accent', note: 'Selected state', children: [{ t: 'image', ratio: '16/10' }, { t: 'text', w: 40, size: 'sm', label: 'Light' }] },
                  { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Appearance card', children: [{ t: 'image', ratio: '16/10' }, { t: 'text', w: 40, size: 'sm', label: 'Dark' }] },
                  { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'half light, half dark preview', children: [{ t: 'image', ratio: '16/10' }, { t: 'text', w: 40, size: 'sm', label: 'Auto' }] },
                ] },
                { t: 'text', w: 20, size: 'sm', label: 'Theme' },
                { t: 'grid', cols: 3, gap: 1, children: [
                  { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', note: 'Theme swatch', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Black' }] },
                  { t: 'row', gap: 1, pad: 1, frame: 'card', tone: 'accent', align: 'center', note: 'tint + tick on the chosen swatch', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Purple' }, { t: 'spacer', grow: true }, { t: 'text', w: 10, size: 'sm', label: '✓' }] },
                  { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Blue' }] },
                  { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Pink' }] },
                  { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Violet' }] },
                  { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Indigo' }] },
                  { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Orange' }] },
                  { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Teal' }] },
                  { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Bronze' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Dialog tabs', 'Appearance card', 'Theme swatch', 'Selected state'],
        do: ['Show each mode as a small preview of the screen', 'Name every colour option beside its swatch', 'Apply the choice at once, with no Save button'],
        dont: ['Mark the chosen option by colour alone', 'Hide Auto behind a separate system setting', 'Let a theme colour lower text contrast'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/35709363436823-Customize-your-ClickUp-experience',
      },
      {
        id: 'github-theme-settings',
        source: 'github',
        variation: 'Appearance cards',
        name: 'Appearance › Theme mode',
        summary: 'GitHub: Appearance settings pick a theme mode; syncing with the system shows separate day and night theme cards, including high-contrast options.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '22%', note: 'settings sidebar', children: [
              { t: 'text', w: 70, size: 'sm', label: 'Public profile' }, { t: 'text', w: 50, size: 'sm', label: 'Account' }, { t: 'chip', label: 'Appearance', active: true }, { t: 'text', w: 60, size: 'sm', label: 'Accessibility' }, { t: 'text', w: 60, size: 'sm', label: 'Notifications' },
            ] },
            { t: 'stack', gap: 2, pad: 2, grow: true, subject: true, children: [
              { t: 'text', w: 40, size: 'lg', label: 'Theme preferences' },
              { t: 'row', gap: 2, align: 'center', note: 'Mode dropdown', children: [{ t: 'text', w: 20, size: 'sm', label: 'Theme mode' }, { t: 'input', placeholder: 'Sync with system', icon: 'chevron', w: '200px' }] },
              { t: 'grid', cols: 2, gap: 2, children: [
                { t: 'stack', gap: 1, children: [
                  { t: 'text', w: 40, size: 'sm', label: 'Day theme' },
                  { t: 'stack', gap: 1, pad: 1, frame: 'card', tone: 'accent', note: 'Selected state', children: [{ t: 'image', ratio: '16/9' }, { t: 'text', w: 60, size: 'sm', label: 'Light default' }] },
                  { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Appearance card', children: [{ t: 'image', ratio: '16/9' }, { t: 'text', w: 70, size: 'sm', label: 'Light high contrast' }] },
                ] },
                { t: 'stack', gap: 1, children: [
                  { t: 'text', w: 40, size: 'sm', label: 'Night theme' },
                  { t: 'stack', gap: 1, pad: 1, frame: 'card', tone: 'accent', children: [{ t: 'image', ratio: '16/9' }, { t: 'text', w: 60, size: 'sm', label: 'Dark default' }] },
                  { t: 'stack', gap: 1, pad: 1, frame: 'card', children: [{ t: 'image', ratio: '16/9' }, { t: 'text', w: 70, size: 'sm', label: 'Dark high contrast' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Mode dropdown', 'Appearance card', 'Selected state'],
        do: ['Let people follow the system with separate day and night themes', 'Offer high-contrast and colour-blind variants', 'Preview each theme as a small screen'],
        dont: ['Force one theme for both day and night', 'Hide accessible themes behind a preview flag', 'Show theme names without a preview'],
        sourceUrl: 'https://docs.github.com/en/get-started/accessibility/managing-your-theme-settings',
      },
      {
        id: 'slack-themes',
        source: 'slack',
        variation: 'Accent swatches',
        name: 'Preferences › Themes',
        summary: 'Slack: Preferences offers a grid of theme swatches, vision-assistive themes, and a custom theme with Window gradient and Darker sidebars options.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 0, children: [
              { t: 'stack', gap: 1, pad: 2, w: '22%', frame: 'panel', children: [{ t: 'text', w: 60, size: 'sm', label: 'Northwind' }, { t: 'list', rows: 7, leading: 'icon', lines: 1 }] },
              { t: 'stack', gap: 1, pad: 2, grow: true, children: [{ t: 'text', w: 20, size: 'md', label: '# general' }, { t: 'list', rows: 6, leading: 'avatar', lines: 2 }] },
            ] },
            { t: 'overlay', place: 'center', note: 'Preferences dialog', children: [
              { t: 'row', gap: 0, w: '680px', subject: true, children: [
                { t: 'stack', gap: 1, pad: 2, w: '30%', frame: 'panel', children: [
                  { t: 'text', w: 70, size: 'md', label: 'Preferences' }, { t: 'text', w: 70, size: 'sm', label: 'Notifications' }, { t: 'text', w: 60, size: 'sm', label: 'Navigation' }, { t: 'chip', label: 'Themes', active: true }, { t: 'text', w: 70, size: 'sm', label: 'Accessibility' },
                ] },
                { t: 'stack', gap: 2, pad: 2, grow: true, children: [
                  { t: 'row', align: 'center', note: 'Dialog tabs', children: [{ t: 'tabs', items: ['Slack themes', 'Custom theme'], active: 0, style: 'underline' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: '×' }] },
                  { t: 'grid', cols: 3, gap: 1, children: [
                    { t: 'row', gap: 1, pad: 1, frame: 'card', tone: 'accent', align: 'center', note: 'Selected state', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Purple' }, { t: 'spacer', grow: true }, { t: 'text', w: 10, size: 'sm', label: '✓' }] },
                    { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', note: 'Theme swatch', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Green' }] },
                    { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Blue' }] },
                    { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Orange' }] },
                    { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Pink' }] },
                    { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 50, size: 'sm', label: 'Gray' }] },
                  ] },
                  { t: 'text', w: 40, size: 'sm', label: 'Vision assistive', tone: 'muted' },
                  { t: 'grid', cols: 3, gap: 1, children: [
                    { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'High contrast' }] },
                    { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Colour-safe' }] },
                  ] },
                  { t: 'stack', gap: 1, note: 'custom theme preferences', children: [{ t: 'checkbox', label: 'Window gradient', on: true }, { t: 'checkbox', label: 'Darker sidebars' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Dialog tabs', 'Theme swatch', 'Selected state'],
        do: ['Suggest a different theme per workspace to tell them apart', 'Group vision-assistive themes in their own row', 'Let people share a custom theme with teammates'],
        dont: ['Name themes only by mood with no colour hint', 'Apply custom colours that fail text contrast', 'Change other people’s theme with yours'],
        sourceUrl: 'https://slack.com/help/articles/205166337-Change-your-Slack-theme',
      },
    ],
  },

  // ───────────────────────────────────────── view-options-panel
  {
    slug: 'view-options-panel',
    name: 'View options panel',
    category: 'layout',
    level: 'component',
    domains: ['saas', 'project-management', 'enterprise', 'dev-tools'],
    composedOf: ['popover-menu', 'drawer'],
    aliases: ['view settings', 'display options', 'customize view', 'view menu', 'layout options', 'show hide columns'],
    names: [
      { source: 'clickup', name: 'Customize', url: 'https://help.clickup.com/hc/en-us/articles/7255389296919-Customize-List-view' },
      { source: 'linear', name: 'Display options', url: 'https://linear.app/docs/display-options' },
      { source: 'notion', name: 'View settings', url: 'https://www.notion.com/help/views-filters-and-sorts' },
    ],
    description: 'Settings for one saved view: layout, grouping, visible fields and sharing.',
    beginner: {
      what: 'A panel that changes how one list or board looks, like what to show, how to group it and who sees it.',
      analogy: 'Like the settings knob on a camera for one shot.',
      parts: [
        { name: 'View name', what: 'The view’s editable name at the top.' },
        { name: 'Toggle row', what: 'A switch that turns one display option on or off.' },
        { name: 'Drill-in row', what: 'A label, its current value and an arrow to more.' },
        { name: 'Footer links', what: 'Actions at the bottom, such as copy link or reset.' },
      ],
    },
    variations: [
      { name: 'Settings sheet', what: 'A side sheet of toggles and drill-in rows for one view.', bestFor: 'Views with many options' },
      { name: 'Popover menu', what: 'A compact menu under a button with layout, grouping and toggles.', bestFor: 'Quick, frequent view tweaks' },
    ],
    useWhen: [
      'Let people tune a saved view without leaving it',
      'Separate display choices from filters that hide data',
      'Show current values so people see the state at a glance',
    ],
    avoidWhen: [
      'Avoid a panel when a view has only one or two options',
      'Keep workspace-wide settings out of per-view options',
      'Avoid mixing data filters into display toggles',
    ],
    a11y: [
      'Use real switches with labels for every toggle row',
      'Announce drill-in rows as buttons that open submenus',
      'Return focus to the trigger when the panel closes',
      'Open and close the panel with a keyboard shortcut',
    ],
    uiSdk: ['popover', 'drawer', 'switch', 'menu', 'segmented-control', 'input'],
    related: ['view-switcher', 'saved-views', 'filters', 'sort', 'popover-menu', 'drawer'],
    rules: ['progressive-disclosure', 'tools-open-mid-use', 'defaults-matter', 'common-region', 'recognition-over-recall'],
    variants: [
      {
        id: 'clickup-customize-view',
        source: 'clickup',
        variation: 'Settings sheet',
        name: 'Customize view',
        summary: 'ClickUp: Customize opens a right sheet with the view name, option toggles, Fields/Filter/Group rows showing current values, then sharing toggles and Copy link.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'text', w: 12, size: 'sm', label: 'Northwind' }, { t: 'text', w: 20, size: 'sm', label: 'Q3 launch', tone: 'muted' }, { t: 'spacer', grow: true },
              { t: 'tabs', items: ['List', 'Board', 'Calendar'], active: 0, style: 'underline' }, { t: 'button', label: 'Customize', variant: 'secondary' },
            ] },
            { t: 'stack', gap: 1, pad: 2, children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: 'TO DO' }, { t: 'text', w: 5, size: 'xs', label: '4', tone: 'muted' }] },
              { t: 'table', cols: 4, rows: 4, header: ['Name', 'Assignee', 'Due date', 'Priority'] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: 'IN PROGRESS' }, { t: 'text', w: 5, size: 'xs', label: '2', tone: 'muted' }] },
              { t: 'table', cols: 4, rows: 2 },
            ] },
            { t: 'overlay', place: 'right', scrim: false, note: 'non-modal sheet: the list stays usable', children: [
              { t: 'stack', gap: 1, pad: 2, w: '320px', subject: true, children: [
                { t: 'row', align: 'center', children: [{ t: 'text', w: 50, size: 'md', label: 'Customize view' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: '×' }] },
                { t: 'row', gap: 1, align: 'center', note: 'View name', children: [{ t: 'icon', size: 'sm' }, { t: 'input', placeholder: 'List', grow: true }] },
                { t: 'divider' },
                { t: 'row', justify: 'between', note: 'Toggle row', children: [{ t: 'text', w: 60, size: 'sm', label: 'Show empty statuses' }, { t: 'switch', on: false }] },
                { t: 'row', justify: 'between', children: [{ t: 'text', w: 40, size: 'sm', label: 'Wrap text' }, { t: 'switch', on: true }] },
                { t: 'row', justify: 'between', children: [{ t: 'text', w: 60, size: 'sm', label: 'Show task locations' }, { t: 'switch', on: false }] },
                { t: 'row', justify: 'between', children: [{ t: 'text', w: 60, size: 'sm', label: 'Show closed tasks' }, { t: 'switch', on: false }] },
                { t: 'divider' },
                { t: 'row', gap: 1, align: 'center', note: 'Drill-in row', children: [{ t: 'text', w: 30, size: 'sm', label: 'Fields' }, { t: 'spacer', grow: true }, { t: 'text', w: 20, size: 'xs', label: '3 shown', tone: 'muted' }, { t: 'icon', size: 'sm' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 30, size: 'sm', label: 'Filter' }, { t: 'spacer', grow: true }, { t: 'text', w: 20, size: 'xs', label: 'None', tone: 'muted' }, { t: 'icon', size: 'sm' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 30, size: 'sm', label: 'Group' }, { t: 'spacer', grow: true }, { t: 'text', w: 20, size: 'xs', label: 'Status', tone: 'muted' }, { t: 'icon', size: 'sm' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 30, size: 'sm', label: 'Subtasks' }, { t: 'spacer', grow: true }, { t: 'text', w: 20, size: 'xs', label: 'Collapsed', tone: 'muted' }, { t: 'icon', size: 'sm' }] },
                { t: 'divider' },
                { t: 'row', justify: 'between', children: [{ t: 'text', w: 50, size: 'sm', label: 'Autosave for me' }, { t: 'switch', on: true }] },
                { t: 'row', justify: 'between', children: [{ t: 'text', w: 40, size: 'sm', label: 'Pin view' }, { t: 'switch', on: false }] },
                { t: 'row', justify: 'between', children: [{ t: 'text', w: 40, size: 'sm', label: 'Private view' }, { t: 'switch', on: false }] },
                { t: 'row', justify: 'between', children: [{ t: 'text', w: 40, size: 'sm', label: 'Protect view' }, { t: 'switch', on: false }] },
                { t: 'divider' },
                { t: 'row', gap: 2, note: 'Footer links', children: [{ t: 'button', label: 'Copy link', variant: 'link' }, { t: 'button', label: 'Add to favorites', variant: 'link' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['View name', 'Toggle row', 'Drill-in row', 'Footer links'],
        do: ['Show each drill-in row’s current value on the right', 'Split display toggles from sharing toggles with dividers', 'Keep the view usable while the sheet is open'],
        dont: ['Hide current values until a row is opened', 'Mix workspace-wide settings into one view’s sheet', 'Save view changes for everyone without saying so'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/7255389296919-Customize-List-view',
      },
      {
        id: 'linear-display-options',
        source: 'linear',
        variation: 'Popover menu',
        name: 'Display options',
        summary: 'Linear: Shift V opens Display options: list or board, grouping and ordering pickers, toggles, property chips, and Set as default for the workspace.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'text', w: 15, size: 'sm', label: 'Active issues' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Filter', variant: 'ghost' }, { t: 'button', label: 'Display', variant: 'secondary' },
            ] },
            { t: 'stack', gap: 1, pad: 2, children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 15, size: 'sm', label: 'In Progress' }, { t: 'text', w: 5, size: 'xs', label: '3', tone: 'muted' }] },
              { t: 'list', rows: 3, leading: 'icon', trailing: 'badge', lines: 1 },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 15, size: 'sm', label: 'Todo' }, { t: 'text', w: 5, size: 'xs', label: '5', tone: 'muted' }] },
              { t: 'list', rows: 5, leading: 'icon', trailing: 'badge', lines: 1 },
            ] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'anchored under the Display button', children: [
              { t: 'stack', gap: 1, pad: 2, w: '300px', frame: 'card', subject: true, children: [
                { t: 'row', gap: 1, note: 'layout switch', children: [{ t: 'button', label: 'List', variant: 'secondary' }, { t: 'button', label: 'Board', variant: 'ghost' }] },
                { t: 'row', gap: 1, align: 'center', note: 'Drill-in row', children: [{ t: 'text', w: 40, size: 'sm', label: 'Grouping' }, { t: 'spacer', grow: true }, { t: 'input', placeholder: 'Status', icon: 'chevron', w: '120px' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 40, size: 'sm', label: 'Ordering' }, { t: 'spacer', grow: true }, { t: 'input', placeholder: 'Priority', icon: 'chevron', w: '120px' }] },
                { t: 'divider' },
                { t: 'row', justify: 'between', note: 'Toggle row', children: [{ t: 'text', w: 50, size: 'sm', label: 'Sub-issues' }, { t: 'switch', on: true }] },
                { t: 'row', justify: 'between', children: [{ t: 'text', w: 60, size: 'sm', label: 'Show empty groups' }, { t: 'switch', on: false }] },
                { t: 'divider' },
                { t: 'text', w: 50, size: 'xs', label: 'Display properties', tone: 'muted' },
                { t: 'row', gap: 1, wrap: true, children: [{ t: 'chip', label: 'ID', active: true }, { t: 'chip', label: 'Status', active: true }, { t: 'chip', label: 'Assignee', active: true }, { t: 'chip', label: 'Priority', active: true }, { t: 'chip', label: 'Labels' }, { t: 'chip', label: 'Due date' }] },
                { t: 'divider' },
                { t: 'row', justify: 'between', note: 'Footer links', children: [{ t: 'button', label: 'Reset to default', variant: 'link' }, { t: 'button', label: 'Set as default', variant: 'link' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Drill-in row', 'Toggle row', 'Footer links'],
        do: ['Open the menu with one shortcut from any view', 'Keep personal tweaks separate from the workspace default', 'Offer Reset to default after changes'],
        dont: ['Confuse display properties with filters', 'Push personal tweaks to everyone by default', 'Close the menu after each single change'],
        sourceUrl: 'https://linear.app/docs/display-options',
      },
      {
        id: 'notion-view-settings',
        source: 'notion',
        variation: 'Popover menu',
        name: 'View settings',
        summary: 'Notion: the database settings menu’s View settings list Layout, Property visibility, Filter, Sort, Group and Sub-group as drill-in rows, plus Copy link to view.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 1, pad: 2, children: [
            { t: 'text', w: 30, size: 'xl', label: 'Content calendar' },
            { t: 'row', gap: 2, align: 'center', children: [{ t: 'tabs', items: ['Table', 'Board'], active: 0, style: 'underline' }, { t: 'spacer', grow: true }, { t: 'icon', size: 'sm' }, { t: 'button', variant: 'icon', label: 'Settings' }, { t: 'button', label: 'New', variant: 'primary' }] },
            { t: 'table', cols: 4, rows: 7, header: ['Name', 'Status', 'Owner', 'Publish date'] },
            { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'opens from the settings icon at the top right of the database', children: [
              { t: 'stack', gap: 1, pad: 2, w: '280px', frame: 'card', subject: true, children: [
                { t: 'text', w: 50, size: 'xs', label: 'View settings', tone: 'muted' },
                { t: 'row', gap: 1, align: 'center', note: 'Drill-in row', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Layout' }, { t: 'spacer', grow: true }, { t: 'text', w: 20, size: 'xs', label: 'Table', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 60, size: 'sm', label: 'Property visibility' }, { t: 'spacer', grow: true }, { t: 'text', w: 10, size: 'xs', label: '4', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Filter' }, { t: 'spacer', grow: true }, { t: 'text', w: 20, size: 'xs', label: 'None', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Sort' }, { t: 'spacer', grow: true }, { t: 'text', w: 30, size: 'xs', label: 'Publish date', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Group' }, { t: 'spacer', grow: true }, { t: 'text', w: 20, size: 'xs', label: 'Status', tone: 'muted' }] },
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'text', w: 40, size: 'sm', label: 'Sub-group' }, { t: 'spacer', grow: true }, { t: 'text', w: 20, size: 'xs', label: 'None', tone: 'muted' }] },
                { t: 'divider' },
                { t: 'row', note: 'Footer links', children: [{ t: 'button', label: 'Copy link to view', variant: 'link' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Drill-in row', 'Footer links'],
        do: ['Keep each view’s settings separate from other views', 'Show the active value beside every row', 'Ask before saving a filter or sort for everyone'],
        dont: ['Apply one view’s settings to all views silently', 'Hide grouping behind several levels of menus', 'Drop the copy-link action for sharing a view'],
        sourceUrl: 'https://www.notion.com/help/views-filters-and-sorts',
      },
    ],
  },

  // ───────────────────────────────────────── beta-features
  {
    slug: 'beta-features',
    name: 'Beta features',
    category: 'layout',
    level: 'screen',
    domains: ['saas', 'project-management', 'dev-tools', 'enterprise'],
    composedOf: ['settings-page', 'modal-dialog'],
    aliases: ['labs', 'feature preview', 'early access', 'experiments', 'beta program', 'feature flags settings'],
    names: [
      { source: 'clickup', name: 'ClickUp Labs', url: 'https://help.clickup.com/hc/en-us/articles/44784458295959-Join-and-manage-ClickUp-Labs' },
      { source: 'github', name: 'Feature preview', url: 'https://docs.github.com/en/get-started/using-github/exploring-early-access-releases-with-feature-preview' },
      { source: 'zendesk', name: 'Early access programs', url: 'https://support.zendesk.com/hc/en-us/articles/11440617545498-Signing-up-for-Zendesk-early-access-programs-EAPs' },
    ],
    description: 'A place to opt into unfinished features one by one, and leave again.',
    beginner: {
      what: 'A settings page where you can switch on new features before they are finished, try them, and switch them off again.',
      analogy: 'Like tasting free samples before a dish joins the menu.',
      parts: [
        { name: 'Labs hero', what: 'An intro card about the programme with a join switch.' },
        { name: 'How it works', what: 'Short notes on tiers, reloading and leaving.' },
        { name: 'Experiment row', what: 'One feature: name, short description and status.' },
        { name: 'Opt-in toggle', what: 'The switch or button that turns one feature on.' },
      ],
    },
    variations: [
      { name: 'Labs page', what: 'A settings page with a join switch, notes and an experiment list.', bestFor: 'Many experiments, personal opt-in' },
      { name: 'Per-feature preview toggle', what: 'A list of previews, each with details and its own Enable button.', bestFor: 'A few public previews' },
    ],
    useWhen: [
      'Let keen people try features before general release',
      'Collect feedback on each experiment from its row',
      'Let admins opt a whole account into early access',
    ],
    avoidWhen: [
      'Avoid flags for changes everyone must get anyway',
      'Skip labs when experiments could break shared data',
      'Avoid hiding stable features behind a labs page',
    ],
    a11y: [
      'Label every toggle with the experiment’s name',
      'Say in text when a reload is needed to apply',
      'Announce the new state after each toggle changes',
      'Keep status visible as text, not colour alone',
    ],
    uiSdk: ['switch', 'radio', 'button', 'menu', 'dialog', 'toast'],
    related: ['settings-page', 'empty-state', 'toast', 'theme-picker'],
    rules: ['user-control-freedom', 'feedback-and-system-status', 'microcopy-clarity', 'defaults-matter', 'progressive-disclosure'],
    variants: [
      {
        id: 'clickup-labs',
        source: 'clickup',
        variation: 'Labs page',
        name: 'Labs',
        summary: 'ClickUp: Settings › Labs has a join switch, an Alpha or Beta preview tier, and experiment cards with toggles that apply after reloading.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '20%', frame: 'panel', note: 'All settings sidebar', children: [
              { t: 'text', w: 60, size: 'xs', label: 'All settings', tone: 'muted' }, { t: 'text', w: 50, size: 'sm', label: 'General' }, { t: 'text', w: 50, size: 'sm', label: 'People' }, { t: 'text', w: 50, size: 'sm', label: 'Billing' }, { t: 'chip', label: 'Labs', active: true }, { t: 'text', w: 60, size: 'sm', label: 'My Settings' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
              { t: 'row', justify: 'end', children: [{ t: 'button', label: 'Turn off effects', variant: 'link' }] },
              { t: 'row', gap: 2, pad: 2, frame: 'card', tone: 'accent', align: 'center', note: 'Labs hero', children: [
                { t: 'stack', gap: 1, grow: true, children: [{ t: 'text', w: 30, size: 'xl', label: 'Labs' }, { t: 'text', w: 80, size: 'sm', label: 'Try experimental features before everyone else.' }] },
                { t: 'switch', on: true, label: 'Join Labs' },
              ] },
              { t: 'grid', cols: 4, gap: 2, note: 'How it works', children: [
                { t: 'stack', gap: 1, pad: 1, frame: 'card', children: [{ t: 'icon' }, { t: 'text', w: 70, size: 'sm', label: 'Pick a tier' }, { t: 'text', w: 90, size: 'xs', label: 'Alpha is earliest; Beta is more polished.', tone: 'muted' }] },
                { t: 'stack', gap: 1, pad: 1, frame: 'card', children: [{ t: 'icon' }, { t: 'text', w: 70, size: 'sm', label: 'On by default' }, { t: 'text', w: 90, size: 'xs', label: 'New experiments start switched on.', tone: 'muted' }] },
                { t: 'stack', gap: 1, pad: 1, frame: 'card', children: [{ t: 'icon' }, { t: 'text', w: 70, size: 'sm', label: 'Reload to apply' }, { t: 'text', w: 90, size: 'xs', label: 'Changes show after a reload.', tone: 'muted' }] },
                { t: 'stack', gap: 1, pad: 1, frame: 'card', children: [{ t: 'icon' }, { t: 'text', w: 70, size: 'sm', label: 'Only for you' }, { t: 'text', w: 90, size: 'xs', label: 'Joining never changes teammates’ app.', tone: 'muted' }] },
              ] },
              { t: 'row', gap: 2, align: 'center', children: [{ t: 'text', w: 20, size: 'sm', label: 'Preview tier' }, { t: 'radio', label: 'Alpha' }, { t: 'radio', label: 'Beta', on: true }] },
              { t: 'text', w: 20, size: 'md', label: 'Experiments' },
              { t: 'stack', gap: 1, children: [
                { t: 'row', gap: 2, pad: 2, frame: 'card', align: 'center', note: 'Experiment row', children: [{ t: 'icon' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 40, size: 'sm', label: 'Tabs & new layout' }, { t: 'text', w: 70, size: 'xs', label: 'Open pages as tabs with a slimmer sidebar.', tone: 'muted' }] }, { t: 'button', variant: 'icon', label: 'Feedback' }, { t: 'row', note: 'Opt-in toggle', children: [{ t: 'switch', on: true }] }] },
                { t: 'row', gap: 2, pad: 2, frame: 'card', align: 'center', children: [{ t: 'icon' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 40, size: 'sm', label: 'Inbox improvements' }, { t: 'text', w: 70, size: 'xs', label: 'Sort notifications into clearer buckets.', tone: 'muted' }] }, { t: 'button', variant: 'icon', label: 'Feedback' }, { t: 'switch', on: true }] },
                { t: 'row', gap: 2, pad: 2, frame: 'card', align: 'center', children: [{ t: 'icon' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 40, size: 'sm', label: 'AI Drive' }, { t: 'text', w: 70, size: 'xs', label: 'See skills, artifacts and agents in one place.', tone: 'muted' }] }, { t: 'switch', on: false }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Labs hero', 'How it works', 'Experiment row', 'Opt-in toggle'],
        do: ['Make joining a personal choice that affects no one else', 'Describe in one line what each experiment changes', 'Keep saved choices when someone leaves and rejoins'],
        dont: ['Let admins force experiments on other people', 'Apply changes silently without saying a reload is needed', 'Hide the way to leave the programme'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/44784458295959-Join-and-manage-ClickUp-Labs',
      },
      {
        id: 'github-feature-preview',
        source: 'github',
        variation: 'Per-feature preview toggle',
        name: 'Feature preview',
        summary: 'GitHub: Feature preview opens from the profile menu; a sidebar lists public-preview features, each with details, a feedback link and Enable or Disable.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [{ t: 'text', w: 12, size: 'sm', label: 'Northwind' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' }] },
            { t: 'stack', gap: 1, pad: 2, children: [{ t: 'text', w: 30, size: 'lg', label: 'northwind/web-app' }, { t: 'list', rows: 6, leading: 'icon', lines: 1 }] },
            { t: 'overlay', place: 'center', note: 'opened from the profile menu › Feature preview', children: [
              { t: 'stack', gap: 0, w: '720px', subject: true, children: [
                { t: 'row', pad: 2, align: 'center', children: [{ t: 'text', w: 30, size: 'md', label: 'Feature preview' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: '×' }] },
                { t: 'divider' },
                { t: 'row', gap: 0, children: [
                  { t: 'stack', gap: 1, pad: 2, w: '35%', frame: 'panel', note: 'features in public preview', children: [
                    { t: 'row', gap: 1, align: 'center', note: 'Experiment row', children: [{ t: 'chip', label: 'New file tree', active: true }, { t: 'spacer', grow: true }, { t: 'badge', label: 'Enabled' }] },
                    { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 60, size: 'sm', label: 'Split diff view' }] },
                    { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 60, size: 'sm', label: 'Saved review replies' }] },
                    { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 60, size: 'sm', label: 'Colour-blind charts' }] },
                  ] },
                  { t: 'stack', gap: 2, pad: 2, grow: true, children: [
                    { t: 'row', align: 'center', children: [{ t: 'text', w: 50, size: 'lg', label: 'New file tree' }, { t: 'spacer', grow: true }, { t: 'row', note: 'Opt-in toggle', children: [{ t: 'button', label: 'Disable', variant: 'secondary' }] }] },
                    { t: 'image', ratio: '16/7' },
                    { t: 'text', w: 100, size: 'sm', label: 'Browse folders beside the code without leaving the file.' },
                    { t: 'button', label: 'Give feedback', variant: 'link' },
                  ] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Experiment row', 'Opt-in toggle'],
        do: ['Give each preview its own Enable and Disable button', 'Link every preview to a feedback thread', 'Show what each feature changes before turning it on'],
        dont: ['Bundle unrelated previews behind one switch', 'Keep features in preview once they are generally available', 'Hide where people can turn a preview back off'],
        sourceUrl: 'https://docs.github.com/en/get-started/using-github/exploring-early-access-releases-with-feature-preview',
      },
      {
        id: 'zendesk-early-access',
        source: 'zendesk',
        variation: 'Labs page',
        name: 'Early access programs',
        summary: 'Zendesk: Admin Center › Account › Early access programs lists experiments with New, Active or Inactive status; each row’s menu turns it on after terms.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '20%', frame: 'panel', children: [
              { t: 'text', w: 60, size: 'sm', label: 'Admin Center' }, { t: 'text', w: 50, size: 'sm', label: 'People' }, { t: 'text', w: 50, size: 'sm', label: 'Channels' }, { t: 'chip', label: 'Account', active: true }, { t: 'text', w: 70, size: 'xs', label: 'Early access programs', tone: 'muted' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
              { t: 'text', w: 50, size: 'lg', label: 'Early access programs' },
              { t: 'tabs', items: ['Experiments'], active: 0, style: 'underline' },
              { t: 'row', gap: 2, pad: 1, tone: 'muted', children: [{ t: 'text', w: 40, size: 'xs', label: 'Program' }, { t: 'text', w: 15, size: 'xs', label: 'Status' }] },
              { t: 'row', gap: 2, pad: 1, align: 'center', note: 'Experiment row', children: [
                { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 50, size: 'sm', label: 'Suggested macros' }, { t: 'text', w: 80, size: 'xs', label: 'Recommends a macro while agents reply.', tone: 'muted' }] },
                { t: 'badge', label: 'New', tone: 'accent' }, { t: 'button', variant: 'icon', label: '⋯' },
              ] },
              { t: 'row', gap: 2, pad: 1, align: 'center', children: [
                { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 50, size: 'sm', label: 'Ticket summaries' }, { t: 'text', w: 80, size: 'xs', label: 'Adds a short summary to long tickets.', tone: 'muted' }] },
                { t: 'badge', label: 'Active' }, { t: 'button', variant: 'icon', label: '⋯' },
              ] },
              { t: 'row', gap: 2, pad: 1, align: 'center', children: [
                { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 50, size: 'sm', label: 'Bulk article edits' }, { t: 'text', w: 80, size: 'xs', label: 'Update labels on many articles at once.', tone: 'muted' }] },
                { t: 'badge', label: 'Inactive', tone: 'muted' }, { t: 'button', variant: 'icon', label: '⋯' },
              ] },
              { t: 'overlay', place: 'top-right', scrim: false, size: 'floating', note: 'options menu on the Suggested macros row', children: [
                { t: 'stack', gap: 0, pad: 1, w: '180px', frame: 'card', children: [
                  { t: 'row', pad: 1, note: 'Opt-in toggle', children: [{ t: 'text', w: 60, size: 'sm', label: 'Turn on' }] },
                  { t: 'row', pad: 1, children: [{ t: 'text', w: 70, size: 'sm', label: 'Give feedback' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Experiment row', 'Opt-in toggle'],
        do: ['Show each program’s status as a text badge', 'Ask admins to accept terms before turning one on', 'Offer a feedback link on every active program'],
        dont: ['List programs the account’s plan cannot use', 'Turn programs off without a confirmation', 'Hide inactive programs people may want back'],
        sourceUrl: 'https://support.zendesk.com/hc/en-us/articles/11440617545498-Signing-up-for-Zendesk-early-access-programs-EAPs',
      },
    ],
  },
  // ───────────────────────────────────────── automation-builder
  {
    slug: 'automation-builder',
    name: 'Automation builder',
    category: 'layout',
    level: 'pattern',
    domains: ['saas', 'project-management', 'enterprise', 'crm'],
    composedOf: ['empty-state', 'tabs', 'drawer'],
    aliases: ['workflow rules', 'automation recipes', 'if this then that', 'trigger and action', 'rule builder', 'workflow automation'],
    names: [
      { source: 'clickup', name: 'Automations', url: 'https://help.clickup.com/hc/en-us/articles/34136507954583-Access-the-Automations-modal' },
      { source: 'monday', name: 'Automations', url: 'https://support.monday.com/hc/en-us/articles/360001222900-Get-started-with-monday-automations' },
      { source: 'airtable', name: 'Automations', url: 'https://support.airtable.com/articles/3669392397-getting-started-with-airtable-automations' },
      { source: 'jira', name: 'Automation flows', url: 'https://support.atlassian.com/cloud-automation/docs/create-and-edit-jira-automation-rules/' },
    ],
    description: 'Builds “when this happens, do that” rules without code.',
    beginner: {
      what: 'A place to set rules that do chores for you: when something happens, the app does a follow-up step on its own.',
      analogy: 'Like a timer that switches the lights on at dusk.',
      parts: [
        { name: 'Automation tabs', what: 'Switch between your rules, ready-made ones and run history.' },
        { name: 'Empty state', what: 'What shows before any rule exists, with a nudge.' },
        { name: 'Recipe list', what: 'Suggested ready-made rules to add in one click.' },
        { name: 'Recipe item', what: 'One suggested rule with a title and short line.' },
        { name: 'Trigger block', what: 'The event that starts the rule.' },
        { name: 'Action block', what: 'What the rule does once triggered.' },
        { name: 'On/off toggle', what: 'Turns a rule on or pauses it.' },
      ],
    },
    variations: [
      { name: 'Recipe suggestions', what: 'Ready-made rules written as sentences, added and tweaked in one step.', bestFor: 'Common rules, non-technical teams' },
      { name: 'Trigger-action builder', what: 'A vertical chain: one trigger, optional conditions, then one or more actions.', bestFor: 'Multi-step or conditional workflows' },
    ],
    useWhen: [
      'Take repetitive status, assignment and notice chores off people',
      'Let teams own their workflow rules without engineers',
      'Show which rules ran, failed or were skipped',
    ],
    avoidWhen: [
      'Avoid it for one-time bulk edits; use bulk actions',
      'Skip custom rules when a sensible default covers everyone',
      'Avoid hiding rules people can’t see firing',
    ],
    a11y: [
      'Read each rule as a full sentence to screen readers',
      'Label every on/off switch with the rule’s name',
      'Let steps reorder with keyboard commands, not only drag',
      'Announce test results and errors in a live region',
    ],
    uiSdk: ['tabs', 'switch', 'select', 'combobox', 'button', 'menu', 'drawer'],
    related: ['approval-workflow', 'webhooks', 'integrations-marketplace', 'empty-state', 'settings-page'],
    rules: ['recognition-over-recall', 'designed-empty-first-run', 'defaults-matter', 'progressive-disclosure', 'feedback-and-system-status', 'teslers-law'],
    variants: [
      {
        id: 'clickup-automations',
        source: 'clickup',
        variation: 'Recipe suggestions',
        name: 'Automate sidebar',
        summary: 'ClickUp: the robot icon opens an Automate sidebar with tabs; before any rule exists it shows an empty state, then suggested automations to add.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [{ t: 'text', w: 25, size: 'sm', label: 'Northwind · Hiring pipeline' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'icon', label: 'Automate' }, { t: 'button', variant: 'secondary', label: 'Share' }] },
            { t: 'stack', gap: 1, pad: 2, children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'badge', label: 'APPLIED' }, { t: 'text', w: 10, size: 'xs', label: '6', tone: 'muted' }] },
              { t: 'list', rows: 6, leading: 'icon', trailing: 'badge', lines: 1 },
            ] },
            { t: 'overlay', place: 'right', scrim: false, note: 'non-modal sidebar opened from the robot icon', children: [
              { t: 'stack', gap: 2, pad: 2, w: '380px', subject: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'text', w: 30, size: 'md', label: 'Automate' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Manage' }, { t: 'button', variant: 'primary', label: 'Add Automation' }] },
                { t: 'row', gap: 0, note: 'Automation tabs', children: [{ t: 'tabs', items: ['Automations', 'Templates', 'Activity'], active: 0, style: 'underline' }] },
                { t: 'stack', gap: 1, pad: 2, frame: 'card', align: 'center', note: 'Empty state', children: [
                  { t: 'image', h: '64px', w: '120px' },
                  { t: 'text', w: 80, size: 'sm', label: 'Set up your first task automation' },
                  { t: 'list', rows: 2, leading: 'icon', lines: 1 },
                ] },
                { t: 'text', w: 30, size: 'xs', label: 'Suggestions', tone: 'muted' },
                { t: 'stack', gap: 1, note: 'Recipe list', children: [
                  { t: 'row', gap: 1, align: 'center', note: 'Recipe item', children: [{ t: 'icon', size: 'sm' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 80, size: 'sm', label: 'Assign new candidates' }, { t: 'text', w: 90, size: 'xs', label: 'Give each new task to Ana', tone: 'muted' }] }, { t: 'button', variant: 'secondary', label: 'Add' }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 80, size: 'sm', label: 'Daily standup' }, { t: 'text', w: 90, size: 'xs', label: 'Post yesterday’s moves each morning', tone: 'muted' }] }, { t: 'button', variant: 'secondary', label: 'Add' }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 80, size: 'sm', label: 'Stale check' }, { t: 'text', w: 90, size: 'xs', label: 'Flag candidates idle for 5 days', tone: 'muted' }] }, { t: 'button', variant: 'secondary', label: 'Add' }] },
                  { t: 'row', gap: 1, align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'stack', gap: 0, grow: true, children: [{ t: 'text', w: 80, size: 'sm', label: 'Weekly roll-up' }, { t: 'text', w: 90, size: 'xs', label: 'Summarise the pipeline every Friday', tone: 'muted' }] }, { t: 'button', variant: 'secondary', label: 'Add' }] },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Automation tabs', 'Empty state', 'Recipe list', 'Recipe item'],
        do: ['Show suggestions right where the empty state sits', 'Describe each suggestion in one plain line', 'List rules inherited from parent locations separately', 'Show each rule’s last run beside its toggle'],
        dont: ['Open a blank builder as the first step', 'Hide the monthly action usage until rules pause', 'Mix chat automations with task automations'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/34136507954583-Access-the-Automations-modal',
      },
      {
        id: 'monday-automation-recipes',
        source: 'monday',
        variation: 'Recipe suggestions',
        name: 'Automation recipes',
        summary: 'monday.com: Automate opens sentence recipes like “When status changes, notify someone”; underlined words are fields you fill, and plus signs add conditions or actions.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [{ t: 'text', w: 25, size: 'sm', label: 'Northwind · Hiring board' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'secondary', label: 'Automate' }] },
            { t: 'stack', gap: 1, pad: 2, children: [{ t: 'table', cols: 4, rows: 5, header: ['Candidate', 'Owner', 'Status', 'Interview date'] }] },
            { t: 'overlay', place: 'center', note: 'automations modal opened from Automate', children: [
              { t: 'stack', gap: 2, pad: 3, w: '720px', frame: 'card', subject: true, children: [
                { t: 'row', gap: 1, align: 'center', children: [{ t: 'row', gap: 0, note: 'Automation tabs', children: [{ t: 'tabs', items: ['Create', 'Manage'], active: 0, style: 'underline' }] }, { t: 'spacer', grow: true }, { t: 'button', variant: 'secondary', label: 'Create from scratch' }] },
                { t: 'text', w: 40, size: 'xs', label: 'Pre-made templates', tone: 'muted' },
                { t: 'grid', cols: 3, gap: 2, note: 'Recipe list', children: [
                  { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Recipe item', children: [{ t: 'text', w: 95, size: 'sm', label: 'When status changes to something, notify someone' }, { t: 'button', variant: 'secondary', label: 'Use' }] },
                  { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [{ t: 'text', w: 95, size: 'sm', label: 'When status changes to something, move item to group' }, { t: 'button', variant: 'secondary', label: 'Use' }] },
                  { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [{ t: 'text', w: 95, size: 'sm', label: 'When date arrives, notify someone' }, { t: 'button', variant: 'secondary', label: 'Use' }] },
                  { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [{ t: 'text', w: 95, size: 'sm', label: 'When an item is created, assign the creator' }, { t: 'button', variant: 'secondary', label: 'Use' }] },
                  { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [{ t: 'text', w: 95, size: 'sm', label: 'Every week, create an item' }, { t: 'button', variant: 'secondary', label: 'Use' }] },
                  { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [{ t: 'text', w: 95, size: 'sm', label: 'When status changes, set date to today' }, { t: 'button', variant: 'secondary', label: 'Use' }] },
                ] },
                { t: 'row', gap: 1, pad: 1, frame: 'panel', align: 'center', note: 'Trigger block', children: [{ t: 'text', w: 30, size: 'sm', label: 'When this happens' }, { t: 'text', w: 5, size: 'sm', label: '→' }, { t: 'row', gap: 0, note: 'Action block', children: [{ t: 'text', w: 100, size: 'sm', label: 'Then do this' }] }, { t: 'spacer', grow: true }, { t: 'button', variant: 'primary', label: 'Create automation' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Automation tabs', 'Recipe list', 'Recipe item', 'Trigger block', 'Action block'],
        do: ['Write each recipe as a readable sentence', 'Underline the parts people need to fill in', 'Let a plus sign add more conditions or actions'],
        dont: ['Count skipped runs against the action allowance', 'Let a recipe save with unfilled fields', 'Hide how many actions a rule consumes'],
        sourceUrl: 'https://support.monday.com/hc/en-us/articles/360001222900-Get-started-with-monday-automations',
      },
      {
        id: 'airtable-automation-builder',
        source: 'airtable',
        variation: 'Trigger-action builder',
        name: 'Automations',
        summary: 'Airtable: each automation chains a trigger to actions; every step must pass a test with a sample record before the automation can be turned on.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 1, pad: 2, w: '240px', frame: 'panel', children: [
              { t: 'button', variant: 'secondary', label: '+ Create new' },
              { t: 'row', gap: 1, align: 'center', frame: 'card', pad: 1, children: [{ t: 'text', w: 70, size: 'sm', label: 'Notify panel on Interview' }, { t: 'row', gap: 0, note: 'On/off toggle', children: [{ t: 'switch', on: true }] }] },
              { t: 'row', gap: 1, align: 'center', pad: 1, children: [{ t: 'text', w: 70, size: 'sm', label: 'Archive rejected' }, { t: 'switch' }] },
              { t: 'row', gap: 1, align: 'center', pad: 1, children: [{ t: 'text', w: 70, size: 'sm', label: 'Weekly digest' }, { t: 'switch', on: true }] },
              { t: 'spacer', grow: true },
              { t: 'text', w: 80, size: 'xs', label: '3 of 100 automations used', tone: 'muted' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, align: 'center', children: [
              { t: 'stack', gap: 1, pad: 2, w: '360px', frame: 'card', note: 'Trigger block', children: [{ t: 'text', w: 30, size: 'xs', label: 'Trigger', tone: 'muted' }, { t: 'text', w: 90, size: 'sm', label: 'When record matches conditions' }, { t: 'text', w: 80, size: 'xs', label: 'Candidates · Stage is Interview', tone: 'muted' }] },
              { t: 'text', w: 5, size: 'sm', label: '↓' },
              { t: 'stack', gap: 1, pad: 2, w: '360px', frame: 'card', note: 'Action block', children: [{ t: 'text', w: 30, size: 'xs', label: 'Action', tone: 'muted' }, { t: 'text', w: 90, size: 'sm', label: 'Send email to panel' }] },
              { t: 'stack', gap: 1, pad: 2, w: '360px', frame: 'card', children: [{ t: 'text', w: 30, size: 'xs', label: 'Action', tone: 'muted' }, { t: 'text', w: 90, size: 'sm', label: 'Update record: set Notified' }] },
              { t: 'button', variant: 'ghost', label: '+ Add advanced logic or action' },
            ] },
            { t: 'stack', gap: 2, pad: 2, w: '280px', frame: 'panel', note: 'step settings', children: [
              { t: 'text', w: 60, size: 'sm', label: 'Trigger settings' },
              { t: 'input', label: 'Table', placeholder: 'Candidates', icon: 'chevron' },
              { t: 'input', label: 'Conditions', placeholder: 'Stage is Interview' },
              { t: 'button', variant: 'secondary', label: 'Use suggested record' },
              { t: 'badge', label: 'Test passed' },
            ] },
          ],
        },
        anatomy: ['On/off toggle', 'Trigger block', 'Action block'],
        do: ['Require a passing test before a rule can switch on', 'Show remaining automation slots per base', 'Let people pick a suggested test record'],
        dont: ['Expect existing records to fire a new rule', 'Let one rule trigger in a different base', 'Count paused rules as free slots'],
        sourceUrl: 'https://support.airtable.com/articles/3669392397-getting-started-with-airtable-automations',
      },
      {
        id: 'jira-automation-flow',
        source: 'jira',
        variation: 'Trigger-action builder',
        name: 'Automation flow',
        summary: 'Jira: a flow chain runs trigger, conditions and actions top to bottom; Add step inserts more, steps drag to reorder, Turn it on enables.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, align: 'center', frame: 'bar', children: [{ t: 'text', w: 30, size: 'sm', label: 'Hiring space · Automation' }, { t: 'spacer', grow: true }, { t: 'button', variant: 'ghost', label: 'Flow details' }, { t: 'row', gap: 0, note: 'On/off toggle', children: [{ t: 'button', variant: 'primary', label: 'Turn it on' }] }] },
            { t: 'row', gap: 0, subject: true, children: [
              { t: 'stack', gap: 1, pad: 2, w: '320px', frame: 'panel', note: 'flow chain', children: [
                { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', note: 'Trigger block', children: [{ t: 'icon', size: 'sm' }, { t: 'stack', gap: 0, children: [{ t: 'text', w: 30, size: 'xs', label: 'When', tone: 'muted' }, { t: 'text', w: 90, size: 'sm', label: 'Status changes to Offer' }] }] },
                { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'stack', gap: 0, children: [{ t: 'text', w: 30, size: 'xs', label: 'If', tone: 'muted' }, { t: 'text', w: 90, size: 'sm', label: 'Role is Senior designer' }] }] },
                { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', note: 'Action block', children: [{ t: 'icon', size: 'sm' }, { t: 'stack', gap: 0, children: [{ t: 'text', w: 30, size: 'xs', label: 'Then', tone: 'muted' }, { t: 'text', w: 90, size: 'sm', label: 'Assign to Priya' }] }] },
                { t: 'row', gap: 1, pad: 1, frame: 'card', align: 'center', children: [{ t: 'icon', size: 'sm' }, { t: 'stack', gap: 0, children: [{ t: 'text', w: 30, size: 'xs', label: 'Then', tone: 'muted' }, { t: 'text', w: 90, size: 'sm', label: 'Add comment' }] }] },
                { t: 'button', variant: 'ghost', label: '+ Add step' },
              ] },
              { t: 'stack', gap: 2, pad: 3, grow: true, children: [
                { t: 'text', w: 40, size: 'md', label: 'Then: Assign to Priya' },
                { t: 'input', label: 'Assign to', placeholder: 'Priya', icon: 'chevron' },
                { t: 'checkbox', label: 'Only if currently unassigned' },
                { t: 'row', gap: 1, children: [{ t: 'button', variant: 'secondary', label: 'Cancel' }, { t: 'button', variant: 'primary', label: 'Next' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Trigger block', 'Action block', 'On/off toggle'],
        do: ['Run steps strictly top to bottom', 'Let people drag steps but warn on broken order', 'Check the audit log after the first run'],
        dont: ['Place a step before the data it needs', 'Apply new steps without pressing Update', 'Start from scratch when a template fits'],
        sourceUrl: 'https://support.atlassian.com/cloud-automation/docs/create-and-edit-jira-automation-rules/',
      },
    ],
  },
]
