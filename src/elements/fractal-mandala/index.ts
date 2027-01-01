import type { StoredElement } from '../../types/element';
import { FractalMandalaDemo } from './demo';
import code from './FractalMandala.tsx?raw';

export const fractalMandalaElement: StoredElement = {
  id: 'fractal-mandala',
  name: 'Fractal Mandala',
  category: 'Animations',
  description: 'Kaleidoscopic polar-folded glowing geometry with harmonic symmetry shifting smoothly with pointer position and clicks.',
  dependencies: [],
  files: [{ name: 'FractalMandala.tsx', language: 'tsx', code }],
  component: FractalMandalaDemo,
  defaultStage: 'dark',
};
