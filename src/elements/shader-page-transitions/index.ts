// Will be used later
import type { StoredElement } from '../../types/element';
import { ShaderTransitionDemo } from './demo';
import shaderTransitionCode from './ShaderTransition.tsx?raw';
import fluidCode from './fluid.ts?raw';

export const shaderTransitionElement: StoredElement = {
  id: 'shader-page-transitions',
  name: 'Shader Page Transitions',
  category: 'Animations',
  description:
    'WebGL2 page transition wrapper with 5 shader effects (liquid fluid sim, melt, pixels, ink, slices), click-origin wipes, and depth scaling.',
  dependencies: [],
  files: [
    { name: 'ShaderTransition.tsx', language: 'tsx', code: shaderTransitionCode },
    { name: 'fluid.ts', language: 'ts', code: fluidCode },
  ],
  component: ShaderTransitionDemo,
  defaultStage: 'dark',
};
