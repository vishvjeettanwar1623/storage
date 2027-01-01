import type { StoredElement } from '../../types/element';
import { AccordionPleatsDemo } from './demo';
import code from './AccordionPleats.tsx?raw';

export const accordionPleatsElement: StoredElement = {
  id: 'accordion-pleats',
  name: 'Accordion Pleats',
  category: '3D Interactive',
  description: 'Three-panel 3D zig-zag brochure that folds tightly like printed pleats or flattens smoothly into a readable spread.',
  dependencies: [],
  files: [{ name: 'AccordionPleats.tsx', language: 'tsx', code }],
  component: AccordionPleatsDemo,
  defaultStage: 'light',
};
