import type { StoredElement } from '../../types/element';
import { ThermalTextDemo } from './demo';
import code from './ThermalText.tsx?raw';

export const thermalTextElement: StoredElement = {
  id: 'thermal-text',
  name: 'Thermal Text',
  category: 'Text Animations',
  description: 'WebGL infrared heat-map shader typography mapping thermal waves and cursor radiation across bold letterforms.',
  dependencies: [],
  files: [{ name: 'ThermalText.tsx', language: 'tsx', code }],
  component: ThermalTextDemo,
  defaultStage: 'dark',
};
