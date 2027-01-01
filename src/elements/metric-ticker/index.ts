import type { StoredElement } from '../../types/element';
import { MetricTickerDemo } from './demo';
import code from './MetricTicker.tsx?raw';

export const metricTickerElement: StoredElement = {
  id: 'metric-ticker',
  name: 'Metric Ticker',
  category: 'UI Blocks',
  description: 'Interactive KPI dashboard strip with timeframe switcher, delta badges, tabular figures, and SVG sparklines.',
  dependencies: ['lucide-react'],
  files: [{ name: 'MetricTicker.tsx', language: 'tsx', code }],
  component: MetricTickerDemo,
  defaultStage: 'light',
};
