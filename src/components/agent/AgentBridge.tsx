import { useEffect } from 'react'
import { useRouter } from '@tanstack/react-router'
import type { createAgent } from '@ui-sdk/react/agent'
import { CATEGORY_LABELS } from '#/lib/types'
import type { Category, SourceKind } from '#/lib/types'
import { searchLibrary } from '#/lib/server-fns'
import { sourcesById } from '#/data/sources'

type Agent = ReturnType<typeof createAgent>

interface ModelContextTool {
  name: string
  title?: string
  description: string
  inputSchema: Record<string, unknown>
  annotations?: Record<string, unknown>
  execute: (input: Record<string, unknown>) => Promise<{ content: { type: 'text'; text: string }[] }>
}

interface ModelContext {
  registerTool: (tool: ModelContextTool, options?: { signal?: AbortSignal }) => unknown
  unregisterTool?: (name: string) => void
}

let agent: Promise<{ bridge: Agent; registerTools: typeof import('@ui-sdk/react/agent').registerTools }> | undefined

/** One bridge per page, loaded after the page is interactive (it isn't needed to show anything), never during SSR. */
function getAgent() {
  agent ??= import('@ui-sdk/react/agent').then(({ createAgent, registerTools }) => ({
    bridge: createAgent({
      allow: (step) => (step.confirm ? window.confirm(`An agent wants to: ${step.confirm}. Allow it?`) : true),
    }),
    registerTools,
  }))
  return agent
}

function modelContext(): ModelContext | undefined {
  const fromDocument = (document as unknown as { modelContext?: ModelContext }).modelContext
  const fromNavigator = (navigator as unknown as { modelContext?: ModelContext }).modelContext
  const mc = fromDocument ?? fromNavigator
  return typeof mc?.registerTool === 'function' ? mc : undefined
}

function textResult(text: string) {
  return { content: [{ type: 'text' as const, text }] }
}

/** Site tools that read the library directly, so a browser agent doesn't have to scrape result cards. */
function siteTools(navigate: (path: string) => void): ModelContextTool[] {
  return [
    {
      name: 'search_design_lookup',
      title: 'Search Design Lookup',
      description:
        'Search this site\'s UI patterns, design rules and blueprints. Typo tolerant; understands source names like "carbon" or "linear". Returns page paths you can open with open_design_lookup_page.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string' },
          category: { type: 'string', enum: Object.keys(CATEGORY_LABELS) },
          source: { type: 'string', description: 'A source id such as "carbon".' },
          kind: { type: 'string', enum: ['system', 'product'] },
          limit: { type: 'number', default: 8 },
        },
        required: ['query'],
      },
      annotations: { readOnlyHint: true },
      execute: async (input) => {
        const query = typeof input.query === 'string' ? input.query : ''
        const category = typeof input.category === 'string' && input.category in CATEGORY_LABELS ? (input.category as Category) : undefined
        const source = typeof input.source === 'string' && sourcesById[input.source] ? input.source : undefined
        const kind = input.kind === 'system' || input.kind === 'product' ? (input.kind as SourceKind) : undefined
        const limit = typeof input.limit === 'number' ? Math.max(1, Math.min(30, input.limit)) : 8
        const r = await searchLibrary({ data: { q: query, cat: category, source, kind, limit } })
        const lines = r.patterns.map(
          (h) =>
            `- ${h.pattern.name} — /patterns/${h.pattern.slug} — ${h.pattern.description} Variants: ${h.variants.map((v) => `${sourcesById[v.source]?.name ?? v.source}: ${v.name}`).join('; ')}`,
        )
        const ruleLines = r.rules.slice(0, 5).map((h) => `- ${h.rule.title} — /rules/${h.rule.slug} — ${h.rule.principle}`)
        return textResult(
          [`Patterns for "${query}":`, ...(lines.length ? lines : ['(none)']), '', 'Rules:', ...(ruleLines.length ? ruleLines : ['(none)']), '', 'Markdown for any page: /api/patterns/{slug}.md, /api/rules/{slug}.md'].join('\n'),
        )
      },
    },
    {
      name: 'open_design_lookup_page',
      title: 'Open a Design Lookup page',
      description: 'Navigate this tab to a page on the site, such as "/?q=kanban&kind=product" (search results), "/patterns/filters", "/rules/hicks-law", "/blueprints/crm", "/glossary" or "/sources/carbon".',
      inputSchema: { type: 'object', properties: { path: { type: 'string', description: 'A path starting with "/".' } }, required: ['path'] },
      execute: async (input) => {
        const path = typeof input.path === 'string' ? input.path : ''
        if (!/^\/(?!\/)[\w\-./?=&%#]*$/.test(path)) return textResult('path must be a same-site path starting with "/".')
        navigate(path)
        return textResult(`Opened ${path}. Use the page tools (snapshot, query, act) to read and use it.`)
      },
    },
  ]
}

/**
 * Lets agents use the page: the ui-sdk bridge exposes every ui-sdk component (search field, filter chips, tabs,
 * dialogs) to `snapshot` / `query` / `act`, and WebMCP hands those plus two site tools to the browser's own agent.
 * Renders nothing; a no-op on the server and in browsers without WebMCP.
 */
export function AgentBridge() {
  const router = useRouter()

  useEffect(() => {
    let cleanup = () => {}
    let live = true
    getAgent().then(({ bridge, registerTools }) => {
      ;(window as unknown as { designLookupAgent?: Agent }).designLookupAgent = bridge
      if (live) cleanup = connect(bridge, registerTools)
    })
    return () => {
      live = false
      cleanup()
    }
  }, [router])

  function connect(bridge: Agent, registerTools: typeof import('@ui-sdk/react/agent').registerTools) {
    const mc = modelContext()
    if (!mc) return () => {}

    // WebMCP is still a draft: a browser whose API differs must never take the page down with it.
    let unregisterUiTools = () => {}
    try {
      // The bridge's own `allow` already asks the person about steps marked data-agent-confirm.
      unregisterUiTools = registerTools(bridge, { allow: () => true })
    } catch (error) {
      console.warn('[design-lookup] WebMCP page tools not registered', error)
    }

    const controller = new AbortController()
    const names: string[] = []
    for (const tool of siteTools((path) => router.history.push(path))) {
      try {
        const pending = mc.registerTool(tool, { signal: controller.signal })
        if (pending instanceof Promise) pending.catch((error: unknown) => console.warn(`[design-lookup] ${tool.name} not registered`, error))
        names.push(tool.name)
      } catch (error) {
        console.warn(`[design-lookup] ${tool.name} not registered`, error)
      }
    }

    return () => {
      try {
        unregisterUiTools()
      } catch {}
      controller.abort()
      for (const name of names) {
        try {
          mc.unregisterTool?.(name)
        } catch {}
      }
    }
  }

  return null
}
