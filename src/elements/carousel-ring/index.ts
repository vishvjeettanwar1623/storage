import type { StoredElement } from '../../types/element';
import { CarouselRingDemo } from './demo';
import code from './CarouselRing.tsx?raw';

export const carouselRingElement: StoredElement = {
  id: 'carousel-ring',
  name: 'Carousel Ring',
  category: '3D Interactive',
  description: 'Cylindrical 3D showcase ring smoothly stepping through six curated slides with previous and next controls.',
  dependencies: [],
  files: [{ name: 'CarouselRing.tsx', language: 'tsx', code }],
  component: CarouselRingDemo,
  defaultStage: 'light',
};
