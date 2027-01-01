import type { StoredElement } from '../../types/element';
import { StainedGlassDemo } from './demo';
import code from './StainedGlass.tsx?raw';

export const stainedGlassElement: StoredElement = {
  id: 'stained-glass',
  name: 'Stained Glass',
  category: 'Backgrounds',
  description: 'Cathedral leaded Voronoi glass mosaic illuminated by shifting sunbeams and crisp bevel highlights.',
  dependencies: [],
  files: [{ name: 'StainedGlass.tsx', language: 'tsx', code }],
  component: StainedGlassDemo,
  defaultStage: 'dark',
};
