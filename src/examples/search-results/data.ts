/** Search-results content: help articles, workspace messages and files, CRM records, code and public guidance. */
import type { IconName } from '../_kit'

export type Doc = { title: string; path: string; snippet: string; type: string; area: string; updated: string; views: number }

export const DOCS: Doc[] = [
  { title: 'Refund a payment', path: 'Payments › Refunds', snippet: 'Issue a full or partial refund from the payment page. Refunds take 5–10 business days to reach the customer.', type: 'Guide', area: 'Payments', updated: '2026-12-14', views: 18400 },
  { title: 'Refund policy for annual plans', path: 'Billing › Policies', snippet: 'Annual plans can be refunded within 30 days of purchase. After that, unused months are credited to your balance.', type: 'Policy', area: 'Billing', updated: '2026-11-30', views: 9200 },
  { title: 'Refunds API', path: 'Developers › API reference', snippet: 'Create, list and cancel refunds. A refund needs the payment ID and an optional amount in the smallest currency unit.', type: 'API reference', area: 'Developers', updated: '2026-12-09', views: 6100 },
  { title: 'Why a refund failed', path: 'Payments › Troubleshooting', snippet: 'A refund can fail when the card is closed or the bank rejects it. We email you and return the funds to your balance.', type: 'Guide', area: 'Payments', updated: '2026-12-02', views: 4300 },
  { title: 'Partial refunds and fees', path: 'Billing › Fees', snippet: 'Processing fees are not returned on refunds. A partial refund keeps the original fee on the payment.', type: 'Policy', area: 'Billing', updated: '2026-10-18', views: 3900 },
  { title: 'Refund webhooks', path: 'Developers › Webhooks', snippet: 'Listen for refund.created and refund.updated to keep your records in sync with each refund’s status.', type: 'API reference', area: 'Developers', updated: '2026-12-16', views: 2100 },
  { title: 'December 2026 changelog', path: 'Changelog', snippet: 'Refunds now show in the customer timeline, and invoices can be exported to CSV in bulk.', type: 'Changelog', area: 'Billing', updated: '2026-12-15', views: 1500 },
  { title: 'Send an invoice', path: 'Billing › Invoices', snippet: 'Create an invoice, add line items and email it. Customers pay by card or bank transfer from the hosted page.', type: 'Guide', area: 'Billing', updated: '2026-12-05', views: 12800 },
  { title: 'Export invoices to CSV', path: 'Billing › Invoices', snippet: 'Export up to 10,000 invoices at once, filtered by status, customer or date range.', type: 'Tutorial', area: 'Billing', updated: '2026-12-15', views: 5400 },
  { title: 'Respond to a dispute', path: 'Payments › Disputes', snippet: 'Send evidence within 7 days. A payment you already refunded can’t be disputed again.', type: 'Guide', area: 'Payments', updated: '2026-11-22', views: 7200 },
  { title: 'Payment methods overview', path: 'Payments', snippet: 'Cards, bank debits and wallets. Turn methods on per country from the settings page.', type: 'Guide', area: 'Payments', updated: '2026-09-30', views: 15100 },
  { title: 'Set up two-step sign-in', path: 'Accounts › Security', snippet: 'Protect your account with an authenticator app or a security key.', type: 'Tutorial', area: 'Accounts', updated: '2026-11-03', views: 8800 },
  { title: 'Single sign-on with SAML', path: 'Accounts › Security', snippet: 'Connect your identity provider so members sign in once and get access by group.', type: 'Guide', area: 'Accounts', updated: '2026-12-01', views: 6600 },
  { title: 'Payout schedule', path: 'Payments › Payouts', snippet: 'Payouts arrive daily, weekly or monthly. Refunds and disputes are taken out of the next payout.', type: 'Policy', area: 'Payments', updated: '2026-10-02', views: 9700 },
  { title: 'Payments API', path: 'Developers › API reference', snippet: 'Create and capture payments. Use idempotency keys so a retried request never charges twice.', type: 'API reference', area: 'Developers', updated: '2026-12-11', views: 11200 },
  { title: 'Test payments and refunds', path: 'Developers › Testing', snippet: 'Use test card numbers to simulate success, declines and refunds without moving money.', type: 'Tutorial', area: 'Developers', updated: '2026-11-14', views: 7700 },
  { title: 'Close your account', path: 'Accounts', snippet: 'Closing an account cancels subscriptions. Your balance is paid out and pending refunds still complete.', type: 'Guide', area: 'Accounts', updated: '2026-08-20', views: 2400 },
  { title: 'Tax on refunded invoices', path: 'Billing › Tax', snippet: 'When you refund an invoice, its tax is reversed in the same filing period.', type: 'Policy', area: 'Billing', updated: '2026-12-07', views: 1900 },
]

