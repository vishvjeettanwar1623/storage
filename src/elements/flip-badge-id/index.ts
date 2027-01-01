import type { StoredElement } from '../../types/element';
import { FlipBadgeIdDemo } from './demo';
import code from './FlipBadgeId.tsx?raw';

export const flipBadgeIdElement: StoredElement = {
  id: 'flip-badge-id',
  name: 'Flip Badge ID',
  category: '3D Interactive',
  description: 'Interactive 3D lanyard member pass that tilts gently with pointer motion and flips to show pass metadata.',
  dependencies: [],
  files: [{ name: 'FlipBadgeId.tsx', language: 'tsx', code }],
  component: FlipBadgeIdDemo,
  defaultStage: 'light',
};
