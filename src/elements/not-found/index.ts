// Will be used later
import type { StoredElement } from '../../types/element';
import { NotFoundDemo } from './demo';
import notFoundCode from './NotFound.tsx?raw';
import fieldCode from './field.ts?raw';

export const notFoundElement: StoredElement = {
  id: 'not-found-404',
  name: '404 Page',
  category: 'UI Blocks',
  description:
    'WebGL particle 404 page with 3D perspective tilt, dissolving lower edge, fluid cursor stirring, and spring-return particles.',
  dependencies: [],
  files: [
    { name: 'NotFound.tsx', language: 'tsx', code: notFoundCode },
    { name: 'field.ts', language: 'ts', code: fieldCode },
  ],
  component: NotFoundDemo,
  defaultStage: 'dark',
};
