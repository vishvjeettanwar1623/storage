import type { StoredElement } from '../../types/element';
import { RetroGridDriftDemo } from './demo';
import code from './RetroGridDrift.tsx?raw';

export const retroGridDriftElement: StoredElement = {
  id: 'retro-grid-drift',
  name: 'Retro Grid Drift',
  category: 'New',
  description: 'Infinite perspective grid gliding toward the viewer using pure CSS 3D transform and background-position animation.',
  dependencies: [],
  files: [{ name: 'RetroGridDrift.tsx', language: 'tsx', code }],
  component: RetroGridDriftDemo,
  defaultStage: 'dark',
};
