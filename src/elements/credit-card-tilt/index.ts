import type { StoredElement } from '../../types/element';
import { CreditCardTiltDemo } from './demo';
import code from './CreditCardTilt.tsx?raw';

export const creditCardTiltElement: StoredElement = {
  id: 'credit-card-tilt',
  name: 'Credit Card Tilt',
  category: 'Components',
  description: '3D perspective metal payment card with pointer-driven tilt, holographic sheen sweep, and click-to-flip CVV view.',
  dependencies: [],
  files: [{ name: 'CreditCardTilt.tsx', language: 'tsx', code }],
  component: CreditCardTiltDemo,
  defaultStage: 'dark',
};
