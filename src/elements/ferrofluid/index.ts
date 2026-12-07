import type { StoredElement } from '../../types/element';
import { FerrofluidDemo } from './demo';
import ferrofluidCode from './Ferrofluid.tsx?raw';

export const ferrofluidElement: StoredElement = {
  id: 'ferrofluid',
  name: 'Ferrofluid',
  category: 'Animations',
  description:
    'Raymarched WebGL ferrofluid sphere forming hexagonal magnetic spikes toward the pointer and splitting into droplets on click.',
  dependencies: [],
  files: [{ name: 'Ferrofluid.tsx', language: 'tsx', code: ferrofluidCode }],
  component: FerrofluidDemo,
  defaultStage: 'light',
};
