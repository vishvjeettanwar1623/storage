import type { StoredElement } from '../../types/element';
import { ChromaticTypeDemo } from './demo';
import chromaticTypeCode from './ChromaticType.tsx?raw';

export const chromaticTypeElement: StoredElement = {
  id: 'chromatic-type',
  name: 'Chromatic Type',
  category: 'Text Animations',
  description:
    'WebGL display headline that ripples and separates RGB color channels under pointer velocity, snapping sharply back to register.',
  dependencies: [],
  files: [{ name: 'ChromaticType.tsx', language: 'tsx', code: chromaticTypeCode }],
  component: ChromaticTypeDemo,
  defaultStage: 'dark',
};
