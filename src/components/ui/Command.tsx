import { useEffect, useMemo, useState } from 'react'
import { useRouter } from '@tanstack/react-router'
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
import { Dialog, DialogBackdrop, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog'
import { blueprints, patterns, rules, sources, sourcesById } from '#/data'
import { SOURCE_ALIASES } from '#/lib/search'
import { hasLayouts } from './liveSources'
import { CATEGORY_LABELS, RULE_CATEGORY_LABELS } from '#/lib/types'
import { Icon, type IconName } from './Icon'
import { useRecent } from './recent'
import { TYPE_ICON as ICON, type ItemType } from './TypeTag'

interface Entry {
  value: string
  label: string
  hint: string
  keywords: string[]
}
interface Group {
  label: string
  icon: IconName
  items: Entry[]
}


const PAGES: Entry[] = [
  { value: '/', label: 'Search', hint: 'page', keywords: ['home', 'compare'] },
  { value: '/patterns', label: 'All patterns', hint: 'page', keywords: ['index', 'categories'] },
  { value: '/glossary', label: "What's this called?", hint: 'page', keywords: ['glossary', 'names', 'beginner', 'picture'] },
  { value: '/rules', label: 'All design rules', hint: 'page', keywords: ['principles', 'laws', 'heuristics'] },
  { value: '/blueprints', label: 'All blueprints', hint: 'page', keywords: ['apps', 'products', 'teardown'] },
  { value: '/sources', label: 'All sources', hint: 'page', keywords: ['design systems', 'products'] },
  { value: '/agents', label: 'For agents', hint: 'page', keywords: ['api', 'mcp', 'llms', 'markdown', 'json'] },
]

function buildGroups(): Group[] {
  return [
    {
      label: 'Patterns',
      icon: 'pattern',
      items: patterns.map((p) => ({
        value: `/patterns/${p.slug}`,
        label: p.name,
        hint: CATEGORY_LABELS[p.category],
        keywords: [...p.aliases, ...(p.names ?? []).map((n) => n.name), p.description],
      })),
    },
    {
      label: 'Names in design systems',
      icon: 'source',
      items: dedupe(patterns.flatMap((p) =>
        (p.names ?? []).map((n) => ({
          value: `/patterns/${p.slug}#name-${n.source}`,
          label: n.name,
          hint: `${sourcesById[n.source]?.name ?? n.source} · ${p.name}`,
          keywords: [p.name],
        })),
      )),
    },
    {
      label: 'Glossary terms',
      icon: 'book',
      items: dedupe(patterns.flatMap((p) =>
        p.beginner.parts.map((part) => ({
          value: `/patterns/${p.slug}?part=${encodeURIComponent(part.name)}`,
          label: part.name,
          hint: `part of ${p.name}`,
          keywords: [part.what],
        })),
      )),
    },
    {
      label: 'Rules',
      icon: 'rule',
      items: rules.map((r) => ({
        value: `/rules/${r.slug}`,
        label: r.title,
        hint: RULE_CATEGORY_LABELS[r.category],
        keywords: [r.principle],
      })),
    },
    {
      label: 'Blueprints',
      icon: 'blueprint',
      items: blueprints.map((b) => ({ value: `/blueprints/${b.slug}`, label: b.name, hint: b.domain, keywords: b.examples })),
    },
    {
      label: 'Sources',
      icon: 'source',
      items: sources.filter(hasLayouts).map((s) => ({ value: `/sources/${s.id}`, label: s.name, hint: s.kind, keywords: [s.org, ...Object.keys(SOURCE_ALIASES).filter((k) => SOURCE_ALIASES[k] === s.id)] })),
    },
    { label: 'Pages', icon: 'arrow', items: PAGES },
  ]
}

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null
  return !!el && (el.isContentEditable || /^(input|textarea|select)$/i.test(el.tagName))
}

/** ⌘K or / opens it. Searches patterns, glossary terms, rules, blueprints and sources together; shows recent items first. */
export function CommandPalette({ triggerClassName }: { triggerClassName?: string }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const router = useRouter()
  const recent = useRecent()
  const groups = useMemo(buildGroups, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !isTyping(e.target)) {
        e.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const empty = query.trim() === ''
  const shown: Group[] = empty
    ? [
        ...(recent.length
          ? [
              {
                label: 'Recently viewed',
                icon: 'arrow' as IconName,
                items: recent.map((r) => ({ value: r.href, label: r.label, hint: r.type, keywords: [] })),
              },
            ]
          : []),
        { label: 'Go to', icon: 'arrow', items: PAGES },
      ]
    : rank(groups, query)

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) setQuery('')
      }}
    >
      <DialogTrigger shortcut="mod+k" className={triggerClassName} aria-label="Search patterns, rules and blueprints">
        <Icon name="search" />
        <span className="max-xl:hidden">Search</span>
        <kbd className="max-xl:hidden" aria-hidden="true">
          ⌘K
        </kbd>
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent className="palette">
        <DialogTitle className="sr-only">Search Design Lookup</DialogTitle>
        {open ? (
          <Command
            filter={false}
            query={query}
            onQueryChange={(q) => setQuery(q)}
            onAction={(value) => {
              setOpen(false)
              setQuery('')
              router.history.push(value)
            }}
          >
            <div className="palette-input">
              <Icon name="search" />
              <CommandInput aria-label="Search" placeholder="Search patterns, parts, rules, blueprints…" />
              <kbd aria-hidden="true">esc</kbd>
            </div>
            <CommandEmpty>Nothing matches. Try a plainer word, like “list” or “popup”.</CommandEmpty>
            <CommandList>
              {shown.map((g) =>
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
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

function dedupe(items: Entry[]) {
  const seen = new Set<string>()
  return items.filter((i) => (seen.has(i.value) ? false : (seen.add(i.value), true)))
}

function score(e: Entry, q: string) {
  const label = e.label.toLowerCase()
  if (label === q) return 100
  if (label.startsWith(q)) return 80
  if (label.split(/[\s/-]+/).some((w) => w.startsWith(q))) return 60
  if (label.includes(q)) return 40
  const words = q.split(/\s+/)
  const hay = `${label} ${e.keywords.join(' ')}`.toLowerCase()
  if (words.every((w) => hay.includes(w))) return 20
  return 0
}

const KIND: Record<string, string> = { Patterns: 'pattern', 'Glossary terms': 'term', Rules: 'rule', Blueprints: 'blueprint', Sources: 'source', Pages: 'page' }

function rank(groups: Group[], query: string): Group[] {
  const q = query.trim().toLowerCase()
  const ranked = groups
    .map((g) => {
      const items = g.items
        .map((e) => ({ e, s: score(e, q) }))
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s)
      return { ...g, best: items[0]?.s ?? 0, items: items.slice(0, g.label === 'Glossary terms' ? 5 : 6).map((x) => x.e) }
    })
    .filter((g) => g.items.length)
    .sort((a, b) => b.best - a.best)
  const lead = ranked[0]
  if (!lead || lead.best < 60) return ranked
  const [hit, ...rest] = lead.items
  const top: Group = { label: 'Top hit', icon: lead.icon, items: [{ ...hit, hint: KIND[lead.label] ? `${hit.hint} · ${KIND[lead.label]}` : hit.hint }] }
  return [top, ...ranked.map((g) => (g === lead ? { ...g, items: rest } : g)).filter((g) => g.items.length)]
}
