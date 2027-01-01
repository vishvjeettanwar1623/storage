import type { StoredElement } from '../../types/element';
import { DialTurntableDemo } from './demo';
import code from './DialTurntable.tsx?raw';

export const dialTurntableElement: StoredElement = {
  id: 'dial-turntable',
  name: 'Dial Turntable',
  category: '3D Interactive',
  description: 'Tilted 3D rotary selector dial that turns smoothly between Draft, Review, Live, and Archive modes.',
  dependencies: [],
  files: [{ name: 'DialTurntable.tsx', language: 'tsx', code }],
  component: DialTurntableDemo,
  defaultStage: 'light',
};
