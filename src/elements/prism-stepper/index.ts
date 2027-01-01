import type { StoredElement } from '../../types/element';
import { PrismStepperDemo } from './demo';
import code from './PrismStepper.tsx?raw';

export const prismStepperElement: StoredElement = {
  id: 'prism-stepper',
  name: 'Prism Stepper',
  category: '3D Interactive',
  description: 'Three-sided rotating 3D triangular prism status banner cycling smoothly across Draft, Review, and Published states.',
  dependencies: [],
  files: [{ name: 'PrismStepper.tsx', language: 'tsx', code }],
  component: PrismStepperDemo,
  defaultStage: 'light',
};
