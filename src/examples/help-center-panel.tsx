import { useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from '@ui-sdk/react/input'
import { Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuSeparator, MenuShortcut, MenuTrigger } from '@ui-sdk/react/menu'
import { Popover, PopoverClose, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Ava, Badge, Btn, I, IconBtn, cx, prevent } from './_kit'
import type { IconName, Tone } from './_kit'
import { NavLink, OrgMark } from './_shell'

/* ── shared bits ──────────────────────────────────────────────────────── */

type Article = { id: string; title: string; collection: string; minutes: number; page?: boolean; body: string }

const ARTICLES: Article[] = [
  { id: 'send', title: 'Send an invoice by email', collection: 'Invoices', minutes: 2, page: true, body: 'Open the invoice, choose Send, and check the recipient. The customer gets a link to pay online and a PDF copy.' },
  { id: 'remind', title: 'Set up automatic payment reminders', collection: 'Invoices', minutes: 3, page: true, body: 'In Settings → Reminders, pick how many days before and after the due date to remind customers. Reminders stop once the invoice is paid.' },
  { id: 'partial', title: 'Record a partial payment', collection: 'Payments', minutes: 2, page: true, body: 'On the invoice, choose Record payment and enter the amount received. The balance due updates and the status changes to Partially paid.' },
  { id: 'tax', title: 'Add VAT or sales tax to line items', collection: 'Invoices', minutes: 4, body: 'Create tax rates in Settings → Taxes, then pick a rate on each line. Totals show tax per rate.' },
  { id: 'refund', title: 'Refund a card payment', collection: 'Payments', minutes: 3, body: 'Open the payment and choose Refund. Full and partial refunds reach the card in 5–10 business days.' },
  { id: 'users', title: 'Invite your accountant', collection: 'Account', minutes: 1, body: 'In Settings → Team, invite them with the Accountant role. They can see reports and export, but not send invoices.' },
  { id: 'export', title: 'Export invoices to CSV', collection: 'Reports', minutes: 2, body: 'In Reports, choose Invoices, set the date range and select Export. Large exports arrive by email.' },
]

const COLLECTIONS: [string, IconName, string][] = [
  ['Invoices', 'doc', 'Create, send and track'],
  ['Payments', 'card', 'Cards, bank transfers, refunds'],
  ['Reports', 'chart', 'Exports and tax summaries'],
  ['Account', 'users', 'Team, plans and security'],
]

const STATUS_TONE: Record<string, Tone> = { Paid: 'strong', Overdue: 'accent', Sent: 'soft', Draft: 'outline' }
const STATUS_ICON: Record<string, IconName> = { Paid: 'checkCircle', Overdue: 'alert', Sent: 'send', Draft: 'circleDashed' }

const INVOICES = [
  ['INV-2041', 'Kumo Studio', '$4,200.00', 'Overdue', 'Dec 4'],
  ['INV-2040', 'Hollis & Grant', '$1,180.00', 'Sent', 'Dec 22'],
  ['INV-2039', 'Duarte Imports', '$860.50', 'Paid', 'Dec 12'],
  ['INV-2038', 'Acme Labs', '$12,400.00', 'Paid', 'Dec 10'],
  ['INV-2037', 'Brandt GmbH', '$415.20', 'Draft', '—'],
  ['INV-2036', 'Nwosu & Co', '$2,930.75', 'Sent', 'Dec 28'],
  ['INV-2035', 'Laurent Café', '$742.10', 'Paid', 'Dec 2'],
  ['INV-2034', 'Gómez Textiles', '$305.00', 'Paid', 'Nov 29'],
  ['INV-2033', 'Okoro Design', '$1,640.00', 'Paid', 'Nov 26'],
  ['INV-2032', 'Fjord Outdoor', '$980.40', 'Paid', 'Nov 21'],
]

/** The app page the help sits on: an invoices list. */
function InvoicesPage({ headerExtra }: { headerExtra?: ReactNode }) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-paper px-3">
        <OrgMark name="Northwind" />
        <span className="text-sm font-semibold">Northwind Books</span>
        <nav aria-label="Main" className="ms-3 hidden items-center gap-0.5 @md:flex">
          {['Dashboard', 'Invoices', 'Customers', 'Reports'].map((l) => (
            <NavLink key={l} label={l} active={l === 'Invoices'} className="px-2.5" />
          ))}
        </nav>
        <span className="flex-1" />
        {headerExtra}
        <IconBtn label="Notifications" icon="bell" />
        <Ava name="Maya Chen" size="sm" />
      </header>
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        <h1 className="min-w-0 flex-1 truncate text-sm font-semibold">Invoices</h1>
        <Btn size="sm" variant="primary" icon="plus">
          New invoice
        </Btn>
      </div>
      <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
        {INVOICES.map(([id, c, amt, st, due]) => (
          <li key={id} className="flex h-9 items-center gap-3 px-4 text-sm">
            <span className="hidden w-20 text-xs text-ink-3 tabular-nums @sm:inline">{id}</span>
            <span className="min-w-0 flex-1 truncate">{c}</span>
            <span className="w-24 text-end tabular-nums">{amt}</span>
            <span className="hidden w-24 @md:inline-flex">
              <Badge tone={STATUS_TONE[st]} icon={STATUS_ICON[st]}>
                {st}
              </Badge>
            </span>
            <span className="hidden w-14 text-end text-xs text-ink-3 @lg:inline">{due}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const searchField = 'h-9 w-full rounded-(--radius-sm) border border-line-strong bg-surface ps-8 pe-3 text-sm text-ink'

function SearchField({ value, onChange, label, placeholder }: { value: string; onChange: (v: string) => void; label: string; placeholder: string }) {
  return (
    <div data-part="Search field" className="relative">
      <I name="search" size={14} className="pointer-events-none absolute start-2.5 top-1/2 -translate-y-1/2 text-ink-3" />
      <Input type="search" aria-label={label} placeholder={placeholder} value={value} onValueChange={onChange} className={searchField} />
    </div>
  )
}

const match = (q: string) => (a: Article) => a.title.toLowerCase().includes(q.trim().toLowerCase())

function ArticleRow({ a, onOpen }: { a: Article; onOpen: (a: Article) => void }) {
  return (
    <li>
      <a
        href="#"
        onClick={(e) => {
          prevent(e)
          onOpen(a)
        }}
        className="flex items-center gap-2.5 rounded-(--radius-sm) px-2 py-2 text-sm text-ink hover:bg-muted"
      >
        <I name="doc" size={14} className="text-ink-3" />
        <span className="min-w-0 flex-1">
          <span className="block truncate">{a.title}</span>
          <span className="block text-xs text-ink-3">
            {a.collection} · {a.minutes} min read
          </span>
        </span>
        <I name="chevronRight" size={14} className="text-ink-3" />
      </a>
    </li>
  )
}

function ArticleView({ a, onBack }: { a: Article; onBack: () => void }) {
  return (
    <div className="flex flex-col gap-3">
      <Btn size="sm" variant="ghost" icon="arrowLeft" onClick={onBack} className="self-start">
        Back
      </Btn>
      <p className="text-xs text-ink-3">
        {a.collection} · {a.minutes} min read
      </p>
      <h3 className="text-base font-semibold">{a.title}</h3>
      <p className="text-sm leading-relaxed text-ink-2">{a.body}</p>
      <p className="flex items-center gap-2 border-t border-line pt-3 text-xs text-ink-3">
        Did this answer your question?
        <IconBtn size="sm" label="Yes" icon="thumbUp" />
      </p>
    </div>
  )
}

/** The corner panel: placed by CSS inside the example frame (Popover `inline`). */
const PANEL =
  // design-lint-ignore sizes are relative to the example frame
  'absolute end-4 bottom-20 top-4 z-30 m-0 flex w-[min(22rem,calc(100%-2rem))] max-w-none flex-col gap-0 overflow-hidden rounded-(--radius) border border-line bg-surface p-0 shadow-(--shadow-pop) transition-[opacity,translate] duration-150 data-starting-style:translate-y-2 data-starting-style:opacity-0 data-ending-style:translate-y-2 data-ending-style:opacity-0 motion-reduce:transition-none'

function Launcher({ open, label, children }: { open: boolean; label: string; children?: ReactNode }) {
  return (
    <PopoverTrigger
      aria-label={open ? 'Close help' : label}
      data-part="Help launcher"
      className={cx(
        'absolute end-4 bottom-4 z-30 inline-flex h-12 items-center justify-center gap-2 rounded-full border-0 bg-ink text-paper shadow-(--shadow-pop) hover:opacity-90',
        children ? 'px-5 text-sm font-semibold' : 'w-12 p-0',
      )}
    >
      <I name={open ? 'x' : children ? 'info' : 'message'} size={20} />
      {!open && children}
    </PopoverTrigger>
  )
}

function PanelHeader({ title, sub, back }: { title: string; sub?: string; back?: () => void }) {
  return (
    <div data-part="Panel header" className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-3">
      {back && <IconBtn size="sm" label="Back" icon="arrowLeft" onClick={back} />}
      <div className="min-w-0 flex-1">
        <PopoverTitle className="truncate text-sm font-semibold">{title}</PopoverTitle>
        {sub && <p className="truncate text-xs text-ink-3">{sub}</p>}
      </div>
      <PopoverClose aria-label="Close help" className="grid size-7 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-2 hover:bg-muted hover:text-ink">
        <I name="x" size={16} />
      </PopoverClose>
    </div>
  )
}

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Messenger with help space. A corner messenger whose Help tab is a full help centre. */
export function MessengerWithHelpSpace() {
  const [open, setOpen] = useState(true)
  const [touched, setTouched] = useState(false)
  const [tab, setTab] = useState('home')
  const [q, setQ] = useState('')
  const [article, setArticle] = useState<Article | null>(null)
  const [collection, setCollection] = useState<string | null>(null)
  const openArticle = (a: Article) => {
    setArticle(a)
    setTab('help')
  }
  const list = q ? ARTICLES.filter(match(q)) : collection ? ARTICLES.filter((a) => a.collection === collection) : []
  const tabCls =
    'h-14 flex-1 flex-col justify-center gap-0.5 border-0 border-t-2 border-transparent px-1 text-xs text-ink-3 data-selected:border-ink data-selected:text-ink'
  return (
    <div className="relative h-full">
      <InvoicesPage />
      <Popover
        open={open}
        onOpenChange={(o) => {
          setOpen(o)
          setTouched(true)
        }}
      >
        <Launcher open={open} label="Open help and messages" />
        <PopoverContent inline initialFocus={touched ? 'auto' : 'none'} className={PANEL}>
          <Tabs value={tab} onValueChange={(v) => v && setTab(v)} className="flex min-h-0 flex-1 flex-col">
            <TabsPanel value="home" className="flex min-h-0 flex-1 flex-col pt-0">
              <PanelHeader title="Northwind Books" sub="We usually reply in under 5 minutes" />
              <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3">
                <p className="text-lg font-semibold">Hi Maya, how can we help?</p>
                <SearchField
                  label="Search for help"
                  placeholder="Search for help"
                  value={q}
                  onChange={(v) => {
                    setQ(v)
                    setArticle(null)
                    setTab('help')
                  }}
                />
                <a
                  href="#"
                  onClick={prevent}
                  data-part="Contact option"
                  className="flex items-center gap-3 rounded-(--radius) border border-line p-3 text-sm hover:bg-muted"
                >
                  <span className="flex -space-x-1.5">
                    <Ava name="Sam Okafor" size="sm" ring />
                    <Ava name="Dev Patel" size="sm" ring />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">Send us a message</span>
                    <span className="block text-xs text-ink-3">Sam and Dev are online</span>
                  </span>
                  <I name="send" size={16} className="text-ink-2" />
                </a>
                <div data-part="Suggested articles">
                  <p className="px-2 pb-1 text-xs font-medium text-ink-3">Popular on this page</p>
                  <ul>
                    {ARTICLES.filter((a) => a.page)
                      .slice(0, 2)
                      .map((a) => (
                        <ArticleRow key={a.id} a={a} onOpen={openArticle} />
                      ))}
                  </ul>
                </div>
              </div>
            </TabsPanel>
            <TabsPanel value="messages" className="flex min-h-0 flex-1 flex-col pt-0">
              <PanelHeader title="Messages" />
              <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
                {[
                  ['Sam Okafor', 'Your bank feed is reconnected. Let me know if anything looks off.', '2h'],
                  ['Dev Patel', 'Thanks! The duplicate invoice is voided now.', 'Dec 12'],
                ].map(([n, m, t]) => (
                  <li key={n} className="flex gap-3 p-3 text-sm">
                    <Ava name={n} size="md" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="flex-1 font-semibold">{n}</span>
                        <span className="text-xs text-ink-3">{t}</span>
                      </span>
                      <span className="line-clamp-2 text-ink-2">{m}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="shrink-0 border-t border-line p-3">
                <Btn variant="primary" icon="send" className="w-full" data-part="Contact option">
                  Send us a message
                </Btn>
              </div>
            </TabsPanel>
            <TabsPanel value="help" className="flex min-h-0 flex-1 flex-col pt-0">
              <PanelHeader
                title={article ? 'Article' : collection && !q ? collection : 'Help'}
                back={article ? () => setArticle(null) : collection && !q ? () => setCollection(null) : undefined}
              />
              <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3">
                {article ? (
                  <ArticleView a={article} onBack={() => setArticle(null)} />
                ) : (
                  <>
                    <SearchField label="Search articles" placeholder="Search 7 articles" value={q} onChange={setQ} />
                    {q || collection ? (
                      <ul data-part="Suggested articles" aria-label="Articles">
                        {list.map((a) => (
                          <ArticleRow key={a.id} a={a} onOpen={setArticle} />
                        ))}
                        {list.length === 0 && <li className="px-2 py-3 text-sm text-ink-2">No articles match “{q}”. Try fewer words, or send us a message.</li>}
                      </ul>
                    ) : (
                      <ul aria-label="Collections" className="divide-y divide-line rounded-(--radius) border border-line">
                        {COLLECTIONS.map(([c, icon, d]) => (
                          <li key={c}>
                            <a
                              href="#"
                              onClick={(e) => {
                                prevent(e)
                                setCollection(c)
                              }}
                              className="flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-muted"
                            >
                              <I name={icon} className="text-ink-2" />
                              <span className="min-w-0 flex-1">
                                <span className="block font-medium">{c}</span>
                                <span className="block truncate text-xs text-ink-3">
                                  {d} · {ARTICLES.filter((a) => a.collection === c).length} articles
                                </span>
                              </span>
                              <I name="chevronRight" size={14} className="text-ink-3" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </div>
            </TabsPanel>
            <TabsPanel value="news" className="flex min-h-0 flex-1 flex-col pt-0">
              <PanelHeader title="News" />
              <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
                {[
                  ['New', 'Recurring invoices can now pause for holidays', 'Dec 15'],
                  ['Update', 'Faster bank feeds for 1,200 more banks', 'Dec 3'],
                  ['Tip', 'Year-end checklist for small businesses', 'Nov 28'],
                ].map(([tag, t, d]) => (
                  <li key={t} className="flex flex-col gap-1 p-3 text-sm">
                    <span className="flex items-center gap-2 text-xs text-ink-3">
                      <Badge tone="soft">{tag}</Badge>
                      {d}
                    </span>
                    <span className="font-medium">{t}</span>
                  </li>
                ))}
              </ul>
            </TabsPanel>
            <TabsList data-part="Section tabs" aria-label="Spaces" className="shrink-0 border-t border-b-0 border-line">
              {(
                [
                  ['home', 'home', 'Home'],
                  ['messages', 'message', 'Messages'],
                  ['help', 'info', 'Help'],
                  ['news', 'bell', 'News'],
                ] as [string, IconName, string][]
              ).map(([v, icon, l]) => (
                <TabsTab key={v} value={v} className={tabCls}>
                  <I name={icon} size={18} />
                  {l}
                </TabsTab>
              ))}
            </TabsList>
          </Tabs>
        </PopoverContent>
      </Popover>
    </div>
  )
}

/** Variation: Search-first widget. Opens on a search box with articles for this page; contact sits below. */
export function SearchFirstWidget() {
  const [open, setOpen] = useState(true)
  const [touched, setTouched] = useState(false)
  const [q, setQ] = useState('')
  const [article, setArticle] = useState<Article | null>(null)
  const results = q ? ARTICLES.filter(match(q)) : ARTICLES.filter((a) => a.page)
  return (
    <div className="relative h-full">
      <InvoicesPage />
      <Popover
        open={open}
        onOpenChange={(o) => {
          setOpen(o)
          setTouched(true)
        }}
      >
        <Launcher open={open} label="Help and contact">
          Help
        </Launcher>
        <PopoverContent inline initialFocus={touched ? 'auto' : 'none'} className={PANEL}>
          <PanelHeader title={article ? 'Help article' : 'Find an answer'} back={article ? () => setArticle(null) : undefined} />
          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3">
            {article ? (
              <ArticleView a={article} onBack={() => setArticle(null)} />
            ) : (
              <>
                <SearchField label="Search help articles" placeholder="Describe your question" value={q} onChange={setQ} />
                <div data-part="Suggested articles" aria-live="polite">
                  <p className="px-2 pb-1 text-xs font-medium text-ink-3">{q ? `${results.length} results` : 'Suggested for Invoices'}</p>
                  <ul>
                    {results.map((a) => (
                      <ArticleRow key={a.id} a={a} onOpen={setArticle} />
                    ))}
                  </ul>
                  {q && results.length === 0 && <p className="px-2 py-2 text-sm text-ink-2">No articles match. Our team can answer directly.</p>}
                </div>
              </>
            )}
          </div>
          <div data-part="Contact option" className="flex shrink-0 flex-col gap-2 border-t border-line bg-paper p-3">
            <p className="text-xs text-ink-3">Still stuck? Chat replies in about 3 min.</p>
            <div className="flex gap-2">
              <Btn variant="primary" icon="message" className="flex-1">
                Chat with us
              </Btn>
              <Btn icon="mail" className="flex-1">
                Leave a message
              </Btn>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

/** Variation: Header help menu. A "?" in the top bar with help for this page and admin-added resources. */
export function HeaderHelpMenu() {
  return (
    <InvoicesPage
      headerExtra={
        <Menu>
          <MenuTrigger
            aria-label="Help"
            data-part="Help launcher"
            className="grid size-8 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-2 hover:bg-muted hover:text-ink data-open:bg-muted"
          >
            <span className="grid size-5 place-items-center rounded-full border border-current text-xs font-semibold">?</span>
          </MenuTrigger>
          <MenuContent align="end" className="min-w-64">
            <MenuGroup data-part="Suggested articles">
              <MenuGroupLabel data-part="Panel header">Help for this page</MenuGroupLabel>
              <MenuItem className="gap-2">
                <I name="doc" size={14} />
                Send an invoice by email
              </MenuItem>
              <MenuItem className="gap-2">
                <I name="doc" size={14} />
                Set up payment reminders
              </MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuItem className="gap-2" data-part="Search field">
              <I name="search" size={14} />
              <span className="flex-1">Search the help centre</span>
            </MenuItem>
            <MenuItem className="gap-2">
              <I name="command" size={14} />
              <span className="flex-1">Keyboard shortcuts</span>
              <MenuShortcut className="text-xs text-ink-3">⌘/</MenuShortcut>
            </MenuItem>
            <MenuItem className="gap-2">
              <I name="sparkle" size={14} />
              What’s new
            </MenuItem>
            <MenuSeparator />
            <MenuGroup>
              <MenuGroupLabel>Northwind resources</MenuGroupLabel>
              <MenuItem className="gap-2">
                <I name="link" size={14} />
                Request a discount
              </MenuItem>
              <MenuItem className="gap-2">
                <I name="link" size={14} />
                Expense policy 2027
              </MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuItem className="gap-2" data-part="Contact option">
              <I name="message" size={14} />
              Contact support
            </MenuItem>
          </MenuContent>
        </Menu>
      }
    />
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

const ORG_RESOURCES = [
  ['Request a discount', 'Sales desk form'],
  ['Expense policy 2027', 'Finance handbook'],
  ['Who approves refunds', 'Ops wiki'],
  ['Invoice templates', 'Shared drive'],
]

/** Pattern as seen in Salesforce: the header "?" opens a Help panel with search, page help and an admin-added section. */
export function SalesforceHelpMenu() {
  const [q, setQ] = useState('')
  const page = ARTICLES.filter((a) => a.page).filter(match(q))
  return (
    <InvoicesPage
      headerExtra={
        <Popover>
          <PopoverTrigger
            aria-label="Help"
            data-part="Help launcher"
            className="grid size-8 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-2 hover:bg-muted hover:text-ink data-open:bg-muted"
          >
            <span className="grid size-5 place-items-center rounded-full border border-current text-xs font-semibold">?</span>
          </PopoverTrigger>
          <PopoverContent align="end" sideOffset={6} className="w-80 max-w-none gap-0 p-0">
            <div data-part="Panel header" className="flex h-11 items-center gap-2 border-b border-line px-3">
              <PopoverTitle className="flex-1 text-sm font-semibold">Help</PopoverTitle>
              <PopoverClose aria-label="Close help" className="grid size-7 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-2 hover:bg-muted">
                <I name="x" size={14} />
              </PopoverClose>
            </div>
            <div className="p-3 pb-0">
              <SearchField label="Search help" placeholder="Search help" value={q} onChange={setQ} />
            </div>
            <Tabs defaultValue="page" className="min-h-0">
              <TabsList data-part="Section tabs" aria-label="Help sections" className="mx-3 mt-2">
                <TabsTab value="page" className="h-9 text-sm">
                  This page
                </TabsTab>
                <TabsTab value="org" className="h-9 text-sm">
                  Northwind
                </TabsTab>
              </TabsList>
              <TabsPanel value="page" className="max-h-56 overflow-auto px-1 pt-1 pb-2">
                <ul data-part="Suggested articles">
                  {page.map((a) => (
                    <ArticleRow key={a.id} a={a} onOpen={() => {}} />
                  ))}
                  {page.length === 0 && <li className="px-2 py-2 text-sm text-ink-2">Nothing for this page. Press Enter to search all help.</li>}
                </ul>
              </TabsPanel>
              <TabsPanel value="org" className="max-h-56 overflow-auto px-1 pt-1 pb-2">
                <p className="px-2 pb-1 text-xs text-ink-3">Added by your admin · 4 of 15</p>
                <ul>
                  {ORG_RESOURCES.map(([t, src]) => (
                    <li key={t}>
                      <a href="#" onClick={prevent} className="flex items-center gap-2.5 rounded-(--radius-sm) px-2 py-2 text-sm hover:bg-muted">
                        <I name="link" size={14} className="text-ink-3" />
                        <span className="min-w-0 flex-1 truncate">{t}</span>
                        <span className="text-xs text-ink-3">{src}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </TabsPanel>
            </Tabs>
            <div className="flex items-center gap-2 border-t border-line bg-paper px-3 py-2 text-xs text-ink-3">
              <span className="flex-1">Can’t find it?</span>
              <a href="#" onClick={prevent} className="font-medium text-ink underline underline-offset-2">
                Contact support
              </a>
            </div>
          </PopoverContent>
        </Popover>
      }
    />
  )
}
