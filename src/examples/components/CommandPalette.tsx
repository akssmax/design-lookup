/**
 * CommandPanel: one field that searches, runs commands and asks AI, with a row of source tabs, a row of type chips and
 * results that show their location and age. `CommandPalette` puts it in a centred inline dialog (⌘K); render
 * `CommandPanel` alone for an expanded search page.
 * Default anatomy parts are the command-palette ones; pass `parts` to rename them (search-results uses Query bar,
 * Type switcher, Result item…). Result row actions (open in new tab, copy link, Enter) appear on the highlighted row as
 * hints; the row itself is the single action, as a listbox option should be.
 */
import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from '@ui-sdk/react/command'
import { Toggle, ToggleGroup } from '@ui-sdk/react/toggle'
import { Btn, I, Kbd, cx } from '../_kit'
import type { IconName } from '../_kit'
import { DialogTitle } from '@ui-sdk/react/dialog'
import { Modal } from './Dialog'
import type { useDialog } from './Dialog'

export type PaletteItem = { value: string; label: string; icon: IconName; type: string; source?: string; location?: string; age?: string; group?: string }

const PARTS = {
  query: 'Query input',
  ask: 'Ask AI button',
  sources: 'Source tabs',
  types: 'Type chips',
  row: 'Result row',
  footer: 'Footer tip',
  count: 'Result count',
}
export type PaletteParts = Partial<typeof PARTS>

const CHIP =
  'inline-flex h-7 shrink-0 items-center gap-1.5 rounded-(--radius-sm) border border-line bg-surface px-2 text-xs font-medium text-ink-2 hover:bg-muted hover:text-ink data-pressed:border-transparent data-pressed:bg-accent-soft data-pressed:text-ink'
const TAB =
  'relative inline-flex h-9 shrink-0 items-center gap-1.5 border-0 bg-transparent px-2 text-xs font-medium text-ink-2 hover:text-ink data-pressed:text-ink data-pressed:after:absolute data-pressed:after:inset-x-2 data-pressed:after:bottom-0 data-pressed:after:h-0.5 data-pressed:after:rounded-full data-pressed:after:bg-accent'

