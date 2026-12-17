import type { ReactNode } from 'react'

/** The one empty state: what happened, and the fix. */
export function EmptyState({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="card empty-state" role="status">
      <p className="m-0 font-semibold text-ink">{title}</p>
      {children ? <div className="text-ink-2">{children}</div> : null}
      {action}
    </div>
  )
}
