import type { ReactNode } from 'react'
import { Button } from '@ui-sdk/react/button'
import { I, cx } from '../_kit'
import type { Table } from './useExampleTable'

/** A sortable header cell for example tables that keep their own markup and use useExampleTable for state. */
export function SortHeader({ t, k, label, align, className }: { t: Table; k: string; label: ReactNode; align?: 'end'; className?: string }) {
  const dir = t.sort?.key === k ? t.sort.dir : undefined
  return (
    <th scope="col" aria-sort={dir} className={cx(align === 'end' ? 'text-end' : 'text-start', className)}>
      <Button
        data-nav-plain=""
        onClick={() => t.toggleSort(k)}
        className={cx('group/sort -mx-1 inline-flex! h-7! items-center gap-1 rounded-sm border-0! bg-transparent px-1! hover:bg-muted', align === 'end' && 'flex-row-reverse')}
      >
        {label}
        <I
          name={dir === 'descending' ? 'arrowDown' : 'arrowUp'}
          size={12}
          className={dir ? 'text-ink' : 'text-ink-3 opacity-0 group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100'}
        />
      </Button>
    </th>
  )
}
