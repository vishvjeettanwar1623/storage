import type { StoredElement } from '../../types/element';
import { CoinFlipDemo } from './demo';
import code from './CoinFlip.tsx?raw';

export const coinFlipElement: StoredElement = {
  id: 'coin-flip',
  name: 'Coin Flip',
  category: '3D Elements',
  description: 'Interactive 3D double-sided brushed token with multi-spin flip momentum and live heads/tails tally.',
  dependencies: [],
  files: [{ name: 'CoinFlip.tsx', language: 'tsx', code }],
  component: CoinFlipDemo,
  defaultStage: 'light',
};