export const fmtDate = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

export const DOC_ICON: Record<string, IconName> = { Guide: 'doc', Policy: 'shield', 'API reference': 'code', Changelog: 'clock', Tutorial: 'play' }

export type Msg = { who: string; ch: string; text: string; when: string; day: 'today' | 'yesterday' | 'week' | 'older' }

export const MSGS: Msg[] = [
  { who: 'Tomás Ortega', ch: 'launch-q1', text: 'Launch brief is ready for review, comments by Friday please', when: '9:30 AM', day: 'today' },
  { who: 'Maya Chen', ch: 'design-crit', text: 'Final launch screens are in the file, dark mode included', when: '10:15 AM', day: 'today' },
  { who: 'Dev Patel', ch: 'launch-q1', text: 'Customer webinar for the launch is booked for January 14', when: 'Yesterday', day: 'yesterday' },
  { who: 'Priya Raman', ch: 'eng-payments', text: 'Checkout fix has to land before launch, it is the only blocker left', when: 'Yesterday', day: 'yesterday' },
  { who: 'Sam Okafor', ch: 'support-escalations', text: 'Support macros for the launch are drafted, need a second pair of eyes', when: 'Mon', day: 'week' },
  { who: 'Jonas Weber', ch: 'eng-payments', text: 'Feature flags for the launch go to 10% on day one, then 50%', when: 'Mon', day: 'week' },
  { who: 'Tomás Ortega', ch: 'general', text: 'Launch party is on the rooftop at 5pm on the 16th', when: 'Dec 8', day: 'older' },
  { who: 'Aiko Tanaka', ch: 'launch-q1', text: 'Dashboard for launch metrics is live, signups and activation by day', when: 'Dec 5', day: 'older' },
  { who: 'Lena Novak', ch: 'eng-payments', text: 'Webhook retry limits are deployed to staging', when: 'Dec 4', day: 'older' },
]

export const FILES_R: { name: string; icon: IconName; owner: string; when: string }[] = [
  { name: 'Q1 launch brief.docx', icon: 'doc', owner: 'Tomás Ortega', when: 'Dec 16' },
  { name: 'Launch checklist.pdf', icon: 'file', owner: 'Dev Patel', when: 'Dec 15' },
  { name: 'Launch metrics.xlsx', icon: 'table', owner: 'Aiko Tanaka', when: 'Dec 5' },
  { name: 'Brand refresh moodboard.png', icon: 'image', owner: 'Maya Chen', when: 'Dec 2' },
  { name: 'Launch webinar slides.pptx', icon: 'layers', owner: 'Dev Patel', when: 'Nov 29' },
]

export const CHANNELS_R = [
  { name: 'launch-q1', purpose: 'Everything about the Q1 launch', members: 27 },
  { name: 'launch-ops', purpose: 'Day-of launch coordination', members: 12 },
  { name: 'design-crit', purpose: 'Weekly design reviews', members: 18 },
  { name: 'eng-payments', purpose: 'Payments engineering', members: 42 },
]

export type Obj = 'opportunities' | 'accounts' | 'contacts' | 'cases'

