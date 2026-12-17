import { defineExamples } from './types'

export default defineExamples({
  slug: 'breadcrumbs',
  load: () => import('./breadcrumbs'),
  examples: [
    { id: 'location-trail', component: 'LocationTrail', title: 'Location trail', caption: 'Every level from the help centre down to the article; choose a step to go up to it.', uiSdk: [], frame: 'component' },
    { id: 'collapsed-trail', component: 'CollapsedTrail', title: 'Collapsed trail', caption: 'A seven-level path keeps the root and nearest parents; the middle folds into an overflow menu.', uiSdk: ['menu'], frame: 'component' },
    { id: 'trail-with-dropdowns', component: 'TrailWithDropdowns', title: 'Trail with dropdowns', caption: 'Each step opens a menu of sibling records, so you can jump from Production to Staging in one move.', uiSdk: ['menu'], frame: 'component' },
    { id: 'govuk-breadcrumbs', component: 'GovukBreadcrumbs', title: 'Breadcrumbs above main', caption: 'Pattern as seen in GOV.UK: the trail starts at Home, ends at the parent section and sits before main, after the skip link.', uiSdk: [], frame: 'desktop' },
    { id: 'carbon-breadcrumb-overflow', component: 'CarbonBreadcrumbOverflow', title: 'Breadcrumb with overflow', caption: 'Pattern as seen in Carbon: small breadcrumbs in a page header keep the first and last two links and never wrap.', uiSdk: ['menu', 'tabs'], frame: 'component' },
    { id: 'ant-breadcrumb-menu', component: 'AntBreadcrumbMenu', title: 'Breadcrumb with menus', caption: 'Pattern as seen in Ant Design: steps with a chevron open a menu of siblings; the current page stays plain text.', uiSdk: ['menu'], frame: 'component' },
    { id: 'shadcn-breadcrumb-header', component: 'ShadcnBreadcrumbHeader', title: 'Breadcrumb in the inset header', caption: 'Pattern as seen in shadcn/ui: the sidebar trigger, a divider and the trail share one header; parents hide when narrow.', uiSdk: ['tooltip'], frame: 'desktop' },
  ],
})
