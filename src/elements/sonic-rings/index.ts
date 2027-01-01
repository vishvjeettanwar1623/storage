import type { StoredElement } from '../../types/element';
import { SonicRingsDemo } from './demo';
import code from './SonicRings.tsx?raw';

export const sonicRingsElement: StoredElement = {
  id: 'sonic-rings',
  name: 'Sonic Rings',
  category: 'Animations',
  description: 'Cymatics-inspired concentric standing-wave rings whose harmonic lobe count tracks pointer position and pulses on click.',
  dependencies: [],
  files: [{ name: 'SonicRings.tsx', language: 'tsx', code }],
  component: SonicRingsDemo,
  defaultStage: 'dark',
};
