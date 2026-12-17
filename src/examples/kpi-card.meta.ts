import { defineExamples } from './types'

export default defineExamples({
  slug: 'kpi-card',
  load: () => import('./kpi-card'),
  examples: [
    { id: 'plain-statistic', component: 'PlainStatistic', title: 'Plain statistic', caption: 'Three subscription numbers with their prefix and suffix, and nothing else.', uiSdk: [], frame: 'component' },
    { id: 'metric-with-sparkline', component: 'MetricWithSparkline', title: 'Metric with sparkline', caption: 'Value, change against the previous period, a small trend and a link to the full report.', uiSdk: ['tooltip'], frame: 'component' },
    { id: 'kpi-tabs-over-a-chart', component: 'KpiTabsOverAChart', title: 'KPI tabs over a chart', caption: 'Each number is a tab; arrow keys switch the chart below.', uiSdk: ['tabs'], frame: 'component' },
    { id: 'kpi-with-target', component: 'KpiWithTarget', title: 'KPI with target', caption: 'Values judged against their goal, with a meter, the deviation and a status word.', uiSdk: ['meter'], frame: 'component' },
    { id: 'ant-statistic', component: 'AntStatistic', title: 'Statistic', caption: 'Pattern as seen in Ant Design: plain statistics with precision, a trend value, a loading state and a live countdown.', uiSdk: ['button'], frame: 'component' },
    { id: 'shopify-analytics-metric', component: 'ShopifyAnalyticsMetric', title: 'Analytics metric cards', caption: 'Pattern as seen in Shopify: abbreviated values with change, a small graph and a report link, under shared date and comparison pickers.', uiSdk: ['select', 'tooltip'], frame: 'desktop' },
    { id: 'vercel-analytics-kpis', component: 'VercelAnalyticsKpis', title: 'Number tabs', caption: 'Pattern as seen in Vercel: visitors, page views and bounce rate are tabs; the daily chart follows the chosen one.', uiSdk: ['tabs', 'select'], frame: 'component' },
    { id: 'fiori-kpi-header', component: 'FioriKpiHeader', title: 'KPI header card', caption: 'Pattern as seen in SAP Fiori: value, unit and trend against a target, with deviation and status in words.', uiSdk: [], frame: 'component' },
  ],
})
