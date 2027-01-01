import type { StoredElement } from '../../types/element';
import { NeonTunnelDemo } from './demo';
import code from './NeonTunnel.tsx?raw';

export const neonTunnelElement: StoredElement = {
  id: 'neon-tunnel',
  name: 'Neon Tunnel',
  category: 'Animations',
  description: 'Infinite raymarched geometric corridor with pulsing neon light ribs, depth fog, and smooth pointer steering.',
  dependencies: [],
  files: [{ name: 'NeonTunnel.tsx', language: 'tsx', code }],
  component: NeonTunnelDemo,
  defaultStage: 'dark',
};
