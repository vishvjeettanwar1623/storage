import type { StoredElement } from '../../types/element';
import { RedThreadDemo } from './demo';
import redThreadCode from './RedThread.tsx?raw';

export const redThreadElement: StoredElement = {
  id: 'red-thread',
  name: 'Red Thread',
  category: 'Animations',
  description:
    'Scroll-driven timeline where a crimson SVG bezier thread stitches down the page and ties a bow knot at each milestone.',
  dependencies: [],
  files: [{ name: 'RedThread.tsx', language: 'tsx', code: redThreadCode }],
  component: RedThreadDemo,
  defaultStage: 'dark',
};
