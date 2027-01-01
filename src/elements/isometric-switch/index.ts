import type { StoredElement } from '../../types/element';
import { IsometricSwitchDemo } from './demo';
import code from './IsometricSwitch.tsx?raw';

export const isometricSwitchElement: StoredElement = {
  id: 'isometric-switch',
  name: 'Isometric Switch',
  category: '3D Interactive',
  description: 'Sculpted 3D tilted hardware toggle console with deep physical keycap travel and clean state indicators.',
  dependencies: [],
  files: [{ name: 'IsometricSwitch.tsx', language: 'tsx', code }],
  component: IsometricSwitchDemo,
  defaultStage: 'light',
};
