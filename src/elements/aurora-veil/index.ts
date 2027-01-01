import type { StoredElement } from '../../types/element';
import { AuroraVeilDemo } from './demo';
import auroraVeilCode from './AuroraVeil.tsx?raw';

export const auroraVeilElement: StoredElement = {
  id: 'aurora-veil',
  name: 'Aurora Veil',
  category: 'Backgrounds',
  description:
    'Volumetric FBM aurora light ribbons layered over a twinkling starfield with smooth pointer-driven parallax drift.',
  dependencies: [],
  files: [{ name: 'AuroraVeil.tsx', language: 'tsx', code: auroraVeilCode }],
  component: AuroraVeilDemo,
  defaultStage: 'dark',
};
