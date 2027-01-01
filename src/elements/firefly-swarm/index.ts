import type { StoredElement } from '../../types/element';
import { FireflySwarmDemo } from './demo';
import code from './FireflySwarm.tsx?raw';

export const fireflySwarmElement: StoredElement = {
  id: 'firefly-swarm',
  name: 'Firefly Swarm',
  category: 'Animations',
  description: 'Autonomous bioluminescent swarm with soft additive glow trails that drift and converge around the cursor.',
  dependencies: [],
  files: [{ name: 'FireflySwarm.tsx', language: 'tsx', code }],
  component: FireflySwarmDemo,
  defaultStage: 'dark',
};
