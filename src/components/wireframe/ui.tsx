/*
 * The UI view of a WireNode tree: the same layout as the wireframe, with real ui-sdk controls in the leaves and plausible
 * sample content. Neutral app tokens only (ui-sdk's own look from web.css); source skins come later.
 */
import type { CSSProperties, ReactNode } from 'react'
import type { WireNode } from '#/lib/types'
import { HugeiconsIcon } from '@hugeicons/react'
import type { IconSvgElement } from '@hugeicons/react'
import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  Calendar03Icon,
  Cancel01Icon,
  Analytics01Icon,
  Book02Icon,
  Building03Icon,
  CheckmarkCircle02Icon,
  DashboardSquare01Icon,
  File01Icon,
  File02Icon,
  Folder01Icon,
  Home01Icon,
  InboxIcon,
  Invoice01Icon,
  Mail01Icon,
  Message01Icon,
  Money01Icon,
  Notification01Icon,
  PackageIcon,
  ShoppingCart01Icon,
  Task01Icon,
  UserGroupIcon,
  Image01Icon,
  MoreHorizontalIcon,
  Search01Icon,
  Settings02Icon,
  StarIcon,
  Tick02Icon,
  UserIcon,
} from '@hugeicons/core-free-icons'
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar'
import { Button } from '@ui-sdk/react/button'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Input, InputGroup } from '@ui-sdk/react/input'
import { Progress, ProgressIndicator, ProgressTrack } from '@ui-sdk/react/progress'
import { Radio, RadioGroup, RadioIndicator } from '@ui-sdk/react/radio'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Separator } from '@ui-sdk/react/separator'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Tabs, TabsList, TabsTab } from '@ui-sdk/react/tabs'
import { Textarea } from '@ui-sdk/react/textarea'
import { sampleBadge, sampleCell, sampleListRow, samplePerson, sampleTag } from './sample'

/** Per-render counters, so repeated avatars and icons differ but server and client agree. */
export interface UiSeq {
  n: number
  /** the product domain the screen belongs to, for sample text in its own words */
  domain?: string
}

/** What an image in a card stands for, guessed from the card's own text. */
export type ImageHint = 'light' | 'dark' | 'contrast' | 'dark-contrast' | 'media' | 'doc' | 'fill' | 'chart-line' | 'chart-bars' | 'chart-funnel' | 'chart-retention'

export function imageHint(n: WireNode): ImageHint | undefined {
  if (!('children' in n)) return undefined
  const text = n.children
    .filter((c) => c.t !== 'image')
    .flatMap(labels)
    .join(' ')
    .toLowerCase()
  if (!text) return undefined
  if (/^\s*\d+(\.\d+)?\s*%\s*$/.test(text)) return 'fill'
  const themed = /theme|appearance|contrast|\b(light|dark)\b/.test(text)
  if (/invoice|pdf|document|scan|receipt|attachment|preview of|contract/.test(text) && !/chart/.test(text)) return 'doc'
  if (!themed && /funnel|→|conversion/.test(text)) return 'chart-funnel'
  if (!themed && /retention|cohort|churn/.test(text)) return 'chart-retention'
  if (!themed && /\bby\b|breakdown|distribution|per |top /.test(text)) return 'chart-bars'
  if (!themed && /chart|trend|over time|wau|dau|mau|signups|revenue|volume|growth|usage|velocity|burndown|throughput|forecast|pipeline|spend|activity|created|resolved|backlog/.test(text)) return 'chart-line'
  if (/contrast/.test(text)) return /dark|night|dim/.test(text) ? 'dark-contrast' : 'contrast'
  if (/dark|night|dim|midnight/.test(text)) return 'dark'
  if (/light|theme|classic|default/.test(text)) return 'light'
  return undefined
}

const ICONS: IconSvgElement[] = [Folder01Icon, File02Icon, StarIcon, Settings02Icon, UserIcon]
const Ico = ({ icon, size = 16 }: { icon: IconSvgElement; size?: number }) => <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} aria-hidden />

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

export const SQUARE = new WeakSet<WireNode>()

export function UiAvatar({ i, size = 'md', person, square }: { i: number; size?: 'sm' | 'md' | 'lg'; person?: string; square?: boolean }) {
  const name = person ?? samplePerson(i)
  return (
    <Avatar className="wf-ui-ava" data-size={size} data-shape={square ? 'square' : undefined} title={name}>
      <AvatarFallback aria-label={name}>{initials(name)}</AvatarFallback>
    </Avatar>
  )
}

