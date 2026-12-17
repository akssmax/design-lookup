import { AppLink } from './AppLink'
import { Icon } from './Icon'

export interface PageLink {
  label: string
  href: string
}

/** Previous / next within the same category, at the end of a detail page. */
export function PrevNext({ prev, next, context }: { prev?: PageLink; next?: PageLink; context: string }) {
  if (!prev && !next) return null
  return (
    <nav aria-label={`More in ${context}`} className="prev-next">
      {prev ? (
        <AppLink href={prev.href} rel="prev" className="card prev-next-link">
          <span className="prev-next-dir">
            <Icon name="back" /> Previous in {context}
          </span>
          <span className="prev-next-label">{prev.label}</span>
        </AppLink>
      ) : (
        <span />
      )}
      {next ? (
        <AppLink href={next.href} rel="next" className="card prev-next-link is-next">
          <span className="prev-next-dir">
            Next in {context} <Icon name="arrow" />
          </span>
          <span className="prev-next-label">{next.label}</span>
        </AppLink>
      ) : null}
    </nav>
  )
}
