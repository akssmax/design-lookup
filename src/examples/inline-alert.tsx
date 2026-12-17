import { useState } from 'react'
import type { ReactNode } from 'react'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Menu, MenuContent, MenuGroupLabel, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { Ava, Badge, Btn, Card, I, IconBtn, Kbd, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import { NavLink, OrgMark } from './_shell'

/* ── shared bits ──────────────────────────────────────────────────────── */

type Tone = 'info' | 'warning' | 'error' | 'success' | 'discovery'

const TONE: Record<Tone, { box: string; icon: IconName; iconTone: string; label: string }> = {
  info: { box: 'border-line bg-muted', icon: 'info', iconTone: 'text-ink-2', label: 'Information' },
  warning: { box: 'border-line-strong bg-accent-soft', icon: 'alert', iconTone: 'text-ink', label: 'Warning' },
  error: { box: 'border-accent bg-surface', icon: 'xCircle', iconTone: 'text-accent', label: 'Error' },
  success: { box: 'border-line bg-muted', icon: 'checkCircle', iconTone: 'text-ink', label: 'Success' },
  discovery: { box: 'border-line-strong bg-surface', icon: 'sparkle', iconTone: 'text-ink', label: 'New' },
}

function Close({ label, onPress }: { label: string; onPress: () => void }) {
  return <IconBtn label={label} icon="x" size="sm" data-part="Close" onClick={onPress} />
}

/** Link actions separated by dots. */
function DotLinks({ links }: { links: [string, (() => void)?][] }) {
  return (
    <p data-part="Actions" className="flex flex-wrap items-center gap-x-2 text-sm">
      {links.map(([l, fn], i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="text-ink-3">·</span>}
          <a
            href="#"
            onClick={(e) => {
              prevent(e)
              fn?.()
            }}
            className="font-medium text-ink underline underline-offset-2 hover:no-underline"
          >
            {l}
          </a>
        </span>
      ))}
    </p>
  )
}

/** A boxed section message: icon, title, body, actions and optional close. */
function SectionMessage({
  tone,
  title,
  children,
  actions,
  onClose,
  className,
}: {
  tone: Tone
  title?: string
  children: ReactNode
  actions?: ReactNode
  onClose?: () => void
  className?: string
}) {
  const t = TONE[tone]
  return (
    <section
      role={tone === 'error' || tone === 'warning' ? 'alert' : 'status'}
      data-part="Alert container"
      className={cx('flex gap-3 rounded-(--radius) border p-3', t.box, className)}
    >
      <span data-part="Status icon" className={cx('mt-0.5 inline-flex', t.iconTone)} role="img" aria-label={t.label}>
        <I name={t.icon} size={18} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title && (
          <h3 data-part="Title" className="text-sm font-semibold">
            {title}
          </h3>
        )}
        <div data-part="Body text" className="text-sm text-ink-2">
          {children}
        </div>
        {actions && <div className="mt-1">{actions}</div>}
      </div>
      {onClose && <Close label={`Close: ${title ?? t.label}`} onPress={onClose} />}
    </section>
  )
}

function TopBar({ title }: { title: string }) {
  return (
    <header className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-paper px-3">
      <OrgMark name="Northwind" />
      <span className="min-w-0 flex-1 truncate text-sm font-semibold">{title}</span>
      <IconBtn label="Search" icon="search" />
      <Ava name="Maya Chen" size="sm" />
    </header>
  )
}

function SettingsNav({ active }: { active: string }) {
  const links: [IconName, string][] = [
    ['settings', 'General'],
    ['users', 'Members'],
    ['shield', 'Security'],
    ['card', 'Billing'],
    ['zap', 'Integrations'],
  ]
  return (
    <nav aria-label="Settings" className="hidden w-44 shrink-0 flex-col gap-px border-e border-line bg-paper p-2 @lg:flex">
      {links.map(([icon, l]) => (
        <NavLink key={l} icon={icon} label={l} active={l === active} />
      ))}
    </nav>
  )
}

