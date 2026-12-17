import type { ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown01Icon, Bookmark01Icon, Bookmark02Icon, Copy01Icon } from '@hugeicons/core-free-icons'
import { Link } from '@tanstack/react-router'
import { Toggle } from '@ui-sdk/react/toggle'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Tooltip } from '#/components/ui/Tooltip'
import { Button } from '#/components/ui/Button'
import { toast } from '#/components/ui/Toast'
import { SourceTag as BaseSourceTag } from '#/components/ui/SourceTag'
import { sourcesById } from '#/data/sources'
import { blueprintsBySlug, patternsBySlug, rulesBySlug } from '#/data/slim'
import { RULE_CATEGORY_LABELS, type DesignRule } from '#/lib/types'
import { collectKey, useCollect } from '#/lib/collect'
import { DETAIL_CSS } from './styles'

export function DetailStyles() {
  return (
    <style href="design-lookup-detail" precedence="default">
      {DETAIL_CSS}
    </style>
  )
}

async function writeClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  const ok = document.execCommand('copy')
  area.remove()
  if (!ok) throw new Error('copy failed')
}

const CopyIcon = () => <HugeiconsIcon icon={Copy01Icon} size={16} strokeWidth={1.5} aria-hidden />

/** Copies Markdown built on demand, then confirms with a toast. */
export function CopyButton({
  getText,
  children,
  toastTitle = 'Copied to clipboard',
  toastDescription,
  variant,
}: {
  getText: () => string
  children: ReactNode
  toastTitle?: string
  toastDescription?: string
  variant?: 'primary' | 'secondary' | 'ghost'
}) {
  return (
    <Button
      variant={variant}
      pendingAnnouncement=""
      onClick={async () => {
        try {
          await writeClipboard(getText())
          toast.success(toastTitle, { description: toastDescription })
        } catch {
          toast.error('Could not copy', { description: 'Your browser blocked clipboard access.' })
        }
      }}
    >
      <CopyIcon />
      {children}
    </Button>
  )
}

/** Small icon button that copies one section as Markdown, for agents and power users. */
export function CopySection({ getText, what }: { getText: () => string; what: string }) {
  return (
    <Tooltip content="Copy as Markdown" type="label">
      <Button
        variant="ghost"
        icon
        className="dl-copy-section"
        aria-label={`Copy ${what} as Markdown`}
        pendingAnnouncement=""
        onClick={async () => {
          try {
            await writeClipboard(getText())
            toast.success('Copied as Markdown', { description: what })
          } catch {
            toast.error('Could not copy', { description: 'Your browser blocked clipboard access.' })
          }
        }}
      >
        <CopyIcon />
      </Button>
    </Tooltip>
  )
}

/** A closed-by-default disclosure: details on demand. */
export function Details({ label, children, className }: { label: ReactNode; children: ReactNode; className?: string }) {
  return (
    <Collapsible className={className ? `dl-details ${className}` : 'dl-details'}>
      <CollapsibleTrigger className="dl-details-trigger">
        {label}
        <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={1.5} aria-hidden />
      </CollapsibleTrigger>
      <CollapsiblePanel hiddenUntilFound className="dl-details-panel">
        {children}
      </CollapsiblePanel>
    </Collapsible>
  )
}

const MARKS = { do: '✓', dont: '✗', a11y: '♿' } as const

/** Short marked list: the first few items, then "+n more" on demand. */
export function MarkList({ items, kind, max = 3, label }: { items: string[]; kind: keyof typeof MARKS; max?: number; label?: string }) {
  if (!items.length) return null
  const row = (i: string) => (
    <li key={i}>
      <span className="dl-mark" aria-hidden>
        {MARKS[kind]}
      </span>
      {i}
    </li>
  )
  return (
    <div className="dl-marks" data-kind={kind}>
      {label && <h3 className="dl-h4">{label}</h3>}
      <ul>{items.slice(0, max).map(row)}</ul>
      {items.length > max && (
        <Details label={`+${items.length - max} more`} className="dl-more">
          <ul>{items.slice(max).map(row)}</ul>
        </Details>
      )}
    </div>
  )
}

/** A rule at a glance: category, title, one-line principle; checks and rationale on demand. */
export function RuleSummary({ rule }: { rule: DesignRule }) {
  return (
    <article className="card dl-card dl-rule">
      <span className="pill">{RULE_CATEGORY_LABELS[rule.category]}</span>
      <h3 className="dl-h3">
        <Link to="/rules/$slug" params={{ slug: rule.slug }} className="link">
          {rule.title}
        </Link>
      </h3>
      <p className="dl-oneline-sm">{rule.principle}</p>
      {(rule.checks.length > 0 || rule.rationale) && (
        <Details label={rule.checks.length ? `${rule.checks.length} ${rule.checks.length === 1 ? 'check' : 'checks'}` : 'Why'}>
          <MarkList kind="do" items={rule.checks} max={8} />
          {rule.rationale && <p className="dl-prose dl-small">{rule.rationale}</p>}
        </Details>
      )}
    </article>
  )
}

