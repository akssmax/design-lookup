import type { WireNode } from '#/lib/types'
import {
  type Example, pair, mark, display, title, heading, body, meta, txt,
  primary, secondary, ghost, link, iconBtn, field, search, badge, chip, check, tabs,
  stack, row, between, card, panel, bar, grid, actions, phone, spacer, divider, item, kv,
} from './wire'

const progress = (value: number): WireNode => ({ t: 'progress', value })
const img = (ratio: string): WireNode => ({ t: 'image', ratio })

export const uxLawExamples: Record<string, Example> = {
  'aesthetic-usability': pair('Aligned, consistent invoice card versus a sloppy one.', (bad) =>
    card([
      between([title('Invoice INV-2041'), badge('Due in 5 days')]),
      body('Northwind Logistics · €4,820.00'),
      mark(bad, 'Mixed sizes, ragged edges, off-scale gaps',
        bad
          ? stack([kv('Issued', 'Mar 3, 2027'), row([meta('Terms'), txt('Net 30', 'md')], { gap: 4 }), kv('Owner', 'Dana Whitfield')], { gap: 0, pad: 1 })
          : stack([kv('Issued', 'Mar 3, 2027'), kv('Terms', 'Net 30'), kv('Owner', 'Dana Whitfield')], { gap: 1 })),
      actions(ghost('Download PDF'), primary('Send reminder')),
    ], { w: '360px' })),

  'choice-overload': pair('Three suggested report templates versus twelve equal tiles.', (bad) =>
    card([
      title('New report'),
      meta('Pick a starting point; you can change it later'),
      mark(bad, 'Twelve equal options, no recommendation',
        bad
          ? grid(4, ['Revenue', 'Churn', 'Cohorts', 'Funnel', 'Retention', 'MRR', 'ARPU', 'LTV', 'Signups', 'Usage', 'NPS', 'Blank'].map((l) => card([body(l)], { pad: 1 })), 1)
          : grid(3, [
              card([badge('Recommended', 'accent'), body('Revenue by plan'), meta('Most teams start here')], { pad: 2, gap: 1 }),
              card([body('Churn by cohort'), meta('For retention reviews')], { pad: 2, gap: 1 }),
              card([body('Signup funnel'), meta('For growth teams')], { pad: 2, gap: 1 }),
            ])),
      link('Browse all 12 templates'),
    ], { w: '420px' })),

  chunking: pair('IBAN and details in groups versus one unbroken run.', (bad) =>
    card([
      title('Payout account'),
      mark(bad, 'One long unbroken string',
        bad
          ? stack([meta('IBAN'), txt('DE89370400440532013000', 'md'), body('Account holder Fabrikam GmbH, bank Commerzbank Berlin, BIC COBADEFFXXX, verified Mar 3 2027')], { gap: 1 })
          : stack([meta('IBAN'), txt('DE89 3704 0044 0532 0130 00', 'md'), kv('Account holder', 'Fabrikam GmbH'), kv('Bank', 'Commerzbank Berlin'), kv('BIC', 'COBADEFFXXX')], { gap: 1 })),
      actions(primary('Confirm account')),
    ], { w: '340px' })),

  'cognitive-load': pair('Order line computes the total versus asking for it.', (bad) =>
    card([
      title('Add line item'),
      row([field('Item', 'Ergonomic chair'), field('Qty', '12')]),
      row([
        field('Unit price', '€189.00'),
        mark(bad, 'User must do the maths',
          bad ? field('Total', 'Enter total') : stack([meta('Total'), txt('€2,268.00', 'md')], { gap: 0 })),
      ]),
      actions(ghost('Cancel'), primary('Add to order')),
    ], { w: '380px' })),

  'doherty-threshold': pair('Save shows busy state instantly versus no feedback.', (bad) =>
    card([
      title('Edit vendor'),
      field('Vendor name', 'Contoso Supplies Ltd'),
      field('Payment terms', 'Net 45', 'chevron'),
      mark(bad, 'No response for two seconds',
        actions(ghost('Cancel'), primary(bad ? 'Save changes' : 'Saving…'))),
    ], { w: '340px' })),

  'fitts-law': pair('Big pay button in thumb reach versus tiny top link.', (bad) =>
    phone([
      mark(bad, 'Tiny target far from thumb',
        between([title('Checkout'), ...(bad ? [link('Pay')] : [])])),
      item('Trail running shoes', 'Size 42 · Qty 1', body('€129.00'), 'icon'),
      item('Merino socks', 'Qty 2', body('€24.00'), 'icon'),
      divider(),
      kv('Total', '€153.00'),
      spacer(),
      ...(bad ? [meta('Secure payment by card')] : [primary('Pay €153.00', '100%')]),
    ], { h: '320px' })),

  flow: pair('Edit in a side panel versus a survey interrupting work.', (bad) =>
    row([
      stack([
        heading('Sprint 14'),
        item('Fix login redirect loop', 'Priya · In progress', badge('P1', 'accent'), 'icon'),
        item('Update pricing copy', 'Marco · To do', undefined, 'icon'),
        item('Add SSO audit log', 'Dana · To do', undefined, 'icon'),
      ], { grow: true }),
      mark(bad, 'Pop-up survey breaks concentration',
        bad
          ? card([heading('Quick question!'), body('How likely are you to recommend us?'), row(['1', '2', '3', '4', '5'].map((n) => chip(n)), { gap: 1 }), actions(primary('Submit'))], { w: '200px' })
          : card([heading('Fix login redirect loop'), field('Assignee', 'Priya Natarajan', 'chevron'), field('Notes', 'Safari only, after SSO'), actions(primary('Save'))], { w: '200px' })),
    ], { align: 'start', w: '420px' })),

  'goal-gradient': pair('Setup checklist shows 3 of 5 done versus no progress.', (bad) =>
    card([
      between([title('Set up your workspace'), ...(bad ? [] : [meta('3 of 5 done')])]),
      mark(bad, 'No sense of how close the finish is', bad ? body('Complete these tasks to get started.') : progress(60)),
      check('Create your account', !bad),
      check('Name your workspace', !bad),
      check('Connect Slack', !bad),
      check('Invite your team'),
      check('Create your first project'),
      actions(primary('Invite your team')),
    ], { w: '320px' })),

  'hicks-law': pair('Grouped Create menu with a pick versus a flat list.', (bad) =>
    mark(bad, 'Fourteen ungrouped, unranked options',
      card(
        bad
          ? ['Automation', 'Board', 'Dashboard', 'Doc', 'Form', 'Goal', 'Import CSV', 'Import Jira', 'List', 'Milestone', 'Project', 'Space', 'Task', 'Whiteboard'].map((l) => body(l))
          : [
              meta('Create'),
              item('Task', undefined, badge('Most used', 'accent'), 'icon'),
              item('Project', undefined, undefined, 'icon'),
              item('Doc', undefined, undefined, 'icon'),
              divider(),
              meta('Import'),
              item('From CSV', undefined, undefined, 'icon'),
              item('From Jira', undefined, undefined, 'icon'),
              link('More: dashboards, forms, goals…'),
            ],
        { w: '240px', gap: 1, pad: 2 })),
  ),

  'jakobs-law': pair('Familiar app header versus rearranged, unfamiliar placement.', (bad) =>
    mark(bad, 'Logo, search and account moved around',
      bar(
        bad
          ? [{ t: 'avatar', size: 'sm' }, secondary('Find'), spacer(), ghost('Help'), heading('Ledgerly')]
          : [heading('Ledgerly'), search('Search invoices, clients…'), ghost('Help'), { t: 'avatar', size: 'sm' }],
        { w: '420px' })),
  ),

  'mental-model': pair('Separate draft and publish versus one ambiguous Save.', (bad) =>
    card([
      title('Q3 pricing announcement'),
      body('New Team plan at €12 per seat, effective July 1.'),
      ...(bad ? [] : [meta('Publishing emails 2,480 customers')]),
      mark(bad, 'Save also publishes to customers',
        bad ? actions(primary('Save')) : actions(secondary('Save draft'), primary('Publish'))),
    ], { w: '360px' })),

  'millers-law': pair('Contact form in titled sections versus one long run.', (bad) =>
    mark(bad, 'Eight fields with no grouping',
      card(
        bad
          ? [title('New supplier'), field('Company name'), field('Contact name'), field('VAT number'), field('Email'), field('Country'), field('Phone'), field('IBAN'), actions(primary('Save supplier'))]
          : [
              title('New supplier'),
              stack([heading('Company'), field('Company name'), field('VAT number'), field('Country')], { gap: 1 }),
              stack([heading('Contact'), field('Contact name'), field('Email'), field('Phone')], { gap: 1 }),
              stack([heading('Payment'), field('IBAN')], { gap: 1 }),
              actions(primary('Save supplier')),
            ],
        { w: '320px' })),
  ),

  'occams-razor': pair('Two-field sign-up versus eight fields up front.', (bad) =>
    phone([
      title('Start your free trial'),
      body('Free for 14 days. No card needed.'),
      mark(bad, 'Six fields nobody needs yet',
        stack(
          bad
            ? [field('First name'), field('Last name'), field('Work email'), field('Confirm email'), field('Password'), field('Confirm password'), field('Company size', undefined, 'chevron'), field('Role', undefined, 'chevron')]
            : [field('Work email', 'dana@northwind.com'), field('Password', '12+ characters')],
          { gap: 1 })),
      primary('Create account', '100%'),
    ])),

  'paradox-active-user': pair('Inline first-use tip versus a blocking tour.', (bad) =>
    mark(bad, 'Twelve-step tour before any work',
      card([
        between([title('Issues'), primary('New issue')]),
        search('status:open assignee:me'),
        ...(bad
          ? [{ t: 'overlay', place: 'center', children: [card([heading('Welcome! Step 1 of 12'), body('Let us show you around before you start.'), actions(ghost('Skip'), secondary('Next'))], { w: '240px' })] } as WireNode]
          : [panel([between([meta('Tip: type status: or assignee: to filter'), iconBtn()])], { pad: 1 })]),
        item('Login loop on Safari', 'ENG-412 · Priya', badge('Open'), 'icon'),
        item('Export times out over 10k rows', 'ENG-408 · Marco', badge('Open'), 'icon'),
      ], { w: '380px' })),
  ),

  'pareto-principle': pair('Top three ticket actions plus More versus nine equal buttons.', (bad) =>
    card([
      title('Ticket #8812 · Refund not received'),
      meta('Fabrikam · opened 2h ago'),
      mark(bad, 'Rare actions crowd the common ones',
        bad
          ? row(['Archive', 'Assign', 'Clone', 'Close', 'Export', 'Merge', 'Print', 'Reply', 'Tag'].map((l) => secondary(l)), { gap: 1, wrap: true })
          : row([primary('Reply'), secondary('Assign'), secondary('Close'), spacer(), ghost('More')], { gap: 1 })),
      body('Hi, I returned the order on Feb 20 and still have no refund.'),
    ], { w: '420px' })),

  'parkinsons-law': pair('One-minute saved checkout versus a long open-ended form.', (bad) =>
    phone([
      title('Pay for Pro plan'),
      ...(bad ? [] : [meta('Takes about a minute')]),
      mark(bad, 'Long form with optional questions',
        bad
          ? stack([field('Name on card'), field('Card number'), row([field('Expiry'), field('CVC')]), field('How did you hear about us?'), field('Team size', undefined, 'chevron')], { gap: 1 })
          : stack([card([between([body('Visa ending 4242'), link('Change')])], { pad: 2 }), kv('Billing email', 'dana@northwind.com')], { gap: 1 })),
      primary('Pay €48.00', '100%'),
    ])),

  'peak-end': pair('Import ends with summary and next step versus bare Done.', (bad) =>
    card([
      title('Contacts import'),
      mark(bad, 'Ends on a dead end',
        bad
          ? stack([body('Done.'), actions(primary('OK'))])
          : stack([
              heading('2,481 contacts imported'),
              body('3 rows were skipped because the email was missing.'),
              actions(secondary('Download skipped rows'), primary('View contacts')),
            ])),
    ], { w: '380px' })),

  'postels-law': pair('Phone accepted and normalised versus rejected for spaces.', (bad) =>
    card([
      title('Delivery contact'),
      field('Full name', 'Seán O’Brien'),
      field('Phone', '+49 (30) 1234-567'),
      mark(bad, 'Rejects a perfectly valid number',
        bad ? meta('Only digits allowed', 'accent') : meta('Saved as +49 301234567')),
      actions(primary('Save contact')),
    ], { w: '320px' })),

  'selective-attention': pair('Warning beside the field versus an ignored banner.', (bad) =>
    card([
      ...(bad ? [mark(bad, 'Looks like an ad, gets ignored', panel([row([img('1/1'), body('Heads up! Check your contract dates!')])], { tone: 'accent' }))] : []),
      title('Renew contract'),
      kv('Contract ends', 'Jun 30, 2027'),
      field('Renewal date', 'Jul 15, 2027', 'calendar'),
      ...(bad ? [] : [meta('Renewal date is after the contract ends', 'accent')]),
      actions(ghost('Cancel'), primary('Schedule renewal')),
    ], { w: '340px' })),

  'serial-position': pair('Key destinations at both ends versus buried mid-list.', (bad) =>
    phone([
      title('Today'),
      item('Standup with design', '9:30 · Room 2', undefined, 'icon'),
      item('Review Q3 budget', '11:00 · Video call', undefined, 'icon'),
      item('1:1 with Marco', '14:00 · Café', undefined, 'icon'),
      spacer(),
      mark(bad, 'Home and Inbox buried in the middle',
        tabs(bad ? ['Archive', 'Labels', 'Home', 'Inbox', 'Help'] : ['Home', 'Calendar', 'Search', 'Files', 'Inbox'], bad ? 2 : 0)),
    ], { h: '300px' })),

  'teslers-law': pair('Address lookup fills fields versus six manual fields.', (bad) =>
    card([
      title('Shipping address'),
      mark(bad, 'User types what the system could find',
        bad
          ? stack([field('Street'), field('Line 2'), row([field('Postcode'), field('City')]), field('Region'), field('Country', undefined, 'chevron')], { gap: 1 })
          : stack([field('Find address', 'Start typing, e.g. 10115 Berlin', 'search'), link('Enter address manually')], { gap: 1 })),
      actions(primary('Continue to payment')),
    ], { w: '340px' })),

  'von-restorff': pair('One recommended plan stands out versus every plan highlighted.', (bad) => {
    const plan = (name: string, price: string, hi: boolean, tag?: string): WireNode =>
      card([...(tag ? [badge(tag, 'accent')] : []), heading(name), display(price), meta('per seat / month'), hi ? primary('Choose') : secondary('Choose')], { pad: 2, ...(hi ? { tone: 'accent' } : {}) })
    return mark(bad, 'Three highlights cancel each other out',
      grid(3, bad
        ? [plan('Starter', '€6', true, 'Popular'), plan('Team', '€12', true, 'Best value'), plan('Business', '€24', true, 'New')]
        : [plan('Starter', '€6', false), plan('Team', '€12', true, 'Recommended'), plan('Business', '€24', false)]))
  }),

  'working-memory': pair('Payment step keeps order summary visible versus hidden.', (bad) =>
    row([
      card([
        title('Payment'),
        field('Card number', '4242 4242 4242 4242'),
        row([field('Expiry', '08/29'), field('CVC', '123')]),
        primary('Pay €212.40'),
      ], { grow: true }),
      mark(bad, 'Earlier choices must be remembered',
        bad
          ? panel([meta('Step 3 of 3'), link('Back to review order')], { w: '160px' })
          : panel([heading('Your order'), kv('Desk lamp × 2', '€118.00'), kv('Shipping', 'Express'), kv('Deliver to', 'Berlin 10115'), divider(), kv('Total', '€212.40')], { w: '160px' })),
    ], { align: 'start', w: '420px' })),

  'zeigarnik-effect': pair('Resume-draft card with what is left versus forgotten.', (bad) =>
    card([
      between([title('Purchase requests'), primary('New request')]),
      mark(bad, 'Half-finished draft is invisible',
        bad
          ? body('You have no open requests.')
          : card([between([stack([heading('Laptop refresh · draft'), meta('2 sections left · saved 1h ago')], { gap: 0 }), secondary('Continue')])], { pad: 2 })),
      item('Office chairs × 12', 'Approved · Mar 3', badge('Approved'), 'icon'),
      item('Figma seats × 5', 'Waiting on finance', badge('Pending'), 'icon'),
    ], { w: '400px' })),
}
