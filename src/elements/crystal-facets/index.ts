import type { StoredElement } from '../../types/element';
import { CrystalFacetsDemo } from './demo';
import code from './CrystalFacets.tsx?raw';

export const crystalFacetsElement: StoredElement = {
  id: 'crystal-facets',
  name: 'Crystal Facets',
  category: 'Backgrounds',
  description: 'Low-poly Voronoi crystal surface with flat-shaded normal lighting, iridescent specular glints, and rotating virtual key light.',
  dependencies: [],
  files: [{ name: 'CrystalFacets.tsx', language: 'tsx', code }],
  component: CrystalFacetsDemo,
  defaultStage: 'dark',
};
