import type { StoredElement } from '../../types/element';
import { MagneticFieldDemo } from './demo';
import magneticFieldCode from './MagneticField.tsx?raw';

export const magneticFieldElement: StoredElement = {
  id: 'magnetic-field',
  name: 'Magnetic Field',
  category: 'Animations',
  description:
    'Canvas dipole field of hundreds of vector filings aligned between a fixed north pole and a movable signal-orange south pole.',
  dependencies: [],
  files: [{ name: 'MagneticField.tsx', language: 'tsx', code: magneticFieldCode }],
  component: MagneticFieldDemo,
  defaultStage: 'dark',
};
