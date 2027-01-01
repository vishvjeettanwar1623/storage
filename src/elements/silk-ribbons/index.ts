import type { StoredElement } from '../../types/element';
import { SilkRibbonsDemo } from './demo';
import code from './SilkRibbons.tsx?raw';

export const silkRibbonsElement: StoredElement = {
  id: 'silk-ribbons',
  name: 'Silk Ribbons',
  category: 'Animations',
  description: 'Additive-blended flowing sine ribbons in poster-palette colors that smoothly part around the pointer.',
  dependencies: [],
  files: [{ name: 'SilkRibbons.tsx', language: 'tsx', code }],
  component: SilkRibbonsDemo,
  defaultStage: 'dark',
};
