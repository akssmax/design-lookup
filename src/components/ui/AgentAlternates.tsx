import { useRouterState } from '@tanstack/react-router'

/** Maps a page to its machine-readable twins. Shared by the head links and the on-page chip. */
export function agentTwins(pathname: string): { markdown?: string; json?: string } {
  const [, kind, slug] = pathname.split('/')
  if (slug && (kind === 'patterns' || kind === 'rules' || kind === 'blueprints'))
    return { markdown: `/api/${kind}/${slug}.md`, json: `/api/${kind}/${slug}` }
  if (kind === 'patterns' || kind === 'glossary') return { json: '/api/patterns', markdown: '/api/patterns.md' }
  if (kind === 'rules') return { json: '/api/rules', markdown: '/api/rules.md' }
  if (kind === 'blueprints') return { json: '/api/blueprints', markdown: '/api/blueprints.md' }
  if (kind === 'sources') return { json: '/api/sources', markdown: '/api/sources.md' }
  return { json: '/api', markdown: '/llms.txt' }
}

/** React 19 hoists these <link>s into <head>, so every page advertises its Markdown and JSON twins. */
export function AgentAlternates() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const { markdown, json } = agentTwins(pathname)
  return (
    <>
      {markdown ? <link rel="alternate" type="text/markdown" href={markdown} /> : null}
      {json ? <link rel="alternate" type="application/json" href={json} /> : null}
    </>
  )
}
