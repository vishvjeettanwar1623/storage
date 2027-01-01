import type { StoredElement } from '../../types/element';
import { SegmentedTabsDemo } from './demo';
import code from './SegmentedTabs.tsx?raw';

export const segmentedTabsElement: StoredElement = {
  id: 'segmented-tabs',
  name: 'Segmented Tabs',
  category: 'Components',
  description: 'Sliding-indicator segmented tab bar with crisp contrast swap and accessible tablist roles.',
  dependencies: [],
  files: [{ name: 'SegmentedTabs.tsx', language: 'tsx', code }],
  component: SegmentedTabsDemo,
  defaultStage: 'light',
};
