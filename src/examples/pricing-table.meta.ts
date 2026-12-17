import { defineExamples } from './types'

export default defineExamples({
  slug: 'pricing-table',
  load: () => import('./pricing-table'),
  examples: [
    { id: 'tier-columns', component: 'TierColumns', title: 'Tier columns', caption: 'Three plan cards with a monthly / yearly switch, the yearly total under each price and a trial note under the button.', uiSdk: ['segmented-control', 'button', 'tooltip'], frame: 'component' },
    { id: 'comparison-matrix', component: 'ComparisonMatrix', title: 'Comparison matrix', caption: 'Compact plan cards, then a feature grid grouped by theme with the plan header pinned while you scroll.', uiSdk: ['segmented-control', 'button'], frame: 'desktop' },
    { id: 'usage-based-calculator', component: 'UsageBasedCalculator', title: 'Usage-based calculator', caption: 'A slider and a typed number set the volume; the itemised estimate updates as you move it.', uiSdk: ['slider', 'number-input', 'button'], frame: 'component' },
    { id: 'linear-pricing-tiers', component: 'LinearPricingTiers', title: 'Plan columns and feature grid', caption: 'Pattern as seen in Linear: four calm plan columns, then a long themed grid with sticky plan names.', uiSdk: ['button'], frame: 'desktop' },
    { id: 'notion-pricing-matrix', component: 'NotionPricingMatrix', title: 'Collapsible comparison', caption: 'Pattern as seen in Notion: plan cards over a comparison grid whose groups collapse, then a billing FAQ.', uiSdk: ['segmented-control', 'accordion', 'button'], frame: 'desktop' },
    { id: 'vercel-pricing-tiers', component: 'VercelPricingTiers', title: 'Base price with included usage', caption: 'Pattern as seen in Vercel: each plan lists what is included and the pay-as-you-go rate beyond it.', uiSdk: ['button'], frame: 'desktop' },
    { id: 'mixpanel-usage-slider', component: 'MixpanelUsageSlider', title: 'Events slider', caption: 'Pattern as seen in Mixpanel: one events slider, paired with a number field, re-prices every plan live.', uiSdk: ['slider', 'number-input', 'segmented-control', 'button'], frame: 'desktop' },
  ],
})
