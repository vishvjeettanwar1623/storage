import type { StoredElement } from '../../types/element';
import { WoodblockPrintDemo } from './demo';
import woodblockPrintCode from './WoodblockPrint.tsx?raw';

export const woodblockPrintElement: StoredElement = {
  id: 'woodblock-print',
  name: 'Woodblock Print',
  category: 'Animations',
  description:
    'Separates an image into carved luminance ink layers with wood-grain texture and prints each block onto paper as you scroll.',
  dependencies: [],
  files: [{ name: 'WoodblockPrint.tsx', language: 'tsx', code: woodblockPrintCode }],
  component: WoodblockPrintDemo,
  defaultStage: 'dark',
};
