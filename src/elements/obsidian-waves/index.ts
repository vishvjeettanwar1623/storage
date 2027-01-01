import type { StoredElement } from '../../types/element';
import { ObsidianWavesDemo } from './demo';
import code from './ObsidianWaves.tsx?raw';

export const obsidianWavesElement: StoredElement = {
  id: 'obsidian-waves',
  name: 'Obsidian Waves',
  category: 'Backgrounds',
  description: 'Dark sculpted liquid-obsidian surface shader with razor-sharp white specular highlights and signal-orange Fresnel rims.',
  dependencies: [],
  files: [{ name: 'ObsidianWaves.tsx', language: 'tsx', code }],
  component: ObsidianWavesDemo,
  defaultStage: 'dark',
};
