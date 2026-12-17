import type { IconName } from './Icon'

export type ItemType = 'pattern' | 'rule' | 'blueprint' | 'source' | 'term' | 'page'

export const TYPE_LABEL: Record<ItemType, string> = {
  pattern: 'Pattern',
  rule: 'Rule',
  blueprint: 'Blueprint',
  source: 'Source',
  term: 'Term',
  page: 'Page',
}

/** Says what a card or result is, so people know where it goes before they open it. */
export function TypeTag({ type, detail }: { type: ItemType; detail?: string }) {
  return (
    <span className="type-tag" data-type={type}>
      <span>{TYPE_LABEL[type]}</span>
      {detail ? <span className="type-tag-detail">{detail}</span> : null}
    </span>
  )
}

export const TYPE_ICON: Record<ItemType, IconName> = {
  pattern: 'pattern',
  rule: 'rule',
  blueprint: 'blueprint',
  source: 'source',
  term: 'book',
  page: 'arrow',
}
