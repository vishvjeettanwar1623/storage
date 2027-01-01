import type { StoredElement } from '../../types/element';
import { IsoEqualizerDemo } from './demo';
import isoEqualizerCode from './IsoEqualizer.tsx?raw';

export const isoEqualizerElement: StoredElement = {
  id: 'iso-equalizer',
  name: 'Iso Equalizer',
  category: 'Components',
  description:
    'Bank of 9 isometric acoustic bars resting in a harmonic chord; hovering tunes the selected band with an outward staggered delay cascade.',
  dependencies: [],
  files: [{ name: 'IsoEqualizer.tsx', language: 'tsx', code: isoEqualizerCode }],
  component: IsoEqualizerDemo,
  defaultStage: 'dark',
};
