import type { StoredElement } from '../../types/element';
import { CubeLoaderDemo } from './demo';
import code from './CubeLoader.tsx?raw';

export const cubeLoaderElement: StoredElement = {
  id: 'cube-loader',
  name: 'Cube Loader',
  category: '3D Interactive',
  description: 'Architectural 3D isometric spinning cube loader with play/pause and solid/wireframe style toggles.',
  dependencies: [],
  files: [{ name: 'CubeLoader.tsx', language: 'tsx', code }],
  component: CubeLoaderDemo,
  defaultStage: 'light',
};
