import type { StoredElement } from '../../types/element';
import { MoireInterferenceDemo } from './demo';
import code from './MoireInterference.tsx?raw';

export const moireInterferenceElement: StoredElement = {
  id: 'moire-interference',
  name: 'Moiré Interference',
  category: 'Animations',
  description: 'Precision optical concentric grating shader generating crisp hypnotic interference beat patterns under the pointer.',
  dependencies: [],
  files: [{ name: 'MoireInterference.tsx', language: 'tsx', code }],
  component: MoireInterferenceDemo,
  defaultStage: 'dark',
};
