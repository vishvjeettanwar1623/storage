import type { StoredElement } from '../../types/element';
import { HalftoneHeadlineDemo } from './demo';
import halftoneHeadlineCode from './HalftoneHeadline.tsx?raw';

export const halftoneHeadlineElement: StoredElement = {
  id: 'halftone-headline',
  name: 'Halftone Headline',
  category: 'Text Animations',
  description:
    'Halftone dot-matrix headline on crisp paper where a pointer lens expands background dots and shifts active ink dots to signal orange.',
  dependencies: [],
  files: [{ name: 'HalftoneHeadline.tsx', language: 'tsx', code: halftoneHeadlineCode }],
  component: HalftoneHeadlineDemo,
  defaultStage: 'light',
};
