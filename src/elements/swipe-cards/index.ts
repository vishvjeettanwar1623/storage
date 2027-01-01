import type { StoredElement } from '../../types/element';
import { SwipeCardsDemo } from './demo';
import code from './SwipeCards.tsx?raw';

export const swipeCardsElement: StoredElement = {
  id: 'swipe-cards',
  name: 'Swipe Cards',
  category: 'Components',
  description: 'Interactive stacked card deck with drag-to-dismiss tilt physics, Like/Pass stamps, undo, and smooth spring re-centering.',
  dependencies: [],
  files: [{ name: 'SwipeCards.tsx', language: 'tsx', code }],
  component: SwipeCardsDemo,
  defaultStage: 'light',
};
