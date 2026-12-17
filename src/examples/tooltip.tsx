import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Tooltip, TooltipArrow, TooltipContent, TooltipShortcut, TooltipTrigger } from '@ui-sdk/react/tooltip'
import { Popover, PopoverArrow, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { HoverCard, HoverCardArrow, HoverCardContent, HoverCardTrigger } from '@ui-sdk/react/hover-card'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Ava, Badge, Btn, I, ISSUES, PriorityIcon, STATUS, cx, prevent } from './_kit'
import type { IconName } from './_kit'

/* ── shared bits ──────────────────────────────────────────────────────── */

const BUBBLE = 'rounded-(--radius-sm) bg-ink px-2 py-1 text-xs text-paper shadow-(--shadow-pop)'
const TOOL = 'inline-flex size-8 min-h-0 min-w-0 items-center justify-center rounded-(--radius-sm) border-0 bg-transparent p-0 text-ink-2 hover:bg-muted hover:text-ink data-pressed:bg-muted data-pressed:text-ink'

/** A small square turned 45°, pushed half out of the side the popup landed on. ui-sdk sets the other axis. */
// design-lint-ignore data-side values come from ui-sdk positioning
const ARROW = 'size-2 rotate-45 data-[side=bottom]:-top-1 data-[side=top]:-bottom-1 data-[side=left]:-right-1 data-[side=right]:-left-1'

function Tool({ label, icon, shortcut, open, children }: { label: string; icon: IconName; shortcut?: string; open?: boolean; children?: ReactNode }) {
  return (
    <Tooltip delay={500} shortcut={shortcut} defaultOpen={open}>
      <TooltipTrigger render={<Button aria-label={label} className={TOOL} data-part="Anchor" />}>
        <I name={icon} size={16} />
      </TooltipTrigger>
      <TooltipContent side="bottom" sideOffset={6} data-part="Tooltip bubble" className={BUBBLE}>
        {children ?? label}
      </TooltipContent>
    </Tooltip>
  )
}

function Editor({ toolbar }: { toolbar: ReactNode }) {
  return (
    <div className="w-full max-w-lg overflow-hidden rounded-(--radius) border border-line bg-surface">
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap items-center gap-0.5 border-b border-line px-1.5 py-1">
        {toolbar}
      </div>
      <div className="px-4 py-3 text-sm leading-relaxed text-ink-2">
        <p className="font-medium text-ink">Release notes — December 17</p>
        <p className="mt-1">Gift cards now combine with discount codes at checkout. Invoices can be exported to CSV from the billing page.</p>
      </div>
    </div>
  )
}

const Sep = () => <span aria-hidden="true" className="mx-1 h-5 w-px bg-line" />

/* ── Variations ───────────────────────────────────────────────────────── */

/** Variation: Label tooltip. Icon-only buttons name themselves in a small bubble after a short delay. */
export function LabelTooltip() {
  return (
    <Editor
      toolbar={
        <>
          <Tool label="Heading" icon="hash" open />
          <Tool label="Bulleted list" icon="list" />
          <Tool label="Quote" icon="message" />
          <Sep />
          <Tool label="Insert link" icon="link" />
          <Tool label="Insert image" icon="image" />
          <Tool label="Attach file" icon="paperclip" />
          <Tool label="Mention someone" icon="at" />
          <span className="flex-1" />
          <Tool label="Code block" icon="code" />
        </>
      }
    />
  )
}

/** Variation: Shortcut tooltip. The bubble adds the keys for the action, so people learn them. */
export function ShortcutTooltip() {
  const label = (text: string) => (
    <span className="flex items-center gap-2">
      {text}
      <TooltipShortcut data-part="Shortcut hint" className="text-ink-3" />
    </span>
  )
  return (
    <Editor
      toolbar={
        <>
          <Tool label="Undo" icon="arrowLeft" shortcut="mod+z" open>
            {label('Undo')}
          </Tool>
          <Tool label="Redo" icon="arrowRight" shortcut="mod+shift+z">
            {label('Redo')}
          </Tool>
          <Sep />
          <Tool label="Insert link" icon="link" shortcut="mod+k">
            {label('Insert link')}
          </Tool>
          <Tool label="Code" icon="code" shortcut="mod+e">
            {label('Code')}
          </Tool>
          <Tool label="Comment" icon="message" shortcut="mod+alt+m">
            {label('Comment')}
          </Tool>
          <span className="flex-1" />
          <Tool label="Search in document" icon="search" shortcut="mod+f">
            {label('Search in document')}
          </Tool>
        </>
      }
    />
  )
}

function Metric({ label, value, delta, tip }: { label: string; value: string; delta: string; tip?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 rounded-(--radius) border border-line bg-surface p-3">
      <div className="flex items-center gap-1 text-xs text-ink-2">
        {label}
        {tip}
      </div>
      <div className="text-2xl font-semibold tabular-nums">{value}</div>
      <div className="text-xs text-ink-3">{delta}</div>
    </div>
  )
}

