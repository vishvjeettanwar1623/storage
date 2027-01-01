import type { StoredElement } from '../../types/element';
import { SoapBubbleDemo } from './demo';
import code from './SoapBubble.tsx?raw';

export const soapBubbleElement: StoredElement = {
  id: 'soap-bubble',
  name: 'Soap Bubble',
  category: 'Components',
  description: 'Thin-film interference iridescent bubble shader with drifting thickness bands, specular dome highlights, and soft wobble.',
  dependencies: [],
  files: [{ name: 'SoapBubble.tsx', language: 'tsx', code }],
  component: SoapBubbleDemo,
  defaultStage: 'dark',
};
