import type { StoredElement } from '../../types/element';
import { SandWritingDemo } from './demo';
import sandWritingCode from './SandWriting.tsx?raw';

export const sandWritingElement: StoredElement = {
  id: 'sand-writing',
  name: 'Sand Writing',
  category: 'Animations',
  description:
    '30,000 simulated sand grains lit by directional shadows that drift on wind ripples and reform into new year milestones as you scroll.',
  dependencies: [],
  files: [{ name: 'SandWriting.tsx', language: 'tsx', code: sandWritingCode }],
  component: SandWritingDemo,
  defaultStage: 'dark',
};
