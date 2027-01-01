import type { StoredElement } from '../../types/element';
import { DeckSpreadDemo } from './demo';
import code from './DeckSpread.tsx?raw';

export const deckSpreadElement: StoredElement = {
  id: 'deck-spread',
  name: 'Deck Spread',
  category: '3D Interactive',
  description: 'Stacked 3D slide deck that fans diagonally into an interactive tilted spread where any slide pops forward on click.',
  dependencies: [],
  files: [{ name: 'DeckSpread.tsx', language: 'tsx', code }],
  component: DeckSpreadDemo,
  defaultStage: 'light',
};
