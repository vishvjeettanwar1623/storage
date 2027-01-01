import type { StoredElement } from '../../types/element';
import { GravityWellDemo } from './demo';
import code from './GravityWell.tsx?raw';

export const gravityWellElement: StoredElement = {
  id: 'gravity-well',
  name: 'Gravity Well',
  category: 'Animations',
  description: 'Elastic spacetime grid sheet that bends downward into a smooth gravity funnel under the cursor and ripples on click.',
  dependencies: [],
  files: [{ name: 'GravityWell.tsx', language: 'tsx', code }],
  component: GravityWellDemo,
  defaultStage: 'dark',
};
