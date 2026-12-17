import { createFileRoute } from '@tanstack/react-router'
import { blueprintMarkdown, getBlueprint, json, links, notFound, origin, preflight, splitSlug, text } from './-shared'

export const Route = createFileRoute('/api/blueprints/$slug')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request, params }) => {
        const { slug, md } = splitSlug(params.slug)
        const blueprint = getBlueprint(slug)
        if (!blueprint) return notFound('blueprint', slug, md)
        if (md) return text(blueprintMarkdown(blueprint))
        return json({ ...blueprint, links: links(origin(request), 'blueprints', blueprint.slug) })
      },
    },
  },
})
