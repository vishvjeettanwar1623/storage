import type { StoredElement } from '../../types/element';
import { BookFolioDemo } from './demo';
import code from './BookFolio.tsx?raw';

export const bookFolioElement: StoredElement = {
  id: 'book-folio',
  name: 'Book Folio',
  category: '3D Interactive',
  description: 'Tactile 3D opening hardcover booklet with a hinged linen front cover revealing a clean interior summary page.',
  dependencies: [],
  files: [{ name: 'BookFolio.tsx', language: 'tsx', code }],
  component: BookFolioDemo,
  defaultStage: 'light',
};
