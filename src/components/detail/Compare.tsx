import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Pattern, PatternVariant } from '#/lib/types'
import { sourcesById } from '#/data/sources'
import { getLiveExample, variantExampleKey } from '#/examples'
import { SourceTag as BaseSourceTag } from '#/components/ui/SourceTag'
import { Preview, extrasOf } from './Preview'

const GAP = 16
// a cropped side nav plus its context is about this wide on the native canvas
/** compare frames lay the examples out this wide, so desktop layouts (a side nav) survive narrow columns */
const CANVAS = 800

const sourceName = (v: PatternVariant) => sourcesById[v.source]?.name ?? v.source

/** One line per source saying what only it has, among the compared ones. */
export function differences(variants: PatternVariant[]): string[] {
  const lines: string[] = []
  for (const v of variants) {
    const others = new Set(variants.filter((o) => o !== v).flatMap((o) => o.anatomy))
    const only = v.anatomy.filter((p) => !others.has(p))
    if (only.length) lines.push(`Only ${sourceName(v)}: ${only.join(', ')}.`)
  }
  const shared = variants[0]?.anatomy.filter((p) => variants.every((v) => v.anatomy.includes(p))) ?? []
  if (!lines.length) lines.push(`Same parts in each: ${shared.join(', ') || 'none listed'}.`)
  else if (shared.length) lines.unshift(`All have: ${shared.join(', ')}.`)
  const frames = new Set(variants.map((v) => v.frame))
  if (frames.size > 1) lines.push(variants.map((v) => `${sourceName(v)} is a ${v.frame} example`).join('; ') + '.')
  return lines
}

/** 2–3 examples of one variation side by side, at one scale, with parts numbered alike. */
export function Compare({ pattern, variants, state }: { pattern: Pattern; variants: PatternVariant[]; state?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(0)
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    setW(el.clientWidth)
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    const mq = window.matchMedia('(max-width: 767px)')
    const on = () => setNarrow(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => {
      ro.disconnect()
      mq.removeEventListener('change', on)
    }
  }, [])

  const n = variants.length
  const colW = narrow ? w * 0.85 : (w - GAP * (n - 1)) / n
  const scale = w ? Math.min(1, colW / CANVAS) : undefined
  const order = [...new Set(variants.flatMap((v) => v.anatomy))]
  const numberOf = (part: string) => {
    const i = order.indexOf(part)
    return i < 0 ? undefined : i + 1
  }
  const lines = differences(variants)

  return (
    <div className="dl-cmp-wrap">
      <div ref={ref} className="dl-cmp" style={{ '--cmp-n': n } as CSSProperties} role="group" aria-label={`Comparing ${variants.map(sourceName).join(', ')}`}>
        {variants.map((v) => {
          const key = variantExampleKey(pattern, v)
          const states = extrasOf(getLiveExample(key)).states
          return (
            <figure key={v.id} className="dl-cmp-col">
              <figcaption className="dl-cmp-head">
                <BaseSourceTag id={v.source} />
                <span className="dl-cmp-name">{v.name}</span>
              </figcaption>
              <Preview
                node={v.layout}
                frame={v.frame}
                size="lg"
                parts={order.filter((p) => v.anatomy.includes(p))}
                exampleKey={key}
                state={state && states?.includes(state) ? state : states?.[0]}
                caption={false}
                scale={scale}
                numberOf={numberOf}
                label={`${v.name} from ${sourceName(v)}`}
              />
            </figure>
          )
        })}
      </div>
      <ul className="dl-cmp-diff" aria-label="Differences">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  )
}
