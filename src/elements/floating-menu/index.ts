import type { StoredElement } from '../../types/element';
import { FloatingMenuDemo } from './demo';
import code from './FloatingMenu.tsx?raw';

export const floatingMenuElement: StoredElement = {
  id: 'floating-menu',
  name: 'Floating Menu',
  category: 'Components',
  description: 'Expanding floating action button that smoothly fans out quick actions upward with staggered scale and fade.',
  dependencies: [],
  files: [{ name: 'FloatingMenu.tsx', language: 'tsx', code }],
  component: FloatingMenuDemo,
  defaultStage: 'light',
};
