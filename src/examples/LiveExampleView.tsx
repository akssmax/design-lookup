import { Component, Suspense } from 'react'
import type { ComponentType } from 'react'
import type { ReactNode } from 'react'
import { getLiveExample } from './registry'
import { useHydrated } from './hydrated'
import type { LiveExample } from '#/lib/types'

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

const FRAME: Record<LiveExample['frame'], string> = {
  desktop: 'aspect-16/10 w-full',
  mobile: 'mx-auto h-150 w-full max-w-90',
  component: 'grid min-h-56 w-full place-items-center p-6',
}

const quote = (s: string) => s.replace(/["\\]/g, '\\$&')

interface Props {
  exampleKey: string
  /** shown when the key is unknown, while loading, or if the example throws (e.g. the wireframe) */
  fallback?: ReactNode
  /** override the example's preferred frame */
  frame?: LiveExample['frame']
  /** anatomy part name(s) to outline: matches `data-part` on the example's elements */
  highlight?: string | string[]
  /** draw the hairline frame (default true) */
  bordered?: boolean
  /** one of the example's `states`, passed to it as the `state` prop */
  state?: string
  className?: string
}

/**
 * Renders a live example inside a sized, themed frame. Popups inside use the top layer;
 * dialogs and drawers in shell examples render `inline`, so they stay inside this frame.
 */
export function LiveExampleView({ exampleKey, fallback = null, frame, highlight, bordered = true, state, className = '' }: Props) {
  const hydrated = useHydrated()
  const entry = getLiveExample(exampleKey)
  if (!entry) return <>{fallback}</>
  const f = frame ?? entry.frame
  const parts = (Array.isArray(highlight) ? highlight : highlight ? [highlight] : []).filter(Boolean)
  const scope = `[data-live-example="${quote(entry.key)}"]`
  const css = parts.length
    ? `${parts.flatMap((p) => [`${scope} [data-part="${quote(p)}"]`, `${scope} [data-part-also="${quote(p)}"]`]).join(',')}{outline:2px solid var(--accent);outline-offset:2px;border-radius:var(--radius-sm)}`
    : ''
  const Example = entry.Component as ComponentType<{ state?: string }>
  return (
    <div
      data-live-example={entry.key}
      data-frame={f}
      className={`@container relative isolate overflow-hidden bg-surface font-sans text-sm text-ink ${bordered ? 'rounded-(--radius) border border-line' : ''} ${FRAME[f]} ${className}`}
    >
      {css && <style>{css}</style>}
      {/* example code is browser-only: the server and the hydration pass show the fallback in the same sized frame */}
      {hydrated ? (
        <Boundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Example state={state} />
          </Suspense>
        </Boundary>
      ) : (
        fallback
      )}
    </div>
  )
}