const ICON_WORDS: [RegExp, IconSvgElement][] = [
  [/inbox|my work|approval/, InboxIcon],
  [/home|overview/, Home01Icon],
  [/dashboard/, DashboardSquare01Icon],
  [/requisition|request|document|doc|file|contract|report/, File01Icon],
  [/purchase|order|cart|checkout|shop/, ShoppingCart01Icon],
  [/receiv|package|shipment|deliver|inventory|stock|warehouse/, PackageIcon],
  [/invoice|bill|receipt/, Invoice01Icon],
  [/supplier|vendor|compan|account|organi/, Building03Icon],
  [/catalog|library|knowledge|wiki|guide|book/, Book02Icon],
  [/analytic|insight|metric|chart|stat/, Analytics01Icon],
  [/setting|setup|config|admin|preference/, Settings02Icon],
  [/people|team|member|contact|customer|user|employee|candidate/, UserGroupIcon],
  [/calendar|schedule|event|time off|leave/, Calendar03Icon],
  [/notif|alert|activity/, Notification01Icon],
  [/message|chat|conversation|comment|ticket/, Message01Icon],
  [/mail|email/, Mail01Icon],
  [/task|todo|issue|project|work/, Task01Icon],
  [/payment|payroll|expense|budget|revenue|finance|money|price/, Money01Icon],
  [/done|approved|complete|success|saved|sent/, CheckmarkCircle02Icon],
  [/search|find/, Search01Icon],
  [/folder|space|drive/, Folder01Icon],
  [/star|favou?rite/, StarIcon],
]
const iconForText = (text?: string) => {
  const l = (text ?? '').toLowerCase()
  return l ? ICON_WORDS.find(([re]) => re.test(l))?.[1] : undefined
}

export const UiIcon = ({ i, size = 'md', icon }: { i: number; size?: 'sm' | 'md'; icon?: IconSvgElement }) => (
  <span className="wf-ui-icon">
    <Ico icon={icon ?? ICONS[i % ICONS.length]} size={size === 'sm' ? 14 : 16} />
  </span>
)

export const UiCheck = ({ on, label, name = 'Select' }: { on?: boolean; label?: string; name?: string }) => (
  <Checkbox defaultChecked={!!on} aria-label={label ? undefined : name}>
    <CheckboxIndicator />
  </Checkbox>
)

const LINE_A = [34, 42, 38, 51, 47, 58, 55, 63, 60, 72, 68, 77]
const LINE_B = [22, 25, 24, 30, 28, 33, 31, 36, 35, 40, 38, 44]
const BARS = [72, 58, 49, 41, 33, 26, 18]

/** A chart drawn from fixed sample series: line, bars, funnel steps or retention curves. */
function UiChart({ kind, style }: { kind: string; style: CSSProperties }) {
  const W = 300
  const H = 120
  const y = (v: number) => H - 8 - (v / 100) * (H - 16)
  const path = (vals: number[]) => vals.map((v, i) => `${i ? 'L' : 'M'}${(i / (vals.length - 1)) * W},${y(v)}`).join(' ')
  const grid = [25, 50, 75].map((v) => <line key={v} x1={0} x2={W} y1={y(v)} y2={y(v)} className="wf-ui-chart-grid" />)
  let body: ReactNode
  if (kind === 'bars' || kind === 'funnel') {
    const vals = kind === 'funnel' ? [100, 62, 41, 23] : BARS
    const bw = W / vals.length
    body = vals.map((v, i) => (
      <rect key={i} x={i * bw + bw * 0.18} width={bw * 0.64} y={y(v)} height={H - 8 - y(v)} className={i ? 'wf-ui-chart-bar' : 'wf-ui-chart-bar wf-ui-chart-strong'} />
    ))
  } else if (kind === 'retention') {
    const curve = (start: number, k: number) => Array.from({ length: 12 }, (_, i) => start * Math.exp(-k * i) + 18)
    body = [curve(80, 0.35), curve(70, 0.42), curve(60, 0.5)].map((c, i) => <path key={i} d={path(c)} className={i ? 'wf-ui-chart-line wf-ui-chart-soft' : 'wf-ui-chart-line'} />)
  } else
    body = (
      <>
        <path d={`${path(LINE_A)} L${W},${H} L0,${H} Z`} className="wf-ui-chart-area" />
        <path d={path(LINE_A)} className="wf-ui-chart-line" />
        <path d={path(LINE_B)} className="wf-ui-chart-line wf-ui-chart-soft" />
      </>
    )
  return (
    <svg className="wf-ui-chart" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={style} role="img" aria-label="Chart">
      {grid}
      {body}
    </svg>
  )
}

