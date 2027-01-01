import type { StoredElement } from '../../types/element';
import { DotWaveFieldDemo } from './demo';
import code from './DotWaveField.tsx?raw';

export const dotWaveFieldElement: StoredElement = {
  id: 'dot-wave-field',
  name: 'Dot Wave Field',
  category: 'New',
  description: 'Clean editorial dot-matrix background rippling diagonally across warm paper using staggered CSS scale and opacity.',
  dependencies: [],
  files: [{ name: 'DotWaveField.tsx', language: 'tsx', code }],
  component: DotWaveFieldDemo,
  defaultStage: 'light',
};
