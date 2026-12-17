import { createFileRoute } from '@tanstack/react-router'
import { codeExamples, codeMarkdown, liveExamplesMarkdown, patternCode } from './-code'
import { getPattern, json, links, notFound, origin, patternMarkdown, preflight, splitSlug, text, variantBrief } from './-shared'

export const Route = createFileRoute('/api/patterns/$slug')({
  server: {
    handlers: {
      OPTIONS: () => preflight(),
      GET: async ({ request, params }) => {
        const { slug, md } = splitSlug(params.slug)
        const pattern = getPattern(slug)
        if (!pattern) return notFound('pattern', slug, md)
        const base = origin(request)
        // ?code=1 for every live example's structure, ?code=<example-id> for one; &skin=1 adds the source system's look. Off by default.
        const asked = new URL(request.url).searchParams.get('code')
        const wantCode = asked !== null && asked !== '0' && asked !== 'false'
        const skin = ['1', 'true'].includes(new URL(request.url).searchParams.get('skin') ?? '')
        const code = wantCode ? await patternCode(pattern, ['1', 'true', ''].includes(asked) ? undefined : asked, { skin }) : undefined
        const examples = await codeExamples(pattern)
        if (wantCode && !code)
          return json({ error: `No live example code for "${pattern.slug}"${asked && asked !== '1' ? ` with id "${asked}"` : ''}.`, liveExamples: examples }, { status: 404, cache: false })
        if (md) {
          const hint = liveExamplesMarkdown(examples, `Add \`?code=<id>\` for one example as unstyled React + ui-sdk structure (sizes below), or \`?code=1\` for all ${examples.length}. Add \`&skin=1\` for the source system's look as a reference.`)
          // One example's code comes alone: the agent already has (or can fetch) the spec.
          if (code && !['1', 'true', ''].includes(asked!)) return text(`# ${pattern.name}: ${code.examples[0].title}\n\nSpec: ${base}/api/patterns/${pattern.slug}.md\n\n${codeMarkdown(code)}`)
          return text(patternMarkdown(pattern) + (code ? '\n\n' + codeMarkdown(code) : hint))
        }
        return json({
          ...pattern,
          variants: pattern.variants.map((v) => ({ ...v, ...variantBrief(v) })),
          liveExamples: examples.map((e) => ({ ...e, code: `${base}/api/patterns/${pattern.slug}?code=${e.id}` })),
          ...(code ? { code } : {}),
          links: links(base, 'patterns', pattern.slug),
        })
      },
    },
  },
})
