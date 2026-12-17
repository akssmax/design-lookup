import { useEffect, useRef, useState, type RefObject } from 'react'
import { Dialog, DialogContent, DialogTitle } from '@ui-sdk/react/dialog'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon, ArrowRight01Icon, ArrowShrink01Icon } from '@hugeicons/core-free-icons'
import type { Pattern, PatternVariant } from '#/lib/types'
import { sourcesById } from '#/data'
import { variantToMarkdown } from '#/lib/agent-spec'
import { variantExampleKey } from '#/examples'
import { Button } from '#/components/ui/Button'
import { SegmentedControl } from '#/components/ui/SegmentedControl'
import { Preview } from './Preview'
import { CopyButton } from './ui'

const IDLE_MS = 2000

/**
 * The live example filling the whole screen at 1:1, fully usable, with one small floating pill.
 * The dialog content asks for browser full screen; where that's refused it still covers the viewport.
 */
export function Fullscreen({
  pattern,
  groupName,
  variants,
  variant,
  open,
  onOpenChange,
  onPick,
  returnTo,
  states,
  state,
  onState,
}: {
  pattern: Pattern
  groupName: string
  variants: PatternVariant[]
  variant: PatternVariant
  open: boolean
  onOpenChange: (open: boolean) => void
  onPick: (id: string) => void
  returnTo: RefObject<HTMLElement | null>
  states?: string[]
  state?: string
  onState: (s: string) => void
}) {
  const content = useRef<HTMLDivElement>(null)
  const [idle, setIdle] = useState(false)

  // leaving browser full screen (Esc, browser UI) closes the view too
  useEffect(() => {
    if (!open) return
    let entered = false
    const raf = requestAnimationFrame(() => {
      const el = content.current
      if (el && document.fullscreenEnabled && !document.fullscreenElement)
        el.requestFullscreen?.().then(
          () => (entered = true),
          () => {},
        )
    })
    const onChange = () => {
      if (entered && !document.fullscreenElement) onOpenChange(false)
    }
    document.addEventListener('fullscreenchange', onChange)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('fullscreenchange', onChange)
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    }
  }, [open])

  // the pill fades after a moment without pointer movement, and comes back on move or focus
  useEffect(() => {
    if (!open) return
    let t = 0
    const wake = () => {
      setIdle(false)
      window.clearTimeout(t)
      t = window.setTimeout(() => setIdle(true), IDLE_MS)
    }
    wake()
    window.addEventListener('pointermove', wake)
    window.addEventListener('keydown', wake)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('pointermove', wake)
      window.removeEventListener('keydown', wake)
    }
  }, [open])

  const i = variants.findIndex((v) => v.id === variant.id)
  const source = sourcesById[variant.source]
  const step = (d: number) => onPick(variants[(i + d + variants.length) % variants.length].id)

  return (
    <Dialog open={open} onOpenChange={(next) => onOpenChange(next)}>
      <DialogContent ref={content} className="dl-fs" finalFocus={() => returnTo.current} initialFocus=".dl-fs-exit">
        <DialogTitle className="sr-only">
          {groupName}: {variant.name}, full screen
        </DialogTitle>
        <div className="dl-fs-stage">
          <Preview
            key={variant.id}
            node={variant.layout}
            frame={variant.frame}
            size="lg"
            parts={variant.anatomy}
            exampleKey={variantExampleKey(pattern, variant)}
            caption={false}
            mode="ui"
            fill
            state={state === 'both' ? states?.[0] : state}
            label={`${variant.name} from ${source?.name ?? variant.source}`}
          />
        </div>
        <div className="dl-fs-pill" data-idle={idle ? '' : undefined} role="toolbar" aria-label="Full screen controls">
          {variants.length > 1 && (
            <div className="dl-fs-source">
              <Button variant="ghost" icon size="sm" aria-label="Previous source" onClick={() => step(-1)}>
                <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.5} aria-hidden />
              </Button>
              <span className="dl-fs-source-name" aria-live="polite">
                {source?.name ?? variant.source}
              </span>
              <Button variant="ghost" icon size="sm" aria-label="Next source" onClick={() => step(1)}>
                <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={1.5} aria-hidden />
              </Button>
            </div>
          )}
          {states && states.length > 1 && (
            <SegmentedControl
              label="State"
              options={states.map((s) => ({ value: s, label: s }))}
              value={state && state !== 'both' ? state : states[0]}
              onValueChange={onState}
            />
          )}
          <CopyButton variant="ghost" getText={() => variantToMarkdown(pattern, variant)} toastTitle="Spec copied" toastDescription={`${pattern.name}: ${variant.name}`}>
            Copy spec
          </CopyButton>
          <Button variant="ghost" size="sm" className="dl-fs-exit" aria-label="Exit full screen (Esc)" onClick={() => onOpenChange(false)}>
            <HugeiconsIcon icon={ArrowShrink01Icon} size={16} strokeWidth={1.5} aria-hidden />
            <span aria-hidden>Exit</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
