import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
} from '@ui-sdk/react/command'
import { Icon } from './Icon'
import { TYPE_ICON as ICON, type ItemType } from './TypeTag'
import type { Group } from './Command'

export default function PaletteBody({
  query,
  onQueryChange,
  groups,
  onAction,
}: {
  query: string
  onQueryChange: (q: string) => void
  groups: Group[]
  onAction: (value: string) => void
}) {
  return (
    <Command
      filter={false}
      query={query}
      onQueryChange={(q) => onQueryChange(q)}
      onAction={onAction}
    >
      <div className="palette-input">
        <Icon name="search" />
        <CommandInput autoFocus aria-label="Search" placeholder="Search patterns, parts, rules, blueprints…" />
        <kbd aria-hidden="true">esc</kbd>
      </div>
      <CommandEmpty>Nothing matches. Try a plainer word, like “list” or “popup”.</CommandEmpty>
      <CommandList>
        {groups.map((g) =>
          g.items.length ? (
            <CommandGroup key={g.label}>
              <CommandGroupLabel>{g.label}</CommandGroupLabel>
              {g.items.map((item) => (
                <CommandItem key={`${g.label}:${item.value}`} value={item.value} label={item.label} keywords={item.keywords}>
                  <CommandItemIcon>
                    <Icon name={g.label === 'Recently viewed' ? ICON[item.hint as ItemType] ?? 'arrow' : g.icon} size={16} />
                  </CommandItemIcon>
                  <CommandItemText>{item.label}</CommandItemText>
                  <span className="hint">{item.hint}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          ) : null,
        )}
      </CommandList>
      <div className="palette-foot" aria-hidden="true">
        <span>
          <kbd>↑</kbd> <kbd>↓</kbd> move
        </span>
        <span>
          <kbd>↵</kbd> open
        </span>
        <span>
          <kbd>esc</kbd> close
        </span>
      </div>
    </Command>
  )
}
