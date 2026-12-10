import type { StoredElement } from '../../types/element';
import { ParticleNameDemo } from './demo';
import particleNameCode from './ParticleName.tsx?raw';

export const particleNameElement: StoredElement = {
  id: 'particle-name',
  name: 'Particle Name',
  category: 'Text Animations',
  description:
    'WebGL2 liquid particle typography powered by a double-density relaxation fluid solver with Water, Lava, Mercury, and Slime presets.',
  dependencies: [],
  files: [
    { name: 'ParticleName.tsx', language: 'tsx', code: particleNameCode },
  ],
  component: ParticleNameDemo,
  defaultStage: 'dark',
};
