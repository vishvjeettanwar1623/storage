import type { StoredElement } from '../../types/element';
import { IsoRiffleDemo } from './demo';
import isoRiffleCode from './IsoRiffle.tsx?raw';

export const isoRiffleElement: StoredElement = {
  id: 'iso-riffle',
  name: 'Iso Riffle',
  category: 'Components',
  description:
    'Stack of 10 leaned isometric archive plates. Sweeping across rest-pose bands raises and fans the active plate with staggered neighbor parting.',
  dependencies: [],
  files: [{ name: 'IsoRiffle.tsx', language: 'tsx', code: isoRiffleCode }],
  component: IsoRiffleDemo,
  defaultStage: 'dark',
};
