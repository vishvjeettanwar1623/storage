import type { StoredElement } from '../../types/element';
import { SpotlightCardDemo } from './demo';
import code from './SpotlightCard.tsx?raw';

export const spotlightCardElement: StoredElement = {
  id: 'spotlight-card',
  name: 'Spotlight Card',
  category: 'Components',
  description: 'Dark feature cards illuminated by a radial cursor-tracking spotlight gradient and border accent highlight.',
  dependencies: ['lucide-react'],
  files: [{ name: 'SpotlightCard.tsx', language: 'tsx', code }],
  component: SpotlightCardDemo,
  defaultStage: 'dark',
};
