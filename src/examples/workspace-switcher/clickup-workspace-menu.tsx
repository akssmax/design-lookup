/** Pattern as seen in ClickUp: the workspace avatar opens settings and apps, a Switch workspaces list and Create Workspace. */
import { CuFrame, CuSpacePage, CuTopBar } from '../components/clickup'

export function ClickupWorkspaceMenu({ state }: { state?: string }) {
  return (
    <CuFrame>
      <CuTopBar workspaceOpen={state !== 'Closed'} />
      <div className="flex min-h-0 flex-1 px-1.5 pb-1.5">
        <CuSpacePage className="flex-1" />
      </div>
    </CuFrame>
  )
}
