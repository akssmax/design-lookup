import { defineExamples } from './types'

export default defineExamples({
  slug: 'banner-alert',
  load: () => import('./banner-alert'),
  examples: [
    { id: 'full-width-system-banner', component: 'FullWidthSystemBanner', title: 'Full-width system banner', caption: 'A trial-ending bar above the whole app with one action and a dismiss.', uiSdk: ['button', 'tooltip'], frame: 'desktop', subject: 'Banner bar' },
    { id: 'in-page-notification', component: 'InPageNotification', title: 'In-page notification', caption: 'The last import’s result in a boxed banner at the top of the page content.', uiSdk: ['button'], frame: 'desktop', subject: 'Banner bar' },
    { id: 'admin-authored-announcement', component: 'AdminAuthoredAnnouncement', title: 'Admin-authored announcement', caption: 'A maintenance notice set by an admin, with details that expand in place.', uiSdk: ['collapsible', 'button'], frame: 'desktop', subject: 'Banner bar' },
    { id: 'atlassian-banner', component: 'AtlassianBanner', title: 'One-line site banner', caption: 'Pattern as seen in Atlassian: a one-line top bar in warning, error or icon-free announcement appearance.', uiSdk: ['segmented-control'], frame: 'desktop', subject: 'Banner bar' },
    { id: 'govuk-notification-banner', component: 'GovukNotificationBanner', title: 'Notification banner', caption: 'Pattern as seen in GOV.UK: a bordered box with an Important or Success title strip, placed before the h1.', uiSdk: ['button'], frame: 'desktop', subject: 'Banner bar' },
    { id: 'polaris-banner', component: 'ShopifyAdminBanner', title: 'Page and section banners', caption: 'Pattern as seen in the Shopify admin: a page-wide critical banner and a contextual one inside a card, each dismissible.', uiSdk: ['button', 'tooltip'], frame: 'desktop', subject: 'Banner bar' },
    { id: 'jira-announcement-banner', component: 'JiraAnnouncementBanner', title: 'Announcement banner settings', caption: 'Pattern as seen in Jira Data Center: an admin writes the banner text, picks Public or Private, then sets it.', uiSdk: ['textarea', 'radio', 'field', 'button'], frame: 'desktop', subject: 'Banner bar' },
  ],
})
