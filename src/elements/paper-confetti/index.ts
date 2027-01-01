import type { StoredElement } from '../../types/element';
import { PaperConfettiDemo } from './demo';
import code from './PaperConfetti.tsx?raw';

export const paperConfettiElement: StoredElement = {
  id: 'paper-confetti',
  name: 'Geometric Float',
  category: 'New',
  description: 'Minimalist floating geometric tiles drifting across warm studio paper with lightweight transform-only motion.',
  dependencies: [],
  files: [{ name: 'PaperConfetti.tsx', language: 'tsx', code }],
  component: PaperConfettiDemo,
  defaultStage: 'light',
};