export const OBJ: Record<Obj, { label: string; icon: IconName; cols: string[]; rows: string[][] }> = {
  opportunities: {
    label: 'Opportunities',
    icon: 'zap',
    cols: ['Name', 'Account', 'Stage', 'Amount'],
    rows: [
      ['Harbor Dental – Renewal 2027', 'Harbor Dental', 'Negotiation', '$48,000'],
      ['Harborview Hotels – Expansion', 'Harborview Hotels', 'Proposal', '$120,000'],
      ['Cedar Logistics – New fleet', 'Cedar Logistics', 'Discovery', '$64,500'],
    ],
  },
  accounts: {
    label: 'Accounts',
    icon: 'box',
    cols: ['Name', 'City', 'Phone', 'Owner'],
    rows: [
      ['Harbor Dental', 'Halifax', '(902) 555-0142', 'Dev Patel'],
      ['Harborview Hotels', 'Seattle', '(206) 555-0188', 'Sam Okafor'],
      ['Harbor & Pine Cafés', 'Portland', '(503) 555-0107', 'Dev Patel'],
      ['Cedar Logistics', 'Dubai', '+971 4 555 0190', 'Tomás Ortega'],
    ],
  },
  contacts: {
    label: 'Contacts',
    icon: 'user',
    cols: ['Name', 'Account', 'Title', 'Email'],
    rows: [
      ['Grace Kim', 'Harbor Dental', 'Practice manager', 'grace@harbordental.com'],
      ['Owen Price', 'Harborview Hotels', 'Head of IT', 'owen@harborview.com'],
      ['Nina Hart', 'Harbor Dental', 'Finance lead', 'nina@harbordental.com'],
      ['Omar Haddad', 'Cedar Logistics', 'COO', 'omar@cedarlog.ae'],
    ],
  },
  cases: {
    label: 'Cases',
    icon: 'inbox',
    cols: ['Subject', 'Account', 'Status', 'Opened'],
    rows: [
      ['Invoice export missing December', 'Harbor Dental', 'Open', 'Dec 15'],
      ['Wi-Fi portal login fails', 'Harborview Hotels', 'Escalated', 'Dec 12'],
    ],
  },
}

export const OBJ_ORDER: Obj[] = ['opportunities', 'accounts', 'contacts', 'cases']

export const CODE = [
  { repo: 'northwind/web', path: 'src/hooks/useDebounce.ts', lang: 'TypeScript', indexed: 3, lines: [[3, 'export function useDebounce<T>(value: T, delay = 300) {'], [4, '  const [debounced, setDebounced] = useState(value)'], [9, '  return debounced']] },
  { repo: 'northwind/web', path: 'src/search/SearchBox.tsx', lang: 'TypeScript', indexed: 1, lines: [[12, "import { useDebounce } from '../hooks/useDebounce'"], [27, '  const query = useDebounce(text, 250)']] },
  { repo: 'northwind/design-tokens', path: 'scripts/watch.ts', lang: 'TypeScript', indexed: 9, lines: [[18, 'const rebuild = debounce(build, 150)'], [19, "watcher.on('change', rebuild)"]] },
  { repo: 'northwind/api', path: 'internal/webhooks/retry.go', lang: 'Go', indexed: 2, lines: [[41, 'func debounceRetries(ep Endpoint, d time.Duration) {'], [42, '\tif time.Since(ep.LastTry) < d {']] },
  { repo: 'northwind/api', path: 'internal/search/index.go', lang: 'Go', indexed: 5, lines: [[88, '\t// debounce reindexing so bursts of writes cost one pass'], [89, '\tidx.schedule(debounceWindow)']] },
  { repo: 'northwind/data', path: 'pipelines/events/dedupe.py', lang: 'Python', indexed: 7, lines: [[23, 'def debounce_events(events, window_s=5):'], [24, '    """Drop repeats of the same event inside the window."""']] },
  { repo: 'northwind/web', path: 'src/styles/inputs.css', lang: 'CSS', indexed: 12, lines: [[56, '/* no transition while typing, the debounce handles it */']] },
]

