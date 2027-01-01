import type { StoredElement } from '../../types/element';
import { LayerStackDemo } from './demo';
import code from './LayerStack.tsx?raw';

export const layerStackElement: StoredElement = {
  id: 'layer-stack',
  name: 'Layer Stack',
  category: '3D Elements',
  description: 'Exploded 3D architecture stack explaining system layers that smoothly expands spacing via slider or hover.',
  dependencies: [],
  files: [{ name: 'LayerStack.tsx', language: 'tsx', code }],
  component: LayerStackDemo,
  defaultStage: 'light',
};
