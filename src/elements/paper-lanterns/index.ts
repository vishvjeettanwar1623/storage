import type { StoredElement } from '../../types/element';
import { PaperLanternsDemo } from './demo';
import paperLanternsCode from './PaperLanterns.tsx?raw';

export const paperLanternsElement: StoredElement = {
  id: 'paper-lanterns',
  name: 'Paper Lanterns',
  category: 'Components',
  description:
    'Interactive ribbed paper lantern toggles suspended on varying cord lengths that glow warm amber and sway when lit.',
  dependencies: [],
  files: [{ name: 'PaperLanterns.tsx', language: 'tsx', code: paperLanternsCode }],
  component: PaperLanternsDemo,
  defaultStage: 'dark',
};
