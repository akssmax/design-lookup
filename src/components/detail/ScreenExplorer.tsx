import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import type { BlueprintScreen } from '#/lib/types'
import { UiWireframe } from './Preview'
import { Bullets, Details, PatternChip, detailOf, headline } from './ui'

/** A blueprint's screens: the list on the left, the chosen screen's wireframe big on the right. */
export function ScreenExplorer({ screens, s, onSelect, domain }: { screens: BlueprintScreen[]; s?: string; onSelect: (id: string) => void; domain?: string }) {
  const screen = screens.find((x) => x.id === s) ?? screens[0]
  if (!screen) return <p className="dl-empty">No screens written yet.</p>
  const i = screens.indexOf(screen)

  return (
    <div className="dl-xp">
      <div className="dl-toolbar" role="toolbar" aria-label="Screens">
        <Select items={screens.map((x, n) => ({ value: x.id, label: `${n + 1}. ${x.name}` }))} value={screen.id} onValueChange={(v) => typeof v === 'string' && onSelect(v)}>
          <SelectTrigger aria-label="Screen" className="dl-select-trigger dl-var-trigger">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="dl-select-content">
            {screens.map((x, n) => (
              <SelectItem key={x.id} value={x.id} label={`${n + 1}. ${x.name}`} className="dl-select-item">
                {n + 1}. {x.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="dl-meta">
          Screen {i + 1} of {screens.length}
        </span>
      </div>

      <div className="dl-ex-main">
        <UiWireframe key={screen.id} node={screen.layout} domain={domain} label={`The ${screen.name} screen`} />
        <div className="dl-ex-info">
          <p className="dl-ex-summary">{headline(screen.purpose)}</p>
          {screen.patterns.length > 0 && (
            <div className="dl-row" aria-label="Patterns on this screen, in visual order">
              {screen.patterns.map((p) => (
                <PatternChip key={p} slug={p} />
              ))}
            </div>
          )}
          {(screen.states.length > 0 || screen.notes.length > 0 || detailOf(screen.purpose)) && (
            <Details label={`States to design (${screen.states.length}) and notes`}>
              {detailOf(screen.purpose) && <p className="dl-small dl-states">{detailOf(screen.purpose)}</p>}
              {screen.states.length > 0 && <Bullets items={screen.states} />}
              <Bullets items={screen.notes} empty="" />
            </Details>
          )}
        </div>
      </div>
    </div>
  )
}
