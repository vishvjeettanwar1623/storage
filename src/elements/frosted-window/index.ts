// Will be used later
import type { StoredElement } from '../../types/element';
import { FrostedWindowDemo } from './demo';
import frostedWindowCode from './FrostedWindow.tsx?raw';

export const frostedWindowElement: StoredElement = {
  id: 'frosted-window',
  name: 'Frosted Window',
  category: 'Components',
  description:
    'Interactive WebGL2 frosted glass window with refraction, shimmer, and melt-on-hover ice that gradually refreezes.',
  dependencies: [],
  files: [
    { name: 'FrostedWindow.tsx', language: 'tsx', code: frostedWindowCode },
  ],
  component: FrostedWindowDemo,
  defaultStage: 'dark',
};
