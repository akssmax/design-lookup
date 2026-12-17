/** Pattern as seen in ClickUp: task fields under the title in two label–value columns; unset values read Empty, hidden fields fold away. */
import { PropertyList } from '../components/PropertyList'
import { CuCard, CuFrame } from '../components/clickup'
import { AiPromptLine, TASK_CUSTOM, TASK_FIELDS, TASK_HIDDEN, TASK_TITLE, TaskTop } from '../record-page/clickup-task-view'

export function ClickupTaskProperties() {
  return (
    <CuFrame className="p-1.5">
      <CuCard>
        <TaskTop />
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto px-5 py-4">
          <h1 className="text-xl font-semibold">{TASK_TITLE}</h1>
          <AiPromptLine />
          <PropertyList items={TASK_FIELDS} hidden={TASK_HIDDEN} sections={[{ title: 'Custom fields', items: TASK_CUSTOM, defaultOpen: true }]} />
        </div>
      </CuCard>
    </CuFrame>
  )
}
