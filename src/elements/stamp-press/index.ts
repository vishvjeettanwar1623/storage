import type { StoredElement } from '../../types/element';
import { StampPressDemo } from './demo';
import stampPressCode from './StampPress.tsx?raw';

export const stampPressElement: StoredElement = {
  id: 'stamp-press',
  name: 'Stamp Press',
  category: 'Animations',
  description:
    'Achievement cards slammed with an animated rubber seal stamp using SVG turbulence displacement to mimic uneven ink.',
  dependencies: [],
  files: [
    { name: 'StampPress.tsx', language: 'tsx', code: stampPressCode },
  ],
  component: StampPressDemo,
  defaultStage: 'dark',
};
