import { createFileRoute } from '@tanstack/react-router'
import { json, origin, preflight } from './-shared'

export const Route = createFileRoute('/api/')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request }) => {
        const base = origin(request)
        return json({
          name: 'Design Lookup API',
          docs: `${base}/llms.txt`,
          endpoints: {
            search: `${base}/api/search?q={query}&category=&source=&kind=system|product&level=&limit=`,
            patterns: `${base}/api/patterns`,
            patternsMarkdown: `${base}/api/patterns.md`,
            pattern: `${base}/api/patterns/{slug}`,
            patternMarkdown: `${base}/api/patterns/{slug}.md`,
            rules: `${base}/api/rules`,
            rulesMarkdown: `${base}/api/rules.md`,
            rule: `${base}/api/rules/{slug}`,
            ruleMarkdown: `${base}/api/rules/{slug}.md`,
            blueprints: `${base}/api/blueprints`,
            blueprintsMarkdown: `${base}/api/blueprints.md`,
            blueprint: `${base}/api/blueprints/{slug}`,
            blueprintMarkdown: `${base}/api/blueprints/{slug}.md`,
            sources: `${base}/api/sources`,
            sourcesMarkdown: `${base}/api/sources.md`,
            mcp: `${base}/mcp`,
            llms: `${base}/llms.txt`,
            llmsFull: `${base}/llms-full.txt`,
          },
        })
      },
    },
  },
})
