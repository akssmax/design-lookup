import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Toggle, ToggleGroup } from '@ui-sdk/react/toggle'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowExpand01Icon, ArrowUpRight01Icon, GitCompareIcon } from '@hugeicons/core-free-icons'
import { Compare } from './Compare'
import { WIDTHS, WidthSwitch, type Width } from './widths'
import { Button } from '#/components/ui/Button'
import { Tooltip } from '#/components/ui/Tooltip'
import { Fullscreen } from './Fullscreen'
import type { Pattern, PatternVariant } from '#/lib/types'
import { sourcesById } from '#/data/sources'
import { getLiveExample, variantExampleKey, variationExampleKey } from '#/examples'
import { SegmentedControl } from '#/components/ui/SegmentedControl'
import { SourceTag as BaseSourceTag } from '#/components/ui/SourceTag'
import { Preview, extrasOf } from './Preview'
import { CollectButton, CopyButton, Details, MarkList } from './ui'

export const slugOf = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export interface ExplorerGroup {
  id: string
  name: string
  bestFor?: string
  what?: string
  variants: PatternVariant[]
}

/** Variations in the pattern's order, then any variation only named by a variant. */
export function explorerGroups(pattern: Pattern): ExplorerGroup[] {
  const names = [...pattern.variations.map((v) => v.name), ...pattern.variants.map((v) => v.variation)].filter((x, i, a) => a.indexOf(x) === i)
  return names.map((name) => {
    const info = pattern.variations.find((v) => v.name === name)
    return { id: slugOf(name), name, bestFor: info?.bestFor, what: info?.what, variants: pattern.variants.filter((v) => v.variation === name) }
  })
}

/** The variant a link's `ex` names, by id or by an old id it replaced, and its group. */
export function findVariant(groups: ExplorerGroup[], ex: string) {
  for (const group of groups) {
    const variant = group.variants.find((x) => x.id === ex) ?? group.variants.find((x) => x.idAliases?.includes(ex))
    if (variant) return { group, variant }
  }
  return undefined
}

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    setW(el.clientWidth)
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, w] as const
}


