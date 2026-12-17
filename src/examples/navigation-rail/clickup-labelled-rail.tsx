/** Pattern as seen in ClickUp: a saturated rail with a small label under each icon; Invite and Upgrade at the bottom. */
import { useState } from 'react'
import { Tabs, TabsPanel } from '@ui-sdk/react/tabs'
import { CuCard, CuFrame, CuLocationHeader, CuRail, CuTaskList, CuViewsBar } from '../components/clickup'

const TITLE: Record<string, [string[], string]> = {
  Home: [['Northwind'], 'My tasks'],
  Planner: [['Northwind'], 'Planner'],
  AI: [['Northwind'], 'AI'],
  Teams: [['Northwind'], 'Teams'],
  Docs: [['Northwind'], 'All Docs'],
  Dashboards: [['Northwind'], 'Dashboards'],
  Whiteboards: [['Northwind'], 'Whiteboards'],
  More: [['Northwind'], 'More'],
}

export function ClickupLabelledRail() {
  const [active, setActive] = useState('Home')
  const [crumbs, title] = TITLE[active] ?? [['Northwind'], active]
  return (
    <CuFrame className="flex-row">
      <CuRail active={active} onSelect={setActive} />
      <div className="flex min-w-0 flex-1 p-1.5">
        <CuCard>
          <CuLocationHeader crumbs={crumbs} title={title} />
          <Tabs defaultValue="list" className="flex min-h-0 flex-1 flex-col">
            <CuViewsBar shown={3} />
            <TabsPanel value="list" className="min-h-0 flex-1 p-0">
              <CuTaskList className="h-full" />
            </TabsPanel>
          </Tabs>
        </CuCard>
      </div>
    </CuFrame>
  )
}
