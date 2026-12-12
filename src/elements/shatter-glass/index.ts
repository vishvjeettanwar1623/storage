import type { StoredElement } from '../../types/element';
import { ShatterGlassDemo } from './demo';
import shatterGlassCode from './ShatterGlass.tsx?raw';

export const shatterGlassElement: StoredElement = {
  id: 'shatter-glass',
  name: 'Shatter Glass',
  category: 'Animations',
  description:
    'Interactive glass pane that fractures into a radial spider-web of 3D-tumbling shards around the click point and reassembles into the next card.',
  dependencies: [],
  files: [{ name: 'ShatterGlass.tsx', language: 'tsx', code: shatterGlassCode }],
  component: ShatterGlassDemo,
  defaultStage: 'dark',
};