export const LANGS = ['TypeScript', 'Go', 'Python', 'CSS']

export const REPOS_R = ['northwind/web', 'northwind/api', 'northwind/design-tokens', 'northwind/data']

export const GUIDANCE = [
  { title: 'Self Assessment tax returns', desc: 'Who must send a tax return, deadlines, paying your bill, and penalties for late returns.', type: 'Guidance', updated: '2026-12-10' },
  { title: 'Check if you need to send a Self Assessment tax return', desc: 'Answer a few questions to find out if you need to file a return for the 2025 to 2026 tax year.', type: 'Service', updated: '2026-11-28' },
  { title: 'Register for Self Assessment', desc: 'Register if you’re self-employed, a partner, or have untaxed income, by 5 October.', type: 'Service', updated: '2026-10-14' },
  { title: 'Pay your Self Assessment tax bill', desc: 'Ways to pay, how long each takes, and what to do if you can’t pay on time.', type: 'Guidance', updated: '2026-12-01' },
  { title: 'Reminder: Self Assessment deadline is 31 January', desc: 'Customers are reminded to file online and pay what they owe before the deadline.', type: 'News story', updated: '2026-12-15' },
  { title: 'Correct a mistake in your Self Assessment return', desc: 'How to change your return after you’ve sent it, and how long you have to do it.', type: 'Guidance', updated: '2026-09-22' },
  { title: 'Self Assessment for partnerships', desc: 'Nominate a partner to send the partnership return and register the business.', type: 'Detailed guide', updated: '2026-08-30' },
  { title: 'Penalties for late Self Assessment returns', desc: 'How penalties are worked out and how to appeal if you have a reasonable excuse.', type: 'Guidance', updated: '2026-11-05' },
  { title: 'Self Assessment statistics, 2025 to 2026', desc: 'Returns received by month, filing channel and region.', type: 'Statistics', updated: '2026-12-04' },
]

export const GTYPES = ['Guidance', 'Service', 'Detailed guide', 'News story', 'Statistics']

export const longDate = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
/** Workspace pages for the search window: teamspace, parent, an excerpt, who edited it and when. */
export const PAGES = [
  { title: 'Q1 launch plan', space: 'Marketing', parent: 'Launches', excerpt: 'Goals, owners and dates for the Q1 launch, from the brief to the webinar.', by: 'Tomás Ortega', when: '2d ago', views: 412 },
  { title: 'Launch plan template', space: 'Marketing', parent: 'Templates', excerpt: 'Copy this page to plan a launch: audience, message, channels and a checklist.', by: 'Maya Chen', when: 'Nov 30', views: 260 },
  { title: 'Launch day runbook', space: 'Engineering', parent: 'Release process', excerpt: 'Who flips which flag, when, and how to roll back if signups drop.', by: 'Jonas Weber', when: 'Yesterday', views: 198 },
  { title: 'Pricing page launch plan', space: 'Marketing', parent: 'Launches', excerpt: 'Plan for the new tiers: copy review, legal sign-off and the go-live checklist.', by: 'Priya Raman', when: '5d ago', views: 87 },
  { title: 'Support plan for launches', space: 'Support', parent: 'Playbooks', excerpt: 'Macros, staffing and the escalation path for the first week after a launch.', by: 'Sam Okafor', when: 'Dec 2', views: 64 },
  { title: 'Launch metrics', space: 'Data', parent: 'Dashboards', excerpt: 'Signups, activation and revenue by day for every launch since 2024.', by: 'Aiko Tanaka', when: 'Dec 5', views: 143 },
  { title: 'Partner launch plan', space: 'Sales', parent: 'Partners', excerpt: 'Co-marketing plan with resellers: dates, assets and who announces first.', by: 'Dev Patel', when: 'Nov 21', views: 41 },
]
export const SPACES = ['Marketing', 'Engineering', 'Support', 'Data', 'Sales']
