import type { StoredElement } from '../../types/element';
import { OceanSwellDemo } from './demo';
import code from './OceanSwell.tsx?raw';

export const oceanSwellElement: StoredElement = {
  id: 'ocean-swell',
  name: 'Ocean Swell',
  category: 'Backgrounds',
  description: 'Moonlit deep-sea wave surface with sky reflections, crest highlights, and an interactive pointer moonlight path.',
  dependencies: [],
  files: [{ name: 'OceanSwell.tsx', language: 'tsx', code }],
  component: OceanSwellDemo,
  defaultStage: 'dark',
};
