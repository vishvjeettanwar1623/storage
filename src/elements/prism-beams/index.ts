import type { StoredElement } from '../../types/element';
import { PrismBeamsDemo } from './demo';
import code from './PrismBeams.tsx?raw';

export const prismBeamsElement: StoredElement = {
  id: 'prism-beams',
  name: 'Prism Beams',
  category: 'New',
  description: 'Diagonal architectural skylight beams drifting slowly across a deep midnight surface with pure CSS transform.',
  dependencies: [],
  files: [{ name: 'PrismBeams.tsx', language: 'tsx', code }],
  component: PrismBeamsDemo,
  defaultStage: 'dark',
};
