import type { StoredElement } from '../../types/element';
import { FusumaLayersDemo } from './demo';
import fusumaLayersCode from './FusumaLayers.tsx?raw';

export const fusumaLayersElement: StoredElement = {
  id: 'fusuma-layers',
  name: 'Fusuma Layers',
  category: 'Animations',
  description:
    'Scroll-driven sliding fusuma doors that open onto stacked ragged paper arch cutouts over an ink mountain silhouette.',
  dependencies: [],
  files: [{ name: 'FusumaLayers.tsx', language: 'tsx', code: fusumaLayersCode }],
  component: FusumaLayersDemo,
  defaultStage: 'dark',
};