const MEMBERS = [
  ['Jonas Weber', 'Owner'],
  ['Maya Chen', 'Member'],
  ['Priya Raman', 'Admin'],
  ['Tomás Ortega', 'Member'],
  ['Aiko Tanaka', 'Guest'],
]

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Section message. Explains why a section is locked and offers the way out. */
export function SectionMessageExample() {
  const [requested, setRequested] = useState(false)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <TopBar title="Workspace settings" />
      <div className="flex min-h-0 flex-1">
        <SettingsNav active="Members" />
        <main className="min-h-0 min-w-0 flex-1 overflow-auto">
          <div className="flex max-w-2xl flex-col gap-4 p-4 @md:p-5">
            <div>
              <h1 className="text-lg font-semibold">Members</h1>
              <p className="text-sm text-ink-2">9 people in Northwind</p>
            </div>
            {requested ? (
              <SectionMessage tone="success" title="Request sent to Jonas Weber" actions={<DotLinks links={[['Cancel request', () => setRequested(false)]]} />}>
                You will get an email when your role changes. Most requests are answered within a day.
              </SectionMessage>
            ) : (
              <SectionMessage
                tone="warning"
                title="You can’t change roles in this workspace"
                actions={<DotLinks links={[['Request admin access', () => setRequested(true)], ['About roles']]} />}
              >
                Only owners and admins can edit roles. Ask Jonas Weber or Priya Raman.
              </SectionMessage>
            )}
            <ul className="divide-y divide-line border-y border-line">
              {MEMBERS.map(([n, r]) => (
                <li key={n} className="flex h-10 items-center gap-3 text-sm">
                  <Ava name={n} size="sm" />
                  <span className="min-w-0 flex-1 truncate">{n}</span>
                  <span className="inline-flex items-center gap-1 text-ink-3">
                    <I name="lock" size={12} />
                    {r}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </div>
    </div>
  )
}

/** A compact one-line bar for the top of a surface. */
function MessageBar({ tone, title, children, action, onClose }: { tone: Tone; title: string; children: ReactNode; action?: ReactNode; onClose?: () => void }) {
  const t = TONE[tone]
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} data-part="Alert container" className={cx('flex min-h-9 items-center gap-2 rounded-(--radius-sm) border px-2.5 py-1 text-sm', t.box)}>
      <span data-part="Status icon" role="img" aria-label={t.label} className={cx('inline-flex', t.iconTone)}>
        <I name={t.icon} size={16} />
      </span>
      <p className="min-w-0 flex-1">
        <strong data-part="Title" className="font-semibold">
          {title}
        </strong>{' '}
        <span data-part="Body text" className="text-ink-2">
          {children}
        </span>
      </p>
      {action && (
        <span data-part="Actions" className="shrink-0">
          {action}
        </span>
      )}
      {onClose && <Close label={`Close: ${title}`} onPress={onClose} />}
    </div>
  )
}

