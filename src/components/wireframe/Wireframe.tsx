import { cloneElement, isValidElement, useMemo, type CSSProperties, type ReactElement, type ReactNode } from 'react'
import type { Gap, WireNode } from '#/lib/types'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown01Icon, ArrowRight01Icon, Calendar03Icon, Cancel01Icon, Search01Icon } from '@hugeicons/core-free-icons'
import { findHighlightTargets, isRegionPart } from './highlight'
import { WIREFRAME_CSS } from './styles'
import { sampleBadge, sampleCell, sampleMeta, sampleSentence, sampleTitle } from './sample'
import { METRIC, NAV, SelectedTick, imageHint, nameAvatars, renderUiLeaf } from './ui'
import type { ImageHint, UiSeq } from './ui'

export { findHighlightTargets, diffNodes } from './highlight'

export interface WireframeProps {
  node: WireNode
  /** sm = card thumbnail (~260px wide), md = grid (~420px), lg = detail (~720px) */
  size?: 'sm' | 'md' | 'lg'
  frame?: 'desktop' | 'mobile' | 'component'
  className?: string
  /** Outline the nodes for this part name (an anatomy entry) or node `note`. */
  highlight?: string
  /** exact nodes to outline, e.g. the part that differs between a good and a bad example */
  highlightNodes?: WireNode[]
  /** Accessible description. Without it the wireframe is hidden from assistive tech. */
  label?: string
  /** Part names: each part's one distinct matched node gets `data-part="<name>"`, so an overlay can find and annotate it. */
  markers?: string[]
  /** "sample" fills table cells and list rows with plausible text instead of grey bars (the UI view). */
  /** bars: grey filler rows; sample: realistic filler text; structure: like bars, and long text becomes bars too */
  content?: 'bars' | 'sample' | 'structure'
  /** product domain (a blueprint's), so sample text in the UI view reads in that domain's words */
  domain?: string
}

const GAP = [0, 4, 8, 14, 20]
const PAD = [0, 6, 12, 18, 24]
const vpx = (n: number) => `calc(var(--px) * ${n})`
const gap = (g?: Gap) => (g ? vpx(GAP[g]) : undefined)
const pad = (g?: Gap) => (g ? vpx(PAD[g]) : undefined)
/** "120px" in the DSL means 120 virtual pixels of the frame, so it scales with the wireframe. */
const css = (v?: string) => (v ? v.replace(/(-?\d*\.?\d+)px/g, (_, n) => vpx(Number(n))) : undefined)
/** Stable pseudo-random widths, so server and client render the same bars. */
const jitter = (a: number, b: number, min = 35, span = 50) => min + ((a * 37 + b * 53 + 11) % span)
const ALIGN = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch' } as const
const JUSTIFY = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' } as const
const TEXT_H = { xs: 5, sm: 7, md: 9, lg: 13, xl: 18 } as const

interface Ctx {
  labels: boolean
  hl: Set<WireNode>
  sheet?: boolean
  inRow?: boolean
  /** the parent lays children out in a column (a stack) */
  inStack?: boolean
  /** the enclosing row's gap, so a growing spacer can give its own gap back */
  rowGap?: string
  /** the root of a fixed-height frame: its last box takes the leftover space */
  fill?: boolean
  /** a fixed-height page frame (desktop, mobile); component frames size to content and never grow a box implicitly */
  page?: boolean
  forceGrow?: boolean
  /** grown by the body rule, not by the layout: fills spare height but never shrinks below its content */
  softGrow?: boolean
  /** a row of 3+ fixed-width stacks (board columns): they shrink to fit instead of overflowing */
  shrinkCols?: boolean
  marks: Map<WireNode, string>
  sample?: boolean
  structure?: boolean
  /** UI view: real ui-sdk controls at 1 virtual px = 1 css px, scaled to fit by the preview */
  ui?: boolean
  seq: UiSeq
  /** what images in the current card stand for */
  hint?: ImageHint
}

