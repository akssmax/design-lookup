import { createFileRoute } from '@tanstack/react-router'
import { sourcesIndexMarkdown, origin, preflight, text } from './-shared'

export const Route = createFileRoute('/api/sources.md')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request }) => text(sourcesIndexMarkdown(origin(request))),
    },
  },
})
