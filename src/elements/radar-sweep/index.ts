import type { StoredElement } from '../../types/element';
import { RadarSweepDemo } from './demo';
import code from './RadarSweep.tsx?raw';

export const radarSweepElement: StoredElement = {
  id: 'radar-sweep',
  name: 'Radar Sweep',
  category: 'Components',
  description: 'Tactical phosphor sonar scope with rotating sweep beam, decaying target blips, range rings, and pointer ping.',
  dependencies: [],
  files: [{ name: 'RadarSweep.tsx', language: 'tsx', code }],
  component: RadarSweepDemo,
  defaultStage: 'dark',
};
