import type { StoredElement } from '../../types/element';
import { AvatarStackDemo } from './demo';
import code from './AvatarStack.tsx?raw';

export const avatarStackElement: StoredElement = {
  id: 'avatar-stack',
  name: 'Avatar Stack',
  category: 'Components',
  description: 'Overlapping team avatar cluster that fans smoothly apart on hover to reveal member names, roles, and live presence.',
  dependencies: [],
  files: [{ name: 'AvatarStack.tsx', language: 'tsx', code }],
  component: AvatarStackDemo,
  defaultStage: 'light',
};
