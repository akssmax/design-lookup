/**
 * Pattern as seen in ClickUp: custom values sit in a Fields section under the core properties. Its + opens
 * "Create a field": say where it applies first (On this List), then search a type, then name it. Unset values read Empty.
 */
import { useState } from 'react'
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible'
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '@ui-sdk/react/command'
import { Input } from '@ui-sdk/react/input'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@ui-sdk/react/popover'
import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectTrigger, SelectValue } from '@ui-sdk/react/select'
import { Btn, I, IconBtn, btn, cx } from '../_kit'
import type { IconName } from '../_kit'
import { Empty, PropertyList } from '../components/PropertyList'
import { CuCard, CuFrame } from '../components/clickup'
import { TASK_FIELDS, TASK_TITLE, TaskTop } from '../record-page/clickup-task-view'

type Field = { label: string; icon: IconName; value?: string }
const START: Field[] = [
  { label: 'Channel', icon: 'megaphone', value: 'Email, Web' },
  { label: 'Budget', icon: 'wallet', value: '$12,400' },
  { label: 'Region', icon: 'globe' },
  { label: 'Launch tier', icon: 'layers', value: 'Tier 2' },
]
const TYPES: [string, IconName, string][] = [
  ['Dropdown', 'chevronDown', 'Pick one option'],
  ['Labels', 'tag', 'Pick several options'],
  ['Text', 'edit', 'A line of text'],
  ['Number', 'hash', 'Count or score'],
  ['Money', 'wallet', 'An amount with currency'],
  ['Date', 'calendar', 'A day, with optional time'],
  ['People', 'users', 'One or more people'],
  ['Checkbox', 'checkCircle', 'Yes or no'],
  ['Rating', 'star', 'One to five'],
  ['Progress', 'chartBar', 'Percent done'],
  ['Formula', 'code', 'Worked out from other fields'],
]
const SCOPES = ['On this List · Q1 launch', 'On this Folder · Campaigns', 'Across the Space · Marketing']

