import type { StoredElement } from '../../types/element';
import { PeelCornerDemo } from './demo';
import peelCornerCode from './PeelCorner.tsx?raw';

export const peelCornerElement: StoredElement = {
  id: 'peel-corner',
  name: 'Peel Corner',
  category: 'Components',
  description:
    'Interactive page-curl reveal that lets users click or drag the bottom-right corner to fold back the cover using polygon clipping and SVG shading.',
  dependencies: [],
  files: [
    { name: 'PeelCorner.tsx', language: 'tsx', code: peelCornerCode },
  ],
  component: PeelCornerDemo,
  defaultStage: 'dark',
};
