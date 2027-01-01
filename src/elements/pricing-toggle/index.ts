import type { StoredElement } from '../../types/element';
import { PricingToggleDemo } from './demo';
import code from './PricingToggle.tsx?raw';

export const pricingToggleElement: StoredElement = {
  id: 'pricing-toggle',
  name: 'Pricing Toggle',
  category: 'UI Blocks',
  description: 'Three-tier pricing grid with monthly/annual billing switcher, discount badge, and tabular numerals.',
  dependencies: ['lucide-react'],
  files: [{ name: 'PricingToggle.tsx', language: 'tsx', code }],
  component: PricingToggleDemo,
  defaultStage: 'light',
};
