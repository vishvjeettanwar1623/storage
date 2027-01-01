import type { StoredElement } from '../../types/element';
import { ElectricArcDemo } from './demo';
import code from './ElectricArc.tsx?raw';

export const electricArcElement: StoredElement = {
  id: 'electric-arc',
  name: 'Electric Arc',
  category: 'Animations',
  description: 'Multi-layered plasma lightning arc jumping between a fixed anode and the live pointer electrode.',
  dependencies: [],
  files: [{ name: 'ElectricArc.tsx', language: 'tsx', code }],
  component: ElectricArcDemo,
  defaultStage: 'dark',
};
