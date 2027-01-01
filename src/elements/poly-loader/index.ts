import type { StoredElement } from '../../types/element';
import { PolyLoaderDemo } from './demo';
import code from './PolyLoader.tsx?raw';

export const polyLoaderElement: StoredElement = {
  id: 'poly-loader',
  name: 'Poly Loader',
  category: '3D Elements',
  description: 'True 3D flat-shaded rotating cube/octahedron on canvas with Lambertian directional lighting and drag control.',
  dependencies: [],
  files: [{ name: 'PolyLoader.tsx', language: 'tsx', code }],
  component: PolyLoaderDemo,
  defaultStage: 'light',
};
