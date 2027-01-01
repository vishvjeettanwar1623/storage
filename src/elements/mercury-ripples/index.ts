import type { StoredElement } from '../../types/element';
import { MercuryRipplesDemo } from './demo';
import mercuryRipplesCode from './MercuryRipples.tsx?raw';

export const mercuryRipplesElement: StoredElement = {
  id: 'mercury-ripples',
  name: 'Mercury Ripples',
  category: 'Animations',
  description:
    'WebGL liquid chrome heightfield shader with environment-mapped Fresnel reflections, pointer wake, and click-triggered concentric ripples.',
  dependencies: [],
  files: [{ name: 'MercuryRipples.tsx', language: 'tsx', code: mercuryRipplesCode }],
  component: MercuryRipplesDemo,
  defaultStage: 'dark',
};
