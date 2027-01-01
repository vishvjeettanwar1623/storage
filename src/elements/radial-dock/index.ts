import type { StoredElement } from '../../types/element';
import { RadialDockDemo } from './demo';
import code from './RadialDock.tsx?raw';

export const radialDockElement: StoredElement = {
  id: 'radial-dock',
  name: 'Radial Dock',
  category: 'Components',
  description: 'Floating action button that fans quick-action shortcuts along a radial arc with staggered entrance timing.',
  dependencies: ['lucide-react'],
  files: [{ name: 'RadialDock.tsx', language: 'tsx', code }],
  component: RadialDockDemo,
  defaultStage: 'dark',
};
