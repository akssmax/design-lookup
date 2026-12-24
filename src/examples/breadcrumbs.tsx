import { Fragment, useState } from 'react'
import type { ReactNode } from 'react'
import { Menu, MenuContent, MenuItem, MenuItemIndicator, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Ava, Badge, Btn, Card, I, IconBtn, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import { NavLink, OrgMark } from './_shell'

/* ── shared bits ──────────────────────────────────────────────────────── */

type Sep = 'chevron' | 'slash'

function Separator({ kind = 'chevron', className }: { kind?: Sep; className?: string }) {
  return (
    <li data-part="Separator" role="presentation" aria-hidden="true" className={cx('flex shrink-0 items-center text-ink-3', className)}>
      {kind === 'chevron' ? <I name="chevronRight" size={14} /> : <span className="px-0.5">/</span>}
    </li>
  )
}

const linkCls = 'truncate rounded-(--radius-sm) text-ink-2 underline-offset-4 hover:text-ink hover:underline'

function Crumb({ label, part, onGo, icon, className }: { label: string; part: string; onGo?: () => void; icon?: IconName; className?: string }) {
  return (
    <li className={cx('flex min-w-0 items-center', className)}>
      <a
        href="#"
        data-part={part}
        onClick={(e) => {
          prevent(e)
          onGo?.()
        }}
        className={cx(linkCls, 'flex items-center gap-1')}
      >
        {icon && <I name={icon} size={14} />}
        <span className={icon ? 'sr-only' : undefined}>{label}</span>
      </a>
    </li>
  )
}

function Current({ label }: { label: string }) {
  return (
    <li className="flex min-w-0 items-center">
      <span data-part="Current page" aria-current="page" className="truncate font-medium text-ink">
        {label}
      </span>
    </li>
  )
}

/** Trail state: a path of labels; going to a step trims the path to it. */
function useTrail(initial: string[]) {
  const [path, setPath] = useState(initial)
  return { path, go: (i: number) => setPath((p) => p.slice(0, i + 1)), reset: () => setPath(initial), set: setPath }
}

function PageHead({ trail, title, meta, actions }: { trail: ReactNode; title: string; meta?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 p-4">
      {trail}
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-xl font-semibold">{title}</h3>
          {meta && <div className="mt-1 text-sm text-ink-3">{meta}</div>}
        </div>
        {actions}
      </div>
    </div>
  )
}

function Reset({ onClick, shown }: { onClick: () => void; shown: boolean }) {
  if (!shown) return null
  return (
    <Btn size="sm" variant="ghost" icon="refresh" onClick={onClick}>
      Reset trail
    </Btn>
  )
}

/* ── Variations ───────────────────────────────────────────────────────── */

const HELP = ['Help centre', 'Billing', 'Invoices and receipts', 'Download an invoice as PDF']

/** Variation: Location trail. Every level from Home to the parent, in full. */
export function LocationTrail() {
  const t = useTrail(HELP)
  const current = t.path[t.path.length - 1]
  return (
    <Card className="w-full min-w-0 max-w-2xl">
      <PageHead
        trail={
          <nav aria-label="Breadcrumb">
            <ol className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">
              {t.path.slice(0, -1).map((l, i) => (
                <Fragment key={l}>
                  <Crumb label={l} part={i === 0 ? 'Root link' : 'Ancestor links'} onGo={() => t.go(i)} />
                  <Separator />
                </Fragment>
              ))}
              <Current label={current} />
            </ol>
          </nav>
        }
        title={current}
        meta={t.path.length === HELP.length ? 'Updated Dec 9, 2026 · 3 min read' : `${12 - t.path.length * 2} articles`}
        actions={<Reset shown={t.path.length < HELP.length} onClick={t.reset} />}
      />
    </Card>
  )
}

const DEEP = ['Northwind', 'Engineering', 'Platform', 'Services', 'Payments API', 'Runbooks', 'Failover to the secondary region']

function CollapsedCrumbs({ path, onGo, keep = 2, sep = 'chevron', small }: { path: string[]; onGo: (i: number) => void; keep?: number; sep?: Sep; small?: boolean }) {
  const last = path.length - 1
  const hidden = path.slice(1, Math.max(1, last - keep))
  const tail = path.slice(Math.max(1, last - keep), last)
  const offset = 1 + hidden.length
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cx('flex min-w-0 flex-nowrap items-center gap-1.5', small ? 'text-xs' : 'text-sm')}>
        <Crumb label={path[0]} part="Root link" onGo={() => onGo(0)} className="shrink-0" />
        {path.length > 1 && <Separator kind={sep} />}
        {hidden.length > 0 && (
          <>
            <li className="flex shrink-0 items-center">
              <Menu>
                <MenuTrigger data-part="Overflow menu" aria-label={`Show ${hidden.length} more levels`} className="grid size-6 min-h-0 min-w-0 place-items-center rounded-(--radius-sm) text-ink-2 hover:bg-muted data-open:bg-muted">
                  <I name="more" size={16} />
                </MenuTrigger>
                <MenuContent align="start" className="min-w-48">
                  {hidden.map((l, i) => (
                    <MenuItem key={l} data-part="Dropdown item" onSelect={() => onGo(1 + i)} className="flex items-center gap-2" style={{ paddingInlineStart: `${8 + i * 10}px` }}>
                      <I name="folder" size={14} className="text-ink-3" />
                      {l}
                    </MenuItem>
                  ))}
                </MenuContent>
              </Menu>
            </li>
            <Separator kind={sep} />
          </>
        )}
        {tail.map((l, i) => (
          <Fragment key={l}>
            <Crumb label={l} part="Ancestor links" onGo={() => onGo(offset + i)} className={cx('min-w-0', i < tail.length - 1 && 'hidden @md:flex')} />
            <Separator kind={sep} className={i < tail.length - 1 ? 'hidden @md:flex' : undefined} />
          </Fragment>
        ))}
        {path.length > 1 && <Current label={path[last]} />}
      </ol>
    </nav>
  )
}

