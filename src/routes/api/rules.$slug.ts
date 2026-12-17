import { createFileRoute } from '@tanstack/react-router'
import { getRule, json, links, notFound, origin, preflight, ruleMarkdown, splitSlug, text } from './-shared'

export const Route = createFileRoute('/api/rules/$slug')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: ({ request, params }) => {
        const { slug, md } = splitSlug(params.slug)
        const rule = getRule(slug)
        if (!rule) return notFound('rule', slug, md)
        if (md) return text(ruleMarkdown(rule))
        return json({ ...rule, links: links(origin(request), 'rules', rule.slug) })
      },
    },
  },
})
