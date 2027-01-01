import type { StoredElement } from '../../types/element';
import { VoxelGridDemo } from './demo';
import code from './VoxelGrid.tsx?raw';

export const voxelGridElement: StoredElement = {
  id: 'voxel-grid',
  name: 'Voxel Grid',
  category: '3D Elements',
  description: 'Interactive 3D extruded 4×4 voxel matrix where hovering raises shaded columns and clicking toggles peak height.',
  dependencies: [],
  files: [{ name: 'VoxelGrid.tsx', language: 'tsx', code }],
  component: VoxelGridDemo,
  defaultStage: 'light',
};