/** Variation: Surface message bar. Compact bars stacked atop an editor card. */
export function SurfaceMessageBar() {
  const [offline, setOffline] = useState(true)
  const [readonly, setReadonly] = useState(true)
  const [retrying, setRetrying] = useState(false)
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <TopBar title="Docs" />
      <div className="min-h-0 flex-1 overflow-auto p-3 @md:p-4">
        <Card className="mx-auto flex h-full max-w-3xl min-h-0 flex-col">
          <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
            <I name="doc" className="text-ink-3" />
            <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Q1 launch brief</h2>
            <span className="hidden text-xs text-ink-3 @sm:inline">Version of Dec 12, 10:42</span>
            <IconBtn label="Share" icon="link" size="sm" />
          </div>
          {(offline || readonly) && (
            <div className="flex flex-col gap-1.5 border-b border-line p-2">
              {offline && (
                <MessageBar
                  tone="error"
                  title="Connection lost."
                  action={
                    <Btn
                      size="sm"
                      variant="ghost"
                      disabled={retrying}
                      onClick={() => {
                        setRetrying(true)
                        setTimeout(() => {
                          setRetrying(false)
                          setOffline(false)
                        }, 1200)
                      }}
                    >
                      {retrying ? 'Retrying…' : 'Retry'}
                    </Btn>
                  }
                  onClose={() => setOffline(false)}
                >
                  Changes are kept on this device and sync when you reconnect.
                </MessageBar>
              )}
              {readonly && (
                <MessageBar tone="info" title="Read-only." action={<Btn size="sm" variant="ghost" onClick={() => setReadonly(false)}>Restore this version</Btn>}>
                  You are viewing an older version.
                </MessageBar>
              )}
            </div>
          )}
          <article className="min-h-0 flex-1 overflow-auto px-5 py-4 text-sm leading-relaxed text-ink-2">
            <h3 className="mb-2 text-base font-semibold text-ink">Goal</h3>
            <p className="mb-3">Launch shared inboxes to every Business workspace by Feb 3, with migration tools for teams moving from email aliases.</p>
            <h3 className="mb-2 text-base font-semibold text-ink">Scope</h3>
            <ul className="mb-3 list-disc ps-5">
              <li>Assign, snooze and close conversations</li>
              <li>Import up to 12 months of history</li>
              <li>Weekly digest for team leads</li>
            </ul>
            <p>Owner: Tomás Ortega. Design review on Jan 8.</p>
          </article>
          {!offline && !readonly && (
            <div className="flex shrink-0 justify-end border-t border-line p-2">
              <Btn
                size="sm"
                variant="ghost"
                onClick={() => {
                  setOffline(true)
                  setReadonly(true)
                }}
              >
                Show messages again
              </Btn>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

/** Variation: Content callout. A tip an author placed inside a wiki page. */
export function ContentCallout() {
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <TopBar title="Engineering handbook" />
      <div className="flex min-h-0 flex-1">
        <nav aria-label="Pages" className="hidden w-48 shrink-0 flex-col gap-px border-e border-line bg-paper p-2 @lg:flex">
          {['Getting started', 'Code review', 'Release checklist', 'On-call guide', 'Incident reviews'].map((l) => (
            <NavLink key={l} icon="doc" label={l} active={l === 'Release checklist'} />
          ))}
        </nav>
        <main className="min-h-0 min-w-0 flex-1 overflow-auto">
          <article className="mx-auto flex max-w-2xl flex-col gap-3 px-5 py-5 text-sm leading-relaxed text-ink-2">
            <p className="text-xs text-ink-3">Updated Dec 14 by Lena Novak</p>
            <h1 className="text-2xl font-semibold text-ink">Release checklist</h1>
            <p>Every release goes out from the main branch on Tuesdays and Thursdays. The release captain runs this list in order and posts the result in the releases channel.</p>
            <aside data-part="Alert container" className="flex gap-3 rounded-(--radius) border-s-4 border-ink bg-muted px-4 py-3">
              <span data-part="Status icon" className="mt-0.5 inline-flex text-ink">
                <I name="sparkle" size={18} />
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <p data-part="Title" className="font-semibold text-ink">
                  Tip: tag before you deploy
                </p>
                <p data-part="Body text">
                  Run <Kbd>make tag</Kbd> first. If the deploy fails, rolling back is one command instead of a hunt through commits.
                </p>
              </div>
            </aside>
            <h2 className="pt-1 text-base font-semibold text-ink">1. Freeze the branch</h2>
            <p>Post in the releases channel and pause merges for 30 minutes. Hotfixes still go through review.</p>
            <h2 className="pt-1 text-base font-semibold text-ink">2. Run the smoke tests</h2>
            <p>Checkout, sign-in and invoice export must pass on staging before you continue.</p>
          </article>
        </main>
      </div>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** Pattern as seen in Atlassian: section messages in several appearances, with dot-separated link actions. */
export function AtlassianSectionMessage() {
  const [hidden, setHidden] = useState(false)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <TopBar title="Space settings · Marketing" />
      <main className="min-h-0 flex-1 overflow-auto">
        <div className="mx-auto flex max-w-2xl flex-col gap-4 p-4 @md:p-5">
          {!hidden && (
            <SectionMessage tone="discovery" title="Page analytics are here" actions={<DotLinks links={[['Try analytics'], ['Not now', () => setHidden(true)]]} />}>
              See who read each page and where readers stopped.
            </SectionMessage>
          )}
          <div className="flex flex-col gap-2">
            <h2 className="text-sm font-semibold">Permissions</h2>
            <SectionMessage tone="error" title="You don’t have permission to edit this space" actions={<DotLinks links={[['Request access'], ['Contact a space admin']]} />}>
              Space admins are Maya Chen and Sam Okafor.
            </SectionMessage>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-sm font-semibold">Archive</h2>
            <SectionMessage tone="warning" title="This space will be archived on Jan 15" actions={<DotLinks links={[['Keep it active'], ['What archiving does']]} />}>
              Nobody has edited it for 180 days. Archived pages stay searchable.
            </SectionMessage>
          </div>
          {hidden && (
            <div>
              <Btn size="sm" variant="ghost" onClick={() => setHidden(false)}>
                Show the new-feature message
              </Btn>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

type Bar = { id: string; tone: Tone; title: string; body: string; action?: string }

const BARS: Bar[] = [
  { id: 'e', tone: 'error', title: 'Sync failed.', body: '3 files could not upload to the shared drive.', action: 'Retry' },
  { id: 'w', tone: 'warning', title: 'Storage 92% full.', body: 'Uploads stop at 100 GB.', action: 'Manage storage' },
  { id: 's', tone: 'success', title: 'Shared with Design team.', body: '6 people can now edit.' },
  { id: 'i', tone: 'info', title: 'Version history is on.', body: 'Older versions are kept for 30 days.', action: 'Learn more' },
]

/** Pattern as seen in Fluent 2: closable bars stacked by severity, with the rest collapsed. */
export function FluentMessageBar() {
  const [closed, setClosed] = useState<string[]>([])
  const open = BARS.filter((b) => !closed.includes(b.id))
  const [first, ...rest] = open
  const bar = (b: Bar) => (
    <MessageBar
      key={b.id}
      tone={b.tone}
      title={b.title}
      action={b.action && <Btn size="sm" variant="ghost">{b.action}</Btn>}
      onClose={() => setClosed((c) => [...c, b.id])}
    >
      {b.body}
    </MessageBar>
  )
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <TopBar title="Files" />
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4">
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">Brand assets</h2>
        {closed.length > 0 && (
          <Btn size="sm" variant="ghost" onClick={() => setClosed([])}>
            Restore messages
          </Btn>
        )}
        <Btn size="sm" variant="primary" icon="upload">
          Upload
        </Btn>
      </div>
      {first && (
        <Collapsible className="flex shrink-0 flex-col gap-1.5 border-b border-line p-2">
          {bar(first)}
          <CollapsiblePanel className="text-ink">
            <div className="flex flex-col gap-1.5">{rest.map(bar)}</div>
          </CollapsiblePanel>
          {rest.length > 0 && (
            <CollapsibleTrigger className="group inline-flex min-h-0 items-center gap-1 self-start rounded-(--radius-sm) border-0 bg-transparent px-1.5 py-0.5 text-xs font-medium text-ink-2 hover:bg-muted hover:text-ink">
              <I name="chevronDown" size={12} className="transition-transform group-data-open:rotate-180 motion-reduce:transition-none" />
              <span className="group-data-open:hidden">Show {rest.length} more</span>
              <span className="hidden group-data-open:inline">Show less</span>
            </CollapsibleTrigger>
          )}
        </Collapsible>
      )}
      <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
        {[
          ['image', 'Logo lockups.zip', '48 MB', 'Dec 16'],
          ['doc', 'Voice and tone.pdf', '2.1 MB', 'Dec 14'],
          ['image', 'Product shots — winter', '312 MB', 'Dec 12'],
          ['file', 'Colour tokens.json', '14 KB', 'Dec 9'],
          ['folder', 'Archive 2025', '—', 'Nov 30'],
          ['doc', 'Launch email drafts.docx', '640 KB', 'Nov 28'],
          ['image', 'Icon set v3.fig', '18 MB', 'Nov 24'],
        ].map(([icon, n, size, d]) => (
          <li key={n} className="flex h-9 items-center gap-3 px-4 text-sm">
            <I name={icon as IconName} className="text-ink-3" />
            <span className="min-w-0 flex-1 truncate">{n}</span>
            <span className="hidden w-16 text-end text-xs text-ink-3 @sm:inline">{size}</span>
            <span className="w-14 text-end text-xs text-ink-3">{d}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Pattern as seen in Ant Design: a banner-mode alert edge to edge, then typed alerts with actions and close. */
export function AntAlert() {
  const [shown, setShown] = useState({ ok: true, token: true, hook: true })
  const hide = (k: keyof typeof shown) => setShown((s) => ({ ...s, [k]: false }))
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <div role="alert" data-part="Alert container" className="flex min-h-9 shrink-0 items-center gap-2 border-b border-line-strong bg-accent-soft px-4 py-1.5 text-sm">
        <span data-part="Status icon" className="inline-flex">
          <I name="alert" size={16} />
        </span>
        <p data-part="Body text" className="min-w-0 flex-1">
          Your card ending 4242 expires on Dec 31. Update it to avoid losing integrations.
        </p>
      </div>
      <TopBar title="Integrations" />
      <main className="min-h-0 flex-1 overflow-auto">
        <div className="mx-auto flex max-w-2xl flex-col gap-3 p-4">
          {shown.ok && (
            <SectionMessage tone="success" title="Slack connected" onClose={() => hide('ok')}>
              Alerts now post to #ops-alerts.
            </SectionMessage>
          )}
          {shown.token && (
            <SectionMessage tone="warning" title="GitHub token expires in 5 days" onClose={() => hide('token')} actions={<Btn size="sm">Renew token</Btn>}>
              Pull request checks stop when it expires.
            </SectionMessage>
          )}
          {shown.hook && (
            <SectionMessage tone="error" title="Webhook is failing" onClose={() => hide('hook')} actions={<Btn size="sm">View delivery log</Btn>}>
              hooks.acme.dev returned 503 for the last 14 deliveries.
            </SectionMessage>
          )}
          <SectionMessage tone="info" title="Calendar sync runs every hour">
            Last run at 09:00, 26 events updated.
          </SectionMessage>
          {(!shown.ok || !shown.token || !shown.hook) && (
            <div>
              <Btn size="sm" variant="ghost" onClick={() => setShown({ ok: true, token: true, hook: true })}>
                Show closed alerts
              </Btn>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

function GhCallout({ kind, children }: { kind: 'Note' | 'Warning'; children: ReactNode }) {
  const icon: IconName = kind === 'Note' ? 'info' : 'alert'
  return (
    <div data-part="Alert container" className={cx('flex flex-col gap-1 border-s-4 py-1 ps-4', kind === 'Note' ? 'border-ink-3' : 'border-accent')}>
      <p data-part="Title" className={cx('flex items-center gap-2 text-sm font-semibold', kind === 'Note' ? 'text-ink' : 'text-ink')}>
        <span data-part="Status icon" className={cx('inline-flex', kind === 'Warning' && 'text-accent')}>
          <I name={icon} size={16} />
        </span>
        {kind}
      </p>
      <p data-part="Body text" className="text-sm text-ink-2">
        {children}
      </p>
    </div>
  )
}

const MD = `# northwind-cli

Command-line tools for the Northwind API.

> [!NOTE]
> Needs Node 20 or later.

## Install

    npm install -g @northwind/cli

> [!WARNING]
> \`nw reset\` deletes every local profile.`

/** Pattern as seen in GitHub: blockquote syntax renders as callouts with a coloured rule, icon and label. */
export function GithubMarkdownAlerts() {
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper p-3 @md:p-4">
      <Tabs defaultValue="preview" className="mx-auto flex h-full min-h-0 w-full max-w-3xl flex-col rounded-(--radius) border border-line bg-surface">
        <div className="flex shrink-0 items-center gap-2 border-b border-line px-3">
          <I name="file" className="text-ink-3" />
          {/* design-lint-ignore README.md is a file name, shown as code */}
          <span className="min-w-0 flex-1 truncate font-mono text-xs">README.md</span>
          <TabsList aria-label="View" className="border-b-0">
            <TabsTab value="preview" className="h-10 text-sm">
              Preview
            </TabsTab>
            <TabsTab value="code" className="h-10 text-sm">
              Code
            </TabsTab>
          </TabsList>
        </div>
        <TabsPanel value="preview" className="min-h-0 flex-1 overflow-auto px-5 pt-4 pb-5">
          <article className="flex flex-col gap-3 text-sm text-ink-2">
            <h1 className="border-b border-line pb-2 text-2xl font-semibold text-ink">northwind-cli</h1>
            <p>Command-line tools for the Northwind API.</p>
            <GhCallout kind="Note">Needs Node 20 or later.</GhCallout>
            <h2 className="border-b border-line pb-1 text-lg font-semibold text-ink">Install</h2>
            <pre className="rounded-(--radius-sm) bg-muted px-3 py-2 font-mono text-xs text-ink">npm install -g @northwind/cli</pre>
            <GhCallout kind="Warning">
              <code className="rounded-(--radius-sm) bg-muted px-1 font-mono text-xs">nw reset</code> deletes every local profile.
            </GhCallout>
          </article>
        </TabsPanel>
        <TabsPanel value="code" className="min-h-0 flex-1 overflow-auto px-5 pt-4 pb-5">
          <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap text-ink">{MD}</pre>
        </TabsPanel>
      </Tabs>
    </div>
  )
}

const NOTION_ICONS: [IconName, string][] = [
  ['flag', 'Flag'],
  ['pin', 'Pin'],
  ['info', 'Info'],
  ['alert', 'Warning'],
  ['sparkle', 'Sparkle'],
]
const NOTION_BG: Record<string, string> = {
  Grey: 'bg-muted border-transparent',
  Accent: 'bg-accent-soft border-transparent',
  Outline: 'bg-transparent border-line-strong',
}

/** Pattern as seen in Notion: a callout block with an author-picked icon and colour, dragged by its handle. */
export function NotionCallout() {
  const [icon, setIcon] = useState<IconName>('flag')
  const [bg, setBg] = useState('Grey')
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <TopBar title="Launch week" />
      <main className="min-h-0 flex-1 overflow-auto">
        <article className="mx-auto flex max-w-2xl flex-col gap-3 px-6 py-5 text-sm leading-relaxed text-ink-2 @md:px-10">
          <h1 className="text-3xl font-semibold text-ink">Launch week</h1>
          <div className="flex items-center gap-2 text-xs text-ink-3">
            <Badge tone="outline">Jan 12 – 16</Badge>
            <span>Owner: Tomás Ortega</span>
          </div>
          <div className="group relative">
            <span className="absolute -start-8 top-2 hidden opacity-0 @md:inline-flex group-focus-within:opacity-100 group-hover:opacity-100">
              <IconBtn label="Drag to move" icon="drag" size="sm" />
            </span>
            <div data-part="Alert container" className={cx('flex gap-3 rounded-(--radius) border px-4 py-3', NOTION_BG[bg])}>
              <Menu>
                <MenuTrigger
                  aria-label={`Callout icon and colour: ${NOTION_ICONS.find(([n]) => n === icon)?.[1]}, ${bg}`}
                  data-part="Status icon"
                  className="grid size-7 shrink-0 place-items-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink hover:bg-surface"
                >
                  <I name={icon} size={18} />
                </MenuTrigger>
                <MenuContent className="min-w-44">
                  <MenuRadioGroup value={icon} onValueChange={(v) => v && setIcon(v as IconName)}>
                    <MenuGroupLabel>Icon</MenuGroupLabel>
                    {NOTION_ICONS.map(([n, l]) => (
                      <MenuRadioItem key={n} value={n} closeOnSelect className="gap-2">
                        <I name={n} size={14} />
                        <span className="flex-1">{l}</span>
                        <MenuItemIndicator />
                      </MenuRadioItem>
                    ))}
                  </MenuRadioGroup>
                  <MenuSeparator />
                  <MenuRadioGroup value={bg} onValueChange={(v) => v && setBg(v as string)}>
                    <MenuGroupLabel>Background</MenuGroupLabel>
                    {Object.keys(NOTION_BG).map((k) => (
                      <MenuRadioItem key={k} value={k} closeOnSelect className="gap-2">
                        <span className="flex-1">{k}</span>
                        <MenuItemIndicator />
                      </MenuRadioItem>
                    ))}
                  </MenuRadioGroup>
                </MenuContent>
              </Menu>
              <div className="flex min-w-0 flex-col gap-1 pt-0.5">
                <h2 data-part="Title" className="font-semibold text-ink">
                  Ground rules for launch week
                </h2>
                <ul data-part="Body text" className="list-disc ps-5">
                  <li>No deploys after 15:00 on launch day</li>
                  <li>Support questions go to the launch channel first</li>
                  <li>Post blockers in the daily 09:30 stand-up</li>
                </ul>
              </div>
            </div>
          </div>
          <h2 className="pt-1 text-lg font-semibold text-ink">Schedule</h2>
          <p>Monday is the press embargo lift. The changelog, email and in-app announcement go live together at 14:00 CET.</p>
          <h2 className="pt-1 text-lg font-semibold text-ink">After launch</h2>
          <p>On Friday each team posts its numbers and the three questions customers asked most, so the next sprint starts from real feedback.</p>
        </article>
      </main>
    </div>
  )
}
