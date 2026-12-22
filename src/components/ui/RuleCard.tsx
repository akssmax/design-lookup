import { useRef } from 'react'
import { Link } from '@tanstack/react-router'
import type { DesignRule } from '#/lib/types'
import { Wireframe } from '#/components/wireframe/Wireframe'
import { Icon } from './Icon'
import { useLazyLayout, useNear } from './lazy-thumb'

type CardRule = Pick<DesignRule, 'slug' | 'title' | 'principle'> & { example?: DesignRule['example']; hasExample?: boolean }

/**
 * Glanceable rule card: good/bad thumbnail, title, one line; a meta chip only where the page mixes categories.
 * Pass `example`, or `hasExample` to fetch it once the card nears the viewport. The thumbnail box keeps its size meanwhile.
 */
export function RuleCard({ rule, meta, show = 'both', onOpen }: { rule: CardRule; meta?: string; show?: 'both' | 'do' | 'avoid'; onOpen?: (slug: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const withExample = !!rule.example || !!rule.hasExample
  const near = useNear(ref, withExample)
  const fetched = useLazyLayout('rules', !rule.example && rule.hasExample ? rule.slug : undefined, near)
  const example = rule.example ?? fetched
  return (
    <Link
      to="/rules/$slug"
      params={{ slug: rule.slug }}
      className="card glance-card"
      onClick={(e) => {
        // a plain click opens the rule in place; modified clicks still open the page or a new tab
        if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        e.preventDefault()
        onOpen(rule.slug)
      }}
    >
      {withExample ? (
        <div ref={ref} className="rule-thumb" data-show={show} aria-hidden="true">
          <figure className="rule-thumb-half" data-kind="good">
            {near && example ? <Wireframe node={example.good} size="sm" frame="component" /> : null}
            <figcaption>Do</figcaption>
          </figure>
          <figure className="rule-thumb-half" data-kind="bad">
            {near && example ? <Wireframe node={example.bad} size="sm" frame="component" /> : null}
            <figcaption>Avoid</figcaption>
          </figure>
        </div>
      ) : (
        <div className="rule-thumb is-icon" aria-hidden="true">
          <Icon name="rule" size={28} />
        </div>
      )}
      <div className="glance-body">
        <span className="glance-title">{rule.title}</span>
        <span className="glance-line">{rule.principle}</span>
        {meta ? <span className="pill glance-meta">{meta}</span> : null}
      </div>
    </Link>
  )
}
