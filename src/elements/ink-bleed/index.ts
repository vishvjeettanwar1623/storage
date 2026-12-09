import type { StoredElement } from '../../types/element';
import { InkBleedDemo } from './demo';
import inkBleedCode from './InkBleed.tsx?raw';

export const inkBleedElement: StoredElement = {
  id: 'ink-bleed',
  name: 'Ink Bleed',
  category: 'Animations',
  description:
    'WebGL scroll-driven ink drop that falls and bleeds organically outward across paper fibers to reveal the next section.',
  dependencies: [],
  files: [
    { name: 'InkBleed.tsx', language: 'tsx', code: inkBleedCode },
  ],
  component: InkBleedDemo,
  defaultStage: 'dark',
};
