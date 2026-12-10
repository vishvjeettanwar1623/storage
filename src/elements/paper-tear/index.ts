import type { StoredElement } from '../../types/element';
import { PaperTearDemo } from './demo';
import paperTearCode from './PaperTear.tsx?raw';

export const paperTearElement: StoredElement = {
  id: 'paper-tear',
  name: 'Paper Tear',
  category: 'Animations',
  description:
    'Scroll-linked paper tear reveal using deterministic jagged clip-paths, dual-layer fiber edges, and subtle rotation weight.',
  dependencies: [],
  files: [
    { name: 'PaperTear.tsx', language: 'tsx', code: paperTearCode },
  ],
  component: PaperTearDemo,
  defaultStage: 'dark',
};
