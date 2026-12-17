import { Component, Suspense, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { PatternVariant } from '#/lib/types'
import type { SlimPattern, SlimVariant } from '#/lib/slim'
import { Wireframe } from '#/components/wireframe/Wireframe'
import { examplesForPattern, getLiveExample, variantExampleKey, type LiveExampleEntry } from '#/examples'
import { useSubjectCrop } from './useSubjectCrop'
import { useLazyLayout } from './lazy-thumb'

/** Native layout size of each example frame, matching the pattern page's preview, before the card scales it down. */
const STAGE: Record<LiveExampleEntry['frame'], { w: number; h?: number }> = {
  desktop: { w: 1100, h: 690 },
  mobile: { w: 360, h: 600 },
  component: { w: 440 },
}

/** At most this many live thumbnails load and mount at once; the rest wait their turn as wireframes. */
const MAX_LOADING = 6
let loading = 0
const queue: Array<() => void> = []
function acquire(grant: () => void) {
  if (loading < MAX_LOADING) {
    loading++
    grant()
  } else queue.push(grant)
}
function release() {
  loading = Math.max(0, loading - 1)
  const next = queue.shift()
  if (next) {
    loading++
    next()
  }
}

/**
 * Open popovers and modal dialogs sit in the browser's top layer, which ignores the card's clip and scale, so a menu
 * that starts open would spill over the next cards. Taking them out of the top layer keeps them in the picture: a
 * popover keeps its anchor() position, now inside the scaled stage. Modal dialogs are closed instead.
 */
function pinOverlays(stage: HTMLElement) {
  for (const el of stage.querySelectorAll<HTMLElement>('[popover]')) if (el.matches(':popover-open')) el.removeAttribute('popover')
  for (const d of stage.querySelectorAll<HTMLDialogElement>('dialog')) if (d.matches(':modal')) d.close()
}

// Overlays can also open after mount (an effect, a remount); `toggle` does not bubble, so one capture listener sees them all.
if (typeof document !== 'undefined')
  document.addEventListener(
    'toggle',
    (e) => {
      const stage = e.target instanceof Element ? e.target.closest<HTMLElement>('.thumb-stage') : null
      if (stage && (e as ToggleEvent).newState === 'open') pinOverlays(stage)
    },
    true,
  )

class Boundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    const id = requestAnimationFrame(() => onReady())
    return () => cancelAnimationFrame(id)
  }, [onReady])
  return null
}

/** The live example a card shows for a variant: its own, else the pattern's first. `example: null` opts out of borrowing. */
export function thumbExampleKey(pattern: SlimPattern, variant?: SlimVariant) {
  if (variant?.example === null) return undefined
  return (variant && variantExampleKey(pattern, variant)) ?? examplesForPattern(pattern.slug)[0]?.key
}

/**
 * A card's thumbnail: the pattern's live example as a static, inert picture when it has one, cropped to its subject
 * part; the wireframe (cropped to its `subject` node) when it has none, while it waits its turn, and while it loads.
 */
/**
 * A card picture. Nothing heavy renders on the server: the wireframe or live example mounts only once the card nears
 * the viewport, inside a box whose size the card's CSS fixes, so nothing shifts. `layoutFor` (a pattern slug) fetches
 * the first variant's wireframe when the caller didn't pass one and no live example exists.
 */
export function Thumb({ variant, exampleKey, layoutFor, className }: { variant?: Pick<PatternVariant, 'frame'> & { layout?: PatternVariant['layout'] }; exampleKey?: string; layoutFor?: string; className: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const entry = getLiveExample(exampleKey)
  const [near, setNear] = useState(false)
  const [slot, setSlot] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const holding = useRef(false)
  const [host, setHost] = useState<HTMLDivElement | null>(null)
  const live = entry && !failed

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '200px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const fetched = useLazyLayout('patterns', !live && !variant?.layout ? layoutFor : undefined, near)
  const layout = variant?.layout ?? fetched ?? undefined

  // Ask for a loading slot once near the viewport; give it back when ready, failed or scrolled far away.
  useEffect(() => {
    if (!live || !near) {
      setSlot(false)
      setReady(false)
      return
    }
    let active = true
    const grant = () => {
      if (!active) return release()
      holding.current = true
      setSlot(true)
    }
    acquire(grant)
    return () => {
      active = false
      const i = queue.indexOf(grant)
      if (i >= 0) queue.splice(i, 1)
      if (holding.current) {
        holding.current = false
        release()
      }
    }
  }, [live, near])

  const done = useRef(() => {})
  done.current = () => {
    if (holding.current) {
      holding.current = false
      release()
    }
  }
  const stageRef = useRef<HTMLDivElement | null>(null)
  const onReady = useRef(() => {
    if (stageRef.current) pinOverlays(stageRef.current)
    done.current()
    setReady(true)
  }).current
  const onError = useRef(() => {
    done.current()
    setFailed(true)
  }).current

  const shown = live && slot && ready
  useSubjectCrop(ref, shown ? { subject: entry.subject, focus: entry.focus } : null)

  const Example = entry?.Component as ComponentType | undefined
  const stage = entry ? STAGE[entry.frame] : undefined
  return (
    <div ref={ref} className={`${className} thumb`} aria-hidden="true">
      {near && !shown && layout ? <Wireframe node={layout} size="sm" frame={variant?.frame ?? 'desktop'} /> : null}
      {live && slot ? <div ref={setHost} className="thumb-live" data-ready={ready ? '' : undefined} inert /> : null}
      {/* Portalled so the example's own links and buttons are not nested inside the card's link in React's tree. */}
      {live && slot && host && Example && stage
        ? createPortal(
            <div
              ref={stageRef}
              className="thumb-stage @container relative isolate overflow-hidden bg-surface font-sans text-sm text-ink"
              data-live-example={entry.key}
              data-frame={entry.frame}
              style={{ width: stage.w, height: stage.h }}
            >
              <Boundary onError={onError}>
                <Suspense fallback={null}>
                  <Example />
                  <Ready onReady={onReady} />
                </Suspense>
              </Boundary>
            </div>,
            host,
          )
        : null}
    </div>
  )
}
