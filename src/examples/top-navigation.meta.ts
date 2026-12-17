import { defineExamples } from './types'

export default defineExamples({
  slug: 'top-navigation',
  load: () => import('./top-navigation'),
  examples: [
    { id: 'product-header', component: 'ProductHeader', title: 'Product header', caption: 'Logo and links on the left; search, New, help, alerts and the account menu on the right. Links fold into a menu when narrow.', uiSdk: ['menu', 'input', 'tooltip'], frame: 'desktop' },
    { id: 'mega-menu', component: 'MegaMenu', title: 'Mega menu', caption: 'Products, Solutions and Resources open panels of described links; Pricing stays a plain link.', uiSdk: ['navigation-menu', 'menu'], frame: 'desktop' },
    { id: 'service-header', component: 'ServiceHeader', title: 'Service header', caption: 'The service name and four plain links, with the current one marked.', uiSdk: ['menu'], frame: 'desktop' },
    { id: 'carbon-shell-header', component: 'CarbonShellHeader', title: 'Shell header', caption: 'Pattern as seen in Carbon: a dark bar from product to global, with square icon buttons, search that expands and the switcher last.', uiSdk: ['menu', 'input', 'tooltip'], frame: 'desktop' },
    { id: 'atlassian-top-nav', component: 'AtlassianTopNav', title: 'Top navigation', caption: 'Pattern as seen in Atlassian: sidebar toggle and app switcher by the logo, centred search next to Create, utilities on the right.', uiSdk: ['menu', 'input', 'tooltip'], frame: 'desktop' },
    { id: 'govuk-service-navigation', component: 'GovukServiceNavigation', title: 'Service navigation', caption: 'Pattern as seen in GOV.UK: the organisation header sits above a service bar whose links fold behind Menu on small screens.', uiSdk: ['collapsible'], frame: 'desktop' },
  ],
})
