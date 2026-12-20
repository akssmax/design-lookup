import { Component, Suspense, useCallback, useEffect, useRef, useState, type ComponentType, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react'
import type { WireNode } from '#/lib/types'
import { Wireframe } from '#/components/wireframe/Wireframe'
import { SegmentedControl } from '#/components/ui/SegmentedControl'
import { getLiveExample, type LiveExampleEntry } from '#/examples'
import { useHydrated } from '#/examples/hydrated'
import { PREVIEW_OPTIONS, usePreviewMode, type PreviewMode } from './preview-mode'

interface Box {
  name: string
  x: number
  y: number
  w: number
  h: number
}

interface Measure {
  items: Box[]
  width: number
  height: number
  stageWidth: number
  stageHeight: number
}

const EMPTY: Measure = { items: [], width: 0, height: 0, stageWidth: 0, stageHeight: 0 }
const WIDE = 640
const GUTTER = 190
const CALLOUT_GAP = 30

export interface PreviewProps {
  node: WireNode
  frame: 'desktop' | 'mobile' | 'component'
  /** live example key from `src/examples`; without one the UI view is a wireframe with sample content */
  exampleKey?: string
  parts?: string[]
  size?: 'sm' | 'md' | 'lg'
  label: string
  /** the part to outline (hovered or pinned in a legend) */
  active?: string | null
  onActiveChange?: (part: string | null) => void
  /** names of the parts found in the current view, in legend order */
  onFound?: (names: string[]) => void
  /** show a UI / Wireframe / Parts control on this preview; pages normally use one ModeSwitch in their toolbar instead */
  toggle?: boolean
  /** force a mode, e.g. thumbnails that never annotate */
  mode?: PreviewMode
  caption?: boolean
  /** a state the live example should show (from its `states`), or 'both' for the first two side by side */
  state?: string
  /** full-screen view: show the example 1:1 at the container's width and height */
  fill?: boolean
  /** a fixed scale, so several previews (compare view) show at the same size */
  scale?: number
  /** lay the example out at this width (tablet, phone) at up to 1:1, instead of fitting the desktop canvas */
  canvas?: number
  /** shared part numbers across several previews; defaults to legend order */
  numberOf?: (part: string) => number | undefined
}

let lastInput = 0
if (typeof window !== 'undefined') {
  const mark = () => (lastInput = performance.now())
  window.addEventListener('pointerdown', mark, true)
  window.addEventListener('keydown', mark, true)
}

/** Places labels beside their targets, then pushes them apart so none overlap and all stay inside. */
function layoutCallouts(items: Box[], height: number): number[] {
  const order = items.map((b, i) => ({ i, y: b.y + b.h / 2 })).sort((a, b) => a.y - b.y)
  const ys = order.map((o) => o.y)
  for (let k = 0; k < ys.length; k++) ys[k] = Math.max(ys[k], k ? ys[k - 1] + CALLOUT_GAP : 12)
  for (let k = ys.length - 1; k >= 0; k--) ys[k] = Math.min(ys[k], k < ys.length - 1 ? ys[k + 1] - CALLOUT_GAP : Math.max(12, height - 12))
  for (let k = 0; k < ys.length; k++) ys[k] = Math.max(ys[k], k ? ys[k - 1] + CALLOUT_GAP : 12)
  const out: number[] = []
  order.forEach((o, k) => (out[o.i] = ys[k]))
  return out
}

/** Marker positions just above each target's top-left corner, stepped right when two would collide. */
function layoutMarkers(items: Box[], width: number) {
  const placed: { x: number; y: number }[] = []
  return items.map((b) => {
    let x = Math.max(0, Math.min(b.x - 4, width - 18))
    const y = Math.max(0, b.y - 16)
    while (placed.some((p) => Math.abs(p.x - x) < 17 && Math.abs(p.y - y) < 17)) x += 19
    placed.push({ x, y })
    return { x, y }
  })
}

const FOCUSABLE = 'a[href],button,input,select,textarea,summary,[contenteditable="true"],[tabindex]:not([tabindex="-1"])'

const SUBJECT = '[data-part="Sidebar"], nav, aside, [role=navigation]'

const NATIVE_W = 1100
const NATIVE_H = 690
/** examples' phone breakpoint is 640px: a desktop preview keeps its canvas at least this wide */
const DESKTOP_MIN = 640
const MIN_SCALE = 0.6

/** Optional fields a live example may declare: the subject's horizontal band, and the states it can show. */
export interface ExampleExtras {
  /** subject band as fractions of the frame width, e.g. { x: 0, w: 0.45 } for a left sidebar */
  focus?: { x: number; w: number }
  /** named states the component accepts through its `state` prop, e.g. ['Expanded', 'Collapsed'] */
  states?: string[]
}
export const extrasOf = (entry: LiveExampleEntry | undefined): ExampleExtras => (entry ?? {}) as ExampleExtras

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

const FRAME_CLASS = {
  desktop: 'h-full w-full',
  mobile: 'mx-auto h-150 w-full max-w-90 rounded-(--radius) border border-line',
  component: 'grid min-h-56 w-full place-items-center p-6 rounded-(--radius) border border-line',
} as const

/** Renders a live example with its `state`, in a themed frame; Role 7's skins paint over the surface. */
function LiveFrame({
  entry,
  frame,
  state,
  fallback,
  wire,
}: {
  entry: LiveExampleEntry
  frame: keyof typeof FRAME_CLASS
  state?: string
  fallback: ReactNode
  /** Wireframe mode: the same example in Role 7's wire skin (src/examples/skins/wire.css) */
  wire?: boolean
}) {
  const Example = entry.Component as unknown as ComponentType<{ state?: string }>
  // example code is browser-only: the server and the hydration pass show the same plain loading surface
  const hydrated = useHydrated()
  const loading = <div className="dl-pv-loading" aria-busy="true" aria-label="Loading example" />
  return (
    <div data-live-example={entry.key} data-frame={frame} data-state={state} data-skin={wire ? 'wire' : undefined} className={`@container relative isolate overflow-hidden bg-surface font-sans text-sm text-ink ${FRAME_CLASS[frame]}`}>
      {hydrated ? (
        <Boundary fallback={fallback}>
          {/* while the example loads show a plain surface: the WireNode sketch is a different screen and would flash */}
          <Suspense fallback={loading}>
            <Example state={state} />
          </Suspense>
        </Boundary>
      ) : (
        loading
      )}
    </div>
  )
}

/**
 * Lays a desktop example out at its native size and scales it to the card like a crisp screenshot.
 * With a focus band it zooms to the subject and quiets the context around it.
 */
const UI_NATIVE_W = 860

function Scaled({
  children,
  focus,
  fill,
  fixed,
  canvas,
  nativeW = NATIVE_W,
}: {
  children: ReactNode
  focus?: ExampleExtras['focus']
  fill?: boolean
  fixed?: number
  canvas?: number
  /** layout width at full size; UI wireframes use a narrower one so their few rows fill the frame */
  nativeW?: number
}) {
  const outer = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(0)
  const [vh, setVh] = useState(900)
  useEffect(() => {
    const el = outer.current
    if (!el) return
    setW(el.clientWidth)
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    const onResize = () => setVh(window.innerHeight)
    onResize()
    window.addEventListener('resize', onResize)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])
  // the subject's real box (in native px): the estimate in `focus` is only where to look
  const native = useRef<HTMLDivElement>(null)
  const [subject, setSubject] = useState<{ x: number; w: number } | null>(null)
  useEffect(() => {
    const el = native.current
    if (!focus || fill || !el) return
    let timer = 0
    const measure = () => {
      const box = el.getBoundingClientRect()
      const sc = box.width / el.offsetWidth || 1
      const lo = focus.x * NATIVE_W - 8
      const hi = (focus.x + focus.w) * NATIVE_W + 8
      let a = Infinity
      let b = -Infinity
      for (const n of el.querySelectorAll<HTMLElement>(SUBJECT)) {
        const r = n.getBoundingClientRect()
        if (!r.width || !r.height) continue
        const x0 = (r.left - box.left) / sc
        const x1 = (r.right - box.left) / sc
        if (x0 < lo || x1 > hi) continue
        a = Math.min(a, x0)
        b = Math.max(b, x1)
      }
      const next = b > a ? { x: a, w: b - a } : null
      setSubject((prev) => (prev && next && Math.abs(prev.x - next.x) < 1 && Math.abs(prev.w - next.w) < 1) || (!prev && !next) ? prev : next)
    }
    const later = () => {
      window.clearTimeout(timer)
      measure()
      // rails animate open and closed; measure again once they settle
      timer = window.setTimeout(measure, 320)
    }
    later()
    const mo = new MutationObserver(later)
    mo.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-state', 'aria-expanded', 'data-collapsed'] })
    return () => {
      mo.disconnect()
      window.clearTimeout(timer)
    }
  }, [focus?.x, focus?.w, fill])
  if (fill)
    return (
      <div ref={outer} className="dl-pv-scale" data-fill="">
        {children}
      </div>
    )
  // the frame spans the column at 16:10 (capped by the viewport); 1:1 from 1100px, scaled down below that,
  // and never below MIN_SCALE: narrower columns get a narrower canvas, since examples are container-responsive
  // but never under DESKTOP_MIN, where examples switch to their phone layout and the subject (a side nav) disappears
  const layoutW = !w ? nativeW : fixed ? w / fixed : w >= nativeW ? w : Math.max(Math.min(DESKTOP_MIN, nativeW), Math.min(nativeW, w / MIN_SCALE))
  const scale = w ? w / layoutW : 0
  const height = w ? Math.max(280, Math.min(w * 0.625, vh - 200)) : 0
  const nativeH = scale ? height / scale : NATIVE_H
  // focus only quiets the context beside the subject a little
  const dimFrom = focus && scale ? ((subject ? subject.x + subject.w : (focus.x + focus.w) * NATIVE_W) * scale) : 0
  if (canvas) {
    const sc = w ? Math.min(1, w / canvas) : 0
    const ch = canvas < 500 ? 760 : NATIVE_H
    return (
      <div ref={outer} className="dl-pv-scale-slot">
        <div className="dl-pv-scale" data-crop="" style={{ width: w ? canvas * sc : undefined, height: w ? ch * sc : undefined, aspectRatio: w ? undefined : '16 / 10' }}>
          <div ref={native} className="dl-pv-native" style={{ width: canvas, height: ch, transform: `scale(${sc || 0.0001})`, visibility: sc ? undefined : 'hidden', '--pv-scale': sc || 0.0001 } as CSSProperties}>
            {children}
          </div>
        </div>
      </div>
    )
  }
  return (
    <div ref={outer} className="dl-pv-scale-slot">
      <div className="dl-pv-scale" style={{ height: height || undefined, aspectRatio: height ? undefined : '16 / 10' }}>
        <div
          ref={native}
          className="dl-pv-native"
          style={{ width: layoutW, height: nativeH, transform: `scale(${scale || 0.0001})`, visibility: scale ? undefined : 'hidden', '--pv-scale': scale || 0.0001 } as CSSProperties}
        >
          {children}
        </div>
        {dimFrom > 0 && dimFrom < w - 40 && <span className="dl-pv-quiet" style={{ left: dimFrom, right: 0 }} />}
      </div>
    </div>
  )
}

/** A WireNode screen drawn with real controls and scaled to its column, for screens with no live example (blueprints). */
export function UiWireframe({ node, label, domain }: { node: WireNode; label?: string; domain?: string }) {
  // blueprint shells carry a fixed sidebar and detail pane, so they need the full desktop width
  return (
    <Scaled>
      <div className={`${FRAME_CLASS.desktop} bg-surface`}>
        <Wireframe node={node} frame="desktop" size="lg" content="sample" label={label} domain={domain} />
      </div>
    </Scaled>
  )
}

export function Preview({
  node,
  frame,
  exampleKey,
  parts = [],
  size = 'md',
  label,
  active,
  onActiveChange,
  onFound,
  toggle = false,
  mode: forced,
  caption = true,
  state,
  fill,
  scale: fixedScale,
  canvas,
  numberOf,
}: PreviewProps) {
  const num = (name: string, i: number) => numberOf?.(name) ?? i + 1
  const [pageMode, setPageMode] = usePreviewMode()
  const mode = forced ?? pageMode
  const live = getLiveExample(exampleKey)
  const wrap = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [m, setM] = useState<Measure>(EMPTY)
  const foundKey = useRef('')

  const measure = useCallback(() => {
    const w = wrap.current
    const s = stage.current
    if (!w || !s) return
    const wr = w.getBoundingClientRect()
    const sr = s.getBoundingClientRect()
    const items: Box[] = []
    for (const name of parts) {
      const els = [...s.querySelectorAll(`[data-part="${CSS.escape(name)}"]`)]
      if (!els.length) continue
      const rs = els.map((e) => e.getBoundingClientRect())
      const left = Math.min(...rs.map((q) => q.left))
      const top = Math.min(...rs.map((q) => q.top))
      const r = { left, top, right: Math.max(...rs.map((q) => q.right)), bottom: Math.max(...rs.map((q) => q.bottom)), width: 0, height: 0 }
      r.width = r.right - left
      r.height = r.bottom - top
      if (r.width < 2 || r.height < 2 || r.right < sr.left || r.left > sr.right || r.bottom < sr.top || r.top > sr.bottom) continue
      const x = Math.max(r.left, sr.left) - wr.left
      const y = Math.max(r.top, sr.top) - wr.top
      items.push({ name, x, y, w: Math.min(r.right, sr.right) - wr.left - x, h: Math.min(r.bottom, sr.bottom) - wr.top - y })
    }
    setM({ items, width: wr.width, height: wr.height, stageWidth: sr.width, stageHeight: sr.height })
    const key = items.map((i) => i.name).join('\u0000')
    if (key !== foundKey.current) {
      foundKey.current = key
      onFound?.(items.map((i) => i.name))
    }
  }, [parts, onFound])

  useEffect(() => {
    const w = wrap.current
    const s = stage.current
    if (!w || !s || !parts.length) return
    let raf = 0
    const schedule = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(measure)
    }
    schedule()
    const ro = new ResizeObserver(schedule)
    ro.observe(w)
    ro.observe(s)
    const mo = new MutationObserver(schedule)
    mo.observe(s, { childList: true, subtree: true })
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      mo.disconnect()
    }
  }, [measure, mode, exampleKey, parts.length])

  useEffect(() => {
    const s = stage.current
    if (!s) return
    const guard = (e: FocusEvent) => {
      if (performance.now() - lastInput > 600) (e.target as HTMLElement).blur?.()
    }
    s.addEventListener('focusin', guard)
    return () => s.removeEventListener('focusin', guard)
  }, [])

  // the example is one tab stop: its own controls join the tab order only after Enter
  const [entered, setEntered] = useState(false)
  const interactive = fill || entered
  useEffect(() => {
    const s = stage.current
    if (!s || interactive) return
    const park = () => {
      for (const el of s.querySelectorAll<HTMLElement>(FOCUSABLE)) {
        if (el.dataset.dlTab !== undefined) continue
        el.dataset.dlTab = el.getAttribute('tabindex') ?? ''
        el.setAttribute('tabindex', '-1')
      }
    }
    park()
    const mo = new MutationObserver(park)
    mo.observe(s, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      for (const el of s.querySelectorAll<HTMLElement>('[data-dl-tab]')) {
        const was = el.dataset.dlTab
        if (was) el.setAttribute('tabindex', was)
        else el.removeAttribute('tabindex')
        delete el.dataset.dlTab
      }
    }
  }, [interactive, mode, exampleKey])
  useEffect(() => {
    // runs after the parking effect's cleanup has given the controls back their tab stops
    if (entered) stage.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus()
  }, [entered])
  const onStageKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (fill) return
    if (e.key === 'Enter' && e.target === e.currentTarget) {
      e.preventDefault()
      setEntered(true)
    } else if (e.key === 'Escape' && entered) {
      e.stopPropagation()
      setEntered(false)
      stage.current?.focus()
    }
  }

  const wide = m.width >= WIDE
  const annotate = mode === 'parts'
  const callouts = annotate && wide
  // a part covering most of the frame (scrim, page) gets a tag in its corner, not a line across everything
  const big = (b: Box) => b.w * b.h > 0.55 * m.stageWidth * m.stageHeight
  const lined = callouts ? m.items.filter((b) => !big(b)) : []
  const ys = layoutCallouts(lined, m.height)
  // UI and Wireframe stay clean screenshots: numbers only appear in Parts mode
  const markers = annotate && !callouts ? layoutMarkers(m.items, m.width) : []
  const gutterX = m.stageWidth + 28

  const wireframe = (content: 'structure' | 'sample') => <Wireframe node={node} frame={frame} size={size} markers={parts} content={content} label={label} />
  // no live example: the WireNode layout with real ui-sdk controls, laid out at native size and scaled like a live one
  const uiView = () =>
    frame === 'desktop' ? (
      <Scaled fill={fill} fixed={fixedScale} canvas={canvas} nativeW={UI_NATIVE_W}>
        <div className={`${FRAME_CLASS.desktop} bg-surface`}>{wireframe('sample')}</div>
      </Scaled>
    ) : frame === 'mobile' ? (
      <div className={`${FRAME_CLASS.mobile} overflow-hidden bg-surface`}>{wireframe('sample')}</div>
    ) : (
      wireframe('sample')
    )
  const extras = extrasOf(live)
  const liveView = (st?: string) => {
    if (!live) return null
    const fallback = wireframe('sample')
    return live.frame === 'desktop' && frame !== 'mobile' ? (
      <Scaled focus={fill || canvas ? undefined : extras.focus} fill={fill} fixed={fixedScale} canvas={canvas}>
        <LiveFrame entry={live} frame="desktop" state={st} fallback={fallback} wire={mode === 'wireframe'} />
      </Scaled>
    ) : (
      <LiveFrame entry={live} frame={live.frame} state={st} fallback={fallback} wire={mode === 'wireframe'} />
    )
  }
  const both = state === 'both' && extras.states && extras.states.length > 1
  // the WireNode wireframe is only the fallback when there is no live example
  const body =
    mode === 'wireframe' && !live ? (
      wireframe('structure')
    ) : live ? (
      both ? (
        <div className="dl-pv-states">
          {extras.states!.slice(0, 2).map((st) => (
            <figure key={st}>
              {liveView(st)}
              <figcaption>{st}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        liveView(state)
      )
    ) : (
      uiView()
    )

  const hint = parts.length && annotate ? ' · each label points to its piece' : ''
  const captionText =
    mode === 'wireframe' ? 'Wireframe · structure only' : annotate ? `Parts${hint}` : `${live ? 'Live example' : 'Example layout'}${hint}`

  return (
    <div className="dl-pv" data-mode={mode === 'wireframe' ? 'wire' : mode}>
      {toggle && (
        <div className="dl-pv-bar">
          <SegmentedControl label="Preview" options={PREVIEW_OPTIONS} value={mode} onValueChange={setPageMode} />
        </div>
      )}
      <div ref={wrap} className="dl-pv-wrap" data-callouts={callouts ? '' : undefined} style={callouts ? { paddingRight: GUTTER } : undefined}>
        <div
          ref={stage}
          className="dl-pv-stage"
          data-dim={annotate ? '' : undefined}
          tabIndex={fill ? undefined : 0}
          role={fill ? undefined : 'group'}
          aria-label={fill ? undefined : `${label}. Press Enter to use the example, Escape to leave it.`}
          onKeyDown={onStageKey}
          onBlur={(e) => {
            if (entered && !e.currentTarget.contains(e.relatedTarget as Node | null)) setEntered(false)
          }}
        >
          {body}
        </div>
        {m.items.length > 0 && (
          <div className="dl-pv-layer" aria-hidden>
            {m.items.map((b) =>
              annotate || b.name === active ? (
                <span
                  key={`box-${b.name}`}
                  className="dl-pv-box"
                  data-active={b.name === active ? '' : undefined}
                  style={{ left: b.x, top: b.y, width: b.w, height: b.h }}
                />
              ) : null,
            )}
            {callouts && (
              // design-lint-ignore leader lines are measured geometry, not an icon
              <svg className="dl-pv-lines" width={m.width} height={m.height}>
                {lined.map((b, i) => {
                  const cy = b.y + b.h / 2
                  const x0 = b.x + b.w
                  return (
                    <g key={b.name} data-active={b.name === active ? '' : undefined}>
                      <circle cx={x0} cy={cy} r={2.5} />
                      <polyline points={`${x0},${cy} ${m.stageWidth + 10},${cy} ${gutterX - 4},${ys[i]}`} fill="none" />
                    </g>
                  )
                })}
              </svg>
            )}
            {callouts &&
              m.items.map((b, i) => {
                const k = lined.indexOf(b)
                const style = k < 0 ? { right: m.width - (b.x + b.w) + 6, top: b.y + 6, maxWidth: Math.max(80, b.w - 12) } : { left: gutterX, top: ys[k] - 12, maxWidth: GUTTER - 36 }
                return (
                  <span
                    key={`c-${b.name}`}
                    className="dl-pv-callout"
                    data-pinned={k < 0 ? '' : undefined}
                    data-active={b.name === active ? '' : undefined}
                    style={style}
                    onPointerEnter={() => onActiveChange?.(b.name)}
                    onPointerLeave={() => onActiveChange?.(null)}
                  >
                    <b>{num(b.name, i)}</b>
                    {b.name}
                  </span>
                )
              })}
            {markers.map((p, i) => {
              const name = m.items[i].name
              return (
                <span
                  key={`m-${name}`}
                  className="dl-pv-marker"
                  data-active={name === active ? '' : undefined}
                  style={{ left: p.x, top: p.y }}
                  onPointerEnter={() => onActiveChange?.(name)}
                  onPointerLeave={() => onActiveChange?.(null)}
                >
                  {num(name, i)}
                </span>
              )
            })}
          </div>
        )}
      </div>
      {annotate && !callouts && m.items.length > 0 && (
        <ol className="dl-pv-list">
          {m.items.map((b, i) => (
            <li
              key={b.name}
              data-active={b.name === active ? '' : undefined}
              onPointerEnter={() => onActiveChange?.(b.name)}
              onPointerLeave={() => onActiveChange?.(null)}
            >
              <b>{num(b.name, i)}</b>
              {b.name}
            </li>
          ))}
        </ol>
      )}
      {caption && <p className="dl-pv-cap">{captionText}</p>}
    </div>
  )
}

/** The one UI / Wire / Parts switch for every example on a page, for a toolbar. */
export function ModeSwitch() {
  const [mode, setMode] = usePreviewMode()
  return <SegmentedControl label="Show examples as" options={PREVIEW_OPTIONS} value={mode} onValueChange={setMode} />
}

