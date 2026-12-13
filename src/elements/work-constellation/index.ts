import type { StoredElement } from '../../types/element';
import { WorkConstellationDemo } from './demo';
import workConstellationCode from './WorkConstellation.tsx?raw';

export const workConstellationElement: StoredElement = {
  id: 'work-constellation',
  name: 'Work Constellation',
  category: 'Components',
  description:
    'Interactive constellation map connecting project nodes with double-stroked ink curves that draw sequentially into view.',
  dependencies: [],
  files: [
    { name: 'WorkConstellation.tsx', language: 'tsx', code: workConstellationCode },
  ],
  component: WorkConstellationDemo,
  defaultStage: 'dark',
};
