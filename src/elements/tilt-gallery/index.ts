import type { StoredElement } from '../../types/element';
import { TiltGalleryDemo } from './demo';
import code from './TiltGallery.tsx?raw';

export const tiltGalleryElement: StoredElement = {
  id: 'tilt-gallery',
  name: 'Tilt Gallery',
  category: '3D Elements',
  description: '3D perspective shelf of angled archival plates that pivot flat toward the viewer when selected or hovered.',
  dependencies: [],
  files: [{ name: 'TiltGallery.tsx', language: 'tsx', code }],
  component: TiltGalleryDemo,
  defaultStage: 'light',
};
