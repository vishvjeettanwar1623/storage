import type { StoredElement } from '../../types/element';
import { Dial3DDemo } from './demo';
import code from './Dial3D.tsx?raw';

export const dial3dElement: StoredElement = {
  id: 'dial-3d',
  name: 'Dial 3D',
  category: '3D Elements',
  description: 'Machined 3D perspective rotary control dial with rotating indicator notch and smooth value stepping.',
  dependencies: [],
  files: [{ name: 'Dial3D.tsx', language: 'tsx', code }],
  component: Dial3DDemo,
  defaultStage: 'light',
};
