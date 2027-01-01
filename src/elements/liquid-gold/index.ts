import type { StoredElement } from '../../types/element';
import { LiquidGoldDemo } from './demo';
import code from './LiquidGold.tsx?raw';

export const liquidGoldElement: StoredElement = {
  id: 'liquid-gold',
  name: 'Liquid Gold',
  category: 'Backgrounds',
  description: 'Brushed molten gold heightfield shader with warm anisotropic Fresnel reflections and pointer-driven pour ripples.',
  dependencies: [],
  files: [{ name: 'LiquidGold.tsx', language: 'tsx', code }],
  component: LiquidGoldDemo,
  defaultStage: 'dark',
};
