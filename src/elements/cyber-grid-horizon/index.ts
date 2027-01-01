import type { StoredElement } from '../../types/element';
import { CyberGridHorizonDemo } from './demo';
import code from './CyberGridHorizon.tsx?raw';

export const cyberGridHorizonElement: StoredElement = {
  id: 'cyber-grid-horizon',
  name: 'Cyber Grid Horizon',
  category: 'Backgrounds',
  description: 'Infinite perspective synthwave horizon grid with scanlined sun disc, distant ridges, and pointer camera banking.',
  dependencies: [],
  files: [{ name: 'CyberGridHorizon.tsx', language: 'tsx', code }],
  component: CyberGridHorizonDemo,
  defaultStage: 'dark',
};