/** A small picture of what the image stands for: an app screen in a theme's colours, or a soft media block. */
function UiImage({ n, hint }: { n: WireNode & { t: 'image' }; hint?: ImageHint }) {
  const style = { aspectRatio: n.h ? undefined : (n.ratio ?? '16/9'), height: n.h, width: n.w ?? '100%' }
  if (hint === 'fill') return <span className="wf-ui-fill" style={style} aria-hidden />
  if (hint === 'doc')
    return (
      <span className="wf-ui-doc" style={style} role="img" aria-label="Document preview">
        <span className="wf-ui-doc-page">
          <span className="wf-ui-shot-head" style={{ width: '45%' }} />
          {[80, 64, 72, 40, 76, 58, 68].map((w, i) => (
            <span key={i} className="wf-ui-shot-line" style={{ width: `${w}%` }} />
          ))}
        </span>
      </span>
    )
  if (hint?.startsWith('chart-')) return <UiChart kind={hint.slice(6)} style={style} />
  if (hint && hint !== 'media')
    return (
      <span className="wf-ui-shot" data-theme-hint={hint} style={style} role="img" aria-label={`${hint.replace('-', ' ')} theme preview`}>
        <span className="wf-ui-shot-side" />
        <span className="wf-ui-shot-main">
          <span className="wf-ui-shot-head" />
          <span className="wf-ui-shot-line" style={{ width: '70%' }} />
          <span className="wf-ui-shot-line" style={{ width: '55%' }} />
          <span className="wf-ui-shot-line" style={{ width: '62%' }} />
        </span>
      </span>
    )
  return (
    <span className="wf-ui-media" style={style} role="img" aria-label="Image">
      <Ico icon={Image01Icon} size={20} />
    </span>
  )
}

/** An icon button's glyph, from what its label says it does. */
function iconFor(label = '') {
  const l = label.toLowerCase()
  if (/esc|close|clear|dismiss|cancel|×|✕/.test(l)) return Cancel01Icon
  if (/search|find/.test(l)) return Search01Icon
  if (/settings|gear|config/.test(l)) return Settings02Icon
  if (/star|fav/.test(l)) return StarIcon
  if (/date|calendar/.test(l)) return Calendar03Icon
  return MoreHorizontalIcon
}

const NAMES = new WeakMap<WireNode, string>()
const LABELS = new WeakMap<WireNode, string>()
const SELECTED = new WeakMap<WireNode, number>()
/** rows that are sidebar nav items (an icon then a label); 'active' when the label is the accent one */
export const NAV = new WeakMap<WireNode, 'item' | 'active'>()
/** unlabelled values in a KPI tile: the number under a small label, and the change line under it */
export const METRIC = new WeakMap<WireNode, string>()
/** what a list is about: the text or search placeholder just before it */
const LIST_CTX = new WeakMap<WireNode, string>()
const hintText = (n: WireNode): string | undefined =>
  n.t === 'text' ? n.label : n.t === 'input' ? (n.placeholder ?? n.label) : n.t === 'tabs' ? n.items[n.active ?? 0] : 'children' in n ? n.children.map(hintText).filter(Boolean).join(' ') || undefined : undefined
