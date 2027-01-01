import type { StoredElement } from '../../types/element';
import { IsoLouversDemo } from './demo';
import isoLouversCode from './IsoLouvers.tsx?raw';

export const isoLouversElement: StoredElement = {
  id: 'iso-louvers',
  name: 'Iso Louvers',
  category: 'Components',
  description:
    'Architectural facade of 8 isometric sun-louvers; pointer sweep smoothly articulates the blade pitch from closed to open with cascading delay.',
  dependencies: [],
  files: [{ name: 'IsoLouvers.tsx', language: 'tsx', code: isoLouversCode }],
  component: IsoLouversDemo,
  defaultStage: 'dark',
};
