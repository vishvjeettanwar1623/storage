import type { StoredElement } from '../../types/element';
import { CrtMatrixDemo } from './demo';
import code from './CrtMatrix.tsx?raw';

export const crtMatrixElement: StoredElement = {
  id: 'crt-matrix',
  name: 'CRT Matrix',
  category: 'Animations',
  description: 'Curved retro phosphor monitor shader displaying falling digital glyph streams with scanlines, bloom, and vignette.',
  dependencies: [],
  files: [{ name: 'CrtMatrix.tsx', language: 'tsx', code }],
  component: CrtMatrixDemo,
  defaultStage: 'dark',
};