const hashText = (t: string) => [...t].reduce((x, ch) => (x * 31 + ch.charCodeAt(0)) % 997, 7)
function metricFor(label: string) {
  const l = label.toLowerCase()
  const h = hashText(l)
  if (/rate|conversion|%|percent|share|margin|retention|churn|utili|adoption|csat|attainment|under contract|compliance|coverage|on-time|on time|sla met|accuracy|completion/.test(l)) return `${(12 + (h % 70) + (h % 10) / 10).toFixed(1)}%`
  if (/revenue|amount|spend|value|pipeline|arr|mrr|cost|budget|forecast|saving|bookings|\$|€/.test(l)) return `$${((20 + (h % 400)) / 10).toFixed(1)}k`
  if (/time|duration|resolution|response|cycle|lead/.test(l)) return `${1 + (h % 9)}h ${10 + (h % 50)}m`
  if (/^plan$|tier|edition/.test(l)) return 'Enterprise'
  if (/users|events|sessions|views|visits|signups|active|requests|calls/.test(l)) return (1000 + h * 37).toLocaleString('en-US')
  return String(3 + (h % 60))
}
const labels = (n: WireNode): string[] => (n.t === 'text' ? (n.label ? [n.label] : []) : 'children' in n ? n.children.flatMap(labels) : [])
const tables = (n: WireNode): WireNode[] => (n.t === 'table' && n.select ? [n] : 'children' in n ? n.children.flatMap(tables) : [])
const firstLabel = (n: WireNode): string | undefined =>
  n.t === 'text' ? n.label : 'children' in n && n.children.length ? firstLabel(n.children[0]) : undefined
const asName = (label?: string) => {
  const name = label?.replace(/\s*\(.*?\)\s*$/, '').trim()
  return name && /^[A-Z][\p{L}'’.-]*( [A-Z][\p{L}'’.-]*){0,2}$/u.test(name) ? name : undefined
}

/** An avatar shows the initials of the name written beside it, when there is one. */
export function nameAvatars(n: WireNode) {
  if (!('children' in n)) return
  if (n.children.some((c) => c.t === 'text' && /\bsquare\b/i.test(c.label ?? ''))) for (const c of n.children) if (c.t === 'avatar') SQUARE.add(c)
  const count = n.children.flatMap(labels).map((l) => /^(\d+)\s+selected/i.exec(l)?.[1]).find(Boolean)
  if (count) for (const t of n.children.flatMap(tables)) if (!SELECTED.has(t)) SELECTED.set(t, Number(count))
  const [a, b] = n.children
  const [k0, k1, k2] = n.children
  if (n.t === 'stack' && k0?.t === 'text' && k0.label && k0.size === 'xs' && k1?.t === 'text' && !k1.label && (k1.size === 'xl' || k1.size === 'lg')) {
    METRIC.set(k1, metricFor(k0.label))
    const h = hashText(k0.label)
    if (k2?.t === 'text' && !k2.label) METRIC.set(k2, `${h % 3 ? '+' : '-'}${(1 + (h % 90) / 10).toFixed(1)}% vs last period`)
  }
  if (n.t === 'row' && n.children.length === 2 && a.t === 'icon' && b.t === 'text' && b.label) NAV.set(n, b.tone === 'accent' ? 'active' : 'item')
  n.children.forEach((c, i) => {
    if (c.t === 'list') {
      const ctx = n.children.slice(0, i).reverse().map(hintText).find(Boolean) ?? hintText(n)
      if (ctx) LIST_CTX.set(c, ctx)
    }
    if (c.t === 'avatar' || c.t === 'icon') {
      const next = n.children.slice(i + 1).find((x) => x.t !== 'avatar' && x.t !== 'icon' && x.t !== 'spacer')
      const label = next && firstLabel(next)
      if (label) LABELS.set(c, label)
      const name = c.t === 'avatar' && asName(label)
      if (name && !NAMES.has(c)) NAMES.set(c, name)
    }
    nameAvatars(c)
  })
}

/** Which columns a table drops first when its box is narrow, and the widths at which it does. */
function fitColumns(heads: string[], cells: string[][], select: boolean) {
  const score = (h: string) =>
    /total/i.test(h) ? 3 : /amount|price|status|waiting|due|date/i.test(h) ? 2 : /cost cent|code|ref|zone|source|email|id\b|created|updated/i.test(h) ? 0 : 1
  const order = heads
    .map((h, c) => ({ c, s: score(h) }))
    .filter((x) => x.c > 0)
    .sort((a, b) => a.s - b.s || b.c - a.c)
  const rank = heads.map(() => 0)
  order.slice(0, 3).forEach((x, i) => (rank[x.c] = i + 1))
  const GAP = 14
  // the first column truncates to FIRST_MIN before any column is dropped
  const FIRST_MIN = 96
  const width = heads.map((h, c) => (c === 0 ? FIRST_MIN : Math.max(h.length * 7, ...cells.map((line) => line[c].length * 6.6))) + GAP)
  const base = 24 + (select ? 20 + GAP : 0)
  const shown = (level: number) => heads.map((_, c) => c).filter((c) => !rank[c] || rank[c] > level)
  const need = (level: number) => base + shown(level).reduce((sum, c) => sum + width[c], 0)
  const template = (level: number) =>
    `${select ? '20px ' : ''}${shown(level)
      .map((c) => (c === 0 ? `minmax(${FIRST_MIN}px, max-content)` : 'minmax(max-content, 1fr)'))
      .join(' ')}`
  const css = (id: string) =>
    [1, 2, 3]
      .filter((level) => order.length >= level)
      .map(
        (level) =>
          `@container (max-width:${Math.ceil(need(level - 1))}px){#${id}{grid-template-columns:${template(level)} !important}#${id} [data-drop="${level}"]{display:none}}`,
      )
      .join('')
  return { rank, template, css }
}

