/** Pattern as seen in ClickUp: Overview first, then pinned views; extra views fold into "more", and + View adds one. */
import { CuFrame, CuSpacePage } from '../components/clickup'

export function ClickupSavedViewsBar() {
  return (
    <CuFrame className="p-1.5">
      <CuSpacePage defaultView="overview" shown={4} parts={{ bar: 'Views Bar', pinned: 'Pinned views', more: 'More views', add: 'Add view', underline: undefined }} />
    </CuFrame>
  )
}
