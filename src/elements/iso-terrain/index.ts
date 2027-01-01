import type { StoredElement } from '../../types/element';
import { IsoTerrainDemo } from './demo';
import isoTerrainCode from './IsoTerrain.tsx?raw';

export const isoTerrainElement: StoredElement = {
  id: 'iso-terrain',
  name: 'Iso Terrain',
  category: 'Components',
  description:
    'Isometric 7×7 grid of rounded solids resting as a twin-peak dune. Pointer lifts nearby columns with distance-staggered damped springs.',
  dependencies: [],
  files: [{ name: 'IsoTerrain.tsx', language: 'tsx', code: isoTerrainCode }],
  component: IsoTerrainDemo,
  defaultStage: 'dark',
};
