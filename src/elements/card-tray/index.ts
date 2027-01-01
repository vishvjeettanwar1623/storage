import type { StoredElement } from '../../types/element';
import { CardTrayDemo } from './demo';
import code from './CardTray.tsx?raw';

export const cardTrayElement: StoredElement = {
  id: 'card-tray',
  name: 'Card Tray',
  category: '3D Interactive',
  description: 'Angled 3D tray displaying selectable preset cards that lift smoothly forward when chosen.',
  dependencies: [],
  files: [{ name: 'CardTray.tsx', language: 'tsx', code }],
  component: CardTrayDemo,
  defaultStage: 'light',
};
