import type { StoredElement } from '../../types/element';
import { InkInWaterDemo } from './demo';
import inkInWaterCode from './InkInWater.tsx?raw';

export const inkInWaterElement: StoredElement = {
  id: 'ink-in-water',
  name: 'Ink In Water',
  category: 'Text Animations',
  description:
    'WebGL2 Navier-Stokes fluid typography where black and crimson ink swirls on textured paper and settles into letterforms.',
  dependencies: [],
  files: [{ name: 'InkInWater.tsx', language: 'tsx', code: inkInWaterCode }],
  component: InkInWaterDemo,
  defaultStage: 'light',
};
