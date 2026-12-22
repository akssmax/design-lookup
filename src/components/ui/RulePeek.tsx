import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { RULE_CATEGORY_LABELS, type DesignRule } from '#/lib/types'
import { getRulePage } from '#/lib/server-fns'
import { Wireframe } from '#/components/wireframe/Wireframe'
import { Button } from './Button'
import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerHeader } from './Drawer'
import { Icon } from './Icon'
import { SegmentedControl } from './SegmentedControl'

const cache = new Map<string, DesignRule | null>()

function useRule(slug: string | undefined) {
  const [, bump] = useState(0)
  useEffect(() => {
    if (!slug || cache.has(slug)) return
    let live = true
    getRulePage({ data: slug }).then(
      (p) => {
        cache.set(slug, p?.rule ?? null)
        if (live) bump((n) => n + 1)
      },
      () => {
        cache.set(slug, null)
        if (live) bump((n) => n + 1)
      },
    )
    return () => {
      live = false
    }
  }, [slug])
  return slug ? cache.get(slug) : undefined
}

type Side = 'both' | 'do' | 'avoid'

/**
 * A rule opened in place from the rules index: Do / Avoid pictures, why it works, how to apply.
 * ← and → step through the rules currently shown; the full page is one link away.
 */
export function RulePeek({
  slug,
  order,
  titles,
  onOpen,
  onClose,
}: {
  slug: string | undefined
  /** slugs in the order the index shows them */
  order: string[]
  titles: Record<string, string>
  onOpen: (slug: string) => void
  onClose: () => void
}) {
  const rule = useRule(slug)
  const [side, setSide] = useState<Side>('both')
  const i = slug ? order.indexOf(slug) : -1
  const prev = i > 0 ? order[i - 1] : undefined
  const next = i >= 0 && i < order.length - 1 ? order[i + 1] : undefined
  // warm the neighbours so stepping feels instant
  useRule(next)

  return (
    <Drawer side="right" open={!!slug} onOpenChange={(o) => !o && onClose()}>
      <DrawerBackdrop />
      <DrawerContent
        className="rule-peek"
        onKeyDown={(e) => {
          if ((e.target as HTMLElement).closest('[data-slot="segmented-control"]')) return
          if (e.key === 'ArrowRight' && next) onOpen(next)
          if (e.key === 'ArrowLeft' && prev) onOpen(prev)
        }}
      >
        <DrawerHeader
          title={slug ? titles[slug] ?? rule?.title ?? '' : ''}
          description={rule ? `${RULE_CATEGORY_LABELS[rule.category]} · ${i + 1} of ${order.length}` : undefined}
        />
        <div className="drawer-body flex flex-col gap-5">
          {rule === undefined ? (
            <p className="m-0 text-ink-3" aria-live="polite">
              Loading…
            </p>
          ) : rule === null ? (
            <p className="m-0 text-ink-2">This rule could not be loaded.</p>
          ) : (
            <>
              <p className="m-0 text-base text-ink">{rule.principle}</p>
              {rule.example ? (
                <section className="flex flex-col gap-2" aria-label="Do and avoid">
                  <SegmentedControl
                    label="Show example"
                    value={side}
                    onValueChange={setSide}
                    options={[
                      { value: 'both', label: 'Both' },
                      { value: 'do', label: 'Do' },
                      { value: 'avoid', label: 'Avoid' },
                    ]}
                    className="self-start"
                  />
                  <div className="rule-peek-pair" data-show={side}>
                    {side !== 'avoid' ? (
                      <figure className="rule-peek-fig" data-kind="good">
                        <Wireframe node={rule.example.good} size="md" frame="component" />
                        <figcaption>
                          <Icon name="check" size={14} /> Do
                        </figcaption>
                      </figure>
                    ) : null}
                    {side !== 'do' ? (
                      <figure className="rule-peek-fig" data-kind="bad">
                        <Wireframe node={rule.example.bad} size="md" frame="component" />
                        <figcaption>
                          <Icon name="x" size={14} /> Avoid
                        </figcaption>
                      </figure>
                    ) : null}
                  </div>
                  <p className="m-0 text-sm text-ink-2">{rule.example.caption}</p>
                </section>
              ) : null}
              <section className="flex flex-col gap-1.5">
                <h3 className="m-0 text-sm font-semibold">Why it works</h3>
                <p className="m-0 text-sm text-ink-2">{rule.rationale}</p>
              </section>
              {rule.howToApply.length ? (
                <section className="flex flex-col gap-1.5">
                  <h3 className="m-0 text-sm font-semibold">How to apply</h3>
                  <ul className="m-0 flex list-disc flex-col gap-1 ps-5 text-sm text-ink-2">
                    {rule.howToApply.slice(0, 3).map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </>
          )}
        </div>
        <div className="drawer-foot">
          <Button variant="ghost" icon size="sm" aria-label={prev ? `Previous: ${titles[prev]}` : 'No previous rule'} disabled={!prev} onClick={() => prev && onOpen(prev)}>
            <Icon name="back" size={16} />
          </Button>
          <Button variant="ghost" icon size="sm" aria-label={next ? `Next: ${titles[next]}` : 'No next rule'} disabled={!next} onClick={() => next && onOpen(next)}>
            <Icon name="arrow" size={16} />
          </Button>
          <span className="flex-1" />
          {slug ? (
            <DrawerClose render={<Link to="/rules/$slug" params={{ slug }} className="btn" data-variant="primary" />}>Open full rule</DrawerClose>
          ) : null}
        </div>
      </DrawerContent>
    </Drawer>
  )
}
