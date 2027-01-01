import type { StoredElement } from '../../types/element';
import { PixelDissolveTypeDemo } from './demo';
import code from './PixelDissolveType.tsx?raw';

export const pixelDissolveTypeElement: StoredElement = {
  id: 'pixel-dissolve-type',
  name: 'Pixel Dissolve Type',
  category: 'Text Animations',
  description: 'Particle-voxel headline that scatters under the cursor, explodes on click, and magnetically springs back into crisp type.',
  dependencies: [],
  files: [{ name: 'PixelDissolveType.tsx', language: 'tsx', code }],
  component: PixelDissolveTypeDemo,
  defaultStage: 'dark',
};