/** Variation: Info toggletip. An ⓘ button explains a metric; a press opens it, so it works on touch too. */
export function InfoToggletip() {
  return (
    <div className="grid w-full max-w-lg grid-cols-1 gap-3 @sm:grid-cols-3">
      <Metric label="Revenue" value="$48.2k" delta="↑ 12% vs November" />
      <Metric
        label="Net churn"
        value="1.8%"
        delta="↓ 0.4 pts"
        tip={
          <Tooltip toggleable delay={300} defaultOpen>
            <TooltipTrigger aria-label="About net churn" data-part="Anchor" className="grid size-5 min-h-0 min-w-0 place-items-center rounded-full border-0 bg-transparent p-0 text-ink-3 hover:text-ink">
              <I name="info" size={14} />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={8} data-part="Tooltip bubble" className={cx(BUBBLE, 'max-w-56 leading-snug')}>
              Revenue lost to cancellations and downgrades, minus upgrades, as a share of last month’s revenue.
              <TooltipArrow data-part="Pointer arrow" className={cx(ARROW, 'bg-ink')} />
            </TooltipContent>
          </Tooltip>
        }
      />
      <Metric label="Active stores" value="1,284" delta="↑ 36 this week" />
    </div>
  )
}

/** Variation: Hover card. Resting on a linked issue previews it without leaving the comment thread. */
export function HoverCardExample() {
  const issue = ISSUES[0]
  const st = STATUS[issue.status]
  return (
    <div className="flex w-full max-w-md gap-3 rounded-(--radius) border border-line bg-surface p-4 text-sm">
      <Ava name="Sam Okafor" size="md" />
      <div className="min-w-0 flex-1">
        <p className="text-xs text-ink-3">
          <span className="font-medium text-ink">Sam Okafor</span> · 10:42
        </p>
        <p className="mt-1 leading-relaxed text-ink-2">
          Three more tickets today from customers who can’t pay. Looks like the same bug as{' '}
          <HoverCard delay={300} defaultOpen>
            <HoverCardTrigger /* design-lint-ignore identifier set in mono, like code */ href="#" onClick={prevent} data-part="Anchor" className="rounded-sm bg-muted px-1 font-mono text-xs font-medium text-ink no-underline hover:underline data-open:bg-accent-soft">
              {issue.key}
            </HoverCardTrigger>
            <HoverCardContent side="top" sideOffset={8} data-part="Tooltip bubble" className="w-72 max-w-72 gap-2 p-3 shadow-(--shadow-pop)">
              <HoverCardArrow data-part="Pointer arrow" className={cx(ARROW, 'border-line bg-surface')} />
              <div data-part="Rich content" className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs text-ink-3">
                  <PriorityIcon level={issue.priority} />
                  <span /* design-lint-ignore identifier set in mono, like code */ className="font-mono">{issue.key}</span>
                  <span className="flex-1" />
                  <Badge tone={st.tone} icon={st.icon}>
                    {issue.status}
                  </Badge>
                </div>
                <p className="text-sm font-medium leading-snug text-ink">{issue.title}</p>
                <div className="flex items-center gap-1.5 text-xs text-ink-2">
                  <Ava name={issue.assignee} size="xs" />
                  {issue.assignee}
                  <span className="text-ink-3">· due {issue.due}</span>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
          , checkout with a coupon and a gift card.
        </p>
      </div>
    </div>
  )
}

/* ── Variants ─────────────────────────────────────────────────────────── */

/** Keys drawn as separate keycaps: "⌘⇧P" or "Ctrl+Shift+P". */
function Keycaps({ text }: { text: string }) {
  const keys = text.includes('+') ? text.split('+') : [...text]
  return (
    <span className="flex gap-0.5">
      {keys.map((k, i) => (
        <kbd key={i} className="inline-grid h-4 min-w-4 place-items-center rounded-sm bg-paper/15 px-1 font-sans text-xs leading-none text-paper">
          {k}
        </kbd>
      ))}
    </span>
  )
}

