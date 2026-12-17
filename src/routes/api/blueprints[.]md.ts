import { createFileRoute } from '@tanstack/react-router'
import { blueprintsIndexMarkdown, origin, preflight, text } from './-shared'

export const Route = createFileRoute('/api/blueprints.md')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request }) => text(blueprintsIndexMarkdown(origin(request))),
    },
  },
})
