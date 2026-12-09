// Will be used later
import type { StoredElement } from '../../types/element';
import { LaunchCoversDemo } from './demo';
import launchCoversCode from './LaunchCovers.tsx?raw';

export const launchCoversElement: StoredElement = {
  id: 'launch-covers',
  name: 'Launch Covers',
  category: 'UI Blocks',
  description:
    'Canvas + WebGL procedural launch cover generator supporting window, split, and tilted layouts, multiple accent styles, and one-click PNG export.',
  dependencies: [],
  files: [
    { name: 'LaunchCovers.tsx', language: 'tsx', code: launchCoversCode },
  ],
  component: LaunchCoversDemo,
  defaultStage: 'dark',
};