const isBox = (c: WireNode) => (c.t === 'row' || c.t === 'stack' || c.t === 'grid') && !('h' in c && c.h)
const isBar = (c: WireNode) => (c.t === 'row' || c.t === 'stack') && c.frame === 'bar'
const isContainer = (c: WireNode) => c.t === 'row' || c.t === 'stack' || c.t === 'grid'
const isDock = (c: WireNode) => c.t === 'overlay' && c.scrim === false && (c.place === 'right' || c.place === 'left') && (c.size ?? 'sheet') !== 'floating'

/** In a stack with no grow child, the last box (the body) takes the leftover height when it follows a bar or the stack fills its frame. */
function growIndex(n: WireNode & { t: 'stack' | 'row' }, fill: boolean): number {
  if (n.t !== 'stack' || n.align === 'center' || n.children.some((c) => 'grow' in c && c.grow)) return -1
  for (let i = n.children.length - 1; i >= 0; i--) {
    const c = n.children[i]
    if (!isBox(c) || isBar(c)) continue
    // a row of plain items (a breadcrumb trail, a button row) is not a body area: never stretch it
    if (c.t === 'row' && !c.children.some(isContainer)) return -1
    if (fill || n.children.slice(0, i).some(isBar)) return i
    return -1
  }
  return -1
}

const hlAttr = (ctx: Ctx, n: WireNode) => ({
  ...(ctx.hl.has(n) ? { 'data-hl': '' } : {}),
  ...('subject' in n && n.subject ? { 'data-subject': '' } : {}),
})

function Label({ text, size, tone, wrap, match, lines }: { text: string; size?: string; tone?: string; wrap?: boolean; match?: string; lines?: number }) {
  const at = match ? text.toLowerCase().indexOf(match.toLowerCase()) : -1
  return (
    <span className="wf-label" data-size={size} data-tone={tone} data-wrap={wrap ? '' : undefined} data-lines={lines && lines > 1 ? lines : undefined}>
      {at < 0 ? (
        text
      ) : (
        <>
          {text.slice(0, at)}
          <mark className="wf-match">{text.slice(at, at + match!.length)}</mark>
          {text.slice(at + match!.length)}
        </>
      )}
    </span>
  )
}

/** Text of a label, or a grey bar whose length follows the label's length. */
function Words({ ctx, text, fallback, k = 0 }: { ctx: Ctx; text?: string; fallback: number; k?: number }) {
  if (text && ctx.labels) return <Label text={text} />
  const w = text ? Math.min(Math.max(text.length * 5.5, 18), 150) : fallback + (k % 3) * 8
  return <span className="wf-bar" style={{ width: vpx(w) }} />
}

const SearchIcon = () => <HugeiconsIcon icon={Search01Icon} className="wf-svg" strokeWidth={1.5} aria-hidden />
const CalendarIcon = () => <HugeiconsIcon icon={Calendar03Icon} className="wf-svg" strokeWidth={1.5} aria-hidden />
const Chevron = ({ className = 'wf-svg', dir = 'down' }: { className?: string; dir?: 'down' | 'right' }) => (
  <HugeiconsIcon icon={dir === 'down' ? ArrowDown01Icon : ArrowRight01Icon} className={className} strokeWidth={1.5} aria-hidden />
)
const XIcon = () => <HugeiconsIcon icon={Cancel01Icon} className="wf-x" strokeWidth={1.5} aria-hidden />

/** Renders a node and tags it with its anatomy part name, if it is one. */
function render(n: WireNode, ctx: Ctx, key?: string | number): ReactNode {
  const el = renderNode(n, ctx, key)
  const part = ctx.marks.get(n)
  if (!part || !isValidElement(el)) return el
  return cloneElement(el as ReactElement, { 'data-part': part } as object)
}

