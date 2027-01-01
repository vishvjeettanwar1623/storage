import type { StoredElement } from '../../types/element';
import { Compass3DDemo } from './demo';
import code from './Compass3D.tsx?raw';

export const compass3dElement: StoredElement = {
  id: 'compass-3d',
  name: 'Compass 3D',
  category: '3D Elements',
  description: 'Brushed studio 3D bezel compass whose damped needle tracks the pointer in real time with bearing readout.',
  dependencies: [],
  files: [{ name: 'Compass3D.tsx', language: 'tsx', code }],
  component: Compass3DDemo,
  defaultStage: 'light',
};
