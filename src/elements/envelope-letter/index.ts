import type { StoredElement } from '../../types/element';
import { EnvelopeLetterDemo } from './demo';
import code from './EnvelopeLetter.tsx?raw';

export const envelopeLetterElement: StoredElement = {
  id: 'envelope-letter',
  name: 'Envelope Letter',
  category: '3D Interactive',
  description: 'Interactive 3D envelope with hinged top flap that folds back and gently slides the enclosed note card upward.',
  dependencies: [],
  files: [{ name: 'EnvelopeLetter.tsx', language: 'tsx', code }],
  component: EnvelopeLetterDemo,
  defaultStage: 'light',
};
