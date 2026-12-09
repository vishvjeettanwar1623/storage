// Will be used later
import type { StoredElement } from '../../types/element';
import { LenticularPrintDemo } from './demo';
import lenticularPrintCode from './LenticularPrint.tsx?raw';

export const lenticularPrintElement: StoredElement = {
  id: 'lenticular-print',
  name: 'Lenticular Print',
  category: 'Components',
  description:
    'Interactive 3D lenticular card that shifts between multiple images as you tilt, drag, or click it, complete with ridge sheen, chromatic aberration, and bloom.',
  dependencies: ['three'],
  files: [
    { name: 'LenticularPrint.tsx', language: 'tsx', code: lenticularPrintCode },
  ],
  component: LenticularPrintDemo,
  defaultStage: 'dark',
};
