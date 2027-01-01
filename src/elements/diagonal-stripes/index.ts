import type { StoredElement } from '../../types/element';
import { DiagonalStripesDemo } from './demo';
import code from './DiagonalStripes.tsx?raw';

export const diagonalStripesElement: StoredElement = {
  id: 'diagonal-stripes',
  name: 'Kinetic Stripes',
  category: 'New',
  description: 'Bold editorial diagonal bands gliding smoothly across the viewport using pure CSS repeating-linear-gradient animation.',
  dependencies: [],
  files: [{ name: 'DiagonalStripes.tsx', language: 'tsx', code }],
  component: DiagonalStripesDemo,
  defaultStage: 'dark',
};