/** UI rendering of a leaf node; undefined for containers, which the wireframe renderer lays out. */
export function renderUiLeaf(n: WireNode, seq: UiSeq, opts: { inRow?: boolean; inStack?: boolean; hint?: ImageHint }): ReactNode | undefined {
  switch (n.t) {
    case 'button': {
      const variant = n.variant ?? 'secondary'
      if (variant === 'icon')
        return (
          <Button className="wf-ui-btn" data-kind="icon" aria-label={n.label ?? 'More'} title={n.label}>
            <Ico icon={iconFor(n.label)} />
          </Button>
        )
      return (
        <Button className="wf-ui-btn" data-kind={variant} data-variant={variant === 'primary' ? 'solid' : undefined}>
          {n.label ?? (variant === 'primary' ? 'Save' : 'Action')}
        </Button>
      )
    }
    case 'input': {
      const name = n.label ?? n.placeholder ?? 'Field'
      let control: ReactNode
      if (n.multiline) control = <Textarea aria-label={name} placeholder={n.placeholder} rows={3} className="wf-ui-input" />
      else if (n.icon === 'chevron') {
        const value = n.placeholder ?? 'Choose…'
        control = (
          <Select defaultValue={value} items={[{ value, label: value }]}>
            <SelectTrigger aria-label={name} className="wf-ui-input">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={value}>{value}</SelectItem>
            </SelectContent>
          </Select>
        )
      } else
        control = (
          <InputGroup className="wf-ui-input">
            {n.icon === 'search' && <Ico icon={Search01Icon} size={14} />}
            <Input aria-label={name} placeholder={n.placeholder ?? (n.icon === 'search' ? 'Search' : '')} />
            {n.icon === 'calendar' && <Ico icon={Calendar03Icon} size={14} />}
          </InputGroup>
        )
      return (
        <>
          {n.label && <span className="wf-ui-flabel">{n.label}</span>}
          {control}
        </>
      )
    }
    case 'image':
      return <UiImage n={n} hint={opts.hint} />
    case 'avatar':
      return <UiAvatar i={seq.n++} size={n.size} square={SQUARE.has(n)} person={NAMES.get(n) ?? LABELS.get(n)?.replace(/[^\p{L}\s]/gu, ' ').trim()} />
    case 'icon':
      return <UiIcon i={seq.n++} size={n.size} icon={iconForText(LABELS.get(n))} />
    case 'chip':
      return (
        <span className="wf-ui-chip" data-active={n.active ? '' : undefined} data-nav={opts.inStack ? '' : undefined}>
          {n.label ?? sampleTag(seq.n++)}
          {n.removable && <Ico icon={Cancel01Icon} size={12} />}
        </span>
      )
    case 'badge':
      return <span className="wf-ui-badge" data-tone={n.tone && n.tone !== 'default' ? n.tone : undefined}>{n.label ?? sampleBadge(seq.n++)}</span>
    case 'checkbox':
      return (
        <label className="wf-ui-toggle">
          <UiCheck on={n.on} label={n.label} />
          {n.label}
        </label>
      )
    case 'radio':
      return (
        <RadioGroup defaultValue={n.on ? 'on' : undefined} aria-label={n.label ?? 'Option'} className="wf-ui-radio">
          <label className="wf-ui-toggle">
            <Radio value="on">
              <RadioIndicator />
            </Radio>
            {n.label}
          </label>
        </RadioGroup>
      )
    case 'switch':
      return (
        <label className="wf-ui-toggle">
          <Switch defaultChecked={!!n.on} aria-label={n.label ? undefined : 'Toggle'}>
            <SwitchThumb />
          </Switch>
          {n.label}
        </label>
      )
    case 'tabs': {
      const active = String(Math.min(n.active ?? 0, n.items.length - 1))
      if (n.style === 'pill')
        return (
          <SegmentedControl aria-label="View" defaultValue={active} className="wf-ui-seg">
            <SegmentedControlIndicator />
            {n.items.map((item, i) => (
              <SegmentedControlItem key={`${i}-${item}`} value={String(i)}>
                {item}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        )
      return (
        <Tabs defaultValue={active} className="wf-ui-tabs">
          <TabsList aria-label="Sections">
            {n.items.map((item, i) => (
              <TabsTab key={`${i}-${item}`} value={String(i)}>
                {item}
              </TabsTab>
            ))}
          </TabsList>
        </Tabs>
      )
    }
    case 'divider':
      return <Separator orientation={n.vertical ? 'vertical' : 'horizontal'} className="wf-ui-sep" />
    case 'progress':
      return (
        <Progress value={Math.min(100, Math.max(0, n.value ?? 45))} aria-label="Progress" className="wf-ui-progress">
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
      )
    case 'table': {
      const cols = Math.max(1, n.cols)
      const rows = Math.max(0, n.rows)
      const heads = Array.from({ length: cols }, (_, c) => n.header?.[c] ?? ['Name', 'Owner', 'Status', 'Updated', 'Amount'][c % 5])
      const cells = Array.from({ length: rows }, (_, r) => heads.map((h, c) => sampleCell(h, r, c, seq.domain)))
      const picked = SELECTED.get(n) ?? 1
      const id = `wf-t${seq.n++}`
      const plan = fitColumns(heads, cells, !!n.select)
      const num = (h: string) => (/amount|total|price|qty|quantity|waiting|\$|€/i.test(h) ? '' : undefined)
      return (
        <div className="wf-ui-table" id={id} role="table" style={{ gridTemplateColumns: plan.template(0) }}>
          <style>{plan.css(id)}</style>
          <div className="wf-ui-tr" data-head="" role="row">
            {n.select && <UiCheck name="Select all" on={picked > 0} />}
            {heads.map((h, c) => (
              <span key={`${c}-${h}`} role="columnheader" data-num={num(h)} data-drop={plan.rank[c] || undefined}>
                {h}
              </span>
            ))}
          </div>
          {cells.map((line, r) => {
            const on = n.select && r < picked && r < rows - 1
            return (
              <div key={r} className="wf-ui-tr" role="row" data-selected={on ? '' : undefined}>
                {n.select && <UiCheck on={on} />}
                {line.map((text, c) => (
                  <span key={`${c}-${heads[c]}`} role="cell" data-num={num(heads[c])} data-drop={plan.rank[c] || undefined}>
                    {text}
                  </span>
                ))}
              </div>
            )
          })}
        </div>
      )
    }
    case 'list': {
      const leading = n.leading ?? 'none'
      const trailing = n.trailing ?? 'none'
      return (
        <div className="wf-ui-list">
          {Array.from({ length: Math.max(0, n.rows) }, (_, r) => (
            <div key={r} className="wf-ui-li">
              {leading === 'avatar' && <UiAvatar i={r + 3} size={n.lines === 2 ? 'lg' : 'md'} />}
              {leading === 'icon' && <UiIcon i={r} />}
              {leading === 'checkbox' && <UiCheck on={r === 0} />}
              <span className="wf-ui-li-text">
                <span>{sampleListRow(r, LIST_CTX.get(n), seq.domain).title}</span>
                {n.lines === 2 && <span className="wf-ui-meta">{sampleListRow(r, LIST_CTX.get(n), seq.domain).meta}</span>}
              </span>
              {trailing === 'chevron' && <Ico icon={ArrowRight01Icon} size={14} />}
              {trailing === 'badge' && <span className="wf-ui-badge">{sampleBadge(r)}</span>}
              {trailing === 'button' && <Button className="wf-ui-btn" data-kind="secondary">Open</Button>}
            </div>
          ))}
        </div>
      )
    }
    default:
      return undefined
  }
}

/** The tick on a selected card. */
export const SelectedTick = () => (
  <span className="wf-ui-tick" aria-hidden>
    <Ico icon={Tick02Icon} size={12} />
  </span>
)

export const ChevronDown = () => <Ico icon={ArrowDown01Icon} size={14} />
