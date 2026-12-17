/** Pattern as seen in ClickUp: crumbs, title and star, then Automations, Ask and a filled Share, above the views bar. */
import { CuFrame, CuSpacePage } from '../components/clickup'

export function ClickupLocationHeader() {
  return (
    <CuFrame className="p-1.5">
      <CuSpacePage title="Q1 launch" crumbs={['Northwind', 'Marketing', 'Campaigns']} meta="7 tasks · edited 2h ago" parts={{ bar: 'Page tabs', underline: undefined, add: undefined }} />
    </CuFrame>
  )
}