export function CollectButton({ patternSlug, variantId, name }: { patternSlug: string; variantId: string; name: string }) {
  const collect = useCollect()
  const key = collectKey(patternSlug, variantId)
  const pressed = collect.has(key)
  return (
    <Toggle
      className="btn dl-collect"
      pressed={pressed}
      onPressedChange={(next) => {
        collect.toggle(key)
        toast(next ? 'Added to Collect' : 'Removed from Collect', { description: name })
      }}
    >
      <HugeiconsIcon icon={pressed ? Bookmark02Icon : Bookmark01Icon} size={16} strokeWidth={1.5} aria-hidden />
      {pressed ? 'Collected' : 'Collect'}
    </Toggle>
  )
}

export function SourceTag({ id, showKind }: { id: string; showKind?: boolean }) {
  const s = sourcesById[id]
  return (
    <span className="tag">
      <BaseSourceTag id={id} />
      {showKind && s && <span className="dl-muted">· {s.kind === 'system' ? 'System' : 'Product'}</span>}
    </span>
  )
}

const humanize = (slug: string) => slug.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase())

/** Links to a pattern when it exists; otherwise a quiet, dashed "not written yet" chip. */
export function PatternChip({ slug }: { slug: string }) {
  const p = patternsBySlug[slug]
  if (!p)
    return (
      <span className="chip dl-missing" title="Not in the library yet">
        {humanize(slug)}
      </span>
    )
  return (
    <Link to="/patterns/$slug" params={{ slug }} className="chip">
      {p.name}
    </Link>
  )
}

export function RuleChip({ slug }: { slug: string }) {
  const r = rulesBySlug[slug]
  if (!r)
    return (
      <span className="chip dl-missing" title="Not in the library yet">
        {humanize(slug)}
      </span>
    )
  return (
    <Link to="/rules/$slug" params={{ slug }} className="chip">
      {r.title}
    </Link>
  )
}

export function BlueprintChip({ slug }: { slug: string }) {
  const b = blueprintsBySlug[slug]
  if (!b) return <span className="chip dl-missing">{humanize(slug)}</span>
  return (
    <Link to="/blueprints/$slug" params={{ slug }} className="chip">
      {b.name}
    </Link>
  )
}

export function Section({
  id,
  num,
  title,
  intro,
  copy,
  children,
}: {
  id: string
  num?: string
  title: string
  intro?: ReactNode
  /** full text of the section as Markdown, behind a small copy icon */
  copy?: () => string
  children: ReactNode
}) {
  return (
    <section id={id} className="dl-section toc-target" aria-labelledby={`${id}-title`}>
      <div className="dl-section-head">
        {num && <span className="dl-section-num">{num}</span>}
        <h2 id={`${id}-title`} className="dl-h2" tabIndex={-1}>
          {title}
        </h2>
        {copy && <CopySection getText={copy} what={title} />}
      </div>
      {intro && <p className="dl-prose" style={{ margin: '0 0 1.5rem' }}>{intro}</p>}
      {children}
    </section>
  )
}

/** Content written as "Headline — detail": the short headline for glanceable spots. */
export const headline = (text: string) => text.split(' — ')[0]
/** The part after the headline, or '' when the text has none. */
export const detailOf = (text: string) => text.split(' — ').slice(1).join(' — ')

/** A "Headline — detail" string with the headline in bold. */
export function Brief({ text }: { text: string }) {
  const rest = detailOf(text)
  return rest ? (
    <>
      <strong>{headline(text)}</strong> — {rest}
    </>
  ) : (
    <>{text}</>
  )
}

/** Bullets show headlines only, or the full "Headline — detail" text with `full`. */
export function Bullets({ items, empty, full = true }: { items: string[]; empty?: string; full?: boolean }) {
  if (!items.length) return empty ? <p className="dl-muted">{empty}</p> : null
  return (
    <ul className="dl-list">
      {items.map((i) => (
        <li key={i}>{full ? <Brief text={i} /> : headline(i)}</li>
      ))}
    </ul>
  )
}

export function DoDont({ doItems, dontItems }: { doItems: string[]; dontItems: string[] }) {
  if (!doItems.length && !dontItems.length) return null
  return (
    <div className="dl-dd">
      {doItems.length > 0 && (
        <div>
          <h4 className="dl-h4">Do</h4>
          <ul className="dl-do">
            {doItems.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      )}
      {dontItems.length > 0 && (
        <div>
          <h4 className="dl-h4">Don't</h4>
          <ul className="dl-dont">
            {dontItems.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export function NotFoundPanel({ kind, slug, backTo, backLabel }: { kind: string; slug?: string; backTo: string; backLabel: string }) {
  return (
    <main className="page dl-page">
      <DetailStyles />
      <p className="dl-kicker">Not found</p>
      <h1 className="display" style={{ marginTop: '.5rem' }}>No {kind} called “{slug ?? 'this'}” yet</h1>
      <p className="lede" style={{ marginTop: '1rem' }}>It may not be written yet, or the link has a typo.</p>
      <p style={{ marginTop: '1.5rem' }}>
        <a className="btn" href={backTo}>
          {backLabel}
        </a>
      </p>
    </main>
  )
}
