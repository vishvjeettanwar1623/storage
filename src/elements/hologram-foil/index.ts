import type { StoredElement } from '../../types/element';
import { HologramFoilDemo } from './demo';
import code from './HologramFoil.tsx?raw';

export const hologramFoilElement: StoredElement = {
  id: 'hologram-foil',
  name: 'Hologram Foil',
  category: 'Backgrounds',
  description: 'Iridescent trading-card diffraction foil shader whose rainbow interference fringes tilt smoothly with cursor angle.',
  dependencies: [],
  files: [{ name: 'HologramFoil.tsx', language: 'tsx', code }],
  component: HologramFoilDemo,
  defaultStage: 'dark',
};
