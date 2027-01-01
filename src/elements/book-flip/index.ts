import type { StoredElement } from '../../types/element';
import { BookFlipDemo } from './demo';
import code from './BookFlip.tsx?raw';

export const bookFlipElement: StoredElement = {
  id: 'book-flip',
  name: 'Book Flip',
  category: '3D Elements',
  description: 'Interactive 3D hinged booklet whose double-sided pages curl smoothly across the spine.',
  dependencies: [],
  files: [{ name: 'BookFlip.tsx', language: 'tsx', code }],
  component: BookFlipDemo,
  defaultStage: 'light',
};
