import type { StoredElement } from '../../types/element';
import { PrismStatsDemo } from './demo';
import code from './PrismStats.tsx?raw';

export const prismStatsElement: StoredElement = {
  id: 'prism-stats',
  name: 'Prism Stats',
  category: '3D Elements',
  description: 'Extruded 3D isometric bar chart with shaded side/top/front faces, hover focus, and animated quarter switching.',
  dependencies: [],
  files: [{ name: 'PrismStats.tsx', language: 'tsx', code }],
  component: PrismStatsDemo,
  defaultStage: 'light',
};
