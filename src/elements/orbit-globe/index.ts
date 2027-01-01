import type { StoredElement } from '../../types/element';
import { OrbitGlobeDemo } from './demo';
import code from './OrbitGlobe.tsx?raw';

export const orbitGlobeElement: StoredElement = {
  id: 'orbit-globe',
  name: 'Orbit Globe',
  category: '3D Elements',
  description: 'Interactive 3D dotted sphere globe with real lat/lng city pins, drag-to-orbit inertia, connecting great-circle arcs, and city selector.',
  dependencies: [],
  files: [{ name: 'OrbitGlobe.tsx', language: 'tsx', code }],
  component: OrbitGlobeDemo,
  defaultStage: 'light',
};
