import type { StoredElement } from '../../types/element';
import { CubeSwitcherDemo } from './demo';
import code from './CubeSwitcher.tsx?raw';

export const cubeSwitcherElement: StoredElement = {
  id: 'cube-switcher',
  name: 'Cube Switcher',
  category: '3D Elements',
  description: 'Four-sided 3D perspective pricing/feature cube that rotates cleanly 90 degrees on tab selection.',
  dependencies: [],
  files: [{ name: 'CubeSwitcher.tsx', language: 'tsx', code }],
  component: CubeSwitcherDemo,
  defaultStage: 'light',
};
