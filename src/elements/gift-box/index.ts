// Will be used later
import type { StoredElement } from '../../types/element';
import { GiftBoxDemo } from './demo';
import giftBoxCode from './GiftBox.tsx?raw';
import giftSceneCode from './giftScene.tsx?raw';
import openingCode from './opening.ts?raw';

export const giftBoxElement: StoredElement = {
  id: 'gift-box',
  name: 'Gift Box',
  category: 'Components',
  description:
    'Interactive 3D Three.js gift box with animated ribbons, bow, sparkle particles, and an unboxing reveal transition.',
  dependencies: ['three'],
  files: [
    { name: 'GiftBox.tsx', language: 'tsx', code: giftBoxCode },
    { name: 'giftScene.tsx', language: 'tsx', code: giftSceneCode },
    { name: 'opening.ts', language: 'ts', code: openingCode },
  ],
  component: GiftBoxDemo,
  defaultStage: 'dark',
};
