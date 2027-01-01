import type { StoredElement } from '../../types/element';
import { ActivityFeedDemo } from './demo';
import code from './ActivityFeed.tsx?raw';

export const activityFeedElement: StoredElement = {
  id: 'activity-feed',
  name: 'Activity Feed',
  category: 'UI Blocks',
  description: 'Filterable real-time event timeline with category tabs and simulated live event insertion.',
  dependencies: ['lucide-react'],
  files: [{ name: 'ActivityFeed.tsx', language: 'tsx', code }],
  component: ActivityFeedDemo,
  defaultStage: 'light',
};
