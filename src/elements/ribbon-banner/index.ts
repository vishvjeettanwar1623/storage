import type { StoredElement } from '../../types/element';
import { RibbonBannerDemo } from './demo';
import code from './RibbonBanner.tsx?raw';

export const ribbonBannerElement: StoredElement = {
  id: 'ribbon-banner',
  name: 'Ribbon Banner',
  category: '3D Elements',
  description: 'Curved 3D cylindrical ribbon ticker wrapping clean studio typography around a rotating drum.',
  dependencies: [],
  files: [{ name: 'RibbonBanner.tsx', language: 'tsx', code }],
  component: RibbonBannerDemo,
  defaultStage: 'dark',
};
