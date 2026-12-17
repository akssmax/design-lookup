import { AppLink } from './AppLink'
import { TypeTag, type ItemType } from './TypeTag'

export interface RelatedItem {
  type: ItemType
  label: string
  href: string
}

/** Compact cross-links (related patterns, rules that apply). Unknown slugs should be filtered out by the caller. */
export function Related({ items, title = 'Related' }: { items: RelatedItem[]; title?: string }) {
  if (!items.length) return null
  return (
    <section aria-label={title} className="related">
      <h2 className="h-section m-0">{title}</h2>
      <ul>
        {items.map((it) => (
          <li key={it.href}>
            <AppLink href={it.href} className="related-link">
              <TypeTag type={it.type} />
              <span>{it.label}</span>
            </AppLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
