import { Link } from '@tanstack/react-router'
import type { SlimPattern, SlimVariant } from '#/lib/slim'
import { Thumb, thumbExampleKey } from './Thumb'
import { CollectToggle } from '#/components/collect/CollectToggle'
import { SourceTag } from './SourceTag'

export function VariantCard({ pattern, variant, showPattern }: { pattern: SlimPattern; variant: SlimVariant; showPattern?: boolean }) {
  return (
    <article className="variant-card card">
      <Thumb variant={variant} exampleKey={thumbExampleKey(pattern, variant)} className="variant-thumb" />
      <div className="variant-meta">
        <SourceTag id={variant.source} />
        <Link
          to="/patterns/$slug"
          params={{ slug: pattern.slug }}
          search={{ ex: variant.id }}
          className="variant-link"
        >
          {showPattern ? `${pattern.name}: ${variant.name}` : variant.name}
        </Link>
      </div>
      <CollectToggle patternSlug={pattern.slug} variantId={variant.id} name={`${pattern.name}, ${variant.name}`} className="variant-collect" />
    </article>
  )
}
