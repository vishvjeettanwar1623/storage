import type { StoredElement } from '../../types/element';
import { TiltGalleryCardDemo } from './demo';
import code from './TiltGalleryCard.tsx?raw';

export const tiltGalleryCardElement: StoredElement = {
  id: 'tilt-gallery-card',
  name: 'Tilt Gallery Card',
  category: '3D Interactive',
  description: 'Responsive 3D gallery poster card with pointer-driven tilt, inner depth parallax, and opposing floor shadow.',
  dependencies: [],
  files: [{ name: 'TiltGalleryCard.tsx', language: 'tsx', code }],
  component: TiltGalleryCardDemo,
  defaultStage: 'light',
};
