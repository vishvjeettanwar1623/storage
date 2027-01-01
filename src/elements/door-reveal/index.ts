import type { StoredElement } from '../../types/element';
import { DoorRevealDemo } from './demo';
import code from './DoorReveal.tsx?raw';

export const doorRevealElement: StoredElement = {
  id: 'door-reveal',
  name: 'Door Reveal',
  category: '3D Interactive',
  description: 'Double-hinged 3D cabinet doors that swing outward smoothly to reveal a crisp message or offer underneath.',
  dependencies: [],
  files: [{ name: 'DoorReveal.tsx', language: 'tsx', code }],
  component: DoorRevealDemo,
  defaultStage: 'light',
};
