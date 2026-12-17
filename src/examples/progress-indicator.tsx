import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@ui-sdk/react/progress'
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@ui-sdk/react/meter'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Input } from '@ui-sdk/react/input'
import { Badge, Btn, Card, I, IconBtn, cx } from './_kit'
import type { IconName } from './_kit'

/* ── shared bits ──────────────────────────────────────────────────────── */

/** Runs `fn` every `ms` while `on` is true. */
function useTick(on: boolean, fn: () => void, ms: number) {
  const f = useRef(fn)
  f.current = fn
  useEffect(() => {
    if (!on) return
    const t = setInterval(() => f.current(), ms)
    return () => clearInterval(t)
  }, [on, ms])
}

const SLIDE = '@keyframes pi-slide{from{translate:-100%}to{translate:300%}}'

/** Track + indicator. `null` is indeterminate: a short bar slides across. */
function Track({ className, tone = 'ink', part = true }: { className?: string; tone?: 'ink' | 'accent'; part?: boolean }) {
  return (
    <ProgressTrack data-part={part ? 'Track' : undefined} className={cx('col-span-full h-1.5 rounded-full bg-muted', className)}>
      <ProgressIndicator
        data-part={part ? 'Indicator' : undefined}
        className={cx(
          // design-lint-ignore ui-sdk sets the bar width, so width is what animates
          'rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none',
          tone === 'accent' ? 'bg-accent' : 'bg-ink',
          // design-lint-ignore keyframes are defined in this file (SLIDE)
          'data-indeterminate:start-0 data-indeterminate:end-auto data-indeterminate:w-1/3 data-indeterminate:bg-none data-indeterminate:animate-[pi-slide_1.4s_ease-in-out_infinite] motion-reduce:data-indeterminate:animate-none',
        )}
      />
    </ProgressTrack>
  )
}

function Spinner({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cx('shrink-0 animate-spin motion-reduce:animate-none', className)}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeOpacity={0.2} strokeWidth={2.5} />
      <path d="M20.5 12A8.5 8.5 0 0 0 12 3.5" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  )
}

const fmt = (n: number) => n.toLocaleString('en-US')

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Determinate bar. A CSV import that fills to a known total, with Cancel. */
export function DeterminateBar() {
  const total = 3200
  const [rows, setRows] = useState(640)
  const [state, setState] = useState<'running' | 'canceled'>('running')
  const done = rows >= total
  useTick(state === 'running' && !done, () => setRows((r) => Math.min(total, r + 160)), 400)
  const restart = () => {
    setRows(0)
    setState('running')
  }
  return (
    <Card className="w-full max-w-md p-4">
      <div className="mb-3 flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-(--radius-sm) bg-muted text-ink-2">
          <I name={done ? 'checkCircle' : state === 'canceled' ? 'xCircle' : 'table'} size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold">northwind-crm-export.csv</div>
          <div className="text-xs text-ink-3">3,200 contacts · 1.4 MB</div>
        </div>
        {done || state === 'canceled' ? (
          <Btn size="sm" variant="outline" icon="refresh" onClick={restart}>
            Import again
          </Btn>
        ) : (
          <Btn size="sm" variant="ghost" data-part="Cancel action" onClick={() => setState('canceled')}>
            Cancel
          </Btn>
        )}
      </div>
      <Progress
        value={rows}
        max={total}
        getValueLabel={(v) => `${fmt(v ?? 0)} of ${fmt(total)} contacts`}
        className="min-w-0 gap-y-2"
      >
        <ProgressLabel data-part="Label" className="text-sm font-medium">
          {done ? 'Import complete' : state === 'canceled' ? 'Import canceled' : 'Importing contacts'}
        </ProgressLabel>
        <ProgressValue data-part="Value text" className="text-xs tabular-nums text-ink-2">
          {(s) => `${s.text} · ${fmt(rows)} of ${fmt(total)}`}
        </ProgressValue>
        <Track />
      </Progress>
      <p className="mt-2 text-xs text-ink-3">
        {done
          ? 'All contacts were added to the Sales list.'
          : state === 'canceled'
            ? `${fmt(rows)} contacts were kept. Nothing else changed.`
            : `About ${Math.max(1, Math.ceil((total - rows) / 400))} s left. You can leave this page.`}
      </p>
      <div className="mt-4 border-t border-line pt-3">
        <Meter value={6240 + rows} max={10000} getValueLabel={(v) => `${fmt(v ?? 0)} of 10,000 contacts`} className="min-w-0 gap-y-1.5">
          <MeterLabel className="text-xs text-ink-2">Plan contacts used</MeterLabel>
          <MeterValue className="text-xs tabular-nums text-ink-3">{() => `${fmt(6240 + rows)} / 10,000`}</MeterValue>
          <MeterTrack className="col-span-full h-1.5 rounded-full bg-muted">
            <MeterIndicator className="rounded-full bg-ink-3" />
          </MeterTrack>
        </Meter>
      </div>
    </Card>
  )
}

