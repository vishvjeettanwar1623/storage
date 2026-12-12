// Will be used later
import type { StoredElement } from '../../types/element';
import { SnowCapDemo } from './demo';
import snowCapCode from './SnowCap.tsx?raw';

export const snowCapElement: StoredElement = {
  id: 'snow-cap',
  name: 'Snow Cap',
  category: 'Animations',
  description:
    'Canvas 2D snow layer that rests on top of any element, sheds clumps and dust when hovered or pressed, and gently snows back into place.',
  dependencies: [],
  files: [
    { name: 'SnowCap.tsx', language: 'tsx', code: snowCapCode },
  ],
  component: SnowCapDemo,
  defaultStage: 'dark',
};
