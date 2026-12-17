import { defineExamples } from './types'

export default defineExamples({
  slug: 'charts-widget',
  load: () => import('./charts-widget'),
  examples: [
    { id: 'board-report-card', component: 'BoardReportCard', title: 'Board report card', caption: 'Saved reports on a board grid share its date range and filter; each card has its own menu.', uiSdk: ['select', 'menu'], frame: 'desktop', subject: 'Chart area' },
    { id: 'metric-chart-tile', component: 'MetricChartTile', title: 'Metric chart tile', caption: 'Big number, small chart and comparison per tile; one segmented control sets the range for all.', uiSdk: ['segmented-control'], frame: 'component', subject: 'Chart area' },
    { id: 'chart-with-breakdown-panels', component: 'ChartWithBreakdownPanels', title: 'Chart with breakdown panels', caption: 'Ranked panels under one chart; pick a row to filter the chart, and arrow through the points for a readout.', uiSdk: ['select', 'button'], frame: 'desktop', subject: 'Chart area' },
    { id: 'standalone-chart-component', component: 'StandaloneChartComponent', title: 'Standalone chart component', caption: 'Insight title, range toolbar, legend toggles, axes, a keyboard readout and a table view in the menu.', uiSdk: ['segmented-control', 'menu', 'checkbox'], frame: 'component', subject: 'Chart area' },
    { id: 'mixpanel-board-card', component: 'MixpanelBoardCard', title: 'Board cards in twelfths', caption: 'Pattern as seen in Mixpanel: cards snap to twelfths of a row, with a gripper and a menu to resize or move them.', uiSdk: ['select', 'menu'], frame: 'desktop', subject: 'Chart area' },
    { id: 'stripe-home-chart', component: 'StripeHomeChart', title: 'Overview chart tiles', caption: 'Pattern as seen in Stripe: tiles follow shared date range, interval and comparison pickers; the previous period is a dotted line.', uiSdk: ['select', 'menu'], frame: 'desktop', subject: 'Chart area' },
    { id: 'vercel-web-analytics', component: 'VercelWebAnalytics', title: 'Web analytics', caption: 'Pattern as seen in Vercel: number tabs switch one chart; panels below filter it and export from their menus.', uiSdk: ['tabs', 'select', 'menu', 'button'], frame: 'desktop', subject: 'Chart area' },
    { id: 'fiori-analytical-card', component: 'FioriAnalyticalCard', title: 'Analytical card', caption: 'Pattern as seen in SAP Fiori: a KPI header that opens the full analysis, over a donut with a value legend.', uiSdk: [], frame: 'component', subject: 'Chart area' },
  ],
})
