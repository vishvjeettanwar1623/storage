import type { StoredElement } from '../../types/element';
import { ShojiDoorsDemo } from './demo';
import shojiDoorsCode from './ShojiDoors.tsx?raw';

export const shojiDoorsElement: StoredElement = {
  id: 'shoji-doors',
  name: 'Shoji Doors',
  category: 'Animations',
  description:
    'Scroll-driven sliding shoji screen doors built with CSS grain, lattice framing, recessed pulls, and damped entrance weight.',
  dependencies: [],
  files: [
    { name: 'ShojiDoors.tsx', language: 'tsx', code: shojiDoorsCode },
  ],
  component: ShojiDoorsDemo,
  defaultStage: 'dark',
};