/** Pattern as seen in Linear: toolbar controls show their name plus the keys as small keycaps. */
export function LinearShortcutTooltip() {
  const [view, setView] = useState('List')
  const tools: [string, IconName, string, (() => void)?][] = [
    ['Create issue', 'edit', 'c'],
    ['Search', 'search', '/'],
    ['List view', 'list', 'mod+b', () => setView('List')],
    ['Board view', 'board', 'mod+b', () => setView('Board')],
    ['Filter', 'filter', 'f'],
    ['Display options', 'sliders', 'shift+v'],
  ]
  return (
    <div className="w-full max-w-md overflow-hidden rounded-(--radius) border border-line bg-surface">
      <div className="flex h-11 items-center gap-0.5 border-b border-line px-2">
        <span className="me-2 ps-1 text-sm font-semibold">Active issues</span>
        <span className="flex-1" />
        {tools.map(([label, icon, sc, run], i) => (
          <Tooltip key={label} delay={400} shortcut={sc} defaultOpen={i === 3}>
            <TooltipTrigger
              render={<Button aria-label={label} onClick={run} aria-pressed={run ? view === label.split(' ')[0] : undefined} className={TOOL} data-part="Anchor" />}
            >
              <I name={icon} size={16} />
            </TooltipTrigger>
            <TooltipContent side="bottom" sideOffset={6} data-part="Tooltip bubble" className={cx(BUBBLE, 'flex items-center gap-2 py-1.5')}>
              {label}
              <TooltipShortcut data-part="Shortcut hint">{(s) => <Keycaps text={s.text} />}</TooltipShortcut>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
      <ul className="divide-y divide-line text-sm">
        {ISSUES.slice(0, 3).map((i) => (
          <li key={i.key} className="flex h-9 items-center gap-2 px-3">
            <PriorityIcon level={i.priority} />
            <I name={STATUS[i.status].icon} size={14} className="text-ink-2" />
            <span className="min-w-0 flex-1 truncate">{i.title}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Pattern as seen in Carbon: an ⓘ beside a field label opens a click-triggered bubble with a sentence and a link. */
export function CarbonToggletip() {
  return (
    <div className="w-full max-w-sm rounded-(--radius) border border-line bg-surface p-4">
      <Field className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1">
          <FieldLabel className="text-xs font-medium text-ink-2">Retention period</FieldLabel>
          <Popover defaultOpen>
            <PopoverTrigger aria-label="About retention period" data-part="Anchor" className="grid size-5 min-h-0 min-w-0 place-items-center rounded-full border-0 bg-transparent p-0 text-ink-3 hover:text-ink data-open:text-ink">
              <I name="info" size={14} />
            </PopoverTrigger>
            <PopoverContent side="top" sideOffset={10} data-part="Tooltip bubble" className="w-64 gap-1.5 overflow-visible bg-ink p-3 text-paper shadow-(--shadow-pop)">
              <PopoverArrow data-part="Pointer arrow" className={cx(ARROW, 'bg-ink')} />
              <div data-part="Rich content" className="flex flex-col gap-1.5">
                <PopoverTitle className="text-sm text-paper">How long we keep logs</PopoverTitle>
                <PopoverDescription className="text-xs leading-snug text-paper opacity-80">
                  Request logs older than this are deleted every night. Audit events are kept for a year whatever you choose.
                </PopoverDescription>
                <a href="#" onClick={prevent} className="text-xs font-medium text-paper underline">
                  Learn more about retention
                </a>
              </div>
            </PopoverContent>
          </Popover>
        </div>
        <Input defaultValue="30 days" className="h-8 w-full text-sm" />
      </Field>
      <div className="mt-4 flex justify-end">
        <Btn variant="primary" size="sm">
          Save
        </Btn>
      </div>
    </div>
  )
}

/** Pattern as seen in GitHub: resting on a username shows avatar, name, bio, organisation and Follow. */
export function GithubUserHovercard() {
  const [following, setFollowing] = useState(false)
  return (
    <div className="flex w-full max-w-md flex-col gap-2 rounded-(--radius) border border-line bg-surface p-4 text-sm">
      <p className="flex items-center gap-2 text-xs text-ink-3">
        <I name="git" size={14} />
        <span>
          <HoverCard delay={300} defaultOpen>
            <HoverCardTrigger href="#" onClick={prevent} data-part="Anchor" className="font-semibold text-ink no-underline hover:underline">
              lnovak
            </HoverCardTrigger>
            <HoverCardContent side="bottom" align="start" sideOffset={8} data-part="Tooltip bubble" className="w-72 max-w-72 gap-3 p-4 shadow-(--shadow-pop)">
              <div data-part="Rich content" className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <Ava name="Lena Novak" size="lg" />
                  <Btn size="sm" icon={following ? 'check' : 'plus'} aria-pressed={following} onClick={() => setFollowing(!following)}>
                    {following ? 'Following' : 'Follow'}
                  </Btn>
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Lena Novak <span className="font-normal text-ink-3">lnovak</span>
                  </p>
                  <p className="mt-1 text-sm text-ink-2">Backend engineer. Queues, retries and the occasional Rust rewrite.</p>
                </div>
                <ul className="flex flex-col gap-1 text-xs text-ink-2">
                  <li className="flex items-center gap-1.5">
                    <I name="users" size={12} /> Member of Northwind
                  </li>
                  <li className="flex items-center gap-1.5">
                    <I name="map" size={12} /> Ljubljana · 10:42 local time
                  </li>
                </ul>
              </div>
            </HoverCardContent>
          </HoverCard>{' '}
          opened this pull request 3 hours ago
        </span>
      </p>
      <p className="font-medium">Retry webhook delivery with exponential backoff #{1284}</p>
    </div>
  )
}
