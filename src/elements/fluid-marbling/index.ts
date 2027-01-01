import type { StoredElement } from '../../types/element';
import { FluidMarblingDemo } from './demo';
import code from './FluidMarbling.tsx?raw';

export const fluidMarblingElement: StoredElement = {
  id: 'fluid-marbling',
  name: 'Fluid Marbling',
  category: 'Backgrounds',
  description: 'Iterative domain-warped ebru paint marbling shader in cobalt, cream, vermilion, and gold swirled by pointer flow.',
  dependencies: [],
  files: [{ name: 'FluidMarbling.tsx', language: 'tsx', code }],
  component: FluidMarblingDemo,
  defaultStage: 'dark',
};
