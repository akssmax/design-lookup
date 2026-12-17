import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Ava, Badge, Btn, Card, I, btn, cx } from './_kit'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** A ring spinner drawn in currentColor. */
function Spinner({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      data-part="Spinner"
      className={cx('shrink-0 animate-spin motion-reduce:animate-none', className)}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

/** Visible result line; screen readers hear it as a status message. */
function Status({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'done' | 'error' }) {
  return (
    <p role="status" data-part="Status announcement" className={cx('flex min-h-5 items-center gap-1.5 text-xs', tone === 'error' ? 'text-ink' : 'text-ink-2')}>
      {tone === 'done' && <I name="checkCircle" size={14} />}
      {tone === 'error' && <I name="alert" size={14} className="text-accent" />}
      {children}
    </p>
  )
}

const field = 'h-9 w-full rounded-(--radius-sm) border border-line-strong bg-surface px-3 text-sm text-ink'

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Spinner replaces label. The label fades out but keeps the width; a spinner sits in its place. */
export function SpinnerReplacesLabel() {
  const [done, setDone] = useState<string | null>(null)
  const [name, setName] = useState('Northwind Studio')
  return (
    <Card className="w-full max-w-sm p-5">
      <form data-part="Form" className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <h3 className="text-base font-semibold">Create your workspace</h3>
          <p className="text-sm text-ink-2">You can invite your team next.</p>
        </div>
        <Field className="flex flex-col gap-1.5">
          <FieldLabel className="text-sm font-medium">Workspace name</FieldLabel>
          <Input value={name} onValueChange={setName} className={field} />
        </Field>
        <Field className="flex flex-col gap-1.5">
          <FieldLabel className="text-sm font-medium">Work email</FieldLabel>
          <Input type="email" defaultValue="maya@northwind.io" className={field} />
        </Field>
        <Button
          type="submit"
          data-part="Button"
          pendingAnnouncement="Creating workspace"
          onClick={async () => {
            setDone(null)
            await wait(1800)
            setDone(`“${name || 'Untitled'}” is ready.`)
          }}
          className={btn('primary', 'md', 'relative h-9 w-full data-pending:filter-none')}
        >
          <span data-part="Label" className="in-data-pending:opacity-0">Create workspace</span>
          <span className="absolute inset-0 hidden place-items-center in-data-pending:grid">
            <Spinner />
          </span>
        </Button>
        <Status tone={done ? 'done' : 'neutral'}>{done ?? 'Takes a few seconds.'}</Status>
      </form>
    </Card>
  )
}

/** Variation: Spinner in icon slot. Only the leading icon spins; the consequential label stays readable. */
export function SpinnerInIconSlot() {
  const [merged, setMerged] = useState(false)
  return (
    <Card data-part="Form" className="w-full max-w-md overflow-hidden">
      <div className="flex items-start gap-3 border-b border-line p-4">
        <span className={cx('grid size-8 shrink-0 place-items-center rounded-full', merged ? 'bg-ink text-paper' : 'bg-muted text-ink')}>
          <I name={merged ? 'check' : 'git'} size={16} />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold">{merged ? 'Pull request merged' : 'This branch has no conflicts with main'}</p>
          <p className="text-xs text-ink-2">{merged ? 'feature/coupon-stacking was merged into main.' : '3 checks passed · 2 approvals from Maya Chen and Jonas Weber'}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 p-4">
        {merged ? (
          <Btn size="md" icon="refresh" onClick={() => setMerged(false)}>
            Revert
          </Btn>
        ) : (
          <Button
            data-part="Button"
            pendingAnnouncement="Merging pull request"
            onClick={async () => {
              await wait(2000)
              setMerged(true)
            }}
            className={btn('solid', 'md', 'data-pending:filter-none')}
          >
            <I name="git" className="in-data-pending:hidden" />
            <Spinner className="hidden in-data-pending:block" />
            <span data-part="Label">Merge pull request</span>
          </Button>
        )}
        <Status tone={merged ? 'done' : 'neutral'}>{merged ? 'Merged just now' : 'Squash and merge into main'}</Status>
      </div>
    </Card>
  )
}

/** Variation: Spinner before label. Admin form footer; the first save fails so the error path shows too. */
export function SpinnerBeforeLabel() {
  const [attempts, setAttempts] = useState(0)
  const [result, setResult] = useState<{ tone: 'neutral' | 'done' | 'error'; text: string }>({ tone: 'neutral', text: 'Changes apply to all 14 members.' })
  return (
    <Card className="w-full max-w-md">
      <form data-part="Form" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-col gap-4 p-4">
          <h3 className="text-sm font-semibold">Session policy</h3>
          <Field className="flex flex-col gap-1.5">
            <FieldLabel className="text-sm font-medium">Sign members out after</FieldLabel>
            <div className="flex items-center gap-2">
              <Input defaultValue="12" inputMode="numeric" className={cx(field.replace('w-full', 'w-20'), 'min-w-0 shrink-0')} />
              <span className="whitespace-nowrap text-sm text-ink-2">hours of inactivity</span>
            </div>
            <FieldDescription className="text-xs text-ink-3">Between 1 and 72 hours.</FieldDescription>
          </Field>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line bg-paper px-4 py-3">
          <div className="min-w-0 basis-full @sm:basis-0 @sm:flex-1">
            <Status tone={result.tone}>{result.text}</Status>
          </div>
          <Btn type="reset" variant="ghost" className="shrink-0">
            Cancel
          </Btn>
          <Button
            type="submit"
            data-part="Button"
            pendingAnnouncement="Saving policy"
            onClick={async () => {
              setResult({ tone: 'neutral', text: 'Saving…' })
              await wait(1400)
              const n = attempts + 1
              setAttempts(n)
              if (n === 1) {
                setResult({ tone: 'error', text: 'Couldn’t reach the server. Try again.' })
                throw new Error('offline')
              }
              setResult({ tone: 'done', text: 'Policy saved for 14 members.' })
            }}
            className={btn('primary', 'md', 'min-w-32 shrink-0')}
          >
            <Spinner size={14} className="hidden in-data-pending:block" />
            <span data-part="Label">Save changes</span>
          </Button>
        </div>
      </form>
    </Card>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

function DelayedPendingBtn({ label, ms, icon, onDone }: { label: string; ms: number; icon: 'copy' | 'download'; onDone: (s: string) => void }) {
  return (
    <Button
      data-part="Button"
      pendingAnnouncement={`${label} in progress`}
      onClick={async () => {
        await wait(ms)
        onDone(`${label} finished in ${(ms / 1000).toFixed(1)} s.`)
      }}
      className={btn('outline', 'md', 'relative h-9 rounded-full px-4 data-pending:filter-none')}
    >
      <span className="inline-flex items-center gap-1.5 transition-opacity in-data-pending:opacity-0 in-data-pending:delay-1000">
        <I name={icon} />
        <span data-part="Label">{label}</span>
      </span>
      <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity in-data-pending:opacity-100 in-data-pending:delay-1000">
        <Spinner />
      </span>
    </Button>
  )
}

/** Pattern as seen in Spectrum: the spinner appears only after one second, so quick actions never flash. */
export function SpectrumPendingButton() {
  const [log, setLog] = useState('Try both: only the slow one shows a spinner.')
  return (
    <Card data-part="Form" className="flex w-full max-w-md flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <Ava name="Aiko Tanaka" size="md" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">Q4 revenue by region</p>
          <p className="text-xs text-ink-2">Edited by Aiko Tanaka · Dec 16, 2026</p>
        </div>
        <Badge tone="outline">Report</Badge>
      </div>
      <div className="flex flex-wrap gap-2">
        <DelayedPendingBtn label="Copy link" ms={400} icon="copy" onDone={setLog} />
        <DelayedPendingBtn label="Export PDF" ms={3000} icon="download" onDone={setLog} />
      </div>
      <Status>{log}</Status>
    </Card>
  )
}
