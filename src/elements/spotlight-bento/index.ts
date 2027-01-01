import type { StoredElement } from '../../types/element';
import { SpotlightBentoDemo } from './demo';
import code from './SpotlightBento.tsx?raw';

export const spotlightBentoElement: StoredElement = {
  id: 'spotlight-bento',
  name: 'Spotlight Bento',
  category: 'UI Blocks',
  description: 'Dark SaaS bento grid where a radial glow tracks the cursor across tiles for crisp subtle depth.',
  dependencies: [],
  files: [{ name: 'SpotlightBento.tsx', language: 'tsx', code }],
  component: SpotlightBentoDemo,
  defaultStage: 'dark',
};
