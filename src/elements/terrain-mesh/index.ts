import type { StoredElement } from '../../types/element';
import { TerrainMeshDemo } from './demo';
import code from './TerrainMesh.tsx?raw';

export const terrainMeshElement: StoredElement = {
  id: 'terrain-mesh',
  name: 'Terrain Mesh',
  category: '3D Elements',
  description: 'Real 3D projected wireframe elevation mesh on canvas with drag-to-orbit camera and live motion toggle.',
  dependencies: [],
  files: [{ name: 'TerrainMesh.tsx', language: 'tsx', code }],
  component: TerrainMeshDemo,
  defaultStage: 'light',
};
