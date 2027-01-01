import type { StoredElement } from '../../types/element';
import { StarfieldWarpDemo } from './demo';
import code from './StarfieldWarp.tsx?raw';

export const starfieldWarpElement: StoredElement = {
  id: 'starfield-warp',
  name: 'Starfield Warp',
  category: 'Backgrounds',
  description: 'Canvas hyperspace starfield with parallax steering and hold-to-accelerate streak trails.',
  dependencies: [],
  files: [{ name: 'StarfieldWarp.tsx', language: 'tsx', code }],
  component: StarfieldWarpDemo,
  defaultStage: 'dark',
};
