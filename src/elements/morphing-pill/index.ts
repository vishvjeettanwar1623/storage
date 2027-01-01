import type { StoredElement } from '../../types/element';
import { MorphingPillDemo } from './demo';
import code from './MorphingPill.tsx?raw';

export const morphingPillElement: StoredElement = {
  id: 'morphing-pill',
  name: 'Morphing Pill',
  category: 'Components',
  description: 'Dynamic status pill that smoothly morphs its width, height, and layout between Idle, Music, Timer, and Call modes.',
  dependencies: [],
  files: [{ name: 'MorphingPill.tsx', language: 'tsx', code }],
  component: MorphingPillDemo,
  defaultStage: 'light',
};
