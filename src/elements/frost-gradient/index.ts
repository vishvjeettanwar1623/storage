// Will be used later
import type { StoredElement } from '../../types/element';
import { FrostGradientDemo } from './demo';
import frostGradientCode from './FrostGradient.tsx?raw';

export const frostGradientElement: StoredElement = {
  id: 'frost-gradient',
  name: 'Frost Gradient',
  category: 'Backgrounds',
  description:
    'WebGL2 frosted light-absorption gradient shader with twinkling sparkles, drifting waves, film grain, mouse tilt, and linear/radial/band shapes.',
  dependencies: [],
  files: [
    { name: 'FrostGradient.tsx', language: 'tsx', code: frostGradientCode },
  ],
  component: FrostGradientDemo,
  defaultStage: 'dark',
};
