import type { StoredElement } from '../../types/element';
import { AudioOrbDemo } from './demo';
import code from './AudioOrb.tsx?raw';

export const audioOrbElement: StoredElement = {
  id: 'audio-orb',
  name: 'Audio Orb',
  category: 'Animations',
  description: 'Sculpted harmonic liquid energy orb undulating with multi-frequency surface lobes and pointer magnetic pull.',
  dependencies: [],
  files: [{ name: 'AudioOrb.tsx', language: 'tsx', code }],
  component: AudioOrbDemo,
  defaultStage: 'dark',
};
