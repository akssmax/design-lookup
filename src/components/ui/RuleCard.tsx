import { Link } from '@tanstack/react-router'
import type { DesignRule } from '#/lib/types'
import { Wireframe } from '#/components/wireframe/Wireframe'
import { Icon } from './Icon'

/** Glanceable rule card: good/bad thumbnail, title, one line; a meta chip only where the page mixes categories. */
export function RuleCard({ rule, meta }: { rule: DesignRule; meta?: string }) {
  return (
    <Link to="/rules/$slug" params={{ slug: rule.slug }} className="card glance-card">
      {rule.example ? (
        <div className="rule-thumb" aria-hidden="true">
          <figure className="rule-thumb-half" data-kind="good">
            <Wireframe node={rule.example.good} size="sm" frame="component" />
            <figcaption>Do</figcaption>
          </figure>
          <figure className="rule-thumb-half" data-kind="bad">
            <Wireframe node={rule.example.bad} size="sm" frame="component" />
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
