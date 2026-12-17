import type { Pattern, WireNode } from '#/lib/types'

/** A label on the left, an amount or value on the right. */
const line = (label: string, value: string, size: 'xs' | 'sm' | 'md' = 'sm'): WireNode => ({
  t: 'row', gap: 1, justify: 'between', children: [
    { t: 'text', size, label },
    { t: 'text', size, label: value },
  ],
})

/** A plan column: name, price, unit line, CTA and a short feature list. */
const plan = (name: string, price: string, unit: string, cta: string, features: string[], primary = false): WireNode => ({
  t: 'stack', gap: 1, pad: 2, frame: 'card', children: [
    { t: 'text', size: 'md', label: name },
    { t: 'text', size: 'xl', label: price },
    { t: 'text', size: 'xs', tone: 'muted', label: unit },
    { t: 'button', label: cta, variant: primary ? 'primary' : 'secondary', w: '100%' },
    ...features.map((f): WireNode => ({ t: 'text', size: 'xs', label: `✓ ${f}` })),
  ],
})

export const commercePatterns: Pattern[] = [
  // ───────────────────────────────────────── pricing-table
  {
    slug: 'pricing-table',
    name: 'Pricing table',
    category: 'commerce',
    level: 'pattern',
    domains: ['saas', 'commerce', 'dev-tools', 'ai', 'consumer'],
    composedOf: ['tabs', 'tooltip'],
    aliases: ['pricing page', 'plans', 'plan comparison', 'tiers', 'price cards', 'compare plans'],
    names: [
      { source: 'stripe', name: 'Pricing table', url: 'https://docs.stripe.com/payments/checkout/pricing-table' },
    ],
    description: 'Compare plans side by side so people can pick one confidently.',
    beginner: {
      what: 'A page that lays out the plans you can buy next to each other, with price, what each includes and a start button.',
      analogy: 'Like small, medium and large sizes on a café menu.',
      parts: [
        { name: 'Billing period toggle', what: 'Switches prices between monthly and yearly billing.' },
        { name: 'Plan card', what: 'One box per plan: name, audience and price.' },
        { name: 'Price', what: 'The cost with its unit: per user, per month.' },
        { name: 'Feature list', what: 'The main things the plan includes.' },
        { name: 'Plan CTA', what: 'The button to start, buy or contact sales.' },
        { name: 'Recommended badge', what: 'Marks the plan most people choose.' },
        { name: 'Comparison table', what: 'A full grid of features against plans.' },
      ],
    },
    variations: [
      { name: 'Tier columns', what: 'Three or four plan cards side by side with short feature lists.', bestFor: 'SaaS with a clear upgrade path' },
      { name: 'Comparison matrix', what: 'Plan cards followed by a long feature-by-plan grid.', bestFor: 'Many features differing per plan' },
      { name: 'Usage-based calculator', what: 'A slider or input estimates price from expected volume.', bestFor: 'Metered pricing: events, compute' },
    ],
    useWhen: [
      'Let people choose between two or more plans',
      'Show honestly how seats, volume or period change price',
      'Explain what an upgrade unlocks',
    ],
    avoidWhen: [
      'Show a contact path instead for fully custom pricing',
      'Use a single price block for one plan',
      'Avoid hiding required add-ons below the fold',
    ],
    a11y: [
      'Give each plan card a heading with the plan name',
      'Use th with scope in the comparison table',
      'Pair ticks with text like "Included"',
      'Make CTA labels unique, e.g. "Start Business trial"',
    ],
    uiSdk: ['segmented-control', 'button', 'tooltip', 'slider', 'number-input', 'accordion', 'tabs'],
    related: ['billing-plan', 'checkout', 'onboarding-checklist', 'login-sso'],
    rules: ['visual-hierarchy', 'von-restorff', 'hicks-law', 'microcopy-clarity', 'confirmshaming', 'forced-continuity', 'aesthetic-usability', 'choice-overload'],
    variants: [
      {
        id: 'linear-pricing-matrix',
        source: 'linear',
        variation: 'Comparison matrix',
        name: 'Four tiers and feature grid',
        summary: 'Linear: Free, Basic ($10), Business ($16) and Enterprise (custom) cards say "All Free features +", followed by a grouped Included/Not included grid.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'grid', cols: 4, gap: 2, note: 'Plan card', children: [
              plan('Free', '$0', 'Free for everyone', 'Get started', ['Unlimited members', '2 teams', '250 issues']),
              plan('Basic', '$10', 'per user/month · Billed yearly', 'Get started', ['All Free features +', '5 teams', 'Unlimited issues']),
              plan('Business', '$16', 'per user/month · Billed yearly', 'Get started', ['All Basic features +', 'Unlimited teams', 'Private teams and guests']),
              plan('Enterprise', 'Custom', 'Annual billing only', 'Contact sales', ['All Business features +', 'SAML and SCIM', 'Priority support']),
            ] },
            { t: 'row', note: 'Price', children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'Prices per user, per month, billed yearly' }] },
            { t: 'stack', gap: 1, note: 'Comparison table', children: [
              { t: 'text', size: 'sm', label: 'Core' },
              { t: 'table', cols: 5, rows: 5, header: ['Features', 'Free', 'Basic', 'Business', 'Enterprise'] },
              { t: 'text', size: 'sm', label: 'Team management' },
              { t: 'table', cols: 5, rows: 3, header: ['Features', 'Free', 'Basic', 'Business', 'Enterprise'] },
            ] },
          ],
        },
        anatomy: ['Plan card', 'Price', 'Comparison table'],
        do: [
          'Say "All Basic features +" instead of repeating lists',
          'Group comparison rows under section headings',
          'Write "Included" or "Not included" in cells',
        ],
        dont: [
          'Repeat every feature in every card',
          'Hide the billing period beside the price',
          'Use blank cells to mean "not included"',
        ],
        sourceUrl: 'https://linear.app/pricing',
      },
      {
        id: 'stripe-pricing-table',
        source: 'stripe',
        variation: 'Tier columns',
        name: 'Embeddable pricing table',
        summary: 'Stripe: a no-code embed shows up to four products per billing interval, can highlight one and offer trials, and hands off to Checkout.',
        frame: 'component',
        layout: {
          t: 'stack', gap: 2, pad: 2, subject: true, children: [
            { t: 'row', justify: 'center', note: 'Billing period toggle', children: [{ t: 'tabs', items: ['Monthly', 'Yearly'], active: 0, style: 'pill' }] },
            { t: 'grid', cols: 3, gap: 2, note: 'Plan card', children: [
              plan('Starter', 'Monthly price', 'per month', 'Subscribe', ['1 project', 'Email support']),
              { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [
                { t: 'row', note: 'Recommended badge', children: [{ t: 'badge', label: 'Most popular', tone: 'accent' }] },
                { t: 'text', size: 'md', label: 'Team' },
                { t: 'row', note: 'Price', children: [{ t: 'text', size: 'xl', label: 'Monthly price' }] },
                { t: 'text', size: 'xs', tone: 'muted', label: 'per month · 14-day free trial' },
                { t: 'row', note: 'Plan CTA', children: [{ t: 'button', label: 'Start trial', variant: 'primary', w: '100%' }] },
                { t: 'text', size: 'xs', label: '✓ 10 projects' },
                { t: 'text', size: 'xs', label: '✓ Priority support' },
              ] },
              plan('Scale', 'Monthly price', 'per month', 'Subscribe', ['Unlimited projects', 'SSO']),
            ] },
          ],
        },
        anatomy: ['Billing period toggle', 'Plan card', 'Recommended badge', 'Price', 'Plan CTA'],
        do: [
          'Highlight at most one product',
          'Match the embed’s colours and font to the site',
          'Allow quantities above 99 for tiered pricing',
        ],
        dont: [
          'Show more than four products per interval',
          'Duplicate prices in page copy that can drift',
          'Use it for usage-based pricing',
        ],
        sourceUrl: 'https://docs.stripe.com/payments/checkout/pricing-table',
      },
      {
        id: 'notion-pricing-tiers',
        source: 'notion',
        variation: 'Tier columns',
        name: 'Seat-based tiers',
        summary: 'Notion: Free, Plus ($10), Business ($20, "Recommended") and Enterprise cards price per seat per month, with "Everything in Plus, and:" lists.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, children: [
            { t: 'text', size: 'xl', label: 'One tool to run your company.' },
            { t: 'grid', cols: 4, gap: 2, note: 'Plan card', subject: true, children: [
              plan('Free', '$0', 'per seat / month', 'Sign up', ['Basic forms', 'Basic sites', 'Notion Calendar']),
              plan('Plus', '$10', 'per seat / month', 'Get started', ['Everything in Free, and:', 'Custom forms', 'Custom sites']),
              { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [
                { t: 'row', gap: 1, children: [{ t: 'text', size: 'md', label: 'Business' }, { t: 'row', note: 'Recommended badge', children: [{ t: 'badge', label: 'Recommended', tone: 'accent' }] }] },
                { t: 'row', note: 'Price', children: [{ t: 'text', size: 'xl', label: '$20' }] },
                { t: 'text', size: 'xs', tone: 'muted', label: 'per seat / month' },
                { t: 'button', label: 'Get started', variant: 'primary', w: '100%' },
                { t: 'stack', gap: 0, note: 'Feature list', children: [
                  { t: 'text', size: 'xs', label: 'Everything in Plus, and:' },
                  { t: 'text', size: 'xs', label: '✓ Notion Agent' },
                  { t: 'text', size: 'xs', label: '✓ Custom Agents' },
                  { t: 'text', size: 'xs', label: '✓ Notion Notetaker' },
                ] },
              ] },
              plan('Enterprise', 'Custom pricing', 'For scale, control and security', 'Contact Sales', ['Everything in Business, and:', 'User provisioning (SCIM)', 'Audit log']),
            ] },
          ],
        },
        anatomy: ['Plan card', 'Recommended badge', 'Price', 'Feature list'],
        do: [
          'State the unit: per seat, per month',
          'Start each list with "Everything in X, and:"',
          'Explain jargon features in a short tooltip',
        ],
        dont: [
          'Mark more than one plan as recommended',
          'Charge guests without saying so',
          'Hide proration rules from the FAQ',
        ],
        sourceUrl: 'https://www.notion.com/pricing',
      },
      {
        id: 'vercel-pricing-matrix',
        source: 'vercel',
        variation: 'Comparison matrix',
        name: 'Tiers plus usage grid',
        summary: 'Vercel: Hobby, Pro ("Popular", $20/mo with usage credit) and Enterprise cards sit above product-grouped tables listing included amounts and overage rates.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'text', size: 'xl', label: 'Scale your app, control your costs' },
            { t: 'grid', cols: 3, gap: 2, note: 'Plan card', children: [
              plan('Hobby', '$0/mo.', 'The perfect starting place for your web app.', 'Start deploying', ['Automatic CI/CD', 'Web Application Firewall']),
              { t: 'stack', gap: 1, pad: 2, frame: 'card', children: [
                { t: 'row', gap: 1, children: [{ t: 'text', size: 'md', label: 'Pro' }, { t: 'row', note: 'Recommended badge', children: [{ t: 'badge', label: 'Popular' }] }] },
                { t: 'text', size: 'xl', label: '$20/mo.' },
                { t: 'text', size: 'xs', label: 'All Hobby features, plus:' },
                { t: 'text', size: 'xs', label: '✓ $20 of included usage credit' },
                { t: 'text', size: 'xs', label: '✓ Advanced spend management' },
                { t: 'button', label: 'Start a free trial', variant: 'primary', w: '100%' },
              ] },
              plan('Enterprise', 'Custom', 'Security, SLAs, support', 'Get a demo', ['All Pro features, plus:', 'SCIM & Directory Sync', '99.99% SLA']),
            ] },
            { t: 'stack', gap: 1, note: 'Comparison table', children: [
              { t: 'text', size: 'md', label: 'Vercel Delivery Network' },
              { t: 'table', cols: 4, rows: 3, header: ['Feature', 'Hobby', 'Pro', 'Enterprise'] },
              { t: 'text', size: 'md', label: 'Vercel Firewall' },
              { t: 'table', cols: 4, rows: 3, header: ['Feature', 'Hobby', 'Pro', 'Enterprise'] },
            ] },
            { t: 'text', size: 'xs', tone: 'muted', label: 'Prices in USD, excluding VAT, GST and other taxes.' },
          ],
        },
        anatomy: ['Plan card', 'Recommended badge', 'Comparison table'],
        do: [
          'Show included amounts and overage rates in one row',
          'Group the grid by product area',
          'State currency and tax treatment plainly',
        ],
        dont: [
          'Hide usage overage prices behind sales',
          'List features without their limits',
          'Make the cheapest paid plan look free',
        ],
        sourceUrl: 'https://vercel.com/pricing',
      },
      {
        id: 'mixpanel-usage-calculator',
        source: 'mixpanel',
        variation: 'Usage-based calculator',
        name: 'Events pricing calculator',
        summary: 'Mixpanel: Growth "Starts at $0" with the first 2M events free; a calculator prices monthly events and shows the annual-billing saving.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 3, pad: 3, subject: true, children: [
            { t: 'grid', cols: 3, gap: 2, note: 'Plan card', children: [
              plan('Free', '$0', 'No credit card required', 'Sign Up', ['Unlimited seats', '1M events / month']),
              plan('Growth', 'Starts at $0', 'Calculate pricing', 'Start for Free', ['2M events / month', '25K session replays / month'], true),
              plan('Enterprise', 'Let’s chat', 'Stricter security and compliance', 'Contact sales', ['Custom event volume', 'SCIM provisioning']),
            ] },
            { t: 'stack', gap: 2, pad: 3, frame: 'card', children: [
              { t: 'row', justify: 'between', align: 'center', children: [
                { t: 'text', size: 'lg', label: 'Calculate pricing' },
                { t: 'row', note: 'Billing period toggle', children: [{ t: 'tabs', items: ['Yearly', 'Monthly'], active: 0, style: 'pill' }] },
              ] },
              { t: 'stack', gap: 1, note: 'Usage slider', children: [
                line('Monthly events', '5M'),
                { t: 'progress', value: 7 },
                line('1M', '70M+ · contact sales', 'xs'),
              ] },
              { t: 'row', gap: 2, align: 'end', note: 'Price', children: [
                { t: 'text', size: 'xl', label: '$225 / month' },
                { t: 'text', size: 'sm', tone: 'muted', label: 'Billed yearly · $674 saved vs monthly' },
              ] },
              { t: 'row', note: 'Plan CTA', children: [{ t: 'button', label: 'Start for Free', variant: 'primary' }] },
            ] },
          ],
        },
        anatomy: ['Plan card', 'Billing period toggle', 'Usage slider', 'Price', 'Plan CTA'],
        do: [
          'Show the free allowance before the paid tiers',
          'Show the annual saving in currency',
          'Point to sales beyond the calculator’s top',
        ],
        dont: [
          'Make people email sales for a basic estimate',
          'Show only a per-event rate without a total',
          'Reset the slider when switching billing period',
        ],
        sourceUrl: 'https://mixpanel.com/pricing/',
      },
    ],
  },

  // ───────────────────────────────────────── billing-plan
  {
    slug: 'billing-plan',
    name: 'Billing & plan management',
    category: 'commerce',
    level: 'screen',
    domains: ['saas', 'enterprise', 'dev-tools', 'ai', 'commerce'],
    composedOf: ['settings-page', 'pricing-table', 'data-table', 'confirm-destructive', 'modal-dialog'],
    aliases: ['subscription settings', 'manage plan', 'billing page', 'invoices', 'usage', 'customer portal'],
    names: [
      { source: 'stripe', name: 'Customer portal', url: 'https://docs.stripe.com/customer-management' },
    ],
    description: 'See plan, usage, payment method and invoices; change or cancel the subscription.',
    beginner: {
      what: 'The page showing what you pay for, how much you used, when the next bill comes, and how to change, update or cancel.',
      analogy: 'Like the account page of your phone contract.',
      parts: [
        { name: 'Current plan summary', what: 'Plan name, price, seats and renewal date.' },
        { name: 'Usage meter', what: 'How much of each limit you used this period.' },
        { name: 'Payment method', what: 'The card on file, with a way to update it.' },
        { name: 'Invoice history', what: 'Past bills you can view and download.' },
        { name: 'Change plan', what: 'Upgrade or downgrade, with a price preview.' },
        { name: 'Cancel subscription', what: 'A clear way to stop paying.' },
        { name: 'Price preview', what: 'What you pay today and at renewal before confirming.' },
      ],
    },
    variations: [
      { name: 'Plan summary card', what: 'Stacked cards: plan, payment method, billing details and invoices.', bestFor: 'Seat-based SaaS, simple plans' },
      { name: 'Usage dashboard', what: 'Usage and spend first; plan details second.', bestFor: 'Metered and API products' },
      { name: 'Change plan flow', what: 'Pick plan, cycle and timing, then review price before confirming.', bestFor: 'Upgrades, downgrades, cancellations' },
    ],
    useWhen: [
      'Let customers manage recurring payments themselves',
      'Show usage limits before people hit them',
      'Give finance invoices and receipts on demand',
    ],
    avoidWhen: [
      'Skip it when sales contracts handle all billing',
      'Avoid it for one-time purchases',
      'Avoid duplicating a provider portal you already link to',
    ],
    a11y: [
      'Label meters in text, e.g. "7.2 of 10 GB"',
      'Name invoice download links per invoice',
      'State the new price and date in text before confirming',
      'Announce payment failures with role="alert"',
    ],
    uiSdk: ['meter', 'progress', 'button', 'dialog', 'alert-dialog', 'radio', 'pagination', 'toast', 'select'],
    related: ['pricing-table', 'checkout', 'settings-page', 'confirm-destructive', 'data-table'],
    rules: ['roach-motel', 'forced-continuity', 'confirmshaming', 'feedback-and-system-status', 'error-prevention', 'microcopy-clarity'],
    variants: [
      {
        id: 'stripe-customer-portal',
        source: 'stripe',
        variation: 'Plan summary card',
        name: 'Customer portal',
        summary: 'Stripe: a hosted portal lets customers update or cancel subscriptions, change payment methods and tax IDs, and pay or download invoices.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 2, pad: 3, w: '34%', frame: 'panel', note: 'Business panel', children: [
              { t: 'avatar', size: 'md' },
              { t: 'text', size: 'md', label: 'Acme Analytics' },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Acme partners with Stripe for simplified billing.' },
              { t: 'button', label: '← Return to Acme Analytics', variant: 'link' },
            ] },
            { t: 'stack', gap: 3, pad: 3, grow: true, children: [
              { t: 'stack', gap: 1, note: 'Current plan summary', children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'CURRENT SUBSCRIPTION' },
                { t: 'text', size: 'md', label: 'Team plan' },
                { t: 'text', size: 'lg', label: 'Plan price, per month' },
                { t: 'text', size: 'sm', tone: 'muted', label: 'Your plan renews on 14 January 2027.' },
                { t: 'row', gap: 1, children: [
                  { t: 'button', label: 'Update subscription', variant: 'primary' },
                  { t: 'row', note: 'Cancel subscription', children: [{ t: 'button', label: 'Cancel subscription', variant: 'secondary' }] },
                ] },
              ] },
              { t: 'stack', gap: 1, note: 'Payment method', children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'PAYMENT METHOD' },
                line('Visa •••• 4242', 'Expires 08/2028'),
                { t: 'button', label: '+ Add payment method', variant: 'link' },
              ] },
              { t: 'stack', gap: 1, note: 'Billing information', children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'BILLING INFORMATION' },
                line('Name', 'Priya Nair'),
                line('Email', 'billing@acme.example'),
                line('Tax ID', 'GB 123 4567 89'),
                { t: 'button', label: 'Update information', variant: 'link' },
              ] },
              { t: 'stack', gap: 1, note: 'Invoice history', children: [
                { t: 'text', size: 'xs', tone: 'muted', label: 'INVOICE HISTORY' },
                line('14 Dec 2026 · Team plan', 'Paid'),
                line('14 Nov 2026 · Team plan', 'Paid'),
                line('14 Oct 2026 · Team plan', 'Paid'),
              ] },
            ] },
          ],
        },
        anatomy: ['Business panel', 'Current plan summary', 'Payment method', 'Billing information', 'Invoice history', 'Cancel subscription'],
        do: [
          'Let people cancel now or at period end',
          'Offer pause as an alternative to cancelling',
          'Collect cancellation reasons without blocking cancellation',
        ],
        dont: [
          'Make cancellation harder to find than upgrading',
          'Force a call or chat to cancel',
          'Hide past invoices after cancellation',
        ],
        sourceUrl: 'https://docs.stripe.com/customer-management',
      },
      {
        id: 'linear-billing-settings',
        source: 'linear',
        variation: 'Plan summary card',
        name: 'Workspace billing',
        summary: 'Linear: Settings > Administration > Billing shows the plan, payment details, billing email and history; plan changes take effect at period end.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '22%', frame: 'panel', note: 'Section navigation', children: [
              { t: 'text', size: 'xs', tone: 'muted', label: 'Administration' },
              { t: 'text', size: 'sm', label: 'Workspace' },
              { t: 'text', size: 'sm', label: 'Members' },
              { t: 'chip', label: 'Billing', active: true },
              { t: 'text', size: 'sm', label: 'Security' },
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, subject: true, children: [
              { t: 'text', size: 'xl', label: 'Billing' },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Current plan summary', children: [
                line('Business · Yearly', '$16 per user/month'),
                { t: 'text', size: 'sm', tone: 'muted', label: '24 users · Renews 10 February 2027' },
                { t: 'row', note: 'Change plan', children: [{ t: 'button', label: 'Change plan', variant: 'secondary' }] },
              ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Payment method', children: [
                line('Visa ending 4242', 'Edit'),
              ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Billing email', children: [
                line('finance@acme.example', 'Edit'),
              ] },
              { t: 'stack', gap: 1, note: 'Invoice history', children: [
                { t: 'text', size: 'sm', label: 'Billing history' },
                { t: 'table', cols: 4, rows: 4, header: ['Date', 'Description', 'Amount', 'Status'] },
              ] },
              { t: 'row', note: 'Cancel subscription', children: [{ t: 'button', label: 'Cancel plan', variant: 'link' }] },
            ] },
          ],
        },
        anatomy: ['Section navigation', 'Current plan summary', 'Change plan', 'Payment method', 'Billing email', 'Invoice history', 'Cancel subscription'],
        do: [
          'Say when a change takes effect',
          'Flag failed or past-due charges on this page',
          'Explain what happens to data after cancelling',
        ],
        dont: [
          'Hide the no-refund policy until after cancelling',
          'Edit invoices once issued',
          'Restrict billing changes without naming who can',
        ],
        sourceUrl: 'https://linear.app/docs/billing-and-plans',
      },
      {
        id: 'vercel-usage-dashboard',
        source: 'vercel',
        variation: 'Usage dashboard',
        name: 'Usage page',
        summary: 'Vercel: Usage shows spend for a chosen time range as a chart and table, with Add Filter and Group By (product or project).',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 1, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'text', size: 'sm', label: 'Acme Team' },
              { t: 'row', note: 'Plan badge', children: [{ t: 'badge', label: 'Pro' }] },
              { t: 'spacer', grow: true },
              { t: 'avatar', size: 'sm' },
            ] },
            { t: 'stack', gap: 2, pad: 3, subject: true, children: [
              { t: 'text', size: 'xl', label: 'Usage' },
              { t: 'row', gap: 1, note: 'Report controls', children: [
                { t: 'button', label: 'Time Range: Current billing cycle ▾', variant: 'secondary' },
                { t: 'button', label: '+ Add Filter', variant: 'secondary' },
                { t: 'button', label: 'Group By: Product ▾', variant: 'secondary' },
              ] },
              { t: 'grid', cols: 2, gap: 2, children: [
                { t: 'stack', gap: 0, pad: 2, frame: 'card', note: 'Usage meter', children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'Included Credit' }, { t: 'text', size: 'sm', label: 'Share of the $20 monthly credit used' }, { t: 'progress', value: 70 }] },
                { t: 'stack', gap: 0, pad: 2, frame: 'card', children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'On-Demand Spend' }, { t: 'text', size: 'sm', label: 'Spend beyond the credit this cycle' }] },
              ] },
              { t: 'stack', gap: 1, frame: 'card', pad: 2, note: 'Usage chart', children: [
                { t: 'row', children: [{ t: 'spacer', grow: true }, { t: 'tabs', items: ['Daily', 'Weekly', 'Monthly'], active: 0, style: 'pill' }, { t: 'button', label: '···', variant: 'icon' }] },
                { t: 'image', ratio: '16/4' },
              ] },
              { t: 'stack', note: 'Usage table', children: [
                { t: 'table', cols: 3, rows: 6, header: ['Product', 'Usage', 'Spend'] },
              ] },
            ] },
          ],
        },
        anatomy: ['Plan badge', 'Report controls', 'Usage meter', 'Usage chart', 'Usage table'],
        do: [
          'Keep summary cards fixed while filters change',
          'Let people group spend by product or project',
          'Offer "Clear Filters" when a view is empty',
        ],
        dont: [
          'Show charts without the matching numbers',
          'Mix time zones without saying which',
          'Hide spend limits away from usage',
        ],
        sourceUrl: 'https://vercel.com/docs/pricing/manage-and-optimize-usage',
      },
      {
        id: 'github-billing-licensing',
        source: 'github',
        variation: 'Usage dashboard',
        name: 'Billing & Licensing overview',
        summary: 'GitHub: Billing & Licensing shows next payment due, current metered usage, product tabs, top five repositories by usage and the current plan.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 3, pad: 2, children: [
            { t: 'stack', gap: 1, w: '22%', note: 'Section navigation', children: [
              { t: 'text', size: 'sm', label: 'Public profile' },
              { t: 'text', size: 'sm', label: 'Account' },
              { t: 'text', size: 'sm', label: 'Notifications' },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Access' },
              { t: 'chip', label: 'Billing and licensing', active: true },
              { t: 'text', size: 'sm', label: 'Emails' },
              { t: 'text', size: 'sm', label: 'Password and authentication' },
            ] },
            { t: 'stack', gap: 2, grow: true, subject: true, children: [
              { t: 'row', justify: 'between', align: 'center', children: [
                { t: 'text', size: 'xl', label: 'Billing & Licensing' },
                { t: 'row', note: 'Next payment due', children: [{ t: 'text', size: 'sm', tone: 'muted', label: 'Next payment due: Jan 15, 2027' }] },
              ] },
              { t: 'grid', cols: 2, gap: 2, children: [
                { t: 'stack', gap: 0, pad: 2, frame: 'card', note: 'Current metered usage', children: [{ t: 'text', size: 'xs', tone: 'muted', label: 'Current metered usage' }, { t: 'text', size: 'sm', label: 'Gross amount this billing cycle' }] },
                { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Current plan', children: [
                  { t: 'text', size: 'xs', tone: 'muted', label: 'Current plan' },
                  { t: 'text', size: 'sm', label: 'GitHub Free' },
                  { t: 'button', label: 'Upgrade to Pro', variant: 'primary' },
                ] },
              ] },
              { t: 'row', note: 'Product tabs', children: [{ t: 'tabs', items: ['Actions', 'Codespaces', 'Copilot', 'Packages'], active: 0 }] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Top repositories', children: [
                { t: 'row', justify: 'between', children: [{ t: 'text', size: 'sm', label: 'Top repositories' }, { t: 'button', label: 'View details', variant: 'link' }] },
                { t: 'text', size: 'sm', label: 'acme/payments-api' }, { t: 'progress', value: 90 },
                { t: 'text', size: 'sm', label: 'acme/ledger' }, { t: 'progress', value: 48 },
                { t: 'text', size: 'sm', label: 'acme/web' }, { t: 'progress', value: 27 },
                { t: 'text', size: 'sm', label: 'acme/retry' }, { t: 'progress', value: 11 },
                { t: 'text', size: 'sm', label: 'acme/docs' }, { t: 'progress', value: 7 },
              ] },
            ] },
          ],
        },
        anatomy: ['Section navigation', 'Next payment due', 'Current metered usage', 'Current plan', 'Product tabs', 'Top repositories'],
        do: [
          'Show gross and billable usage separately',
          'Name the repositories driving spend',
          'Link budgets and alerts from this page',
        ],
        dont: [
          'Treat budgets as hard caps for licence products',
          'Bury the next payment date',
          'Show org billing to members without access',
        ],
        sourceUrl: 'https://docs.github.com/en/billing/how-tos/products/estimate-spending',
      },
      {
        id: 'slack-change-plan',
        source: 'slack',
        variation: 'Change plan flow',
        name: 'Change plan details',
        summary: 'Slack: Manage billing > Change plan details picks plan, billing cycle and timing (now or next renewal), then reviews before Purchase or downgrade.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 2, pad: 3, subject: true, children: [
            { t: 'tabs', items: ['Overview', 'Billing history', 'Payment information'], active: 0 },
            { t: 'text', size: 'xl', label: 'Change plan details' },
            { t: 'grid', cols: '2fr 1fr', gap: 3, children: [
              { t: 'stack', gap: 2, children: [
                { t: 'stack', gap: 1, note: 'Plan type', children: [
                  { t: 'text', size: 'sm', label: 'Plan' },
                  { t: 'radio', label: 'Pro' },
                  { t: 'radio', on: true, label: 'Business+' },
                  { t: 'radio', label: 'Downgrade to Free' },
                ] },
                { t: 'stack', gap: 1, note: 'Billing cycle', children: [
                  { t: 'text', size: 'sm', label: 'Billing cycle' },
                  { t: 'radio', on: true, label: 'Annual' },
                  { t: 'radio', label: 'Monthly' },
                ] },
                { t: 'stack', gap: 1, note: 'Effective date', children: [
                  { t: 'text', size: 'sm', label: 'When should this change take effect?' },
                  { t: 'radio', on: true, label: 'Immediately' },
                  { t: 'radio', label: 'On next renewal date (14 March 2027)' },
                ] },
              ] },
              { t: 'stack', gap: 1, pad: 2, frame: 'card', note: 'Price preview', children: [
                { t: 'text', size: 'sm', label: 'Summary' },
                line('Plan', 'Business+ · Annual'),
                line('Members', '42'),
                line('Takes effect', 'Immediately'),
                { t: 'text', size: 'xs', tone: 'muted', label: 'Exact charge shown on the review step before Purchase.' },
                { t: 'row', note: 'Continue to Checkout', children: [{ t: 'button', label: 'Continue to Checkout', variant: 'primary', w: '100%' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Plan type', 'Billing cycle', 'Effective date', 'Price preview', 'Continue to Checkout'],
        do: [
          'Let people choose now or at next renewal',
          'Show Slack credits for unused time on downgrade',
          'List features lost on downgrade before the last step',
        ],
        dont: [
          'Charge before a review step',
          'Hide that credits cannot be refunded',
          'Skip naming who may change the plan',
        ],
        sourceUrl: 'https://slack.com/help/articles/48764458651795-Change-or-cancel-your-paid-Slack-plan',
      },
    ],
  },

  // ───────────────────────────────────────── checkout
  {
    slug: 'checkout',
    name: 'Checkout',
    category: 'commerce',
    level: 'flow',
    domains: ['commerce', 'consumer', 'saas', 'public-services'],
    composedOf: ['form-layout', 'inline-validation', 'stepper-wizard', 'progress-indicator'],
    aliases: ['payment page', 'pay', 'cart checkout', 'purchase flow', 'order summary', 'buy flow'],
    names: [
      { source: 'stripe', name: 'Checkout', url: 'https://docs.stripe.com/payments/checkout' },
      { source: 'shopify', name: 'Checkout', url: 'https://shopify.dev/docs/apps/build/checkout' },
    ],
    description: 'Collect purchase details, show the full cost, and confirm the order.',
    beginner: {
      what: 'The last steps of buying: check what you buy and the total, enter delivery and payment details, then confirm.',
      analogy: 'Like the shop till: total, card, receipt.',
      parts: [
        { name: 'Order summary', what: 'What you are buying, with taxes and total.' },
        { name: 'Contact details', what: 'Your email or phone for the receipt.' },
        { name: 'Address form', what: 'Where to deliver or where you are billed.' },
        { name: 'Payment form', what: 'Card fields or wallet buttons like Apple Pay.' },
        { name: 'Pay button', what: 'The final button, showing the exact amount.' },
        { name: 'Express checkout', what: 'Wallet buttons that fill details in one step.' },
      ],
    },
    variations: [
      { name: 'Single page', what: 'All sections on one page beside an order summary.', bestFor: 'Subscriptions and short carts' },
      { name: 'Multi-step', what: 'One topic per page, ending with a check-your-answers step.', bestFor: 'Long or regulated purchases' },
      { name: 'Wallet sheet', what: 'A system sheet fills saved details for one confirmation.', bestFor: 'Mobile and repeat buyers' },
    ],
    useWhen: [
      'Take payment or commit people to a recurring charge',
      'Show how shipping, tax or seats change the total',
      'Collect delivery or billing details once',
    ],
    avoidWhen: [
      'Skip card collection for free sign-ups',
      'Use quotes and order forms for invoiced enterprise deals',
      'Avoid separate pages when wallets prefill everything',
    ],
    a11y: [
      'Set autocomplete on email, address and card fields',
      'List errors at the top, linked to each field',
      'Warn before timeouts and let people extend',
      'Announce processing and block double submits',
    ],
    uiSdk: ['field', 'input', 'label', 'select', 'radio', 'checkbox', 'button', 'progress', 'toast', 'number-input'],
    related: ['pricing-table', 'billing-plan', 'form-layout', 'inline-validation', 'address-form'],
    rules: ['error-prevention', 'input-font-size', 'one-primary-action', 'microcopy-clarity', 'forced-continuity', 'confirmshaming', 'chunking', 'parkinsons-law'],
    variants: [
      {
        id: 'stripe-checkout',
        source: 'stripe',
        variation: 'Single page',
        name: 'Hosted Checkout page',
        summary: 'Stripe: the full-page Checkout pairs an order summary with subtotals, tax and promo codes beside a form offering Link and wallets above card entry.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 2, pad: 3, w: '46%', frame: 'panel', note: 'Order summary', children: [
              { t: 'text', size: 'sm', label: '← Acme Analytics' },
              { t: 'text', size: 'sm', tone: 'muted', label: 'Subscribe to Team' },
              { t: 'text', size: 'xl', label: 'Plan price, per month' },
              line('Team plan · Qty 1 · Billed monthly', 'Plan price'),
              line('Subtotal', 'Item total'),
              { t: 'row', note: 'Promotion code', children: [{ t: 'button', label: 'Add promotion code', variant: 'secondary' }] },
              line('Tax', 'Set by address'),
              line('Total due today', 'Final amount', 'md'),
            ] },
            { t: 'stack', gap: 2, pad: 3, grow: true, note: 'Payment form', children: [
              { t: 'row', gap: 1, note: 'Express checkout', children: [
                { t: 'button', label: ' Pay', variant: 'primary', w: '50%' },
                { t: 'button', label: 'Pay with Link', variant: 'secondary', w: '50%' },
              ] },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Or pay with card' },
              { t: 'row', note: 'Contact details', children: [{ t: 'input', label: 'Email', placeholder: 'priya@acme.example', grow: true }] },
              { t: 'input', label: 'Card information', placeholder: '1234 1234 1234 1234   MM / YY   CVC' },
              { t: 'input', label: 'Cardholder name', placeholder: 'Full name on card' },
              { t: 'input', label: 'Country or region', placeholder: 'United Kingdom', icon: 'chevron' },
              { t: 'row', note: 'Pay button', children: [{ t: 'button', label: 'Subscribe', variant: 'primary', w: '100%' }] },
              { t: 'text', size: 'xs', tone: 'muted', label: 'Renews monthly until you cancel. Cancel anytime in the billing portal.' },
            ] },
          ],
        },
        anatomy: ['Order summary', 'Promotion code', 'Payment form', 'Express checkout', 'Contact details', 'Pay button'],
        do: [
          'Show subtotal, tax and total before payment',
          'Offer wallets above manual card entry',
          'State the recurring amount and interval clearly',
        ],
        dont: [
          'Reveal tax only after the Pay click',
          'Hide the promo field behind a separate page',
          'Use a generic "Submit" on the Pay button',
        ],
        sourceUrl: 'https://docs.stripe.com/payments/checkout',
      },
      {
        id: 'shopify-one-page-checkout',
        source: 'shopify',
        variation: 'Single page',
        name: 'One-page checkout',
        summary: 'Shopify: one-page checkout shows contact, delivery and payment on one scroll beside the order summary; prefilled buyers see collapsed rollups.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, subject: true, children: [
            { t: 'stack', gap: 2, pad: 3, grow: true, children: [
              { t: 'row', gap: 1, note: 'Express checkout', children: [
                { t: 'button', label: 'Shop Pay', variant: 'primary', w: '34%' },
                { t: 'button', label: 'PayPal', variant: 'secondary', w: '33%' },
                { t: 'button', label: 'G Pay', variant: 'secondary', w: '33%' },
              ] },
              { t: 'text', size: 'xs', tone: 'muted', label: 'OR' },
              { t: 'stack', gap: 1, note: 'Contact details', children: [
                { t: 'text', size: 'md', label: 'Contact' },
                { t: 'input', placeholder: 'Email' },
                { t: 'checkbox', label: 'Email me with news and offers' },
              ] },
              { t: 'stack', gap: 1, note: 'Address form', children: [
                { t: 'text', size: 'md', label: 'Delivery' },
                { t: 'input', placeholder: 'Country/Region: United Kingdom', icon: 'chevron' },
                { t: 'row', gap: 1, children: [{ t: 'input', placeholder: 'First name', grow: true }, { t: 'input', placeholder: 'Last name', grow: true }] },
                { t: 'input', placeholder: 'Address' },
                { t: 'row', gap: 1, children: [{ t: 'input', placeholder: 'City', grow: true }, { t: 'input', placeholder: 'Postcode', grow: true }] },
              ] },
              { t: 'stack', gap: 1, note: 'Shipping method', children: [
                { t: 'text', size: 'md', label: 'Shipping method' },
                { t: 'radio', on: true, label: 'Standard · 3–5 working days · Free' },
                { t: 'radio', label: 'Express · next day · Paid' },
              ] },
              { t: 'stack', gap: 1, note: 'Payment form', children: [
                { t: 'text', size: 'md', label: 'Payment' },
                { t: 'radio', on: true, label: 'Credit card' },
                { t: 'input', placeholder: 'Card number' },
                { t: 'row', gap: 1, children: [{ t: 'input', placeholder: 'Expiration date (MM / YY)', grow: true }, { t: 'input', placeholder: 'Security code', grow: true }] },
              ] },
              { t: 'row', note: 'Pay button', children: [{ t: 'button', label: 'Pay now', variant: 'primary', w: '100%' }] },
            ] },
            { t: 'stack', gap: 2, pad: 3, w: '40%', frame: 'panel', note: 'Order summary', children: [
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'image', w: '56px', ratio: '1/1' }, { t: 'text', size: 'sm', label: 'Linen Overshirt · Sand / M' }, { t: 'spacer', grow: true }, { t: 'text', size: 'sm', label: 'Price' }] },
              { t: 'row', gap: 1, align: 'center', children: [{ t: 'image', w: '56px', ratio: '1/1' }, { t: 'text', size: 'sm', label: 'Canvas Tote · Natural' }, { t: 'spacer', grow: true }, { t: 'text', size: 'sm', label: 'Price' }] },
              { t: 'row', gap: 1, children: [{ t: 'input', placeholder: 'Discount code or gift card', grow: true }, { t: 'button', label: 'Apply', variant: 'secondary' }] },
              line('Subtotal', 'Item total'),
              line('Shipping', 'Free'),
              line('Total', 'GBP total', 'md'),
            ] },
          ],
        },
        anatomy: ['Express checkout', 'Contact details', 'Address form', 'Shipping method', 'Payment form', 'Pay button', 'Order summary'],
        do: [
          'Collapse prefilled sections into editable rollups',
          'Keep the order summary visible on the same page',
          'Offer accelerated wallets before the form',
        ],
        dont: [
          'Re-ask for details a wallet already supplied',
          'Hide shipping cost until the last step',
          'Break one-page flow into hidden accordions',
        ],
        sourceUrl: 'https://shopify.dev/docs/api/checkout-ui-extensions/latest/targets/page-layouts',
      },
      {
        id: 'govuk-check-answers',
        source: 'govuk',
        variation: 'Multi-step',
        name: 'Check answers',
        summary: 'GOV.UK: before submitting, a check-answers page lists each answer in a summary list with Change links, then "Now send your application" and Accept and send.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', tone: 'inverse', children: [{ t: 'text', size: 'sm', label: 'Northwind services', tone: 'inverse' }] },
            { t: 'stack', gap: 2, pad: 3, w: '66%', subject: true, children: [
              { t: 'row', note: 'Back link', children: [{ t: 'button', label: 'Back', variant: 'link' }] },
              { t: 'text', size: 'xl', label: 'Check your answers before sending your application' },
              { t: 'text', size: 'lg', label: 'Personal details' },
              { t: 'stack', gap: 1, note: 'Summary list', children: [
                { t: 'row', gap: 2, children: [{ t: 'text', w: 30, size: 'sm', label: 'Name' }, { t: 'text', size: 'sm', label: 'Tomasz Nowak' }, { t: 'spacer', grow: true }, { t: 'row', note: 'Change link', children: [{ t: 'button', label: 'Change', variant: 'link' }] }] },
                { t: 'divider' },
                { t: 'row', gap: 2, children: [{ t: 'text', w: 30, size: 'sm', label: 'Date of birth' }, { t: 'text', size: 'sm', label: '19 March 1991' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Change', variant: 'link' }] },
                { t: 'divider' },
                { t: 'row', gap: 2, children: [{ t: 'text', w: 30, size: 'sm', label: 'Reference number' }, { t: 'text', size: 'sm', label: 'Not provided' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Change', variant: 'link' }] },
                { t: 'divider' },
                { t: 'row', gap: 2, children: [{ t: 'text', w: 30, size: 'sm', label: 'Address' }, { t: 'text', size: 'sm', label: '14 Mill Lane, Leeds, LS6 2QT' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Change', variant: 'link' }] },
              ] },
              { t: 'stack', gap: 1, note: 'Declaration', children: [
                { t: 'text', size: 'lg', label: 'Now send your application' },
                { t: 'text', size: 'sm', label: 'Sending this means you agree your answers are true as far as you know.' },
              ] },
              { t: 'row', children: [{ t: 'button', label: 'Accept and send', variant: 'primary' }] },
            ] },
          ],
        },
        anatomy: ['Back link', 'Summary list', 'Change link', 'Declaration', 'Accept and send'],
        do: [
          'Group answers under the headings people saw',
          'Return to this page after a Change',
          'Add hidden text so each Change link is unique',
        ],
        dont: [
          'Add a check page to tiny one-question forms',
          'Hide the declaration below the button',
          'Restart the whole flow after an edit',
        ],
        sourceUrl: 'https://design-system.service.gov.uk/patterns/check-answers/',
      },
      {
        id: 'apple-pay-sheet',
        source: 'apple',
        variation: 'Wallet sheet',
        name: 'Apple Pay payment sheet',
        summary: 'Apple HIG: the Apple Pay button opens a sheet showing card, shipping, contact and total with tax; people confirm with Face ID or Touch ID.',
        frame: 'mobile',
        layout: {
          t: 'stack', gap: 1, pad: 1, children: [
            { t: 'image', ratio: '4/3' },
            { t: 'text', size: 'md', label: 'Cold Brew Box · 12 cans' },
            { t: 'text', size: 'lg', label: 'Price' },
            { t: 'row', note: 'Apple Pay button', children: [{ t: 'button', label: 'Buy with  Pay', variant: 'primary', w: '100%' }] },
            { t: 'overlay', place: 'bottom', note: 'Payment sheet', children: [
              { t: 'stack', gap: 1, pad: 2, frame: 'card', subject: true, children: [
                { t: 'row', note: 'Payment method', children: [line('Card', 'Visa •••• 4242 ›')] },
                { t: 'divider' },
                { t: 'row', note: 'Shipping options', children: [line('Shipping', 'Standard · Free ›')] },
                { t: 'divider' },
                { t: 'row', note: 'Contact details', children: [line('Contact', 'priya@acme.example ›')] },
                { t: 'divider' },
                line('Subtotal', 'Item price', 'xs'),
                line('Tax', 'Tax amount', 'xs'),
                { t: 'row', note: 'Total', children: [line('Pay Bean & Co', 'Total incl. tax', 'md')] },
                { t: 'stack', gap: 0, align: 'center', note: 'Authorization prompt', children: [
                  { t: 'icon', size: 'md' },
                  { t: 'text', size: 'xs', label: 'Confirm with Face ID' },
                ] },
              ] },
            ] },
          ],
        },
        anatomy: ['Apple Pay button', 'Payment sheet', 'Payment method', 'Shipping options', 'Contact details', 'Total', 'Authorization prompt'],
        do: [
          'Make Apple Pay the primary option when a card exists',
          'Include tax and fees in the sheet total',
          'Hide Apple Pay on devices that cannot use it',
        ],
        dont: [
          'Put Apple Pay in a separate step or flow',
          'Ask for details the sheet already supplies',
          'Use Apple Pay for in-app digital goods',
        ],
        sourceUrl: 'https://developer.apple.com/design/human-interface-guidelines/apple-pay',
      },
    ],
  },

  // ───────────────────────────── Upgrade prompt ─────────────────────────────
  {
    slug: 'upgrade-prompt',
    name: 'Upgrade prompt',
    category: 'commerce',
    level: 'pattern',
    domains: ['saas', 'project-management', 'commerce', 'consumer'],
    composedOf: ['modal-dialog', 'pricing-table'],
    aliases: ['paywall', 'upgrade wall', 'limit reached', 'plan limit', 'usage limit banner', 'upsell modal'],
    names: [
      { source: 'clickup', name: 'Upgrade prompt', url: 'https://help.clickup.com/hc/en-us/articles/6303314345623-Upgrade-your-plan' },
      { source: 'notion', name: 'Warning banner', url: 'https://www.notion.com/help/file-storage-limits-in-notion' },
      { source: 'airtable', name: 'Over-limits badge', url: 'https://support.airtable.com/articles/3051898591-upgrading-and-downgrading-your-airtable-workspace-plan' },
    ],
    description: 'Tells people a plan limit is near or reached and offers one upgrade.',
    beginner: {
      what: 'A message that appears when you hit what your free or current plan allows, and shows the plan that lifts the limit.',
      analogy: 'Like a gym turnstile asking for a day pass.',
      parts: [
        { name: 'Limit message', what: 'Plain words on which limit was hit and what stops.' },
        { name: 'Usage meter', what: 'A bar or count of how much is used.' },
        { name: 'Plan badge', what: 'The suggested plan’s name, sometimes with a tag.' },
        { name: 'Price', what: 'What the plan costs, per person per month.' },
        { name: 'Upgrade button', what: 'The single main action that starts the upgrade.' },
        { name: 'Feature checklist', what: 'A short ticked list of what the plan adds.' },
        { name: 'Compare plans', what: 'A link to the full plan comparison.' },
      ],
    },
    variations: [
      { name: 'Limit-reached modal', what: 'A blocking dialog when a limit is hit, offering one plan.', bestFor: 'Hard limits on free plans' },
      { name: 'Inline upgrade banner', what: 'A bar in the page warns a limit is near, with an upgrade action.', bestFor: 'Early warnings before a limit' },
      { name: 'Usage badge', what: 'A small over-limit badge that opens usage details and upgrade options.', bestFor: 'Limits that block adding more' },
    ],
    useWhen: [
      'Explain a limit at the moment someone runs into it',
      'Warn before a limit so people can plan ahead',
      'Offer the one plan that removes this limit',
    ],
    avoidWhen: [
      'Avoid upsells that interrupt work with no limit reached',
      'Avoid guilt-trip wording on the dismiss option',
      'Avoid blocking access to data people already have',
    ],
    a11y: [
      'Use role="dialog" with the limit as its accessible name',
      'Give the meter text, not just a coloured bar',
      'Keep a clear, equal-weight way to dismiss',
      'Announce banner warnings politely without stealing focus',
    ],
    uiSdk: ['dialog', 'button', 'progress', 'meter', 'toast', 'popover'],
    related: ['pricing-table', 'billing-plan', 'checkout', 'modal-dialog', 'empty-state'],
    rules: ['one-primary-action', 'confirmshaming', 'feedback-and-system-status', 'microcopy-clarity', 'visual-hierarchy'],
    variants: [
      {
        id: 'clickup-limit-wall',
        source: 'clickup',
        variation: 'Limit-reached modal',
        name: 'Limit reached',
        summary: 'ClickUp: hitting a use-based limit opens a modal naming the limit, one suggested plan with price, a feature checklist, and Compare all plans.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [{ t: 'text', w: 12, size: 'sm', label: 'Northwind' }, { t: 'spacer', grow: true }, { t: 'avatar', size: 'sm' }] },
            { t: 'stack', gap: 2, pad: 2, children: [
              { t: 'text', w: 25, size: 'lg', label: 'Dashboards' },
              { t: 'grid', cols: 3, gap: 2, children: [{ t: 'image', ratio: '4/3' }, { t: 'image', ratio: '4/3' }, { t: 'image', ratio: '4/3' }] },
            ] },
            { t: 'overlay', place: 'center', note: 'opens when a use-based limit is hit', children: [
              { t: 'stack', gap: 2, pad: 3, w: '440px', subject: true, children: [
                { t: 'row', align: 'start', children: [
                  { t: 'stack', gap: 1, grow: true, note: 'Limit message', children: [
                    { t: 'text', w: 100, size: 'lg', label: 'You’ve reached the Dashboards limit on your plan' },
                    { t: 'text', w: 90, size: 'sm', label: 'Upgrade to keep adding cards and views.', tone: 'muted' },
                  ] },
                  { t: 'button', variant: 'icon', label: '×' },
                ] },
                { t: 'row', gap: 1, align: 'center', note: 'Plan badge', children: [{ t: 'text', w: 30, size: 'md', label: 'Business' }, { t: 'badge', label: 'Recommended', tone: 'accent' }, { t: 'spacer', grow: true }, { t: 'badge', label: '30-day guarantee' }] },
                { t: 'row', gap: 1, align: 'end', note: 'Price', children: [{ t: 'text', w: 15, size: 'xl', label: '$12' }, { t: 'text', w: 40, size: 'xs', label: 'per user / month', tone: 'muted' }] },
                { t: 'row', note: 'Upgrade button', children: [{ t: 'button', label: 'Choose Business', variant: 'primary', w: '100%' }] },
                { t: 'stack', gap: 1, note: 'Feature checklist', children: [
                  { t: 'text', w: 60, size: 'sm', label: '✓ Unlimited Dashboards' }, { t: 'text', w: 60, size: 'sm', label: '✓ Unlimited storage' }, { t: 'text', w: 70, size: 'sm', label: '✓ Guests with permissions' }, { t: 'text', w: 60, size: 'sm', label: '✓ Time tracking' },
                ] },
                { t: 'row', justify: 'center', note: 'Compare plans', children: [{ t: 'button', label: 'Compare all plans', variant: 'link' }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Limit message', 'Plan badge', 'Price', 'Upgrade button', 'Feature checklist', 'Compare plans'],
        do: ['Name the exact limit that was reached', 'Recommend one plan with one full-width button', 'Link to the full comparison for careful buyers'],
        dont: ['Shame people for closing the modal', 'List every plan inside the limit dialog', 'Block reading data already created'],
        sourceUrl: 'https://help.clickup.com/hc/en-us/articles/6303314345623-Upgrade-your-plan',
      },
      {
        id: 'notion-storage-banner',
        source: 'notion',
        variation: 'Inline upgrade banner',
        name: 'Storage warning banner',
        summary: 'Notion: at 80% of file storage a warning banner appears and a storage meter shows in the workspace switcher; at the limit only uploads pause.',
        frame: 'desktop',
        layout: {
          t: 'row', gap: 0, children: [
            { t: 'stack', gap: 1, pad: 2, w: '22%', frame: 'panel', children: [
              { t: 'text', w: 60, size: 'sm', label: 'Northwind' }, { t: 'list', rows: 6, leading: 'icon', lines: 1 }, { t: 'spacer', grow: true },
              { t: 'stack', gap: 1, pad: 1, frame: 'card', note: 'Usage meter', children: [{ t: 'text', w: 80, size: 'xs', label: '430 MB of 512 MB used' }, { t: 'progress', value: 84 }] },
            ] },
            { t: 'stack', gap: 2, pad: 0, grow: true, subject: true, children: [
              { t: 'row', gap: 2, pad: 1, tone: 'accent', align: 'center', note: 'Limit message', children: [
                { t: 'icon', size: 'sm' }, { t: 'text', w: 70, size: 'sm', label: 'This workspace has used 84% of its file storage.' }, { t: 'spacer', grow: true },
                { t: 'row', note: 'Upgrade button', children: [{ t: 'button', label: 'Upgrade', variant: 'primary' }] },
              ] },
              { t: 'stack', gap: 2, pad: 3, children: [
                { t: 'text', w: 40, size: 'xl', label: 'Brand assets' },
                { t: 'grid', cols: 3, gap: 2, children: [{ t: 'image', ratio: '4/3' }, { t: 'image', ratio: '4/3' }, { t: 'image', ratio: '4/3' }] },
                { t: 'text', lines: 3, size: 'sm' },
              ] },
            ] },
          ],
        },
        anatomy: ['Limit message', 'Usage meter', 'Upgrade button'],
        do: ['Warn well before the limit, not at it', 'Show the meter only once usage gets close', 'Keep existing files readable when uploads pause'],
        dont: ['Show the banner to guests who cannot upgrade', 'Hide what counts toward the limit', 'Delete content to enforce a limit without warning'],
        sourceUrl: 'https://www.notion.com/help/file-storage-limits-in-notion',
      },
      {
        id: 'airtable-over-limits',
        source: 'airtable',
        variation: 'Usage badge',
        name: 'Over-limits badge',
        summary: 'Airtable: a base over its Free plan record or attachment limit shows an over-limits badge; new records stay blocked until you upgrade or trim.',
        frame: 'desktop',
        layout: {
          t: 'stack', gap: 0, children: [
            { t: 'row', gap: 2, pad: 1, frame: 'bar', align: 'center', children: [
              { t: 'text', w: 15, size: 'sm', label: 'Northwind CRM' }, { t: 'badge', label: 'Over limits', tone: 'accent' }, { t: 'spacer', grow: true }, { t: 'button', label: 'Share', variant: 'secondary' },
            ] },
            { t: 'stack', gap: 1, pad: 2, children: [
              { t: 'tabs', items: ['Contacts', 'Deals', 'Activities'], active: 0, style: 'underline' },
              { t: 'table', cols: 5, rows: 9, header: ['Name', 'Company', 'Stage', 'Owner', 'Last contact'] },
            ] },
            { t: 'overlay', place: 'top-left', scrim: false, size: 'floating', note: 'opens from the Over limits badge', children: [
              { t: 'stack', gap: 2, pad: 2, w: '320px', frame: 'card', subject: true, children: [
                { t: 'row', gap: 1, align: 'center', note: 'Plan badge', children: [{ t: 'text', w: 50, size: 'md', label: 'Usage' }, { t: 'spacer', grow: true }, { t: 'badge', label: 'Free plan' }] },
                { t: 'stack', gap: 1, note: 'Usage meter', children: [{ t: 'text', w: 70, size: 'sm', label: 'Records: 1,226 of 1,000' }, { t: 'progress', value: 100 }, { t: 'text', w: 70, size: 'sm', label: 'Attachments: 0.4 of 1 GB' }, { t: 'progress', value: 40 }] },
                { t: 'text', w: 100, size: 'sm', label: 'New records are paused until this base is back under the limit.', tone: 'muted' },
                { t: 'row', gap: 1, justify: 'end', note: 'Limit message', children: [{ t: 'button', label: 'Review records', variant: 'ghost' }, { t: 'row', note: 'Upgrade button', children: [{ t: 'button', label: 'Upgrade', variant: 'primary' }] }] },
              ] },
            ] },
          ],
        },
        anatomy: ['Limit message', 'Plan badge', 'Usage meter', 'Upgrade button'],
        do: ['Mark the over-limit base where people already look', 'Show per-limit usage against the plan allowance', 'Keep existing records readable and editable'],
        dont: ['Block the whole base for one exceeded limit', 'Leave the badge up long after fixing usage', 'Offer only upgrade without a way to trim usage'],
        sourceUrl: 'https://support.airtable.com/articles/3051898591-upgrading-and-downgrading-your-airtable-workspace-plan',
      },
    ],
  },
]
