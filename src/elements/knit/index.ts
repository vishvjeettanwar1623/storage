// Will be used later
import type { StoredElement } from '../../types/element';
import { KnitDemo } from './demo';
import knitCode from './Knit.tsx?raw';

export const knitElement: StoredElement = {
  id: 'knit',
  name: 'Knit',
  category: 'Backgrounds',
  description:
    'WebGL2 procedural knitted yarn fabric with deferred lighting, self-shadowing, depth-of-field cursor focus, fuzz, sheen, and bloom.',
  dependencies: [],
  files: [
    { name: 'Knit.tsx', language: 'tsx', code: knitCode },
  ],
  component: KnitDemo,
  defaultStage: 'dark',
};
