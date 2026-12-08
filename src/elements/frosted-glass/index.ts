import type { StoredElement } from '../../types/element';
import { FrostedGlassDemo } from './demo';
import frostedGlassCode from './FrostedGlass.tsx?raw';

export const frostedGlassElement: StoredElement = {
  id: 'frosted-glass',
  name: 'Frosted Glass',
  category: 'Animations',
  description:
    'Interactive canvas condensation window where wiping clears the fog, spawns inverted lens droplets that drip downward, and slowly refogs.',
  dependencies: [],
  files: [{ name: 'FrostedGlass.tsx', language: 'tsx', code: frostedGlassCode }],
  component: FrostedGlassDemo,
  defaultStage: 'dark',
};