export function ClickupCustomFields({ state }: { state?: string }) {
  const [fields, setFields] = useState(START)
  const [open, setOpen] = useState(state !== 'Closed')
  const [scope, setScope] = useState(SCOPES[0])
  const [query, setQuery] = useState('')
  const [type, setType] = useState<(typeof TYPES)[number] | null>(null)
  const [name, setName] = useState('')
  const reset = () => (setType(null), setName(''), setQuery(''))
  const create = () => {
    if (!type || !name.trim()) return
    setFields((f) => [...f, { label: name.trim(), icon: type[1] }])
    reset()
    setOpen(false)
  }
  return (
    <CuFrame className="p-1.5">
      <CuCard>
        <TaskTop />
        <div className="@container flex min-h-0 flex-1 flex-col gap-4 overflow-auto px-6 py-4">
          <h1 className="text-xl font-semibold">{TASK_TITLE}</h1>
          <PropertyList items={TASK_FIELDS.slice(0, 4)} />
          <Collapsible defaultOpen className="relative flex flex-col gap-1">
            <div className="flex items-center gap-1">
              <CollapsibleTrigger className="group flex h-8 items-center gap-1.5 rounded-(--radius-sm) px-1 text-sm font-semibold text-ink hover:bg-(--cu-fill)">
                <I name="chevronRight" size={14} className="transition-transform group-data-open:rotate-90 motion-reduce:transition-none" />
                Fields
                <span className="text-xs font-normal text-ink-2 tabular-nums">{fields.length}</span>
              </CollapsibleTrigger>
              <Popover
                open={open}
                onOpenChange={(o) => {
                  setOpen(o)
                  if (!o) reset()
                }}
              >
                <PopoverTrigger aria-label="Create a field" className={btn('ghost', 'sm', 'size-7 px-0')}>
                  <I name="plus" size={14} />
                </PopoverTrigger>
                <PopoverContent
                  inline
                  data-part="Field type picker"
                  // design-lint-ignore the picker is placed relative to the Fields section inside the frame
                  className="absolute top-9 start-0 z-30 flex w-[min(20rem,100%)] flex-col overflow-hidden rounded-(--radius) border border-line bg-surface shadow-(--shadow-pop)"
                >
                  <div className="flex items-center gap-1 border-b border-line ps-3 pe-1">
                    {type && <IconBtn size="sm" label="Back to types" icon="chevronLeft" onClick={() => setType(null)} />}
                    <PopoverTitle className="flex-1 py-2.5 text-sm font-semibold">{type ? `New ${type[0]} field` : 'Create a field'}</PopoverTitle>
                  </div>
                  <div data-part="Location scope" className="flex items-center gap-2 border-b border-line px-3 py-2 text-xs text-ink-2">
                    <span className="shrink-0">Add to</span>
                    <Select items={SCOPES.map((v) => ({ value: v, label: v }))} value={scope} onValueChange={(v) => v && setScope(String(v))}>
                      <SelectTrigger
                        aria-label="Where the field applies"
                        className="flex h-7 min-w-0 flex-1 items-center justify-between gap-1 rounded-(--radius-sm) border border-line bg-surface px-2 text-xs font-medium text-ink"
                      >
                        <SelectValue className="truncate" />
                        <I name="chevronDown" size={12} />
                      </SelectTrigger>
                      <SelectContent>
                        {SCOPES.map((v) => (
                          <SelectItem key={v} value={v} className="text-sm">
                            {v}
                            <SelectItemIndicator className="ms-auto">
                              <I name="check" size={14} />
                            </SelectItemIndicator>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {type ? (
                    <form
                      className="flex flex-col gap-3 p-3"
                      onSubmit={(e) => {
                        e.preventDefault()
                        create()
                      }}
                    >
                      <Input
                        autoFocus
                        aria-label="Field name"
                        placeholder={`e.g. ${type[0] === 'Money' ? 'Budget' : 'Audience'}`}
                        value={name}
                        onValueChange={setName}
                        className="h-8 rounded-(--radius-sm) border border-line bg-surface px-2 text-sm"
                      />
                      <p className="text-xs text-ink-2">
                        Every task {scope.startsWith('On this List') ? 'in Q1 launch' : scope.startsWith('On this Folder') ? 'in Campaigns' : 'in Marketing'} gets this field, empty until someone fills
                        it in.
                      </p>
                      <Btn type="submit" size="sm" variant="primary" disabled={!name.trim()} className="self-end">
                        Create field
                      </Btn>
                    </form>
                  ) : (
                    <Command query={query} onQueryChange={setQuery} onAction={(v) => setType(TYPES.find((t) => t[0] === v) ?? null)} autoHighlight loop className="flex min-h-0 flex-col">
                      <div className="flex items-center gap-2 border-b border-line px-3">
                        <I name="search" size={14} className="text-ink-3" />
                        <CommandInput
                          aria-label="Search field types"
                          placeholder="Search field types"
                          className="h-9 min-w-0 flex-1 border-0 bg-transparent p-0 text-sm shadow-none outline-none placeholder:text-ink-3"
                        />
                      </div>
                      <CommandList className="max-h-48 overflow-auto p-1">
                        {TYPES.map(([t, icon, hint]) => (
                          <CommandItem key={t} value={t} keywords={[t, hint]} className="flex h-8 cursor-default items-center gap-2 rounded-(--radius-sm) px-2 text-sm data-highlighted:bg-muted">
                            <I name={icon} size={14} className="text-ink-2" />
                            <span className="font-medium">{t}</span>
                            <span className="truncate text-xs text-ink-2">{hint}</span>
                          </CommandItem>
                        ))}
                        <CommandEmpty className="px-2 py-3 text-sm text-ink-2">No field type matches.</CommandEmpty>
                      </CommandList>
                    </Command>
                  )}
                </PopoverContent>
              </Popover>
            </div>
            <CollapsiblePanel>
              <div data-part="Field list" className="flex flex-col">
                <PropertyList items={fields.map((f) => ({ label: f.label, icon: f.icon, value: f.value ? <span className="text-sm">{f.value}</span> : <Empty /> }))} />
              </div>
            </CollapsiblePanel>
          </Collapsible>
          <p className={cx('text-sm text-ink-3')}>Add description, or write with AI</p>
        </div>
      </CuCard>
    </CuFrame>
  )
}
