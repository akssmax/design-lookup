import {
  type Example, pair, mark, display, title, heading, body, meta, txt, primary, secondary, ghost, link, iconBtn, field, search,
  badge, chip, check, tabs, stack, row, between, card, panel, bar, grid, actions, phone, spacer, divider, item, tableRows, kv,
} from './wire'

/** Examples for heuristics, interaction, accessibility, content, ethics and craft rules. */
export const behaviourExamples: Record<string, Example> = {
  // ── Heuristics ────────────────────────────────────────────────────────────
  'feedback-and-system-status': pair('Upload shows progress and result versus silent spinner.', (bad) =>
    card([
      between([title('Import contacts'), meta('contacts-q3.csv')]),
      mark(bad, 'No progress, no result', bad
        ? stack([row([{ t: 'icon', size: 'sm' }, body('Working…')])], { gap: 1 })
        : stack([{ t: 'progress', value: 64 }, between([body('1,284 of 2,000 rows imported'), meta('About 20 s left')])], { gap: 1 })),
      actions(ghost('Cancel import'), secondary('Run in background')),
    ], { w: '380px' })),

  'match-real-world': pair('Plain invoice language versus database field names.', (bad) =>
    card([
      between([title('Invoice INV-2041'), mark(bad, 'Raw enum shown to users', badge(bad ? 'STATUS_3' : 'Awaiting approval'))]),
      mark(bad, 'Internal field names and formats', stack(bad
        ? [kv('cust_id', 'usr_8f2a'), kv('amt_cents', '124000'), kv('due_ts', '1804032000')]
        : [kv('Customer', 'Northwind Logistics'), kv('Amount', '€1,240.00'), kv('Due', '3 March 2027')], { gap: 1 })),
      actions(primary('Approve invoice')),
    ], { w: '360px' })),

  'user-control-freedom': pair('Wizard with Back and Close versus a one-way trap.', (bad) =>
    card([
      between([stack([title('Set up billing'), meta('Step 2 of 3 · Billing contact')], { gap: 0 }), mark(bad, 'No way to close', bad ? spacer() : iconBtn())]),
      field('Billing contact', 'Dana Whitfield'),
      field('Invoice email', 'ap@northwind.com'),
      mark(bad, 'No Back, no draft', bad
        ? actions(primary('Next'))
        : between([ghost('Back'), row([secondary('Save draft'), primary('Next')], { gap: 1 })])),
    ], { w: '380px' })),

  consistency: pair('Same button order in both dialogs versus swapped.', (bad) => {
    const dlg = (t: string, d: string, verb: string, swap: boolean) =>
      card([heading(t), body(d), swap ? row([primary('OK'), secondary('Dismiss')], { gap: 1 }) : actions(ghost('Cancel'), primary(verb))], { pad: 2, grow: true })
    return row([
      dlg('Rename board', 'Board names are visible to everyone in Design.', 'Rename', false),
      mark(bad, 'Order and wording swapped', dlg('Archive board', 'You can restore it from Archive within 30 days.', 'Archive', bad)),
    ], { align: 'stretch', w: '440px' })
  }),

  'error-prevention': pair('Date picker blocks past dates versus free text.', (bad) =>
    card([
      title('Schedule campaign'),
      field('Campaign name', 'Spring launch'),
      mark(bad, 'Free text invites invalid dates', bad
        ? stack([field('Send date', 'DD/MM/YYYY'), meta('Format must be DD/MM/YYYY', 'accent')], { gap: 1 })
        : stack([field('Send date', 'Mon, 3 Mar 2027', 'calendar'), meta('Past dates are unavailable')], { gap: 1 })),
      actions(ghost('Cancel'), primary('Schedule')),
    ], { w: '360px' })),

  'recognition-over-recall': pair('Assignee picker suggests people versus an empty ID box.', (bad) =>
    card([
      title('Assign ticket #4821'),
      mark(bad, 'Must remember exact user ID', bad
        ? stack([field('Assignee user ID', 'e.g. u_19283')], { gap: 1 })
        : stack([search('Search people'), meta('Suggested'), item('Priya Raman', 'Billing · assigned 4 similar'), item('Marco Ruiz', 'Billing · on call')], { gap: 1 })),
      actions(primary('Assign')),
    ], { w: '360px' })),

  'flexibility-efficiency': pair('Saved views and bulk actions versus editing rows singly.', (bad) =>
    card([
      between([title('Support queue'), chip('⌘K')]),
      mark(bad, 'No saved views', bad ? body('All tickets') : tabs(['My open', 'Due today', 'All'], 0, 'pill')),
      mark(bad, 'No bulk actions', bad
        ? stack([item('Refund not received', 'Northwind · 2h', secondary('Edit'), 'none'), item('Can’t reset password', 'Contoso · 3h', secondary('Edit'), 'none')], { gap: 1 })
        : stack([bar([body('2 selected'), secondary('Assign'), secondary('Close')], { pad: 1 }), check('Refund not received', true), check('Can’t reset password', true)], { gap: 1 })),
    ], { w: '380px' })),

  'aesthetic-minimalist': pair('Focused task detail versus banners and noise.', (bad) =>
    card([
      ...(bad ? [mark(bad, 'Promo unrelated to the task', panel([body('Try our new AI features! Upgrade today.')], { tone: 'accent', pad: 1 }))] : []),
      title('Migrate billing to Stripe'),
      row(bad ? [badge('In progress'), badge('P2'), badge('Q3'), badge('Team'), badge('Eng')] : [badge('In progress'), meta('Due Mar 12 · Marco Ruiz')], { gap: 1 }),
      body('Move all EU subscriptions before the April price change.'),
      actions(primary('Mark done')),
    ], { w: '380px' })),

  'error-recovery': pair('Error by the field with a fix versus a code.', (bad) =>
    card([
      title('Create your account'),
      ...(bad ? [mark(bad, 'Generic code, no fix, far away', panel([body('Error 400: invalid request')], { tone: 'accent', pad: 1 }))] : []),
      stack([field('Work email', 'dana@northwind'), ...(bad ? [] : [meta('Add the ending, for example dana@northwind.com', 'accent')])], { gap: 1 }),
      field('Company', 'Northwind Logistics'),
      actions(primary('Create account')),
    ], { w: '360px' })),

  'help-documentation': pair('SSO field with inline help versus unexplained jargon.', (bad) =>
    card([
      title('Single sign-on'),
      mark(bad, 'No help where people get stuck', stack(bad
        ? [field('Entity ID')]
        : [field('Entity ID', 'https://idp.northwind.com/metadata'), meta('Copy this from your identity provider’s app settings.'), link('How to set up SSO with Okta')], { gap: 1 })),
      actions(primary('Save connection')),
    ], { w: '360px' })),

  // ── Interaction ───────────────────────────────────────────────────────────
  'undo-over-confirm': pair('Archive with Undo toast versus an “Are you sure?” wall.', (bad) =>
    stack([
      card([
        title('Inbox'),
        item('Q3 invoice from Northwind', 'Dana Whitfield · 9:41'),
        item('Contract renewal draft', 'Marco Ruiz · 8:15'),
      ], { pad: 2 }),
      mark(bad, 'Confirms an easily reversible action', bad
        ? card([heading('Are you sure?'), actions(ghost('No'), primary('Yes'))], { pad: 2 })
        : bar([body('Conversation archived'), spacer(), link('Undo')], { tone: 'inverse', pad: 1 })),
    ], { w: '360px' })),

  'optimistic-ui': pair('Card moves instantly versus a board frozen by spinner.', (bad) =>
    row([
      panel([meta('To do · 4'), card([body('Update pricing page')], { pad: 1 })], { grow: true, pad: 1 }),
      mark(bad, 'Waits on the server to move', panel([
        meta('In review · 2'),
        card([body('Fix login redirect'), bad ? row([{ t: 'icon', size: 'sm' }, meta('Waiting for server…')], { gap: 1 }) : meta('Syncing…')], { pad: 1 }),
      ], { grow: true, pad: 1 })),
    ], { align: 'stretch', w: '380px' })),

  'skeletons-over-spinners': pair('Layout-shaped skeleton versus a lone spinner.', (bad) =>
    card([
      between([title('Customers'), primary('Add customer')]),
      search('Search customers'),
      mark(bad, 'Blank area, no layout hint', bad
        ? stack([{ t: 'icon', size: 'md' }, meta('Loading…')], { align: 'center', h: '120px', justify: 'center' })
        : stack([{ t: 'list', rows: 3, leading: 'avatar', lines: 2 }], { h: '120px' })),
    ], { w: '360px' })),

  'defaults-matter': pair('Helpful pre-fills, consent unticked, versus blanks and pre-tick.', (bad) =>
    card([
      title('Workspace settings'),
      mark(bad, 'Blank where we could detect', bad ? field('Timezone', 'Select…', 'chevron') : field('Timezone', 'Europe/Berlin (detected)', 'chevron')),
      field('Currency', 'EUR', 'chevron'),
      mark(bad, 'Pre-ticked data sharing', check('Share my usage data with partners', bad)),
      actions(primary('Save settings')),
    ], { w: '360px' })),

  'keyboard-first': pair('Shortcut hints and focused row versus mouse-only list.', (bad) =>
    card([
      between([title('Issues'), ...(bad ? [] : [chip('⌘K')])]),
      mark(bad, 'No keyboard focus or shortcuts', stack([
        bad ? item('Login loop on Safari', 'Web · P1', iconBtn(), 'icon') : panel([item('Login loop on Safari', 'Web · P1', chip('Enter'), 'icon')], { pad: 1, tone: 'accent' }),
        item('Export times out', 'API · P2', bad ? iconBtn() : chip('E'), 'icon'),
      ], { gap: 1 })),
      ...(bad ? [] : [meta('J/K move · Enter open · E archive · ? all shortcuts')]),
    ], { w: '380px' })),

  // ── Accessibility ─────────────────────────────────────────────────────────
  'focus-visible': pair('Clear focus ring on the active field versus none.', (bad) =>
    card([
      title('Payment details'),
      field('Name on card', 'Dana Whitfield'),
      mark(bad, 'Focus ring removed', bad
        ? stack([field('Card number', '4242 4242 4242 4242')], { gap: 0 })
        : stack([field('Card number', '4242 4242 4242 4242')], { frame: 'card', tone: 'accent', pad: 0, note: 'Focus ring: 2px, offset 2px' })),
      actions(primary('Pay €48.00')),
    ], { w: '340px' })),

  'target-size': pair('44px rows and actions versus tiny packed icons.', (bad) =>
    phone([
      title('Files'),
      mark(bad, 'Hit areas under 24px, no spacing', stack(bad
        ? [row([body('Q3-report.pdf'), spacer(), { t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }], { gap: 0 }),
           row([body('Brand-kit.zip'), spacer(), { t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }, { t: 'icon', size: 'sm' }], { gap: 0 })]
        : [item('Q3-report.pdf', '2.4 MB', iconBtn(), 'icon'), item('Brand-kit.zip', '18 MB', iconBtn(), 'icon')], { gap: bad ? 0 : 2, note: bad ? undefined : 'Each row is a 44px target' })),
      primary('Upload file', '100%'),
    ])),

  // ── Content ───────────────────────────────────────────────────────────────
  'microcopy-clarity': pair('Specific save-error copy versus vague jargon.', (bad) =>
    card([
      row([{ t: 'icon', size: 'md' }, mark(bad, 'Vague, blames the user', stack(bad
        ? [heading('Operation failed'), body('An error occurred. Invalid input.')]
        : [heading('Couldn’t save “Q3 forecast”'), body('You’re offline. We kept your changes and will retry when you reconnect.')], { gap: 1, grow: true }))], { align: 'start' }),
      mark(bad, 'Button doesn’t say what it does', actions(bad ? primary('OK') : primary('Retry now'))),
    ], { w: '380px' })),

  'empty-state-design': pair('No-results state with a fix versus bare headers.', (bad) =>
    card([
      title('Tasks'),
      row([chip('Status: Blocked', true), chip('Owner: Me', true)], { gap: 1 }),
      mark(bad, 'Empty with no reason or action', bad
        ? stack([tableRows(['Title', 'Owner', 'Due'], []), meta('No data')], { gap: 1 })
        : stack([heading('No blocked tasks assigned to you'), body('Try widening the filters.'), row([secondary('Clear filters')])], { gap: 1, align: 'start' })),
    ], { w: '380px' })),

  'realistic-sample-content': pair('Believable, varied rows versus identical placeholders.', (bad) =>
    card([
      between([title('Purchase orders'), meta('This month')]),
      mark(bad, 'Placeholder text hides real problems', tableRows(['Vendor', 'Amount', 'Status'], bad
        ? [['Lorem ipsum', '$1,000', badge('Status')], ['Lorem ipsum', '$1,000', badge('Status')], ['Lorem ipsum', '$1,000', badge('Status')]]
        : [['Northwind Logistics GmbH — Q3 freight', '€48,210.50', badge('Approved')], ['Office lease', '€3,900.00', badge('Paid')], ['Laptop refresh (Eng)', '—', badge('Draft', 'muted')]], '2fr 1fr 1fr')),
    ], { w: '420px' })),

  // ── Ethics ────────────────────────────────────────────────────────────────
  confirmshaming: pair('Neutral “No thanks” versus a guilt-trip decline.', (bad) =>
    card([
      title('Get weekly product tips'),
      body('One short email every Tuesday. Unsubscribe anytime.'),
      field('Email', 'dana@northwind.com'),
      row([mark(bad, 'Decline written to shame', ghost(bad ? 'No, I prefer to stay uninformed' : 'No thanks')), spacer(), primary('Subscribe')]),
    ], { w: '360px' })),

  'roach-motel': pair('Cancel in billing settings versus “call support”.', (bad) =>
    card([
      title('Billing'),
      between([stack([heading('Pro plan · $24/month'), meta('Renews 3 Mar 2027')], { gap: 0 }), secondary('Change plan')]),
      divider(),
      mark(bad, 'Cancelling hidden behind phone support', bad
        ? meta('To make other changes, call support on +1 800 555 0199 (Mon–Fri).')
        : between([body('Cancel anytime; you keep Pro until 3 Mar.'), ghost('Cancel subscription')])),
    ], { w: '380px' })),

  'forced-continuity': pair('Price and charge date by the button versus hidden.', (bad) =>
    card([
      title('Start your 14-day trial'),
      body('Full access to reports, exports and SSO.'),
      mark(bad, 'Charge terms hidden in fine print', bad
        ? meta('By continuing you agree to the Terms.')
        : stack([heading('Free until 2 Jan, then $12/month'), meta('We’ll email you 3 days before your first charge.')], { gap: 0 })),
      primary('Start free trial', '100%'),
    ], { w: '340px' })),

  // ── Craft ─────────────────────────────────────────────────────────────────
  'one-primary-action': pair('One primary in the header versus three filled buttons.', (bad) =>
    stack([
      bar([
        stack([title('Invoices'), meta('128 open · €312,400 outstanding')], { gap: 0 }),
        spacer(),
        mark(bad, 'Three primaries compete', row(bad
          ? [primary('Export'), primary('Import'), primary('New invoice')]
          : [ghost('Export'), secondary('Import'), primary('New invoice')], { gap: 1 })),
      ]),
      tableRows(['Client', 'Amount', 'Due'], [['Northwind Logistics', '€12,400', 'Mar 3'], ['Contoso Ltd', '€3,150', 'Mar 9']]),
    ], { w: '440px' })),

  'craft-baseline': pair('Readable phone form versus tiny text and overflow.', (bad) =>
    phone([
      mark(bad, 'Title and body below 13px', bad ? stack([txt('Sign in', 'sm'), txt('Use your work email to continue.', 'xs')], { gap: 0 }) : stack([title('Sign in'), body('Use your work email to continue.')], { gap: 1 })),
      mark(bad, 'Input under 16px, overflows width', bad
        ? row([field('Email', 'dana@northwind.com'), link('go')], { w: '300px', gap: 1 })
        : field('Work email', 'dana@northwind.com')),
      primary('Continue', '100%'),
    ])),

  'designed-empty-first-run': pair('First run with a setup path versus zero charts.', (bad) =>
    card([
      title('Sales pipeline'),
      mark(bad, 'Day-one dashboard of zeros', bad
        ? grid(3, [card([meta('Open deals'), display('0')], { pad: 2 }), card([meta('Won'), display('€0')], { pad: 2 }), card([meta('Win rate'), display('0%')], { pad: 2 })])
        : stack([body('Connect your CRM to see deals here, or explore with sample data.'), row([primary('Connect CRM'), secondary('Use sample data')], { gap: 1 })], { gap: 2 })),
    ], { w: '420px' })),

  'tools-open-mid-use': pair('Board mid-sprint versus three tidy placeholder cards.', (bad) =>
    mark(bad, 'Empty, perfect demo state', row(bad
      ? [panel([meta('To do'), card([body('Task 1')], { pad: 1 })], { grow: true, pad: 1 }),
         panel([meta('Doing'), card([body('Task 2')], { pad: 1 })], { grow: true, pad: 1 }),
         panel([meta('Done'), card([body('Task 3')], { pad: 1 })], { grow: true, pad: 1 })]
      : [panel([meta('To do · 12'), card([body('Refresh onboarding emails'), meta('Priya · Mar 8')], { pad: 1 }), card([body('Audit SSO logs'), meta('Marco · Mar 9')], { pad: 1 })], { grow: true, pad: 1 }),
         panel([meta('In progress · 5'), card([body('Fix login redirect'), badge('Overdue', 'accent')], { pad: 1, tone: 'accent' }), card([body('VAT on EU invoices'), meta('Dana · Mar 4')], { pad: 1 })], { grow: true, pad: 1 }),
         panel([meta('Done · 31'), card([body('Price page copy'), meta('Shipped Mar 1')], { pad: 1 })], { grow: true, pad: 1 })],
    { align: 'stretch', w: '440px' }))),

  'generic-ai-ui-tells': pair('Specific product hero versus stock AI-UI tells.', (bad) =>
    card([
      mark(bad, 'Tracked-caps eyebrow, filler', bad ? meta('N E X T – G E N   P L A T F O R M') : meta('For finance teams of 5–50')),
      mark(bad, 'Gradient word, generic slogan', display(bad ? 'Supercharge your ✨ workflow' : 'Close the books in 3 days, not 10')),
      body(bad ? 'Unlock your potential with seamless AI.' : 'Reconcile bank feeds, chase approvals and lock periods in one ledger.'),
      mark(bad, 'Emoji icons and 01/02/03', grid(3, (bad
        ? [['01 🚀', 'Fast'], ['02 🔒', 'Secure'], ['03 ⚡', 'Seamless']]
        : [['Bank feeds', '14 banks, synced hourly'], ['Approvals', 'Slack and email nudges'], ['Period lock', 'Audit trail per entry']]
      ).map(([h, d]) => stack([heading(h), meta(d)], { gap: 0 })))),
      row([primary('Start a free month'), ghost('See a sample close')], { gap: 1 }),
    ], { w: '440px', ...(bad ? { tone: 'accent' as const, note: 'Purple gradient background' } : {}) })),
}

