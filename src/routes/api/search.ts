import { createFileRoute } from '@tanstack/react-router'
import { json, origin, preflight, readSearchParams, runSearch } from './-shared'

export const Route = createFileRoute('/api/search')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request }) => {
        const params = readSearchParams(new URL(request.url))
        if ('error' in params) return json({ error: 'bad_request', message: params.error }, { status: 400 })
        return json(runSearch(params, origin(request)))
      },
    },
  },
})