/** One distinct node per part: the best-tier match not already taken by an earlier part. Parts without one get none. */
export function assignPartTargets(node: WireNode, parts: string[] | undefined): Map<WireNode, string> {
  const m = new Map<WireNode, string>()
  for (const part of parts ?? []) {
    const free = [...findHighlightTargets(node, part)].filter((t) => !m.has(t))
    for (const t of isRegionPart(part) ? free : free.slice(0, 1)) m.set(t, part)
  }
  return m
}

function renderNode(n: WireNode, ctx: Ctx, key?: string | number): ReactNode {
  if (ctx.ui && n.t !== 'text' && n.t !== 'spacer') {
    const leaf = renderUiLeaf(n, ctx.seq, { inRow: ctx.inRow, inStack: ctx.inStack, hint: ctx.hint })
    if (leaf !== undefined) {
      const field = n.t === 'input'
      const f = n as { w?: string; grow?: boolean }
      return (
        <span
          key={key}
          className={field ? (f.grow ? 'wf-field wf-grow' : 'wf-field') : 'wf-ui-leaf'}
          data-t={n.t}
          style={field ? { width: css(f.w), flex: f.grow ? undefined : f.w ? 'none' : ctx.inRow ? '1 1 auto' : 'none' } : n.t === 'table' || n.t === 'list' || n.t === 'progress' || n.t === 'tabs' ? { alignSelf: 'stretch' } : n.t === 'button' && n.w ? { width: css(n.w), flex: 'none' } : undefined}
          {...hlAttr(ctx, n)}
        >
          {leaf}
        </span>
      )
    }
  }
  switch (n.t) {
    case 'stack':
    case 'row': {
      const frame = ctx.sheet && n.frame === 'card' ? undefined : n.frame !== 'none' ? n.frame : undefined
      const style: CSSProperties = {
        gap: gap(n.gap),
        padding: pad(n.pad),
        alignItems: n.align ? ALIGN[n.align] : n.t === 'row' ? (n.children.some(isContainer) ? 'stretch' : 'center') : undefined,
        justifyContent: n.justify ? JUSTIFY[n.justify] : undefined,
        width: ctx.sheet ? undefined : css(n.w),
        height: ctx.sheet ? undefined : css(n.h),
        flexShrink: !ctx.sheet && (n.w || n.h) ? (ctx.shrinkCols && n.t === 'stack' ? 1 : 0) : undefined,
        flexBasis: !ctx.sheet && ctx.inRow && n.t === 'stack' && n.w ? css(n.w) : undefined,
        minWidth: ctx.shrinkCols && n.t === 'stack' && n.w ? 0 : undefined,
      }
      const grows = n.grow || ctx.forceGrow
      const g = ctx.page ? growIndex(n, !!ctx.fill) : -1
      const inner = {
        ...ctx,
        sheet: false,
        inRow: n.t === 'row',
        inStack: n.t === 'stack',
        rowGap: n.t === 'row' ? gap(n.gap) : undefined,
        fill: false,
        forceGrow: false,
        softGrow: false,
        shrinkCols: n.t === 'row' && n.children.filter((c) => c.t === 'stack' && c.w).length >= 3,
      }
      if (ctx.ui) {
        inner.hint = imageHint(n) ?? ctx.hint
        // a side panel with no scrim docks beside the content instead of covering it
        const dock = n.t === 'stack' ? n.children.find(isDock) : undefined
        const dw = dock && dock.t === 'overlay' && dock.children[0] && 'w' in dock.children[0] && typeof dock.children[0].w === 'string' ? dock.children[0].w : undefined
        if (dock && dock.t === 'overlay' && dw) style[dock.place === 'left' ? 'paddingLeft' : 'paddingRight'] = `calc(${css(dw)} + ${gap(n.pad ?? 2)})`
        const scale = n.children.find((c) => c.t === 'grid' && typeof c.cols === 'number' && c.note === 'Time scale')
        if (scale && scale.t === 'grid') (style as Record<string, unknown>)['--tl-cols'] = scale.cols
      }
      const kids = n.children.map((c, i) =>
        render(c, i === g ? { ...inner, forceGrow: true, softGrow: true } : inner, i),
      )
      const selected = ctx.ui && n.tone === 'accent' && frame === 'card'
      return (
        <div
          key={key}
          className={grows ? 'wf-box wf-grow' : 'wf-box'}
          data-soft={grows && !n.grow && ctx.softGrow ? '' : undefined}
          data-dir={n.t}
          data-frame={frame}
          data-tone={n.tone !== 'default' ? n.tone : undefined}
          data-wrap={n.wrap ? '' : undefined}
          data-note={n.note}
          style={style}
          data-selected={selected ? '' : undefined}
          data-nav={ctx.ui ? NAV.get(n) : undefined}
          {...hlAttr(ctx, n)}
        >
          {kids}
          {selected && <SelectedTick />}
        </div>
      )
    }
    case 'grid':
      return (
        <div
          key={key}
          className={n.grow || ctx.forceGrow ? 'wf-grid wf-grow' : 'wf-grid'}
          data-soft={!n.grow && ctx.softGrow ? '' : undefined}
          data-note={n.note}
          style={{
            gridTemplateColumns: typeof n.cols === 'number' ? `repeat(${n.cols}, minmax(0, 1fr))` : css(n.cols),
            gap: gap(n.gap ?? 2),
            padding: pad(n.pad),
            alignItems: ctx.ui && !n.children.some(isContainer) ? 'center' : undefined,
          }}
          {...hlAttr(ctx, n)}
        >
          {n.children.map((c, i) => render(c, { ...ctx, inRow: false, inStack: false, fill: false, forceGrow: false }, i))}
        </div>
      )
    case 'overlay': {
      const place = n.place ?? 'center'
      // corners float by default; edges are full-length sheets unless asked to float
      const floating = (n.size ?? (place.includes('-') ? 'floating' : 'sheet')) === 'floating' && place !== 'center'
      const first = n.children[0]
      const w = first && 'w' in first && typeof first.w === 'string' ? css(first.w) : undefined
      const h = first && 'h' in first && typeof first.h === 'string' ? css(first.h) : undefined
      return (
        <div
          key={key}
          className="wf-overlay"
          data-place={place}
          data-size={floating ? 'floating' : undefined}
          data-scrim={n.scrim === false ? 'off' : undefined}
          data-dock={ctx.ui && isDock(n) ? '' : undefined}
          data-sized={!floating && w && (place === 'top' || place === 'bottom') ? '' : undefined}
          data-note={n.note}
          {...hlAttr(ctx, n)}
        >
          <div className="wf-sheet" style={{ width: w ? `min(${w}, 100%)` : undefined, height: h }}>
            {n.children.map((c, i) => render(c, { ...ctx, sheet: true, inRow: false, inStack: false, fill: false, forceGrow: false }, i))}
          </div>
        </div>
      )
    }
    case 'text': {
      const size = n.size ?? 'sm'
      const tone = n.tone !== 'default' ? n.tone : undefined
      const structural = ctx.structure && size !== 'lg' && size !== 'xl' && (n.label?.trim().split(/\s+/).length ?? 0) > 3
      let label = n.label ?? (ctx.ui ? METRIC.get(n) : undefined)
      if (ctx.ui && !label) {
        const k = ctx.seq.n++
        const d = ctx.seq.domain
        label = size === 'lg' || size === 'xl' ? sampleTitle(k, d) : (n.lines ?? 1) > 1 ? sampleSentence(k, n.lines, d) : size === 'xs' ? sampleMeta(k, d) : sampleTitle(k, d)
      }
      if (label && ctx.labels && !structural) {
        return (
          <span key={key} {...hlAttr(ctx, n)} className="wf-bars" style={ctx.inRow && size === 'xs' ? { flex: '0 1 auto', minWidth: 0, maxWidth: '100%' } : { minWidth: n.w ? `min(${n.w}%, 100%)` : undefined, maxWidth: '100%' }}>
            {/* small meta in a row gives way first, on one line with an ellipsis, so it never breaks mid-word */}
            <Label text={label} size={size} tone={tone} match={n.match} wrap={!(ctx.inRow && size === 'xs')} lines={ctx.ui ? n.lines : undefined} />
          </span>
        )
      }
      const lines = Math.max(1, n.lines ?? 1)
      const h = TEXT_H[size]
      const strong = size === 'lg' || size === 'xl'
      return (
        <span
          key={key}
          className="wf-bars"
          style={{
            gap: vpx(h * 0.75),
            width: n.w ? `${n.w}%` : structural && n.label ? `min(100%, ${vpx(Math.min(n.label.length * 5.5, 420))})` : lines > 1 ? '100%' : `${jitter(h, lines, 40, 40)}%`,
            paddingBlock: vpx(2),
          }}
          {...hlAttr(ctx, n)}
        >
          {Array.from({ length: lines }, (_, i) => (
            <span
              key={i}
              className="wf-bar"
              data-tone={tone ?? (strong ? 'inverse' : undefined)}
              style={{ height: vpx(h), width: lines > 1 && i === lines - 1 ? '62%' : '100%' }}
            />
          ))}
        </span>
      )
    }
    case 'button': {
      const variant = n.variant ?? 'secondary'
      return (
        <span key={key} className="wf-btn" data-variant={variant} style={{ width: css(n.w) }} {...hlAttr(ctx, n)}>
          {variant === 'icon' ? <span className="wf-glyph" /> : <Words ctx={ctx} text={n.label} fallback={44} />}
        </span>
      )
    }
    case 'input': {
      const box = (
        <span className="wf-input" data-multiline={n.multiline ? '' : undefined}>
          {n.icon === 'search' && <SearchIcon />}
          {n.placeholder && ctx.labels ? (
            <Label text={n.placeholder} />
          ) : (
            <span className="wf-bar" style={{ width: n.placeholder ? vpx(Math.min(n.placeholder.length * 5, 160)) : '40%' }} />
          )}
          {(n.icon === 'calendar' || n.icon === 'chevron') && <span style={{ flex: 1 }} />}
          {n.icon === 'calendar' && <CalendarIcon />}
          {n.icon === 'chevron' && <Chevron />}
        </span>
      )
      return (
        <span
          key={key}
          className={n.grow ? 'wf-field wf-grow' : 'wf-field'}
          style={{ width: css(n.w), flex: n.grow ? undefined : n.w ? 'none' : ctx.inRow ? '1 1 auto' : 'none' }}
          {...hlAttr(ctx, n)}
        >
          {n.label && (ctx.labels ? <Label text={n.label} size="xs" /> : <span className="wf-bar" style={{ width: vpx(Math.min(n.label.length * 4.5, 120)), height: vpx(5) }} />)}
          {box}
        </span>
      )
    }
    case 'image':
      return (
        <span
          key={key}
          className="wf-img"
          style={{ aspectRatio: n.h ? undefined : (n.ratio ?? '16/9'), height: css(n.h), width: css(n.w) ?? '100%' }}
          {...hlAttr(ctx, n)}
        >
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" aria-hidden>
            <path d="M0 0L100 100M100 0L0 100" vectorEffect="non-scaling-stroke" />
          </svg>
        </span>
      )
    case 'avatar': {
      const s = { sm: 18, md: 24, lg: 36 }[n.size ?? 'md']
      return <span key={key} className="wf-avatar" style={{ width: vpx(s), height: vpx(s) }} {...hlAttr(ctx, n)} />
    }
    case 'icon': {
      const s = n.size === 'sm' ? 11 : 15
      return <span key={key} className="wf-icon" style={{ width: vpx(s), height: vpx(s) }} {...hlAttr(ctx, n)} />
    }
    case 'chip':
      return (
        <span key={key} className="wf-chip" data-active={n.active ? '' : undefined} {...hlAttr(ctx, n)}>
          <Words ctx={ctx} text={n.label} fallback={36} />
          {n.removable && <XIcon />}
        </span>
      )
    case 'badge':
      return (
        <span key={key} className="wf-badge" data-tone={n.tone !== 'default' ? n.tone : undefined} {...hlAttr(ctx, n)}>
          {n.label && ctx.labels ? <Label text={n.label} /> : <span className="wf-bar" style={{ width: vpx(n.label ? Math.min(n.label.length * 4, 60) : 10) }} />}
        </span>
      )
    case 'checkbox':
    case 'radio':
    case 'switch':
      return (
        <span key={key} className="wf-toggle" {...hlAttr(ctx, n)}>
          {n.t === 'switch' ? (
            <span className="wf-switch" data-on={n.on ? '' : undefined} />
          ) : (
            <span className="wf-box-ctl" data-kind={n.t} data-on={n.on ? '' : undefined} />
          )}
          {n.label !== undefined && <Words ctx={ctx} text={n.label} fallback={50} />}
        </span>
      )
    case 'tabs': {
      const style = n.style ?? 'underline'
      const active = n.active ?? 0
      return (
        <div key={key} className="wf-tabs" data-style={style} {...hlAttr(ctx, n)}>
          {n.items.map((item, i) => (
            <span key={`${i}-${item}`} className="wf-tab" data-active={i === active ? '' : undefined}>
              <Words ctx={ctx} text={item} fallback={40} k={i} />
            </span>
          ))}
        </div>
      )
    }
    case 'divider':
      return <span key={key} className="wf-divider" data-vertical={n.vertical ? '' : undefined} {...hlAttr(ctx, n)} />
    case 'spacer':
      // a growing spacer in a row takes no gap of its own, so it costs nothing when the row is tight
      return (
        <span
          key={key}
          className="wf-spacer"
          style={{
            flex: n.grow ? '1 1 0' : 'none',
            height: css(n.h) ?? (n.grow ? undefined : vpx(8)),
            marginInlineStart: n.grow && ctx.inRow && ctx.rowGap ? `calc(-1 * ${ctx.rowGap})` : undefined,
          }}
        />
      )
    case 'progress':
      return (
        <span key={key} className="wf-progress" style={{ width: '100%' }} {...hlAttr(ctx, n)}>
          <span style={{ width: `${Math.min(100, Math.max(0, n.value ?? 45))}%` }} />
        </span>
      )
    case 'table': {
      const cols = Math.max(1, n.cols)
      const template = `${n.select ? `${vpx(13)} ` : ''}minmax(0, 1.6fr) repeat(${cols - 1}, minmax(0, 1fr))`.replace(' repeat(0, minmax(0, 1fr))', '')
      const cell = (r: number, c: number) =>
        ctx.sample && ctx.labels ? (
          <span key={c} className="wf-label" data-cell="">
            {sampleCell(n.header?.[c], r, c)}
          </span>
        ) : (
          <span key={c} className="wf-bar" style={{ width: `${jitter(r, c, c === 0 ? 50 : 30, 45)}%` }} />
        )
      return (
        <div key={key} className="wf-table" {...hlAttr(ctx, n)}>
          <div className="wf-tr" data-head="" style={{ gridTemplateColumns: template }}>
            {n.select && <span className="wf-box-ctl" data-kind="checkbox" />}
            {Array.from({ length: cols }, (_, c) => {
              const h = n.header?.[c]
              return h && ctx.labels ? <Label key={c} text={h} /> : <span key={c} className="wf-bar" style={{ width: `${jitter(9, c, 30, 30)}%` }} />
            })}
          </div>
          {Array.from({ length: Math.max(0, n.rows) }, (_, r) => (
            <div key={r} className="wf-tr" style={{ gridTemplateColumns: template }}>
              {n.select && <span className="wf-box-ctl" data-kind="checkbox" />}
              {Array.from({ length: cols }, (_, c) => cell(r, c))}
            </div>
          ))}
        </div>
      )
    }
    case 'list': {
      const leading = n.leading ?? 'none'
      const trailing = n.trailing ?? 'none'
      return (
        <div key={key} className="wf-list" {...hlAttr(ctx, n)}>
          {Array.from({ length: Math.max(0, n.rows) }, (_, r) => (
            <div key={r} className="wf-li">
              {leading === 'avatar' && <span className="wf-avatar" style={{ width: vpx(n.lines === 2 ? 28 : 20), height: vpx(n.lines === 2 ? 28 : 20) }} />}
              {leading === 'icon' && <span className="wf-icon" style={{ width: vpx(15), height: vpx(15) }} />}
              {leading === 'checkbox' && <span className="wf-box-ctl" data-kind="checkbox" />}
              {ctx.sample && ctx.labels ? (
                <span className="wf-bars">
                  <span className="wf-label">{sampleTitle(r)}</span>
                  {n.lines === 2 && (
                    <span className="wf-label" data-size="xs">
                      {sampleMeta(r)}
                    </span>
                  )}
                </span>
              ) : (
                <span className="wf-bars">
                  <span className="wf-bar" style={{ width: `${jitter(r, 1, 40, 40)}%` }} />
                  {n.lines === 2 && <span className="wf-bar" style={{ width: `${jitter(r, 2, 50, 35)}%` }} />}
                </span>
              )}
              {trailing === 'chevron' && <Chevron className="wf-chev" dir="right" />}
              {trailing === 'badge' && (
                <span className="wf-badge">
                  {ctx.sample && ctx.labels ? <span className="wf-label">{sampleBadge(r)}</span> : <span className="wf-bar" style={{ width: vpx(14) }} />}
                </span>
              )}
              {trailing === 'button' && (
                <span className="wf-btn" data-variant="secondary" style={{ height: vpx(22) }}>
                  <span className="wf-bar" style={{ width: vpx(26) }} />
                </span>
              )}
            </div>
          ))}
        </div>
      )
    }
  }
}

