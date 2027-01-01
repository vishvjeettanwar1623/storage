import type { StoredElement } from '../../types/element';
import { Carousel3DDemo } from './demo';
import code from './Carousel3D.tsx?raw';

export const carousel3dElement: StoredElement = {
  id: 'carousel-3d',
  name: 'Carousel 3D',
  category: '3D Elements',
  description: 'Cylindrical 3D showcase carousel of 6 plates with perspective depth, prev/next rotation, and click-to-focus.',
  dependencies: [],
  files: [{ name: 'Carousel3D.tsx', language: 'tsx', code }],
  component: Carousel3DDemo,
  defaultStage: 'dark',
};
