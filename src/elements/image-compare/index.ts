import type { StoredElement } from '../../types/element';
import { ImageCompareDemo } from './demo';
import code from './ImageCompare.tsx?raw';

export const imageCompareElement: StoredElement = {
  id: 'image-compare',
  name: 'Image Compare',
  category: 'UI Blocks',
  description: 'Before-and-after split curtain comparison slider comparing day and night themes with smooth draggable divider.',
  dependencies: [],
  files: [{ name: 'ImageCompare.tsx', language: 'tsx', code }],
  component: ImageCompareDemo,
  defaultStage: 'dark',
};
