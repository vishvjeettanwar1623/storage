import type { StoredElement } from '../../types/element';
import { HelixTimelineDemo } from './demo';
import code from './HelixTimeline.tsx?raw';

export const helixTimelineElement: StoredElement = {
  id: 'helix-timeline',
  name: 'Helix Timeline',
  category: '3D Elements',
  description: '3D rotating spiral roadmap timeline with depth-sorted nodes and step selection.',
  dependencies: [],
  files: [{ name: 'HelixTimeline.tsx', language: 'tsx', code }],
  component: HelixTimelineDemo,
  defaultStage: 'dark',
};