/** A calm grayscale schematic of a `WireNode` tree. Pure and server-renderable. */
export function Wireframe({ node, size = 'md', frame = 'desktop', className, highlight, highlightNodes, label, markers, content = 'bars', domain }: WireframeProps) {
  const hl = useMemo(() => (highlightNodes ? new Set(highlightNodes) : findHighlightTargets(node, highlight)), [node, highlight, highlightNodes])
  const marks = useMemo(() => assignPartTargets(node, markers), [node, markers])
  const ui = content === 'sample'
  if (ui) nameAvatars(node)
  const ctx: Ctx = { labels: size !== 'sm', hl, marks, sample: ui, structure: content === 'structure', fill: frame !== 'component', page: frame !== 'component', ui, seq: { n: 0, domain } }
  const rootW = frame === 'component' && 'w' in node && typeof node.w === 'string' && /^\d+(\.\d+)?px$/.test(node.w) ? parseFloat(node.w) : 0
  return (
    <div
      className={className ? `wf-frame ${className}` : 'wf-frame'}
      style={rootW ? ({ '--wf-vw': rootW + 32, maxWidth: Math.round((rootW + 32) * 1.1) + 2 } as CSSProperties) : undefined}
      data-frame={frame}
      data-size={size}
      data-ui={ui ? '' : undefined}
      data-dim={hl.size ? '' : undefined}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <style href="design-lookup-wireframe" precedence="default">
        {WIREFRAME_CSS}
      </style>
      <div className="wf-canvas">
        {frame !== 'component' && !ui && (
          <div className="wf-chrome" aria-hidden>
            {frame === 'desktop' && (
              <>
                <i />
                <i />
                <i />
              </>
            )}
            <b />
          </div>
        )}
        <div className="wf-root">{render(node, { ...ctx, forceGrow: frame !== 'component' })}</div>
      </div>
    </div>
  )
}

export default Wireframe