/** Variation: Collapsed trail. Middle steps fold into an overflow menu so the trail stays on one line. */
export function CollapsedTrail() {
  const t = useTrail(DEEP)
  const current = t.path[t.path.length - 1]
  return (
    <Card className="w-full min-w-0 max-w-2xl">
      <PageHead
        trail={<CollapsedCrumbs path={t.path} onGo={t.go} />}
        title={current}
        meta={
          <span className="flex items-center gap-2">
            <Ava name="Lena Novak" size="xs" /> Lena Novak · edited Dec 15
          </span>
        }
        actions={<Reset shown={t.path.length < DEEP.length} onClick={t.reset} />}
      />
    </Card>
  )
}

const SIBLINGS: Record<string, string[]> = {
  org: ['Acme', 'Acme Labs', 'Northwind'],
  project: ['Mobile app', 'Web dashboard', 'Public API', 'Data pipeline'],
  section: ['Environments', 'Deployments', 'Domains', 'Secrets'],
  page: ['Production', 'Staging', 'Preview'],
}

function StepMenu({ value, options, onChange, part = 'Ancestor links', current, label }: { value: string; options: string[]; onChange: (v: string) => void; part?: string; current?: boolean; label: string }) {
  return (
    <Menu>
      <MenuTrigger
        data-part={part}
        aria-label={`${label}: ${value}. Switch ${label.toLowerCase()}`}
        aria-current={current ? 'page' : undefined}
        className={cx('flex h-7 min-w-0 items-center gap-1 rounded-(--radius-sm) px-1.5 hover:bg-muted data-open:bg-muted', current ? 'font-medium text-ink' : 'text-ink-2 hover:text-ink')}
      >
        <span className="truncate">{value}</span>
        <I name="chevronsUpDown" size={12} className="text-ink-3" />
      </MenuTrigger>
      <MenuContent align="start" className="min-w-48">
        <MenuRadioGroup value={value} onValueChange={onChange}>
          {options.map((o) => (
            <MenuRadioItem key={o} value={o} data-part="Dropdown item" className="flex items-center gap-2">
              <span className="flex-1">{o}</span>
              <MenuItemIndicator>
                <I name="check" size={14} />
              </MenuItemIndicator>
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}

/** Variation: Trail with dropdowns. Each step opens a menu of its sibling records. */
export function TrailWithDropdowns() {
  const [org, setOrg] = useState('Acme')
  const [project, setProject] = useState('Mobile app')
  const [section, setSection] = useState('Environments')
  const [env, setEnv] = useState('Production')
  return (
    <Card className="w-full min-w-0 max-w-2xl">
      <PageHead
        trail={
          <nav aria-label="Breadcrumb">
            <ol className="flex min-w-0 flex-wrap items-center gap-0.5 text-sm">
              <li className="flex items-center">
                <a href="#" onClick={prevent} data-part="Root link" className={cx(linkCls, 'flex items-center gap-1.5 px-1')}>
                  <OrgMark name={org} size="sm" />
                  <span className="sr-only">{org} home</span>
                </a>
                <StepMenu label="Organisation" value={org} options={SIBLINGS.org} onChange={setOrg} />
              </li>
              <Separator kind="slash" />
              <li className="flex min-w-0 items-center">
                <StepMenu label="Project" value={project} options={SIBLINGS.project} onChange={setProject} />
              </li>
              <Separator kind="slash" />
              <li className="hidden min-w-0 items-center @sm:flex">
                <StepMenu label="Section" value={section} options={SIBLINGS.section} onChange={setSection} />
              </li>
              <Separator kind="slash" className="hidden @sm:flex" />
              <li className="flex min-w-0 items-center">
                <StepMenu label="Environment" value={env} options={SIBLINGS.page} onChange={setEnv} part="Current page" current />
              </li>
            </ol>
          </nav>
        }
        title={`${env} environment`}
        meta={
          <span className="flex flex-wrap items-center gap-2">
            <Badge tone={env === 'Production' ? 'strong' : 'neutral'} icon={env === 'Production' ? 'checkCircle' : 'circleHalf'}>
              {env === 'Production' ? 'Healthy' : 'Deploying'}
            </Badge>
            {project} · {org} · last deploy Dec 16, 14:02
          </span>
        }
        actions={<Btn size="sm">Redeploy</Btn>}
      />
    </Card>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** Pattern as seen in GOV.UK: Home to the parent section, above main so the skip link bypasses it. */
export function GovukBreadcrumbs() {
  const t = useTrail(['Home', 'Money and tax', 'Self-employment'])
  const titles: Record<number, string> = { 3: 'Register as self-employed', 2: 'Money and tax', 1: 'Home' }
  const title = titles[t.path.length]
  const crumbs = t.path.length === 3 ? t.path : t.path.slice(0, -1)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <a href="#govuk-main" onClick={prevent} className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-10 focus:bg-accent focus:p-2 focus:text-sm focus:text-(--accent-ink)">
        Skip to main content
      </a>
      <header className="flex h-12 shrink-0 items-center gap-3 border-b-4 border-accent bg-ink px-4 text-paper @md:px-8">
        <span className="text-base font-bold">Northwind Gov</span>
        <span className="text-sm">Business services</span>
      </header>
      <div className="min-h-0 flex-1 overflow-auto px-4 @md:px-8">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="py-3">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
              {crumbs.map((l, i) => (
                <Fragment key={l}>
                  {i > 0 && <Separator />}
                  <li className="flex items-center">
                    <a
                      href="#"
                      data-part={i === 0 ? 'Root link' : 'Ancestor links'}
                      onClick={(e) => {
                        prevent(e)
                        t.go(i)
                      }}
                      className="text-ink underline underline-offset-4 hover:decoration-2"
                    >
                      {l}
                    </a>
                  </li>
                </Fragment>
              ))}
            </ol>
          </nav>
        )}
        <main id="govuk-main" className="grid gap-6 pb-6 @xl:grid-cols-3">
          <div className="@xl:col-span-2">
            <h3 className="mb-3 text-3xl font-bold leading-tight">{title}</h3>
            {t.path.length < 3 && (
              <p className="mb-3">
                <Reset shown onClick={t.reset} />
              </p>
            )}
            <p className="mb-3 text-base text-ink-2">You must tell us you are self-employed by 5 October after the end of the tax year in which you started working for yourself.</p>
            <p className="mb-4 text-base text-ink-2">You will need your National Insurance number and the date your business started.</p>
            <Btn variant="solid" className="h-10! rounded-none! px-4 text-base!">
              Start now <I name="arrowRight" size={16} />
            </Btn>
          </div>
          <aside aria-label="Related" className="border-t-4 border-accent pt-3 text-sm">
            <h4 className="mb-2 font-bold">Related content</h4>
            <ul className="flex flex-col gap-2">
              {['Expenses if you are self-employed', 'Set up as a sole trader', 'Pay your tax bill'].map((r) => (
                <li key={r}>
                  <a href="#" onClick={prevent} className="text-ink underline underline-offset-4">
                    {r}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </main>
      </div>
    </div>
  )
}

/** Pattern as seen in Carbon: small breadcrumbs in a page header keep the first and last two links; the rest overflow. */
export function CarbonBreadcrumbOverflow() {
  const t = useTrail(['Resources', 'Northwind account', 'eu-de', 'Kubernetes', 'payments-prod', 'Worker pools', 'default'])
  return (
    <Card className="w-full min-w-0 max-w-2xl overflow-hidden">
      <div className="flex flex-col gap-1 border-b border-line bg-paper px-4 pt-3">
        <CollapsedCrumbs path={t.path} onGo={t.go} keep={2} sep="slash" small />
        <div className="flex items-center gap-2">
          <h3 className="min-w-0 flex-1 truncate text-xl font-normal">{t.path[t.path.length - 1]}</h3>
          <Reset shown={t.path.length < 7} onClick={t.reset} />
          <Btn size="sm" variant="primary">
            Add nodes
          </Btn>
        </div>
        <Tabs defaultValue="overview">
          <TabsList className="border-0">
            {['Overview', 'Nodes', 'Events'].map((x) => (
              <TabsTab key={x} value={x.toLowerCase()} className="h-9 px-3 text-sm">
                {x}
              </TabsTab>
            ))}
          </TabsList>
        </Tabs>
      </div>
      <dl className="grid grid-cols-3 gap-4 p-4 text-sm">
        {[['Nodes', '6 of 6 ready'], ['Flavor', '4 vCPU · 16 GB'], ['Zones', 'eu-de-1, eu-de-2']].map(([k, v]) => (
          <div key={k}>
            <dt className="text-xs text-ink-3">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}

/** Pattern as seen in Ant Design: some steps carry a sibling menu marked with a chevron; the current page stays plain text. */
export function AntBreadcrumbMenu() {
  const [cluster, setCluster] = useState('eu-west-2')
  const [app, setApp] = useState('Order service')
  return (
    <Card className="w-full min-w-0 max-w-2xl">
      <div className="flex flex-col gap-3 p-4">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm">
            <Crumb label="Home" icon="home" part="Root link" />
            <Separator kind="slash" />
            <Crumb label="Console" part="Ancestor links" />
            <Separator kind="slash" />
            <li className="flex items-center">
              <AntStep value={cluster} options={['eu-west-1', 'eu-west-2', 'us-east-1', 'ap-south-1']} onChange={setCluster} label="Cluster" />
            </li>
            <Separator kind="slash" />
            <li className="flex items-center">
              <AntStep value={app} options={['Order service', 'Payment gateway', 'Search indexer']} onChange={setApp} label="Application" />
            </li>
            <Separator kind="slash" />
            <Current label="Settings" />
          </ol>
        </nav>
        <div className="flex items-center gap-2">
          <h3 className="min-w-0 flex-1 truncate text-lg font-semibold">{app} settings</h3>
          <Badge tone="outline">{cluster}</Badge>
        </div>
        <p className="text-sm text-ink-2">Replicas, environment variables and health checks for this application.</p>
      </div>
    </Card>
  )
}

function AntStep({ value, options, onChange, label }: { value: string; options: string[]; onChange: (v: string) => void; label: string }) {
  return (
    <Menu>
      <MenuTrigger data-part="Ancestor links" aria-label={`${label}: ${value}. Show other ${label.toLowerCase()}s`} className="flex w-max min-w-0 items-center gap-1 rounded-(--radius-sm) px-1 text-ink-2 hover:bg-muted hover:text-ink data-open:text-ink">
        {value}
        <I name="chevronDown" size={12} />
      </MenuTrigger>
      <MenuContent align="start" className="min-w-40">
        {options.map((o) => (
          <MenuItem key={o} data-part="Dropdown item" onSelect={() => onChange(o)} className="flex items-center gap-2">
            <span className="flex-1">{o}</span>
            {o === value && <I name="check" size={14} />}
          </MenuItem>
        ))}
      </MenuContent>
    </Menu>
  )
}

/** Pattern as seen in shadcn/ui: the inset header pairs the sidebar trigger with a breadcrumb; parents hide on small screens. */
export function ShadcnBreadcrumbHeader() {
  const [open, setOpen] = useState(true)
  const [page, setPage] = useState<[string, string]>(['Building your application', 'Data fetching'])
  const groups: [string, string[]][] = [
    ['Getting started', ['Installation', 'Project structure']],
    ['Building your application', ['Routing', 'Data fetching', 'Rendering', 'Caching']],
    ['API reference', ['Components', 'File conventions']],
  ]
  return (
    <div className="flex h-full min-h-0 bg-paper">
      {open && (
        <nav aria-label="Docs" className="hidden w-56 shrink-0 flex-col gap-px overflow-y-auto p-2 @md:flex">
          <div className="flex h-10 items-center gap-2 px-2">
            <OrgMark name="Docs" />
            <span className="text-sm font-semibold">Documentation</span>
          </div>
          {groups.map(([g, items]) => (
            <div key={g} className="flex flex-col gap-px">
              <p className="px-2 pt-2 text-xs font-medium text-ink-3">{g}</p>
              {items.map((l) => (
                <NavLink key={l} label={l} active={page[1] === l} onSelect={() => setPage([g, l])} />
              ))}
            </div>
          ))}
        </nav>
      )}
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden bg-surface @md:my-2 @md:me-2 @md:rounded-(--radius) @md:border @md:border-line">
        <header className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-3">
          <IconBtn size="sm" label="Toggle sidebar" icon="sidebar" aria-expanded={open} onClick={() => setOpen(!open)} />
          <span aria-hidden="true" className="h-4 w-px bg-line-strong" />
          <nav aria-label="Breadcrumb" className="min-w-0">
            <ol className="flex min-w-0 items-center gap-1.5 text-sm">
              <li className="hidden min-w-0 items-center @md:flex">
                <a href="#" onClick={prevent} data-part="Ancestor links" className={linkCls}>
                  {page[0]}
                </a>
              </li>
              <Separator className="hidden @md:flex" />
              <Current label={page[1]} />
            </ol>
          </nav>
        </header>
        <div className="min-h-0 flex-1 overflow-auto p-4">
          <div className="mb-4 grid grid-cols-3 gap-3">
            {[
              ['Server', 'Load data before the page is sent.'],
              ['Client', 'Refresh data after the page loads.'],
              ['Streaming', 'Send slow parts as they are ready.'],
            ].map(([x, about]) => (
              <div key={x} className="flex flex-col gap-1 rounded-(--radius) border border-line p-3">
                <span className="text-sm font-semibold text-ink">{x}</span>
                <span className="text-xs text-ink-2">{about}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-ink-2">Fetch on the server where you can, and cache the result close to the component that reads it.</p>
        </div>
      </main>
    </div>
  )
}
