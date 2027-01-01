import type { StoredElement } from '../../types/element';
import { FlipPricingCardDemo } from './demo';
import code from './FlipPricingCard.tsx?raw';

export const flipPricingCardElement: StoredElement = {
  id: 'flip-pricing-card',
  name: 'Flip Pricing Card',
  category: '3D Interactive',
  description: 'Two-sided 3D pricing card that flips cleanly between Monthly and Annual billing plans with clear feature breakdowns.',
  dependencies: [],
  files: [{ name: 'FlipPricingCard.tsx', language: 'tsx', code }],
  component: FlipPricingCardDemo,
  defaultStage: 'light',
};
