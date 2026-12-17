import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from '@ui-sdk/react/slider'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Button } from '#/components/ui/Button'
import { PLAYGROUND_CSS } from './styles'

export interface Verdict {
  ok: boolean
  /** one short line: what the person sees right now, and why */
  say: string
}

export interface RangeSpec {
  key: string
  label: string
  min: number
  max: number
  step?: number
  unit?: string
  /** the value that follows the rule */
  good: number
  /** a value that clearly breaks it */
  bad: number
}

/** Slider state for a set of ranges, plus the two presets every playground offers. */
export function useRanges<K extends string>(specs: (RangeSpec & { key: K })[]) {
  const pick = (which: 'good' | 'bad') => Object.fromEntries(specs.map((s) => [s.key, s[which]])) as Record<K, number>
  // Start from the version that follows the rule: the page should look right before anyone breaks it.
  const [values, setValues] = useState<Record<K, number>>(() => pick('good'))
  return {
    values,
    set: (key: K, v: number) => setValues((prev) => ({ ...prev, [key]: v })),
    follow: () => setValues(pick('good')),
    breakIt: () => setValues(pick('bad')),
  }
}

export function Range({ spec, value, onChange }: { spec: RangeSpec; value: number; onChange: (v: number) => void }) {
  return (
    <Field className="pg-range">
      <Slider value={value} min={spec.min} max={spec.max} step={spec.step ?? 1} onValueChange={(v) => onChange(v as number)}>
        <div className="pg-range-row">
          <FieldLabel>{spec.label}</FieldLabel>
          <output className="pg-range-value">
            {value}
            {spec.unit ?? ''}
          </output>
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </Field>
  )
}

/**
 * Shared frame: the live UI on one side, sliders and a verdict on the other. The stage outline turns to the
 * accent when the rule breaks, so the state reads before any text.
 */
export function PlaygroundFrame({
  verdict,
  stage,
  controls,
  onFollow,
  onBreak,
  title,
  live,
}: {
  /** the stage holds real controls (Undo, Like), so it stays in the accessibility tree */
  live?: boolean
  verdict: Verdict
  stage: ReactNode
  controls: ReactNode
  onFollow: () => void
  onBreak: () => void
  title: string
}) {
  return (
    <div className="pg" data-ok={verdict.ok ? '' : undefined}>
      <style href="design-lookup-playground" precedence="default">
        {PLAYGROUND_CSS}
      </style>
      {live ? (
        <div className="pg-stage" role="group" aria-label={`${title} example`}>
          <div className="pg-stage-inner">{stage}</div>
        </div>
      ) : (
        <div className="pg-stage" role="img" aria-label={`${title}: ${verdict.say}`}>
          <div className="pg-stage-inner" aria-hidden="true">
            {stage}
          </div>
        </div>
      )}
      <div className="pg-side">
        <p className="pg-verdict" aria-live="polite">
          <span className="pg-verdict-mark">{verdict.ok ? '✓ Follows' : '✗ Breaks'}</span>
          <span>{verdict.say}</span>
        </p>
        <div className="pg-controls">{controls}</div>
        <div className="pg-presets">
          <Button size="sm" variant="secondary" onClick={onFollow}>
            Follow the rule
          </Button>
          <Button size="sm" variant="ghost" onClick={onBreak}>
            Break it
          </Button>
        </div>
      </div>
    </div>
  )
}

/** A measured gap: a tinted band with its size written on it. */
export function Gap({ px, dir = 'y', hot }: { px: number; dir?: 'x' | 'y'; hot?: boolean }) {
  return (
    <div className="pg-gap" data-dir={dir} data-hot={hot ? '' : undefined} style={dir === 'y' ? { height: px } : { width: px }}>
      {px >= 10 ? <span>{px}</span> : null}
    </div>
  )
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="pg-range-row pg-toggle">
      {label}
      <Switch checked={checked} onCheckedChange={onChange}>
        <SwitchThumb />
      </Switch>
    </label>
  )
}

/** A screen of a given width, scaled down to fit the stage, so 900px and 280px can be compared in the same box. */
export function Viewport({ width, children }: { width: number; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ avail: width, height: 0 })
  useLayoutEffect(() => {
    const o = outer.current
    const i = inner.current
    if (!o || !i) return
    const measure = () => setBox({ avail: o.clientWidth, height: i.offsetHeight })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(o)
    ro.observe(i)
    return () => ro.disconnect()
  }, [])
  const scale = Math.min(1, box.avail / width)
  return (
    <div ref={outer} className="pg-viewport-outer" style={{ height: box.height ? box.height * scale + 22 : undefined }}>
      <div className="pg-viewport-label">
        {width}px wide{scale < 1 ? ` · shown at ${Math.round(scale * 100)}%` : ''}
      </div>
      <div ref={inner} className="pg-viewport" style={{ width, transform: scale < 1 ? `scale(${scale})` : undefined }}>
        {children}
      </div>
    </div>
  )
}
