/** Pattern as seen in ClickUp: solid uppercase pills, each in its status colour, with an icon so status never rests on colour. */
import { CU_TASKS, CuStatusPill } from '../components/clickup'
import type { CuStatus } from '../components/clickup'

const ORDER: CuStatus[] = ['TO DO', 'IN PROGRESS', 'IN REVIEW', 'BLOCKED', 'READY', 'DONE']

export function ClickupStatusPill() {
  return (
    <div data-skin="clickup" className="w-full max-w-md rounded-(--radius) border border-line bg-surface text-ink shadow-(--cu-e1)">
      <ul aria-label="Task statuses" className="divide-y divide-line">
        {ORDER.map((s) => {
          const t = CU_TASKS.find((x) => x.status === s)
          return (
            <li key={s} className="flex h-10 items-center gap-3 px-3 text-sm">
              <CuStatusPill status={s} className="w-28 justify-center" />
              <span className="min-w-0 flex-1 truncate text-ink-2">{t?.name ?? (s === 'BLOCKED' ? 'Vendor contract sign-off' : 'Export audit log as CSV')}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
