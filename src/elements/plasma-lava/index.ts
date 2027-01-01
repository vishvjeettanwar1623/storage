import type { StoredElement } from '../../types/element';
import { PlasmaLavaDemo } from './demo';
import code from './PlasmaLava.tsx?raw';

export const plasmaLavaElement: StoredElement = {
  id: 'plasma-lava',
  name: 'Plasma Lava',
  category: 'Backgrounds',
  description: 'WebGL metaball lava-lamp shader with glossy specular highlights, warm rim glow, and smooth pointer attraction.',
  dependencies: [],
  files: [{ name: 'PlasmaLava.tsx', language: 'tsx', code }],
  component: PlasmaLavaDemo,
  defaultStage: 'dark',
};
