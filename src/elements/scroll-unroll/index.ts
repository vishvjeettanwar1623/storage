import type { StoredElement } from '../../types/element';
import { ScrollUnrollDemo } from './demo';
import scrollUnrollCode from './ScrollUnroll.tsx?raw';

export const scrollUnrollElement: StoredElement = {
  id: 'scroll-unroll',
  name: 'Scroll Unroll',
  category: 'Animations',
  description:
    'Tactile parchment timeline scroll that unrolls as you scroll, with a dynamically thinning bottom rod and blur-in milestone entries.',
  dependencies: [],
  files: [
    { name: 'ScrollUnroll.tsx', language: 'tsx', code: scrollUnrollCode },
  ],
  component: ScrollUnrollDemo,
  defaultStage: 'dark',
};
