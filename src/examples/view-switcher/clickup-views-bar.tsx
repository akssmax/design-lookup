/** Pattern as seen in ClickUp: icon-and-label view tabs with an underline, + View, and the view's own toolbar underneath. */
import { CuFrame, CuSpacePage } from '../components/clickup'

export function ClickupViewsBar() {
  return (
    <CuFrame className="p-1.5">
      <CuSpacePage defaultView="board" shown={4} toolbar parts={{ more: undefined, pinned: undefined }} />
    </CuFrame>
  )
}
