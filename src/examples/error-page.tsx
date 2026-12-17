import { useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from '@ui-sdk/react/input'
import { Ava, Btn, Card, I, IconBtn, Spark, cx, prevent } from './_kit'
import type { IconName } from './_kit'
import { OrgMark } from './_shell'

/* ── shared bits ──────────────────────────────────────────────────────── */

/** Top bar of the product, kept on every error page so people are never stranded. */
function SiteChrome({ children, current = 'Projects', part = 'Site chrome' }: { children: ReactNode; current?: string; part?: string }) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header data-part={part} className="flex h-11 shrink-0 items-center gap-2 border-b border-line px-3">
        <OrgMark name="Northwind" />
        <span className="text-sm font-semibold">Northwind</span>
        <nav aria-label="Main" className="ms-3 hidden gap-1 text-sm @md:flex">
          {['Home', 'Projects', 'Reports', 'Billing'].map((l) => (
            <a
              key={l}
              href="#"
              onClick={prevent}
              aria-current={l === current ? 'page' : undefined}
              data-active={l === current ? '' : undefined}
              className="rounded-(--radius-sm) px-2 py-1 text-ink-2 no-underline hover:bg-muted data-active:bg-muted data-active:font-semibold data-active:text-ink"
            >
              {l}
            </a>
          ))}
        </nav>
        <span className="flex-1" />
        <IconBtn icon="search" label="Search" />
        <Ava name="Priya Raman" size="sm" />
      </header>
      <div className="min-h-0 flex-1 overflow-auto">{children}</div>
    </div>
  )
}

function ErrorBody({ code, icon, title, children }: { code?: string; icon: IconName; title: ReactNode; children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-start px-6 py-8 @md:py-10">
      <div className="flex items-center gap-2 text-xs font-medium text-ink-3">
        <span aria-hidden="true" className="grid size-8 place-items-center rounded-(--radius-sm) border border-line bg-muted text-ink-2">
          <I name={icon} size={16} />
        </span>
        {code && <span className="tabular-nums">{code}</span>}
      </div>
      <h2 data-part="Error headline" className="mt-3 text-2xl font-semibold text-ink">
        {title}
      </h2>
      {children}
    </div>
  )
}

const Explain = ({ children }: { children: ReactNode }) => (
  <div data-part="Explanation" className="mt-2 flex flex-col gap-1.5 text-sm text-ink-2">
    {children}
  </div>
)

