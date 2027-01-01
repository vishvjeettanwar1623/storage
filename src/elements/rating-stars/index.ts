import type { StoredElement } from '../../types/element';
import { RatingStarsDemo } from './demo';
import code from './RatingStars.tsx?raw';

export const ratingStarsElement: StoredElement = {
  id: 'rating-stars',
  name: 'Rating Stars',
  category: 'Components',
  description: 'Accessible 5-star rating input with hover preview, radiogroup semantics, and live sentiment readout.',
  dependencies: ['lucide-react'],
  files: [{ name: 'RatingStars.tsx', language: 'tsx', code }],
  component: RatingStarsDemo,
  defaultStage: 'light',
};
