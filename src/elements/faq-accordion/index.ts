import type { StoredElement } from '../../types/element';
import { FaqAccordionDemo } from './demo';
import code from './FaqAccordion.tsx?raw';

export const faqAccordionElement: StoredElement = {
  id: 'faq-accordion',
  name: 'FAQ Accordion',
  category: 'UI Blocks',
  description: 'CSS-grid height-animated accordion with indexed headers, rotating plus indicator, and clean ARIA expanded state.',
  dependencies: ['lucide-react'],
  files: [{ name: 'FaqAccordion.tsx', language: 'tsx', code }],
  component: FaqAccordionDemo,
  defaultStage: 'light',
};
