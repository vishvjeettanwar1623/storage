import type { StoredElement } from '../../types/element';
import { BurnThroughDemo } from './demo';
import burnThroughCode from './BurnThrough.tsx?raw';

export const burnThroughElement: StoredElement = {
  id: 'burn-through',
  name: 'Burn Through',
  category: 'Animations',
  description:
    'WebGL scroll-driven paper burn reveal with procedural FBM edges, scorch/char gradients, and flickering embers.',
  dependencies: [],
  files: [
    { name: 'BurnThrough.tsx', language: 'tsx', code: burnThroughCode },
  ],
  component: BurnThroughDemo,
  defaultStage: 'dark',
};
