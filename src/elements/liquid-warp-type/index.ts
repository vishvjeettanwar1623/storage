import type { StoredElement } from '../../types/element';
import { LiquidWarpTypeDemo } from './demo';
import code from './LiquidWarpType.tsx?raw';

export const liquidWarpTypeElement: StoredElement = {
  id: 'liquid-warp-type',
  name: 'Liquid Warp Type',
  category: 'Text Animations',
  description: 'WebGL fluid ripple displacement shader over bold display typography with RGB channel drift on pointer hover.',
  dependencies: [],
  files: [{ name: 'LiquidWarpType.tsx', language: 'tsx', code }],
  component: LiquidWarpTypeDemo,
  defaultStage: 'dark',
};
