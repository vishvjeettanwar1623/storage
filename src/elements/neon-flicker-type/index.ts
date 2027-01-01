import type { StoredElement } from '../../types/element';
import { NeonFlickerTypeDemo } from './demo';
import code from './NeonFlickerType.tsx?raw';

export const neonFlickerTypeElement: StoredElement = {
  id: 'neon-flicker-type',
  name: 'Neon Flicker Type',
  category: 'Text Animations',
  description: 'Gas-discharge neon tube typography with per-glyph flicker physics, radial wall spill, and click-triggered voltage surge.',
  dependencies: [],
  files: [{ name: 'NeonFlickerType.tsx', language: 'tsx', code }],
  component: NeonFlickerTypeDemo,
  defaultStage: 'dark',
};
