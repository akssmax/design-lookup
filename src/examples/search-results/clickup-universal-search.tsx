/** Pattern as seen in ClickUp: expanded search with source tabs (workspace and connected apps), type chips and results tagged with location and age. */
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { I } from '../_kit'
import { CommandPanel } from '../components/CommandPalette'
import { CuCard, CuFrame, CuTopBar } from '../components/clickup'
import { CU_RESULTS, CU_SOURCES, CU_TYPES } from '../command-palette/clickup-search-ai'

const REFINE = [
  ['Created by me', false],
  ['Assigned to me', true],
  ['Updated this week', false],
  ['Include archived', false],
] as const

export function ClickupUniversalSearch() {
  return (
    <CuFrame>
      <CuTopBar />
      <div className="flex min-h-0 flex-1 gap-1.5 px-1.5 pb-1.5">
        <CuCard>
          <CommandPanel
            items={CU_RESULTS}
            sources={CU_SOURCES}
            types={CU_TYPES}
            defaultQuery="launch"
            footer={null}
            parts={{ query: 'Query bar', types: 'Type switcher', row: 'Result item', count: 'Result count' }}
            className="h-full"
          />
        </CuCard>
        <aside aria-label="Refine" data-part="Refine panel" className="hidden w-52 shrink-0 flex-col gap-1 rounded-(--radius) border border-line bg-surface p-3 shadow-(--cu-e1) @xl:flex">
          <p className="pb-1 text-xs font-semibold text-ink-2">Refine</p>
          {REFINE.map(([label, on]) => (
            <label key={label} className="flex h-7 items-center gap-2 text-sm">
              <Checkbox
                defaultChecked={on}
                className="grid size-4 place-items-center rounded-(--radius-sm) border border-line-strong data-checked:border-accent data-checked:bg-accent data-checked:text-(--accent-ink)"
              >
                <CheckboxIndicator>
                  <I name="check" size={12} />
                </CheckboxIndicator>
              </Checkbox>
              {label}
            </label>
          ))}
        </aside>
      </div>
    </CuFrame>
  )
}