const Support = ({ children }: { children: ReactNode }) => (
  <p data-part="Support contact" className="mt-6 border-t border-line pt-3 text-xs text-ink-3">
    {children}
  </p>
)

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Not found. Say what happened, show the address, offer search and a way home. */
export function NotFound() {
  return (
    <SiteChrome>
      <ErrorBody code="Error 404" icon="map" title="We can’t find that page">
        <Explain>
          <p>
            Nothing lives at {/* design-lint-ignore the address is code */}
            <span className="rounded-(--radius-sm) bg-muted px-1.5 font-mono text-xs text-ink">/projects/q4-launch-pln</span>. The link may be
            mistyped, or the page was moved or deleted.
          </p>
        </Explain>
        <div data-part="Recovery actions" className="mt-4 flex w-full flex-col gap-3">
          <div className="flex w-full flex-wrap gap-2">
            <div className="relative min-w-0 flex-1">
              <I name="search" size={14} className="pointer-events-none absolute start-2.5 top-1/2 -translate-y-1/2 text-ink-3" />
              <Input aria-label="Search Northwind" defaultValue="q4 launch" className="ps-8 text-sm" />
            </div>
            <Btn variant="primary" icon="home">
              Go to Home
            </Btn>
          </div>
          <div className="text-sm">
            <span className="text-xs text-ink-3">Did you mean</span>
            <ul className="mt-1 flex flex-col gap-1">
              {['Q4 launch plan', 'Q4 launch retro'].map((p) => (
                <li key={p}>
                  <a href="#" onClick={prevent} className="inline-flex items-center gap-1.5 text-ink">
                    <I name="layers" size={14} className="text-ink-3" /> {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Support>
          Followed a link here? Tell us at <a href="#" onClick={prevent} className="text-ink-2">support@northwind.io</a> so we can fix it.
        </Support>
      </ErrorBody>
    </SiteChrome>
  )
}

/** Variation: Service problem. Our fault, not theirs: reassure, offer a retry, give an error ID. */
export function ServiceProblem() {
  const [state, setState] = useState<'error' | 'retrying' | 'ok'>('error')
  const [copied, setCopied] = useState(false)
  const retry = () => {
    setState('retrying')
    setTimeout(() => setState('ok'), 1400)
  }
  if (state === 'ok')
    return (
      <SiteChrome>
        <ErrorBody icon="checkCircle" title="Back up and running">
          <Explain>
            <p>The project loaded. Thanks for waiting.</p>
          </Explain>
          <div className="mt-4">
            <Btn icon="refresh" onClick={() => setState('error')}>
              Replay the error
            </Btn>
          </div>
        </ErrorBody>
      </SiteChrome>
    )
  return (
    <SiteChrome>
      <ErrorBody code="Error 503" icon="alert" title="Something went wrong on our side">
        <Explain>
          <p>We couldn’t load this project. It isn’t anything you did, and your changes up to 10:42 AM are saved.</p>
          <p>Our team has been alerted. Most problems like this clear within a few minutes.</p>
        </Explain>
        <div data-part="Recovery actions" className="mt-4 flex flex-wrap items-center gap-2">
          <Btn variant="primary" icon="refresh" onClick={retry} disabled={state === 'retrying'} aria-live="polite">
            {state === 'retrying' ? 'Trying again…' : 'Try again'}
          </Btn>
          <Btn variant="ghost" icon="globe">
            Check system status
          </Btn>
        </div>
        <Support>
          <span className="inline-flex flex-wrap items-center gap-1.5">
            If it keeps happening, contact support and quote
            {/* design-lint-ignore the error ID is a code to quote */}
            <span className="rounded-(--radius-sm) bg-muted px-1.5 font-mono text-ink-2">7f3a-21c9-e04b</span>
            <Btn
              size="sm"
              variant="ghost"
              icon={copied ? 'check' : 'copy'}
              onClick={() => {
                navigator.clipboard?.writeText('7f3a-21c9-e04b').catch(() => {})
                setCopied(true)
              }}
            >
              {copied ? 'Copied' : 'Copy ID'}
            </Btn>
          </span>
        </Support>
      </ErrorBody>
    </SiteChrome>
  )
}

function AskButton({ label, done }: { label: string; done: string }) {
  const [sent, setSent] = useState(false)
  return sent ? (
    <p role="status" className="flex items-center gap-2 text-sm text-ink">
      <I name="checkCircle" size={16} /> {done}
    </p>
  ) : (
    <Btn variant="primary" icon="send" onClick={() => setSent(true)}>
      {label}
    </Btn>
  )
}

/** Variation: No permission. The page exists; explain the role needed and who can grant it. */
export function NoPermission() {
  return (
    <SiteChrome current="Billing">
      <ErrorBody code="Error 403" icon="lock" title="Billing is for workspace admins">
        <Explain>
          <p>
            You’re signed in as <span className="font-medium text-ink">priya@northwind.io</span> with the Member role. Invoices and payment methods are
            visible to admins only.
          </p>
        </Explain>
        <div data-part="Recovery actions" className="mt-4 flex flex-wrap items-center gap-2">
          <AskButton label="Ask an admin for access" done="Request sent to 2 admins." />
          <Btn variant="ghost" icon="arrowLeft">
            Back to Home
          </Btn>
        </div>
        <div data-part="Support contact" className="mt-6 w-full border-t border-line pt-3">
          <p className="text-xs text-ink-3">Admins in this workspace</p>
          <ul className="mt-2 flex flex-col gap-2">
            {['Jonas Weber', 'Tomás Ortega'].map((n) => (
              <li key={n} className="flex items-center gap-2 text-sm">
                <Ava name={n} size="xs" /> {n}
              </li>
            ))}
          </ul>
        </div>
      </ErrorBody>
    </SiteChrome>
  )
}

const STATS: [string, string, string][] = [
  ['Active projects', '24', '+3 this week'],
  ['Open issues', '138', '−12 this week'],
  ['Cycle time', '3.4 d', '−0.6 d'],
]

/** One dashboard panel whose data source can fail and be retried on its own. */
function FailingPanel({ title, children }: { title: string; children: ReactNode }) {
  const [state, setState] = useState<'error' | 'loading' | 'ok'>('error')
  return (
    <Card className="flex min-h-40 flex-col p-3">
      <div className="flex items-center gap-2">
        <h3 className="min-w-0 flex-1 truncate text-sm font-semibold">{title}</h3>
        {state === 'ok' && <IconBtn size="sm" icon="refresh" label="Show the failure again" onClick={() => setState('error')} />}
      </div>
      {state === 'ok' ? (
        children
      ) : (
        <div className="mt-2 flex flex-1 flex-col items-start justify-center gap-1 rounded-(--radius-sm) border border-dashed border-line-strong bg-paper p-3" aria-busy={state === 'loading'}>
          <p data-part="Error headline" className="flex items-center gap-1.5 text-sm font-semibold">
            <I name="alert" size={14} /> Couldn’t load {title.toLowerCase()}
          </p>
          <p data-part="Explanation" className="text-xs text-ink-2">
            The reporting service didn’t answer. Everything else on this page is current.
          </p>
          <Btn
            size="sm"
            className="mt-1"
            icon="refresh"
            data-part="Recovery actions"
            disabled={state === 'loading'}
            onClick={() => {
              setState('loading')
              setTimeout(() => setState('ok'), 1200)
            }}
          >
            {state === 'loading' ? 'Retrying…' : 'Retry'}
          </Btn>
        </div>
      )}
    </Card>
  )
}

/** Variation: Partial failure. Only the broken panel is replaced; the rest of the page works. */
export function PartialFailure() {
  return (
    <SiteChrome current="Reports">
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center gap-2">
          <h2 className="min-w-0 flex-1 truncate text-base font-semibold">Engineering overview</h2>
          <span className="text-xs text-ink-3">Updated 2 min ago</span>
        </div>
        <div className="grid grid-cols-1 gap-3 @sm:grid-cols-3">
          {STATS.map(([k, v, d]) => (
            <Card key={k} className="p-3">
              <p className="text-xs text-ink-3">{k}</p>
              <p className="mt-1 text-xl font-semibold tabular-nums">{v}</p>
              <p className="text-xs text-ink-2">{d}</p>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-3 @md:grid-cols-2">
          <FailingPanel title="Throughput trend">
            <div className="mt-2 flex flex-1 flex-col justify-end text-ink">
              <Spark data={[12, 18, 15, 22, 19, 26, 24, 31, 28, 34]} kind="area" className="h-24" label="Issues closed per week, rising from 12 to 34" />
              <p className="mt-1 text-xs text-ink-3">Issues closed per week, last 10 weeks</p>
            </div>
          </FailingPanel>
          <Card className="p-3">
            <h3 className="text-sm font-semibold">Due this week</h3>
            <ul className="mt-2 divide-y divide-line text-sm">
              {[
                ['NW-482', 'Checkout fails with coupon and gift card', 'Dec 19'],
                ['NW-476', 'Onboarding skips invite step', 'Dec 18'],
                ['NW-458', 'SSO login loops on expired sessions', 'Dec 18'],
              ].map(([k, t, d]) => (
                <li key={k} className="flex h-9 items-center gap-2">
                  <span className="text-xs tabular-nums text-ink-3">{k}</span>
                  <span className="min-w-0 flex-1 truncate">{t}</span>
                  <span className="text-xs text-ink-3">{d}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </SiteChrome>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** A plain public-service page: slim header bar, one text column, no buttons or codes. */
function GovPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header data-part="Site chrome" className="shrink-0 bg-ink text-paper">
        <div className="flex h-11 items-center gap-3 px-6 text-sm">
          <span className="font-semibold">City of Northwind</span>
          <span className="truncate opacity-80">Apply for a parking permit</span>
        </div>
        <div className="h-1 bg-accent" />
      </header>
      <div className="min-h-0 flex-1 overflow-auto">
        <div className="max-w-xl px-6 py-6">
          <h2 data-part="Error headline" className="text-3xl font-semibold">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </div>
  )
}

/** Pattern as seen in GOV.UK: a fixed "Page not found" heading, address checks and contact details. */
export function GovukPageNotFound() {
  return (
    <GovPage title="Page not found">
      <div data-part="Explanation" className="mt-4 flex flex-col gap-3 text-base text-ink">
        <p>Check the web address is spelled correctly.</p>
        <p>If you copied the address, make sure you copied all of it.</p>
      </div>
      <p data-part="Support contact" className="mt-4 text-base text-ink">
        If the address is right, or you followed a link from another page,{' '}
        <a href="#" onClick={prevent}>
          contact the parking permits team
        </a>{' '}
        and tell us where you came from.
      </p>
    </GovPage>
  )
}

/** Pattern as seen in GOV.UK: one page for every unexpected error, saying what happened to answers. */
export function GovukProblemWithService() {
  return (
    <GovPage title="There is a problem with this service">
      <div data-part="Explanation" className="mt-4 flex flex-col gap-3 text-base text-ink">
        <p>Try again later.</p>
        <p>We saved the answers you gave. They will be kept for 30 days.</p>
      </div>
      <div data-part="Support contact" className="mt-4 flex flex-col gap-1 text-base text-ink">
        <p>
          <a href="#" onClick={prevent}>
            Return to your application
          </a>{' '}
          when the service is working again, or call us:
        </p>
        <p className="mt-2 font-semibold">Parking permits helpline</p>
        <p>Telephone: 0300 555 0142</p>
        <p className="text-sm text-ink-2">Monday to Friday, 9am to 5pm</p>
      </div>
    </GovPage>
  )
}

/** Pattern as seen in Notion: a quiet page that shows which account you're in and sends a request to the owners. */
export function NotionRequestAccess() {
  const [sent, setSent] = useState(false)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header data-part="Site chrome" className="flex h-11 shrink-0 items-center gap-2 px-3 text-sm text-ink-2">
        <IconBtn size="sm" icon="sidebar" label="Open sidebar" />
        <I name="lock" size={14} className="text-ink-3" />
        <span className="truncate">Restricted page</span>
        <span className="flex-1" />
        <IconBtn size="sm" icon="more" label="More" />
      </header>
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-auto px-6 pb-6 text-center">
        <I name="lock" size={32} className="text-ink-3" />
        <h2 data-part="Error headline" className="mt-3 text-xl font-semibold">
          No access to this page
        </h2>
        <p data-part="Explanation" className="mt-1.5 max-w-sm text-sm text-ink-2">
          {sent ? 'Your request was sent. People who can share this page will see it in their inbox.' : 'Ask for access and the people who can share this page will be notified.'}
        </p>
        <div data-part="Recovery actions" className="mt-5 flex w-full max-w-xs flex-col gap-2">
          <div className="flex items-center gap-2 rounded-(--radius-sm) border border-line px-3 py-2 text-start">
            <Ava name="Maya Chen" size="sm" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">Maya Chen</span>
              <span className="block truncate text-xs text-ink-3">maya.chen@gmail.example</span>
            </span>
          </div>
          <Btn variant="primary" disabled={sent} icon={sent ? 'check' : undefined} onClick={() => setSent(true)} className="w-full">
            {sent ? 'Request sent' : 'Request access'}
          </Btn>
          <Btn variant="ghost" className="w-full">
            Switch to maya@northwind.io
          </Btn>
        </div>
      </div>
    </div>
  )
}

/** Pattern as seen in Primer: a warning banner above the global nav, and only the failing panel replaced. */
export function PrimerDegradedExperience() {
  const [banner, setBanner] = useState(true)
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      {banner && (
        <div role="status" className="flex shrink-0 items-start gap-2 border-b border-line bg-accent-soft px-3 py-2 text-sm text-ink">
          <I name="alert" size={16} className="mt-0.5" />
          <p className="min-w-0 flex-1">
            <span data-part="Error headline" className="font-semibold">
              Some features are slow or unavailable.
            </span>{' '}
            <span data-part="Explanation">Workflow runs may not load. Code, issues and pull requests work as usual.</span>{' '}
            <a href="#" onClick={prevent} className="whitespace-nowrap">
              Status page
            </a>
          </p>
          <IconBtn size="sm" icon="x" label="Dismiss" className="-my-1" onClick={() => setBanner(false)} />
        </div>
      )}
      <header data-part="Site chrome" className="flex h-11 shrink-0 items-center gap-2 border-b border-line bg-paper px-3 text-sm">
        <OrgMark name="Northwind" />
        <span className="truncate font-semibold">northwind / web</span>
        <span className="flex-1" />
        <IconBtn icon="bell" label="Notifications" />
        <Ava name="Lena Novak" size="sm" />
      </header>
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 overflow-auto p-3 @lg:grid-cols-3">
        <Card className="@lg:col-span-2">
          <div className="flex h-9 items-center gap-2 border-b border-line px-3 text-xs text-ink-2">
            <Ava name="Priya Raman" size="xs" /> <span className="truncate">Fix coupon rounding in checkout</span>
            {/* design-lint-ignore commit hash is code */}
            <span className="ms-auto font-mono text-ink-3">a41c9e2</span>
          </div>
          <ul className="divide-y divide-line text-sm">
            {[
              ['folder', 'src', 'Move cart helpers'],
              ['folder', 'tests', 'Add coupon edge cases'],
              ['file', 'package.json', 'Bump router to 1.9'],
              ['file', 'README.md', 'Document env vars'],
              ['file', 'vite.config.ts', 'Split vendor chunk'],
            ].map(([icon, name, msg]) => (
              <li key={name} className="flex h-8 items-center gap-2 px-3">
                <I name={icon as IconName} size={14} className="text-ink-3" />
                <span className="w-28 truncate">{name}</span>
                <span className="min-w-0 flex-1 truncate text-xs text-ink-3">{msg}</span>
              </li>
            ))}
          </ul>
        </Card>
        <RunsPanel />
      </div>
    </div>
  )
}

function RunsPanel() {
  const [state, setState] = useState<'error' | 'loading' | 'ok'>('error')
  return (
    <Card className="p-3">
      <h3 className="text-sm font-semibold">Recent workflow runs</h3>
      {state === 'ok' ? (
        <ul className="mt-2 flex flex-col gap-1.5 text-sm">
          {[
            ['checkCircle', 'CI · main', '2m'],
            ['checkCircle', 'Deploy preview', '9m'],
            ['xCircle', 'Lint · PR 482', '31m'],
          ].map(([icon, name, t]) => (
            <li key={name} className="flex items-center gap-2">
              <I name={icon as IconName} size={14} />
              <span className="min-w-0 flex-1 truncate">{name}</span>
              <span className="text-xs text-ink-3">{t}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className={cx('mt-2 flex flex-col items-start gap-1.5 text-sm text-ink-2')}>
          <p className="flex items-center gap-1.5">
            <I name="alert" size={14} /> Runs couldn’t be loaded right now.
          </p>
          <Btn
            size="sm"
            icon="refresh"
            data-part="Recovery actions"
            disabled={state === 'loading'}
            onClick={() => {
              setState('loading')
              setTimeout(() => setState('ok'), 1200)
            }}
          >
            {state === 'loading' ? 'Retrying…' : 'Retry'}
          </Btn>
        </div>
      )}
    </Card>
  )
}
