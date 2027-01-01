import type { StoredElement } from '../../types/element';
import { QuantumWaveDemo } from './demo';
import code from './QuantumWave.tsx?raw';

export const quantumWaveElement: StoredElement = {
  id: 'quantum-wave',
  name: 'Quantum Wave',
  category: 'Animations',
  description: 'Multi-emitter WebGL interference-pattern shader creating constructive cyan and yellow standing waves. Click to place new sources.',
  dependencies: [],
  files: [{ name: 'QuantumWave.tsx', language: 'tsx', code }],
  component: QuantumWaveDemo,
  defaultStage: 'dark',
};
