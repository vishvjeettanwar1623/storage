import type { StoredElement } from '../../types/element';
import { StarDriftCssDemo } from './demo';
import code from './StarDriftCss.tsx?raw';

export const starDriftCssElement: StoredElement = {
  id: 'star-drift-css',
  name: 'Star Drift',
  category: 'New',
  description: 'Multi-layer parallax night sky animated smoothly with zero JavaScript using lightweight CSS transform layers.',
  dependencies: [],
  files: [{ name: 'StarDriftCss.tsx', language: 'tsx', code }],
  component: StarDriftCssDemo,
  defaultStage: 'dark',
};
