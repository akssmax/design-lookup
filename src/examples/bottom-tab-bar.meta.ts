import { defineExamples } from './types'

export default defineExamples({
  slug: 'bottom-tab-bar',
  load: () => import('./bottom-tab-bar'),
  examples: [
    { id: 'bottom-navigation-bar', component: 'BottomNavigationBar', title: 'Bottom navigation bar', caption: 'Four tabs along the bottom; the open tab gets a filled icon and a pill.', uiSdk: ['tabs'], frame: 'mobile', subject: 'Tab bar' },
    { id: 'tab-bar-with-accessory', component: 'TabBarWithAccessory', title: 'Tab bar with accessory', caption: 'A mini player docks above the tabs; scrolling shrinks the bar.', uiSdk: ['tabs', 'button'], frame: 'mobile', subject: 'Tab bar' },
    { id: 'top-tab-bar-tablet', component: 'TopTabBarTablet', title: 'Top tab bar (tablet)', caption: 'On a wide screen the tabs move to the top and can turn into a sidebar.', uiSdk: ['tabs', 'button'], frame: 'desktop', subject: 'Tab bar' },
    { id: 'material-navigation-bar', component: 'MaterialNavigationBar', title: 'Navigation bar', caption: 'Pattern as seen in Material 3: a pill behind the active icon and a number badge.', uiSdk: ['tabs'], frame: 'mobile', subject: 'Tab bar' },
    { id: 'airbnb-guest-tab-bar', component: 'AirbnbGuestTabBar', title: 'Guest tab bar', caption: 'Pattern as seen in Airbnb: five plain tabs, the active one tinted, with a dot for new messages.', uiSdk: ['tabs'], frame: 'mobile', subject: 'Tab bar' },
  ],
})
