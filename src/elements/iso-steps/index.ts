import type { StoredElement } from '../../types/element';
import { IsoStepsDemo } from './demo';
import isoStepsCode from './IsoSteps.tsx?raw';

export const isoStepsElement: StoredElement = {
  id: 'iso-steps',
  name: 'Iso Steps',
  category: 'Components',
  description:
    'Ascending flight of 8 rounded isometric slabs. Rest highlights the landing tread while pointer movement elevates and outlines the active step.',
  dependencies: [],
  files: [{ name: 'IsoSteps.tsx', language: 'tsx', code: isoStepsCode }],
  component: IsoStepsDemo,
  defaultStage: 'dark',
};
