import type { StoredElement } from '../../types/element';
import { ChromaticLensDemo } from './demo';
import code from './ChromaticLens.tsx?raw';

export const chromaticLensElement: StoredElement = {
  id: 'chromatic-lens',
  name: 'Chromatic Lens',
  category: 'Animations',
  description: 'Interactive optical magnifying glass shader bending crisp Swiss grid lines with real refraction and RGB edge dispersion.',
  dependencies: [],
  files: [{ name: 'ChromaticLens.tsx', language: 'tsx', code }],
  component: ChromaticLensDemo,
  defaultStage: 'dark',
};
