import type { StoredElement } from '../../types/element';
import { MetaballDropDemo } from './demo';
import code from './MetaballDrop.tsx?raw';

export const metaballDropElement: StoredElement = {
  id: 'metaball-drop',
  name: 'Metaball Drop',
  category: 'Animations',
  description: 'Smooth-blended mercury metaballs orbiting a central core and stretching liquid bridges toward the pointer.',
  dependencies: [],
  files: [{ name: 'MetaballDrop.tsx', language: 'tsx', code }],
  component: MetaballDropDemo,
  defaultStage: 'dark',
};
