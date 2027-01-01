import type { StoredElement } from '../../types/element';
import { ProgressRingsDemo } from './demo';
import code from './ProgressRings.tsx?raw';

export const progressRingsElement: StoredElement = {
  id: 'progress-rings',
  name: 'Progress Rings',
  category: 'Components',
  description: 'Concentric animated SVG activity rings with interactive daily goal sliders and spring stroke-dashoffset motion.',
  dependencies: [],
  files: [{ name: 'ProgressRings.tsx', language: 'tsx', code }],
  component: ProgressRingsDemo,
  defaultStage: 'dark',
};
