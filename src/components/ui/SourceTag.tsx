import { sourcesById } from '#/data/sources'

export function SourceTag({ id, className }: { id: string; className?: string }) {
  const source = sourcesById[id]
  return (
    <span className={['tag', className].filter(Boolean).join(' ')}>
      <span className="dot" style={{ background: source?.color ?? 'var(--ink-3)' }} aria-hidden="true" />
      <span className="tag-text">{source?.name ?? id}</span>
    </span>
  )
}
