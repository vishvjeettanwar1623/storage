import type { StoredElement } from '../../types/element';
import { WarpPortalDemo } from './demo';
import code from './WarpPortal.tsx?raw';

export const warpPortalElement: StoredElement = {
  id: 'warp-portal',
  name: 'Warp Portal',
  category: 'Animations',
  description: 'Swirling volumetric hyperspace vortex with radial chromatic streaks and click-to-surge aperture boost.',
  dependencies: [],
  files: [{ name: 'WarpPortal.tsx', language: 'tsx', code }],
  component: WarpPortalDemo,
  defaultStage: 'dark',
};
