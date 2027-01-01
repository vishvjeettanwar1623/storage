import type { StoredElement } from '../../types/element';
import { VoronoiCellsDemo } from './demo';
import code from './VoronoiCells.tsx?raw';

export const voronoiCellsElement: StoredElement = {
  id: 'voronoi-cells',
  name: 'Voronoi Cells',
  category: 'Backgrounds',
  description: 'Animated WebGL Voronoi cellular mosaic with glowing cyan-to-yellow boundaries reacting to pointer proximity.',
  dependencies: [],
  files: [{ name: 'VoronoiCells.tsx', language: 'tsx', code }],
  component: VoronoiCellsDemo,
  defaultStage: 'dark',
};
