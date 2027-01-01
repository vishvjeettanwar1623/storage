import type { StoredElement } from '../../types/element';
import { ProductBoxDemo } from './demo';
import code from './ProductBox.tsx?raw';

export const productBoxElement: StoredElement = {
  id: 'product-box',
  name: 'Product Box',
  category: '3D Elements',
  description: 'Interactive 6-sided 3D product box with drag-to-rotate inspection and hinged top lid toggle.',
  dependencies: [],
  files: [{ name: 'ProductBox.tsx', language: 'tsx', code }],
  component: ProductBoxDemo,
  defaultStage: 'light',
};
