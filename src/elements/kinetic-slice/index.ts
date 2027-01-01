import type { StoredElement } from '../../types/element';
import { KineticSliceDemo } from './demo';
import kineticSliceCode from './KineticSlice.tsx?raw';

export const kineticSliceElement: StoredElement = {
  id: 'kinetic-slice',
  name: 'Kinetic Slice',
  category: 'Text Animations',
  description:
    'Display headline cut into 22 horizontal optical slats that shear sideways with damped spring inertia around the pointer.',
  dependencies: [],
  files: [{ name: 'KineticSlice.tsx', language: 'tsx', code: kineticSliceCode }],
  component: KineticSliceDemo,
  defaultStage: 'light',
};