/** Variation: Indeterminate. Waits with no total, then switches to a determinate bar once the size is known. */
export function Indeterminate() {
  const [t, setT] = useState(0)
  useTick(t < 22, () => setT((x) => x + 1), 250)
  const known = t >= 10
  const pct = known ? Math.min(100, (t - 10) * 9) : null
  const done = pct === 100 || t >= 22
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <style>{SLIDE}</style>
      <Card className="p-4">
        <Progress value={done ? 100 : pct} className="min-w-0 gap-y-2" getValueLabel={(v) => (v == null ? 'Waiting for the bank' : `${v}%`)}>
          <ProgressLabel data-part="Label" className="flex items-center gap-2 text-sm font-medium">
            {done ? <I name="checkCircle" size={16} /> : <I name="card" size={16} className="text-ink-3" />}
            {done ? '1,248 transactions synced' : known ? 'Syncing 1,248 transactions' : 'Connecting to Northwind Bank…'}
          </ProgressLabel>
          <ProgressValue data-part="Value text" className="text-xs tabular-nums text-ink-2">
            {(s) => (s.value == null ? 'Waiting' : s.text)}
          </ProgressValue>
          <Track />
        </Progress>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-xs text-ink-3">{known ? 'The total is known, so the bar fills.' : 'No total yet, so the bar loops.'}</span>
          <Btn size="sm" variant="ghost" icon="refresh" onClick={() => setT(0)}>
            Replay
          </Btn>
        </div>
      </Card>
      <Card className="flex items-center gap-3 px-4 py-3" role="status">
        <Spinner className="text-ink-2" />
        <span className="min-w-0 flex-1 truncate text-sm">Checking for app updates…</span>
        <span className="text-xs text-ink-3">Spinner</span>
      </Card>
    </div>
  )
}

/* Step list ------------------------------------------------------------ */

type StepState = 'queued' | 'running' | 'done' | 'failed' | 'canceled' | 'skipped'
const STEP_ICON: Record<StepState, IconName | null> = {
  queued: 'circleDashed',
  running: null,
  done: 'checkCircle',
  failed: 'xCircle',
  canceled: 'xCircle',
  skipped: 'circleDashed',
}
const STEP_WORD: Record<StepState, string> = { queued: 'Queued', running: 'Running', done: 'Done', failed: 'Failed', canceled: 'Canceled', skipped: 'Skipped' }

function StepIcon({ s }: { s: StepState }) {
  const icon = STEP_ICON[s]
  if (!icon) return <Spinner size={15} className="text-accent" />
  return <I name={icon} size={15} className={cx(s === 'failed' ? 'text-accent' : s === 'done' ? 'text-ink' : 'text-ink-3')} />
}

