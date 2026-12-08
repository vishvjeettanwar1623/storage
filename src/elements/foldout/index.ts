// Will be used later
import type { StoredElement } from '../../types/element';
import { FoldoutDemo } from './demo';
import foldoutCode from './Foldout.tsx?raw';

export const foldoutElement: StoredElement = {
  id: 'foldout',
  name: 'Foldout',
  category: 'Components',
  description:
    'Interactive 3D Three.js tri-fold print with flexible paper physics, realistic creases, draggable flaps, and a blurred cast wall shadow.',
  dependencies: ['three'],
  files: [
    { name: 'Foldout.tsx', language: 'tsx', code: foldoutCode },
  ],
  component: FoldoutDemo,
  defaultStage: 'light',
};
