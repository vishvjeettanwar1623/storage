// Will be used later
import type { StoredElement } from '../../types/element';
import { StringLightsDemo } from './demo';
import stringLightsCode from './StringLights.tsx?raw';

export const stringLightsElement: StoredElement = {
  id: 'string-lights',
  name: 'String Lights',
  category: 'Components',
  description:
    'Physics-simulated 3D string lights with interactive dragging, C9 & globe glass shaders, twinkling filaments, and multi-pass bloom.',
  dependencies: ['three'],
  files: [
    { name: 'StringLights.tsx', language: 'tsx', code: stringLightsCode },
  ],
  component: StringLightsDemo,
  defaultStage: 'dark',
};