const DEPLOY_STEPS = [
  { name: 'Clone repository', logs: ['Cloning github.com/northwind/web (branch main)', 'Cloned in 1.2s'] },
  { name: 'Install dependencies', logs: ['npm ci', 'added 1,284 packages in 18s', '3 packages are looking for funding'] },
  { name: 'Build', logs: ['vite build', 'transforming (2,412) modules…', 'dist/assets/index-4f9a.js  412.8 kB │ gzip: 128.1 kB', 'built in 21.4s'] },
  { name: 'Run tests', logs: ['vitest run', '✓ checkout.test.ts (14 tests)', '✓ cart.test.ts (22 tests)', 'Test files 31 passed (31)'] },
  { name: 'Upload assets', logs: ['Uploading 86 files to the edge', 'Uploaded 4.1 MB'] },
  { name: 'Promote to production', logs: ['Routing northwind.app to deployment', 'Live'] },
]
const DURATIONS = ['4s', '22s', '31s', '48s', '6s', '2s']

/** Variation: Step progress. A deploy pipeline with per-stage state and expandable logs. */
export function StepProgress() {
  const [tick, setTick] = useState(6)
  const [canceled, setCanceled] = useState<number | null>(null)
  const perStep = 4
  const current = Math.floor(tick / perStep)
  const finished = current >= DEPLOY_STEPS.length
  useTick(canceled === null && !finished, () => setTick((t) => t + 1), 600)
  const stateOf = (i: number): StepState =>
    canceled !== null ? (i < canceled ? 'done' : i === canceled ? 'canceled' : 'skipped') : i < current ? 'done' : i === current ? 'running' : 'queued'
  const doneCount = DEPLOY_STEPS.filter((_, i) => stateOf(i) === 'done').length
  const [open, setOpen] = useState<string[]>([])
  const isOpen = (n: string, i: number) => open.includes(n) || (stateOf(i) === 'running' && !open.includes(`-${n}`))
  const toggle = (n: string, i: number, next: boolean) =>
    setOpen((o) => {
      const rest = o.filter((x) => x !== n && x !== `-${n}`)
      if (stateOf(i) === 'running') return next ? rest : [...rest, `-${n}`]
      return next ? [...rest, n] : rest
    })
  const status = canceled !== null ? 'Canceled' : finished ? 'Ready' : 'Deploying'
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <style>{SLIDE}</style>
      <header className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-4 py-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 data-part="Label" className="truncate text-sm font-semibold">
              Deploy web · main
            </h2>
            <Badge tone={finished ? 'strong' : canceled !== null ? 'outline' : 'soft'} icon={finished ? 'checkCircle' : canceled !== null ? 'xCircle' : 'circleHalf'}>
              {status}
            </Badge>
          </div>
          <p className="truncate text-xs text-ink-3">
            <span /* design-lint-ignore code, query syntax or log output */ className="font-mono">a1f9c3e</span> · Fix coupon rounding at checkout · Priya Raman
          </p>
        </div>
        {finished || canceled !== null ? (
          <Btn
            size="sm"
            icon="refresh"
            onClick={() => {
              setTick(0)
              setCanceled(null)
              setOpen([])
            }}
          >
            Redeploy
          </Btn>
        ) : (
          <Btn size="sm" data-part="Cancel action" onClick={() => setCanceled(current)}>
            Cancel deploy
          </Btn>
        )}
      </header>
      <div className="shrink-0 border-b border-line px-4 py-2.5">
        <Progress value={doneCount} max={DEPLOY_STEPS.length} className="min-w-0 gap-y-1.5" getValueLabel={(v) => `${v} of ${DEPLOY_STEPS.length} steps done`}>
          <ProgressLabel className="text-xs font-medium text-ink-2">Pipeline</ProgressLabel>
          <ProgressValue data-part="Value text" className="text-xs tabular-nums text-ink-2">
            {() => `${doneCount} of ${DEPLOY_STEPS.length} steps`}
          </ProgressValue>
          <Track part={false} />
        </Progress>
      </div>
      <ol data-part="Step list" className="min-h-0 flex-1 divide-y divide-line overflow-auto">
        {DEPLOY_STEPS.map((s, i) => {
          const st = stateOf(i)
          const shown = st === 'running' ? s.logs.slice(0, 1 + (tick % perStep)) : st === 'done' ? s.logs : st === 'canceled' ? [...s.logs.slice(0, 1), 'Canceled by Priya Raman'] : []
          return (
            <li key={s.name}>
              <Collapsible open={isOpen(s.name, i) && shown.length > 0} onOpenChange={(o) => toggle(s.name, i, o)} disabled={shown.length === 0}>
                <CollapsibleTrigger className="group flex h-9 w-full min-h-0 items-center gap-2.5 px-4 text-start text-sm hover:bg-muted data-disabled:hover:bg-transparent">
                  <I name="chevronRight" size={14} className={cx('text-ink-3 transition-transform group-data-open:rotate-90', shown.length === 0 && 'opacity-0')} />
                  <StepIcon s={st} />
                  <span className={cx('min-w-0 flex-1 truncate', st === 'running' && 'font-semibold', (st === 'queued' || st === 'skipped') && 'text-ink-3')}>{s.name}</span>
                  <span className="text-xs text-ink-3">{st === 'done' ? DURATIONS[i] : STEP_WORD[st]}</span>
                </CollapsibleTrigger>
                <CollapsiblePanel className="bg-paper">
                  <pre className="overflow-x-auto px-4 py-2 ps-16 font-mono text-xs leading-5 text-ink-2">{shown.join('\n')}</pre>
                </CollapsiblePanel>
              </Collapsible>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** Pattern as seen in Material 3: a linear indicator on the app bar's edge, then a determinate one on a card. */
export function MaterialLinearProgress() {
  const [loading, setLoading] = useState(false)
  const [fresh, setFresh] = useState(0)
  const [dl, setDl] = useState<number | null>(null)
  useEffect(() => {
    if (!loading) return
    const t = setTimeout(() => {
      setLoading(false)
      setFresh((f) => f + 2)
    }, 1800)
    return () => clearTimeout(t)
  }, [loading])
  useTick(dl !== null && dl < 100, () => setDl((d) => Math.min(100, (d ?? 0) + 8)), 250)
  const mail = [
    ['Aiko Tanaka', 'Quarterly numbers are in', 'The dashboard now shows Q4 so far…'],
    ['Jonas Weber', 'On-call handover', 'Nothing paged overnight. Two tickets…'],
    ['Dev Patel', 'Renewal call moved', 'Acme asked to move to Thursday…'],
    ['Maya Chen', 'Design crit notes', 'Thanks all, notes and next steps…'],
    ['Sam Okafor', 'Support rota for January', 'Swapped my Friday with Lena, please…'],
    ['Lena Novak', 'Webhook retries shipped', 'Backoff is live for all endpoints…'],
    ['Tomás Ortega', 'Roadmap review', 'Moving the review to 3pm so design…'],
  ]
  const items = [...mail.slice(0, fresh % 4).map(([n, s]) => [n, `New: ${s}`, 'Just now']), ...mail.map(([n, s, p]) => [n, s, p])].slice(0, 8)
  return (
    <div className="flex h-full flex-col bg-surface">
      <style>{SLIDE}</style>
      <header className="relative flex h-14 shrink-0 items-center gap-2 border-b border-line px-2">
        <IconBtn label="Menu" icon="menu" className="size-11" />
        <span data-part="Label" className="min-w-0 flex-1 truncate text-base font-semibold">
          {loading ? 'Checking for mail…' : 'Inbox'}
        </span>
        <IconBtn label="Refresh" icon="refresh" className="size-11" onClick={() => setLoading(true)} disabled={loading} />
        {loading && (
          <Progress value={null} aria-label="Checking for mail" className="absolute inset-x-0 -bottom-px block min-w-0">
            <Track className="h-1 rounded-none bg-accent-soft" tone="accent" />
          </Progress>
        )}
      </header>
      <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
        {items.map(([n, s, p], i) => (
          <li key={`${s}-${i}`} className="flex min-h-14 flex-col justify-center px-4 py-2">
            <span className="flex items-center justify-between gap-2 text-sm font-semibold">
              <span className="truncate">{n}</span>
              <span className="text-xs font-normal text-ink-3">{s.startsWith('New') ? 'now' : `${i + 1}h`}</span>
            </span>
            <span className="truncate text-sm">{s.replace('New: ', '')}</span>
            <span className="truncate text-xs text-ink-3">{p}</span>
          </li>
        ))}
      </ul>
      <div className="m-3 overflow-hidden rounded-(--radius) border border-line">
        <div className="flex items-center gap-3 p-3">
          <I name="file" size={20} className="text-ink-2" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium">Q4-forecast.pdf</div>
            <div className="text-xs text-ink-3">{dl === null ? '2.4 MB' : dl < 100 ? `${dl}% · 2.4 MB` : 'Saved to Files'}</div>
          </div>
          <Btn variant="ghost" className="h-11" onClick={() => setDl(0)} disabled={dl !== null && dl < 100}>
            {dl === 100 ? 'Open' : 'Download'}
          </Btn>
        </div>
        {dl !== null && dl < 100 && (
          <Progress value={dl} aria-label="Downloading Q4-forecast.pdf" className="block min-w-0">
            <Track className="h-1 rounded-none" tone="accent" part={false} />
          </Progress>
        )}
      </div>
    </div>
  )
}

function CarbonBar({ label, total, failAt, unit }: { label: string; total: number; failAt?: number; unit: string }) {
  const [v, setV] = useState(0)
  const [state, setState] = useState<'run' | 'error' | 'canceled'>('run')
  const done = v >= total
  useTick(state === 'run' && !done, () => {
    setV((x) => {
      const next = Math.min(total, x + total / 18)
      if (failAt && next >= failAt) {
        setState('error')
        return failAt
      }
      return next
    })
  }, 300)
  const restart = () => {
    setV(0)
    setState('run')
  }
  const helper = done ? 'Upload complete' : state === 'error' ? 'Connection lost. Nothing was saved past this point.' : state === 'canceled' ? 'Canceled' : `${Math.round(v)} ${unit} of ${total} ${unit}`
  return (
    <Progress value={v} max={total} className="min-w-0 gap-y-1.5">
      <ProgressLabel data-part="Label" className="text-sm text-ink-2">
        {label}
      </ProgressLabel>
      <span className="flex items-center gap-1 justify-self-end">
        {state === 'run' && !done ? (
          <Btn size="sm" variant="ghost" data-part="Cancel action" onClick={() => setState('canceled')}>
            Cancel
          </Btn>
        ) : !done ? (
          <Btn size="sm" variant="ghost" icon="refresh" onClick={restart}>
            Retry
          </Btn>
        ) : (
          <Btn size="sm" variant="ghost" icon="refresh" onClick={restart}>
            Replay
          </Btn>
        )}
      </span>
      <ProgressTrack data-part="Track" className="col-span-full h-2 rounded-none bg-muted">
        <ProgressIndicator data-part="Indicator" /* design-lint-ignore ui-sdk sets the bar width, so width is what animates */ className={cx('transition-[width] duration-200 ease-out motion-reduce:transition-none', state === 'error' ? 'bg-accent' : 'bg-ink')} />
      </ProgressTrack>
      <span data-part="Value text" className={cx('col-span-full flex items-center gap-1.5 text-xs', state === 'error' ? 'font-semibold text-ink' : 'text-ink-3')}>
        {done && <I name="checkCircle" size={14} className="text-ink" />}
        {state === 'error' && <I name="alert" size={14} className="text-accent" />}
        {state === 'error' && 'Failed: '}
        {helper}
      </span>
    </Progress>
  )
}

/** Pattern as seen in Carbon: label above, square bar, helper text below, ending in success or error. */
export function CarbonProgressBar() {
  const [run, setRun] = useState(0)
  return (
    <Card className="flex w-full max-w-md flex-col gap-5 p-5" key={run}>
      <CarbonBar label="Uploading training data" total={120} unit="MB" />
      <CarbonBar label="Uploading model weights" total={300} failAt={192} unit="MB" />
      <div className="flex justify-end border-t border-line pt-3">
        <Btn size="sm" variant="ghost" icon="refresh" onClick={() => setRun((r) => r + 1)}>
          Restart both
        </Btn>
      </div>
    </Card>
  )
}

const GH_STEPS: { name: string; s: StepState; d: string; log?: string[] }[] = [
  { name: 'Set up job', s: 'done', d: '2s', log: ['Current runner version: 2.321.0', 'Operating System: Ubuntu 24.04'] },
  { name: 'Checkout', s: 'done', d: '1s', log: ['Syncing repository: northwind/web', 'Checked out a1f9c3e'] },
  { name: 'Set up Node 22', s: 'done', d: '4s', log: ['Found in cache @ /opt/hostedtoolcache/node/22.11.0'] },
  { name: 'Install dependencies', s: 'done', d: '19s', log: ['npm ci', 'added 1,284 packages in 18s'] },
  {
    name: 'Run unit tests',
    s: 'failed',
    d: '1m 21s',
    log: [
      'npm test -- --reporter=dot',
      '✓ src/cart/total.test.ts (22 tests)',
      '✓ src/auth/session.test.ts (9 tests)',
      '✗ src/checkout/coupon.test.ts > combines coupon and gift card',
      'Error: expected 41.99 to equal 42.00',
      '  at src/checkout/coupon.test.ts:58:24',
      'Tests  1 failed | 214 passed (215)',
      'Error: Process completed with exit code 1.',
    ],
  },
  { name: 'Upload coverage', s: 'skipped', d: '0s' },
  { name: 'Post Checkout', s: 'done', d: '0s', log: ['Cleaning up orphan processes'] },
  { name: 'Complete job', s: 'done', d: '0s', log: ['Cleaning up orphan processes'] },
]

/** Pattern as seen in GitHub Actions: jobs on the left, a step list where the failed step opens with searchable logs. */
export function GithubActionsRunLogs() {
  const [job, setJob] = useState('test')
  const [query, setQuery] = useState('')
  const [e2e, setE2e] = useState(35)
  useTick(e2e < 100, () => setE2e((x) => Math.min(100, x + 5)), 700)
  const running = e2e < 100
  const jobs: [string, StepState, string][] = [
    ['build', 'done', '1m 12s'],
    ['test', 'failed', '1m 47s'],
    ['lint', 'done', '38s'],
    ['e2e', running ? 'running' : 'done', running ? `${e2e}%` : '3m 05s'],
  ]
  return (
    <div className="flex h-full min-h-0 bg-surface">
      <nav aria-label="Jobs" className="hidden w-48 shrink-0 flex-col gap-0.5 border-e border-line bg-paper p-2 @md:flex">
        <div className="px-2 pb-1 pt-1 text-xs font-medium text-ink-3">CI · run 1842</div>
        {jobs.map(([j, s, d]) => (
          <a
            key={j}
            href="#"
            aria-current={job === j ? 'page' : undefined}
            data-active={job === j ? '' : undefined}
            onClick={(e) => {
              e.preventDefault()
              setJob(j)
            }}
            className="flex h-8 items-center gap-2 rounded-(--radius-sm) px-2 text-sm text-ink-2 no-underline hover:bg-muted data-active:bg-muted data-active:font-semibold data-active:text-ink"
          >
            <StepIcon s={s} />
            <span className="flex-1 truncate">{j}</span>
            <span className="text-xs tabular-nums text-ink-3">{d}</span>
          </a>
        ))}
      </nav>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line px-4 py-2.5">
          <div className="min-w-0 flex-1">
            <h2 data-part="Label" className="truncate text-sm font-semibold">
              {job}
            </h2>
            <p data-part="Value text" className="truncate text-xs text-ink-3">
              {job === 'test' ? 'Failed 4 minutes ago in 1m 47s' : job === 'e2e' && running ? `In progress · ${e2e}%` : 'Succeeded 5 minutes ago'}
            </p>
          </div>
          <Input aria-label="Search logs" placeholder="Search logs" value={query} onValueChange={(v: string) => setQuery(v)} className="h-8 w-40 text-sm @lg:w-56" />
          {running ? (
            <Btn size="sm" data-part="Cancel action" onClick={() => setE2e(100)}>
              Cancel workflow
            </Btn>
          ) : (
            <Btn size="sm" icon="refresh" onClick={() => setE2e(0)}>
              Re-run failed jobs
            </Btn>
          )}
        </header>
        <ol data-part="Step list" className="min-h-0 flex-1 overflow-auto py-1">
          {GH_STEPS.map((s) => {
            const lines = (s.log ?? []).map((l, n) => [n + 1, l] as const).filter(([, l]) => !query || l.toLowerCase().includes(query.toLowerCase()))
            return (
              <li key={s.name}>
                <Collapsible defaultOpen={s.s === 'failed'} disabled={!s.log}>
                  <CollapsibleTrigger className="group flex h-8 w-full min-h-0 items-center gap-2 px-4 text-start text-sm hover:bg-muted data-disabled:hover:bg-transparent">
                    <I name="chevronRight" size={14} className={cx('text-ink-3 transition-transform group-data-open:rotate-90', !s.log && 'opacity-0')} />
                    <StepIcon s={s.s} />
                    <span className={cx('min-w-0 flex-1 truncate', s.s === 'failed' && 'font-semibold', s.s === 'skipped' && 'text-ink-3')}>{s.name}</span>
                    <span className="text-xs tabular-nums text-ink-3">{s.s === 'skipped' ? 'Skipped' : s.d}</span>
                  </CollapsibleTrigger>
                  <CollapsiblePanel>
                    <div /* design-lint-ignore code, query syntax or log output */ className="mx-4 mb-1 rounded-(--radius-sm) bg-paper py-1.5 font-mono text-xs leading-5">
                      {lines.length === 0 && <div className="px-3 text-ink-3">No lines match “{query}”</div>}
                      {lines.map(([n, l]) => (
                        <div key={n} className={cx('flex gap-3 px-3', l.startsWith('Error') && 'bg-accent-soft font-semibold text-ink')}>
                          <span className="w-5 shrink-0 select-none text-right text-ink-3">{n}</span>
                          <span className="min-w-0 whitespace-pre-wrap break-words">{l}</span>
                        </div>
                      ))}
                    </div>
                  </CollapsiblePanel>
                </Collapsible>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}

const VERCEL_LOG: [string, string, 'info' | 'warn'][] = [
  ['10:42:01', 'Cloning github.com/northwind/web (Branch: main, Commit: a1f9c3e)', 'info'],
  ['10:42:03', 'Restored build cache from previous deployment', 'info'],
  ['10:42:04', 'Running "npm install"', 'info'],
  ['10:42:19', 'npm warn deprecated inflight@1.0.6: not supported', 'warn'],
  ['10:42:22', 'added 1,284 packages in 18s', 'info'],
  ['10:42:22', 'Running "npm run build"', 'info'],
  ['10:42:31', 'Warning: image /hero.png is 2.4 MB; consider compressing it', 'warn'],
  ['10:42:43', '✓ Compiled successfully', 'info'],
  ['10:42:44', 'Collecting page data (42 routes)', 'info'],
  ['10:42:49', 'Build completed in 27s', 'info'],
]

/** Pattern as seen in Vercel: deployment details with collapsible stages; the building stage streams its logs. */
export function VercelBuildLogs() {
  const [n, setN] = useState(3)
  const [canceled, setCanceled] = useState(false)
  const total = VERCEL_LOG.length + 4
  useTick(!canceled && n < total, () => setN((x) => x + 1), 550)
  const buildDone = n >= VERCEL_LOG.length
  const ready = n >= total
  const shown = VERCEL_LOG.slice(0, Math.min(n, VERCEL_LOG.length))
  const warns = shown.filter((l) => l[2] === 'warn').length
  const stage = (s: StepState, label: string, meta: string, body?: ReactNode, defaultOpen?: boolean) => (
    <Collapsible key={label} defaultOpen={defaultOpen} disabled={!body} className="border-b border-line last:border-b-0">
      <CollapsibleTrigger className="group flex h-10 w-full min-h-0 items-center gap-2.5 px-4 text-start text-sm hover:bg-muted data-disabled:hover:bg-transparent">
        <I name="chevronRight" size={14} className={cx('text-ink-3 transition-transform group-data-open:rotate-90', !body && 'opacity-0')} />
        <span className="min-w-0 flex-1 truncate font-medium">{label}</span>
        {label === 'Build Logs' && warns > 0 && (
          <Badge tone="soft" icon="alert">
            {warns} warning{warns > 1 ? 's' : ''}
          </Badge>
        )}
        <span className="hidden text-xs text-ink-3 @sm:inline">{meta}</span>
        <StepIcon s={s} />
      </CollapsibleTrigger>
      {body && <CollapsiblePanel>{body}</CollapsiblePanel>}
    </Collapsible>
  )
  const buildState: StepState = canceled && !buildDone ? 'canceled' : buildDone ? 'done' : 'running'
  const later = (k: number): StepState => (canceled && n < VERCEL_LOG.length + k + 1 ? 'skipped' : n >= VERCEL_LOG.length + k + 1 ? 'done' : n === VERCEL_LOG.length + k ? 'running' : 'queued')
  return (
    <div className="flex h-full min-h-0 flex-col bg-paper">
      <header className="grid shrink-0 grid-cols-2 gap-x-6 gap-y-2 border-b border-line bg-surface px-4 py-3 @md:grid-cols-4">
        <div className="col-span-2 flex items-center justify-between gap-2 @md:col-span-4">
          <h2 data-part="Label" className="truncate text-sm font-semibold">
            Deployment · northwind-web
          </h2>
          {!ready && !canceled ? (
            <Btn size="sm" data-part="Cancel action" onClick={() => setCanceled(true)}>
              Cancel deployment
            </Btn>
          ) : (
            <Btn
              size="sm"
              icon="refresh"
              onClick={() => {
                setN(0)
                setCanceled(false)
              }}
            >
              Redeploy
            </Btn>
          )}
        </div>
        {[
          ['Status', canceled ? 'Canceled' : ready ? 'Ready' : 'Building'],
          ['Duration', `${Math.min(n, total) * 4}s`],
          ['Environment', 'Production'],
          ['Source', 'main · a1f9c3e'],
        ].map(([k, v]) => (
          <div key={k} className="min-w-0">
            <div className="text-xs text-ink-3">{k}</div>
            <div data-part={k === 'Status' ? 'Value text' : undefined} className="flex items-center gap-1.5 truncate text-sm">
              {k === 'Status' && <span className={cx('size-2 rounded-full', canceled ? 'bg-ink-3' : ready ? 'bg-ink' : 'bg-accent')} aria-hidden="true" />}
              {v}
            </div>
          </div>
        ))}
      </header>
      <div data-part="Step list" className="m-3 min-h-0 overflow-auto rounded-(--radius) border border-line bg-surface">
        {stage(
          buildState,
          'Build Logs',
          '27s',
          <div /* design-lint-ignore code, query syntax or log output */ className="max-h-56 overflow-auto border-t border-line bg-paper py-1.5 font-mono text-xs leading-5">
            {shown.map(([t, l, k], i) => (
              <div key={i} className={cx('flex gap-3 px-4', k === 'warn' && 'bg-accent-soft text-ink')}>
                <span className="shrink-0 text-ink-3">{t}</span>
                {k === 'warn' && <I name="alert" size={12} className="mt-1 text-accent" aria-label="Warning" />}
                <span className="min-w-0 break-words">{l}</span>
              </div>
            ))}
            {!buildDone && !canceled && (
              <div className="flex items-center gap-2 px-4 text-ink-3">
                <Spinner size={12} /> Building…
              </div>
            )}
          </div>,
          true,
        )}
        {stage(later(1), 'Deployment Summary', '86 static files, 12 functions')}
        {stage(later(2), 'Assigning Custom Domains', 'northwind.app')}
      </div>
    </div>
  )
}