export function CommandPanel({
  items,
  sources = [],
  types = [],
  placeholder = 'Search, run a command, or ask a question…',
  askAi = true,
  onAsk,
  onRun,
  footer = (
    <>
      Tip: type <Kbd>/</Kbd> for commands or press <Kbd>Tab</Kbd> to ask AI
    </>
  ),
  parts: partNames,
  className,
  defaultQuery,
}: {
  items: PaletteItem[]
  sources?: { value: string; label: string; icon: IconName }[]
  types?: string[]
  placeholder?: string
  askAi?: boolean
  onAsk?: (query: string) => void
  onRun?: (item: PaletteItem) => void
  footer?: ReactNode
  parts?: PaletteParts
  className?: string
  defaultQuery?: string
}) {
  const p = { ...PARTS, ...partNames }
  const [query, setQuery] = useState(defaultQuery ?? '')
  const [source, setSource] = useState('all')
  const [picked, setPicked] = useState<string[]>([])
  const shown = useMemo(() => items.filter((i) => (source === 'all' || i.source === source) && (!picked.length || picked.includes(i.type))), [items, source, picked])
  const groups = useMemo(() => [...new Set(shown.map((i) => i.group ?? ''))], [shown])
  const ask = () => onAsk?.(query)
  return (
    <Command
      query={query}
      onQueryChange={setQuery}
      onAction={(v) => {
        const it = items.find((i) => i.value === v)
        if (it) onRun?.(it)
      }}
      autoHighlight
      loop
      className={cx('flex min-h-0 flex-col', className)}
    >
      <div data-part={p.query} className="flex shrink-0 items-center gap-2 border-b border-line px-3">
        <I name="search" size={16} className="text-ink-3" />
        <CommandInput
          aria-label="Search or ask"
          placeholder={placeholder}
          onKeyDown={(e) => {
            if (e.key === 'Tab' && !e.shiftKey && askAi && query.trim()) {
              e.preventDefault()
              ask()
            }
          }}
          className="h-12 min-w-0 flex-1 border-0 bg-transparent p-0 text-sm text-ink shadow-none outline-none placeholder:text-ink-3"
        />
        {askAi && (
          <Btn size="sm" variant="ghost" icon="sparkle" data-part={p.ask} onClick={ask} className="text-ink">
            Ask AI
          </Btn>
        )}
      </div>
      {sources.length > 0 && (
        <ToggleGroup
          aria-label="Source"
          data-part={p.sources}
          value={[source]}
          onValueChange={(v) => setSource(v[0] ?? 'all')}
          deselectable={false}
          className="flex shrink-0 gap-1 overflow-x-auto border-b border-line px-2"
        >
          <Toggle value="all" className={TAB}>
            All
          </Toggle>
          {sources.map((s) => (
            <Toggle key={s.value} value={s.value} className={TAB}>
              <I name={s.icon} size={14} />
              {s.label}
            </Toggle>
          ))}
        </ToggleGroup>
      )}
      {types.length > 0 && (
        <ToggleGroup aria-label="Type" multiple data-part={p.types} value={picked} onValueChange={setPicked} className="flex shrink-0 gap-1.5 overflow-x-auto px-3 py-2">
          {types.map((t) => (
            <Toggle key={t} value={t} className={CHIP}>
              {t}
            </Toggle>
          ))}
        </ToggleGroup>
      )}
      <p data-part={p.count} className="sr-only" aria-live="polite">
        {shown.length} results
      </p>
      <CommandEmpty className="px-4 py-8 text-center text-sm text-ink-2">
        No matches. Press <Kbd>Tab</Kbd> to ask AI instead.
      </CommandEmpty>
      <CommandList className="min-h-0 flex-1 overflow-auto px-1.5 pb-1.5">
        {groups.map((g) => (
          <CommandGroup key={g || 'results'}>
            {g && <CommandGroupLabel className="px-2 pt-2 pb-1 text-xs font-medium text-ink-3">{g}</CommandGroupLabel>}
            {shown
              .filter((i) => (i.group ?? '') === g)
              .map((i) => (
                <CommandItem
                  key={i.value}
                  value={i.value}
                  keywords={[i.label, i.location ?? '', i.type]}
                  data-part={p.row}
                  className="group flex h-10 cursor-default items-center gap-2.5 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-muted"
                >
                  <I name={i.icon} size={16} className="shrink-0 text-ink-3" />
                  <span className="min-w-0 truncate text-ink">{i.label}</span>
                  {i.location && <span className="hidden min-w-0 shrink truncate text-xs text-ink-3 group-data-highlighted:text-ink-2 @md:inline">in {i.location}</span>}
                  <span className="flex-1" />
                  {i.age && <span className="shrink-0 text-xs text-ink-3 group-data-highlighted:hidden">{i.age}</span>}
                  <span aria-hidden="true" className="hidden shrink-0 items-center gap-1 text-ink-3 group-data-highlighted:flex">
                    <I name="expand" size={14} />
                    <I name="link" size={14} />
                    <Kbd>↵</Kbd>
                  </span>
                </CommandItem>
              ))}
          </CommandGroup>
        ))}
      </CommandList>
      {footer && (
        <p data-part={p.footer} className="flex shrink-0 items-center gap-1 border-t border-line px-3 py-2 text-xs text-ink-3">
          {footer}
        </p>
      )}
    </Command>
  )
}

/** ⌘K palette: CommandPanel in a centred dialog that stays inside the example frame. */
export function CommandPalette({ state, page, className, ...panel }: Parameters<typeof CommandPanel>[0] & { state: ReturnType<typeof useDialog>; page: ReactNode }) {
  return (
    <Modal state={state} page={page} size="lg" initialFocus='[role="combobox"]' className={className}>
      <DialogTitle className="sr-only">Search and commands</DialogTitle>
      {/* design-lint-ignore fixed palette height; shrinks with the dialog's max height inside small frames */}
      <CommandPanel {...panel} className="h-[28rem] min-h-0 shrink" />
    </Modal>
  )
}
