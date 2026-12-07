import type { StoredElement } from '../../types/element';
import { FoldingFanDemo } from './demo';
import foldingFanCode from './FoldingFan.tsx?raw';

export const foldingFanElement: StoredElement = {
  id: 'folding-fan',
  name: 'Folding Fan',
  category: 'Components',
  description:
    'Scroll-linked radial SVG fan that unfolds project ribs as you scroll and updates details on hover or click.',
  dependencies: [],
  files: [{ name: 'FoldingFan.tsx', language: 'tsx', code: foldingFanCode }],
  component: FoldingFanDemo,
  defaultStage: 'dark',
};
