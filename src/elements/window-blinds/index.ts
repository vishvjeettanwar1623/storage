import type { StoredElement } from '../../types/element';
import { WindowBlindsDemo } from './demo';
import code from './WindowBlinds.tsx?raw';

export const windowBlindsElement: StoredElement = {
  id: 'window-blinds',
  name: 'Window Blinds',
  category: '3D Interactive',
  description: 'Six 3D rotating louver slats pivoting in unison to smoothly uncover or conceal the surface behind them.',
  dependencies: [],
  files: [{ name: 'WindowBlinds.tsx', language: 'tsx', code }],
  component: WindowBlindsDemo,
  defaultStage: 'light',
};
