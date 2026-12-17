import { useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { CopyButton } from '#/components/detail/ui'

const noop = () => () => {}

/** The site's own origin in the browser; empty during SSR so the snippets show paths until hydration. */
function useOrigin(): string {
  return useSyncExternalStore(
    noop,
    () => window.location.origin,
    () => '',
  )
}

// Whole row is the link; rows reach 44px tall on touch-sized screens.
const ENDPOINT_CSS = `
.ag-endpoint{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:.75rem;row-gap:.125rem;padding-block:.25rem;color:inherit;text-decoration:none}
.ag-endpoint-path{font-size:.9375rem;font-weight:600;color:var(--ink);text-decoration:underline;text-decoration-color:var(--line-strong);text-underline-offset:3px}
.ag-endpoint:hover .ag-endpoint-path{text-decoration-color:var(--ink)}
@media (max-width:639px){.ag-endpoint{min-height:44px;flex-direction:column;justify-content:center;align-items:flex-start;padding-block:.5rem}}
`

const TOOLS = ['search_patterns', 'get_pattern', 'compare_pattern', 'get_rule', 'get_blueprint', 'list_sources', 'check_ui_against_rules']

function brief(base: string) {
  return `Before you build or change UI, look it up in Design Lookup (${base || ''}/llms.txt):
1. Search the pattern: ${base}/api/search?q=<what you are building>
2. Read it: ${base}/api/patterns/<slug>.md (variations, anatomy, do/don't, wireframe, ui-sdk parts)
3. Pick the variation that fits the context, then build it.
4. Verify against the linked rules' checks: ${base}/api/rules/<slug>.md
For a whole product, start from ${base}/api/blueprints/<slug>.md.
MCP: ${base}/mcp`
}

function Snippet({
  title,
  text,
  primary,
  label,
  children,
}: {
  title: string
  text: string
  primary?: boolean
  label: string
  children?: ReactNode
}) {
  return (
    <section className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="h-section m-0">{title}</h2>
        <CopyButton getText={() => text} variant={primary ? 'primary' : 'secondary'} toastTitle={`${label} copied`}>
          Copy
        </CopyButton>
      </div>
      <pre className="card m-0 p-4 text-sm whitespace-pre-wrap [overflow-wrap:anywhere]">{text}</pre>
      {children}
    </section>
  )
}

/**
 * Content of the /agents page: the shell (Role 4) owns the route and renders this.
 * One primary action: copy the MCP command, filled with this deployment's real URL.
 */
export function AgentsGuide() {
  const base = useOrigin()
  const endpoints: { path: string; what: string }[] = [
    { path: '/llms.txt', what: 'Index of everything, with links to Markdown' },
    { path: '/llms-full.txt', what: 'The whole library in one file' },
    {
      path: '/api/search?q=filters',
      what: 'Search patterns, rules and blueprints',
    },
    {
      path: '/api/patterns/filters.md',
      what: 'One pattern as Markdown (drop .md for JSON)',
    },
    {
      path: '/api/rules/hicks-law.md',
      what: 'One rule, with checks to verify',
    },
    { path: '/api/patterns.md', what: 'Every pattern, as a Markdown index' },
    { path: '/api/rules.md', what: 'Every rule, as a Markdown index' },
    { path: '/api/blueprints.md', what: 'Whole-app blueprints' },
    { path: '/api/sources.md', what: 'Design systems and products' },
  ]

  return (
    <main className="page flex flex-col gap-10 pb-8">
      <header className="flex flex-col gap-3">
        <h1 className="display m-0">For agents</h1>
        <p className="lede m-0">Free, no key. Patterns, rules and blueprints as MCP tools, JSON and Markdown.</p>
      </header>

      <Snippet primary label="MCP command" title="Add to Claude Code" text={`claude mcp add --transport http design-lookup ${base}/mcp`}>
        <p className="m-0 text-sm text-ink-2">
          Tools:{' '}
          {TOOLS.map((t, i) => (
            <span key={t}>
              <code>{t}</code>
              {i < TOOLS.length - 1 ? ', ' : ''}
            </span>
          ))}
        </p>
      </Snippet>

      <Snippet
        label="MCP config"
        title="Any MCP client"
        text={JSON.stringify(
          {
            mcpServers: {
              'design-lookup': { type: 'http', url: `${base}/mcp` },
            },
          },
          null,
          2,
        )}
      />

      <Snippet label="Agent brief" title="Instructions for your agent" text={brief(base)} />

      <section className="flex flex-col gap-2">
        <h2 className="h-section m-0">Endpoints</h2>
        <style href="design-lookup-agents" precedence="default">
          {ENDPOINT_CSS}
        </style>
        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {endpoints.map((e) => (
            <li key={e.path}>
              <a className="ag-endpoint" href={e.path}>
                <span className="ag-endpoint-path">{e.path}</span>
                <span className="text-sm text-ink-2">{e.what}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="m-0 text-sm text-ink-3">
          Every page links its own Markdown and JSON. In a browser with WebMCP, this site registers its tools for the browser's agent.
        </p>
      </section>
    </main>
  )
}
