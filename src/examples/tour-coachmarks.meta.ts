import { defineExamples } from './types'

export default defineExamples({
  slug: 'tour-coachmarks',
  load: () => import('./tour-coachmarks'),
  examples: [
    { id: 'single-spotlight', component: 'SingleSpotlight', title: 'Single spotlight', caption: 'A pulsing beacon on Filter opens one tip; the page dims around the raised button.', uiSdk: ['popover', 'button'], frame: 'desktop' },
    { id: 'short-guided-tour', component: 'ShortGuidedTour', title: 'Short guided tour', caption: 'Three chained steps on one screen with a count, Back from step two, and Done.', uiSdk: ['popover', 'button'], frame: 'desktop' },
    { id: 'authored-walkthrough', component: 'AuthoredWalkthrough', title: 'Authored walkthrough', caption: 'An admin’s guide builder: numbered pins on the page, an audience picker and Preview to run it.', uiSdk: ['popover', 'menu', 'button'], frame: 'desktop' },
    { id: 'spectrum-coach-mark', component: 'SpectrumCoachMark', title: 'Coach mark', caption: 'Pattern as seen in Spectrum: an indicator on the target opens a card with an image, count, Skip and Next; no scrim.', uiSdk: ['popover', 'button'], frame: 'desktop', subject: 'Step card', states: ['Open', 'Closed'] },
    { id: 'intercom-product-tours', component: 'IntercomProductTours', title: 'Product tour', caption: 'Pattern as seen in Intercom: a welcome post, then pointers you advance with Next or by clicking the highlighted control.', uiSdk: ['popover', 'button', 'tooltip'], frame: 'desktop', subject: 'Step card' },
    { id: 'salesforce-in-app-guidance', component: 'SalesforceInAppGuidance', title: 'In-app guidance', caption: 'Pattern as seen in Salesforce: a docked prompt with Remind me later and Show me leads into a targeted prompt.', uiSdk: ['popover', 'button', 'tooltip'], frame: 'desktop', subject: 'Step card' },
  ],
})
