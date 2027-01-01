import type { StoredElement } from '../../types/element';
import { SmokePlumeDemo } from './demo';
import code from './SmokePlume.tsx?raw';

export const smokePlumeElement: StoredElement = {
  id: 'smoke-plume',
  name: 'Smoke Plume',
  category: 'Animations',
  description: 'Layered volumetric FBM smoke billowing upward with soft backlit rim scattering and pointer updraft deflection.',
  dependencies: [],
  files: [{ name: 'SmokePlume.tsx', language: 'tsx', code }],
  component: SmokePlumeDemo,
  defaultStage: 'dark',
};
