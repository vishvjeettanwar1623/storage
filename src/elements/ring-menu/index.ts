import type { StoredElement } from '../../types/element';
import { RingMenuDemo } from './demo';
import code from './RingMenu.tsx?raw';

export const ringMenuElement: StoredElement = {
  id: 'ring-menu',
  name: 'Ring Menu',
  category: '3D Elements',
  description: 'Tilted 3D orbital navigation selector where clicking any route rotates the ring so it locks front-and-center.',
  dependencies: [],
  files: [{ name: 'RingMenu.tsx', language: 'tsx', code }],
  component: RingMenuDemo,
  defaultStage: 'dark',
};
