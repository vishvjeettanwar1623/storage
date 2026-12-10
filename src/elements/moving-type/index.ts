import type { StoredElement } from '../../types/element';
import { MovingTypeDemo } from './demo';
import movingTypeCode from './MovingType.tsx?raw';

export const movingTypeElement: StoredElement = {
  id: 'moving-type',
  name: 'Moving Type',
  category: 'Text Animations',
  description:
    'Letterpress heading where mirrored metal type blocks drop onto the paper, stamp each glyph in sequence, and lift away.',
  dependencies: [],
  files: [{ name: 'MovingType.tsx', language: 'tsx', code: movingTypeCode }],
  component: MovingTypeDemo,
  defaultStage: 'dark',
};