/** One big preview of the chosen variation and source, with the variations listed beside it. */
export function Explorer({
  pattern,
  specs,
  v,
  ex,
  onSelect,
  fullscreen,
  onFullscreen,
  compare,
  onCompare,
  width,
  state,
  onState,
  onWidth,
  toolbarEnd,
}: {
  pattern: Pattern
  /** each variant's spec as Markdown, made by the page's loader */
  specs: Record<string, string>
  v?: string
  ex?: string
  onSelect: (v: string, ex?: string) => void
  fullscreen?: boolean
  onFullscreen: (open: boolean) => void
  /** variant ids shown side by side; undefined when not comparing */
  compare?: string[]
  onCompare: (ids: string[] | undefined) => void
  /** Desktop fits the stage; Tablet and Phone lay the example out at that width */
  width?: Width
  onWidth: (w: Width) => void
  /** the chosen example state, or 'both'; kept in the URL */
  state?: string
  onState: (s: string) => void
  /** the page's own controls, at the right end of the one toolbar (mode switch, Copy spec) */
  toolbarEnd?: ReactNode
}) {
  const fsButton = useRef<HTMLButtonElement>(null)
  const wasFull = useRef(!!fullscreen)
  useEffect(() => {
    // the tooltip trigger wraps the button, so return focus to it by hand once full screen closes
    if (wasFull.current && !fullscreen) requestAnimationFrame(() => document.querySelector<HTMLElement>('.dl-ex-fs')?.focus())
    wasFull.current = !!fullscreen
  }, [fullscreen])
  const groups = useMemo(() => explorerGroups(pattern), [pattern])
  const hit = ex ? findVariant(groups, ex) : undefined
  const group = (hit && (!v || hit.group.id === v) ? hit.group : undefined) ?? groups.find((g) => g.id === v) ?? groups.find((g) => g.variants.length) ?? groups[0]
  const variant = (hit && hit.group === group ? hit.variant : undefined) ?? group?.variants[0]
  const [stageRef, stageW] = useWidth<HTMLDivElement>()

  const exampleKey = variant ? variantExampleKey(pattern, variant) : group ? variationExampleKey(pattern, group.name) : undefined
  const states = extrasOf(getLiveExample(exampleKey)).states
  // two frames side by side when each can still lay out a desktop canvas at 0.6 or more
  const canBoth = !!states && states.length > 1 && stageW >= 2 * 420 + 16
  const current = state && (state !== 'both' || canBoth) && (state === 'both' || states?.includes(state)) ? state : states?.[0]

  const comparing = compare && group ? group.variants.filter((x) => compare.includes(x.id)) : []
  const inCompare = comparing.length >= 2
  const singleState = current === 'both' ? states?.[0] : current

  if (!group) return <p className="dl-empty">No examples yet.</p>
  const source = variant ? sourcesById[variant.source] : undefined

  return (
    <div className="dl-xp">
      <div className="dl-toolbar" role="toolbar" aria-label="Examples">
        <VariationPicker groups={groups} value={group.id} onChange={(id) => onSelect(id)} />
        {toolbarEnd && <div className="dl-toolbar-end">{toolbarEnd}</div>}
      </div>

      <div className="dl-ex-main" ref={stageRef}>
        <div className="dl-ex-tools">
          {group.variants.length > 1 && (
            <ToggleGroup
              aria-label={`Examples of ${group.name}`}
              className="dl-ex-sources"
              value={inCompare ? comparing.map((x) => x.id) : variant ? [variant.id] : []}
              onValueChange={(val) => {
                if (inCompare) {
                  // keep 2 or 3: a fourth pick drops the oldest
                  const ids = val.length > 3 ? val.slice(-3) : val
                  if (ids.length >= 2) onCompare(ids)
                  return
                }
                const next = val[val.length - 1]
                if (next) onSelect(group.id, next)
              }}
            >
              {group.variants.map((x) => (
                <Toggle key={x.id} value={x.id} className="dl-ex-source">
                  <BaseSourceTag id={x.source} />
                  <span className="dl-ex-source-name">{x.name}</span>
                </Toggle>
              ))}
            </ToggleGroup>
          )}
          <div className="dl-ex-tools-end">
          {group.variants.length > 1 && (
            <Button
              variant="ghost"
              size="sm"
              className="dl-ex-cmp"
              aria-pressed={inCompare}
              title={inCompare ? 'Stop comparing' : 'Compare sources side by side'}
              onClick={() => {
                if (inCompare) return onCompare(undefined)
                const first = variant ?? group.variants[0]
                onCompare([first.id, group.variants.find((x) => x.id !== first.id)!.id])
              }}
            >
              <HugeiconsIcon icon={GitCompareIcon} size={16} strokeWidth={1.5} aria-hidden />
              {inCompare ? 'Done' : 'Compare'}
            </Button>
          )}
          {variant && !inCompare && <WidthSwitch value={width ?? 'desktop'} onChange={onWidth} room={stageW} />}
          {states && states.length > 1 && (
            <SegmentedControl
              label="State"
              value={(inCompare ? singleState : current) ?? states[0]}
              onValueChange={onState}
              options={[...(canBoth && !inCompare ? [{ value: 'both', label: 'Both' }] : []), ...states.map((s) => ({ value: s, label: s }))]}
            />
          )}
          {variant && !inCompare && (
            <Tooltip content="Full screen" type="label">
              <Button ref={fsButton} variant="ghost" icon className="dl-ex-fs" aria-label={`Open ${variant.name} full screen`} onClick={() => onFullscreen(true)}>
                <HugeiconsIcon icon={ArrowExpand01Icon} size={20} strokeWidth={1.5} aria-hidden />
              </Button>
            </Tooltip>
          )}
          </div>
        </div>

        {inCompare ? (
          <Compare pattern={pattern} variants={comparing} state={singleState} />
        ) : variant ? (
          <Preview
            key={variant.id}
            node={variant.layout}
            frame={variant.frame}
            size="lg"
            parts={variant.anatomy}
            exampleKey={exampleKey}
            state={current}
            canvas={width && width !== 'desktop' && stageW >= WIDTHS[width] * 0.6 ? WIDTHS[width] : undefined}
            caption={false}
            label={`${variant.name} from ${source?.name ?? variant.source}`}
          />
        ) : (
          <p className="dl-empty">No examples of {group.name} yet.</p>
        )}

        {variant && (
          <Fullscreen
            pattern={pattern}
            spec={specs[variant.id] ?? ''}
            groupName={group.name}
            variants={group.variants}
            variant={variant}
            open={!!fullscreen}
            onOpenChange={onFullscreen}
            onPick={(id) => onSelect(group.id, id)}
            returnTo={fsButton}
            states={states}
            state={current}
            onState={onState}
          />
        )}

        {variant && !inCompare && (
          <div className="dl-ex-info">
            <p className="dl-ex-summary">
              {variant.summary}
              {variant.sourceUrl && (
                <>
                  {' '}
                  <a className="link dl-ex-docs" href={variant.sourceUrl} target="_blank" rel="noreferrer">
                    {source?.kind === 'product' ? 'Product' : 'Docs'}
                    <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} strokeWidth={1.5} aria-hidden />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </>
              )}
            </p>
            <div className="dl-actions">
              <CopyButton variant="ghost" getText={() => specs[variant.id] ?? ''} toastTitle="Spec copied" toastDescription={`${pattern.name}: ${variant.name}, as Markdown for an agent`}>
                Copy this example
              </CopyButton>
              <CollectButton patternSlug={pattern.slug} variantId={variant.id} name={`${pattern.name}: ${variant.name}`} />
            </div>
            {(variant.do.length > 0 || variant.dont.length > 0) && (
              <Details label="Do and don't">
                <div className="dl-dd">
                  <MarkList kind="do" items={variant.do} />
                  <MarkList kind="dont" items={variant.dont} />
                </div>
              </Details>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

/** Few variations: a segmented control. More than four: a dropdown, so the toolbar stays one short row. */
function VariationPicker({ groups, value, onChange }: { groups: ExplorerGroup[]; value: string; onChange: (id: string) => void }) {
  if (groups.length <= 1) return <span className="dl-toolbar-label">{groups[0]?.name}</span>
  if (groups.length <= 4)
    return <SegmentedControl label="Variation" options={groups.map((g) => ({ value: g.id, label: g.name }))} value={value} onValueChange={onChange} />
  const items = groups.map((g) => ({ value: g.id, label: g.name }))
  return (
    <Select items={items} value={value} onValueChange={(v) => typeof v === 'string' && onChange(v)}>
      <SelectTrigger aria-label="Variation" className="dl-select-trigger dl-var-trigger">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="dl-select-content">
        {groups.map((g) => (
          <SelectItem key={g.id} value={g.id} label={g.name} className="dl-select-item dl-var-item">
            <span>{g.name}</span>
            {g.bestFor && <span className="dl-meta">{g.bestFor}</span>}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
