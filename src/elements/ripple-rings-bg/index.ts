import type { StoredElement } from '../../types/element';
import { RippleRingsBgDemo } from './demo';
import code from './RippleRingsBg.tsx?raw';

export const rippleRingsBgElement: StoredElement = {
  id: 'ripple-rings-bg',
  name: 'Ripple Rings',
  category: 'New',
  description: 'Dual-source concentric pulse rings radiating smoothly on dark charcoal using pure transform scale and opacity.',
  dependencies: [],
  files: [{ name: 'RippleRingsBg.tsx', language: 'tsx', code }],
  component: RippleRingsBgDemo,
  defaultStage: 'dark',
};
