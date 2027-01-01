import type { StoredElement } from '../../types/element';
import { TestimonialDeckDemo } from './demo';
import code from './TestimonialDeck.tsx?raw';

export const testimonialDeckElement: StoredElement = {
  id: 'testimonial-deck',
  name: 'Testimonial Deck',
  category: 'UI Blocks',
  description: 'Stacked interactive quote cards with smooth fan-rotation transitions, click-to-advance, and progress indicators.',
  dependencies: ['lucide-react'],
  files: [{ name: 'TestimonialDeck.tsx', language: 'tsx', code }],
  component: TestimonialDeckDemo,
  defaultStage: 'dark',
};
