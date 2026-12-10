// Will be used later
import type { StoredElement } from '../../types/element';
import { PageMinimapDemo } from './demo';
import pageMinimapCode from './PageMinimap.tsx?raw';

export const pageMinimapElement: StoredElement = {
  id: 'page-minimap',
  name: 'Page Minimap',
  category: 'Components',
  description:
    'Live DOM-cloning page minimap scrollbar with draggable viewport indicator, click-to-jump, wheel scrolling, and automatic mutation syncing.',
  dependencies: [],
  files: [
    { name: 'PageMinimap.tsx', language: 'tsx', code: pageMinimapCode },
  ],
  component: PageMinimapDemo,
  defaultStage: 'dark',
};
