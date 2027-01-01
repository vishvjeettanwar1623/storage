import type { StoredElement } from '../../types/element';
import { RangeSliderDemo } from './demo';
import code from './RangeSlider.tsx?raw';

export const rangeSliderElement: StoredElement = {
  id: 'range-slider',
  name: 'Range Slider',
  category: 'Components',
  description: 'Dual-thumb min/max range slider with live active span bar, tabular currency readout, and collision clamping.',
  dependencies: [],
  files: [{ name: 'RangeSlider.tsx', language: 'tsx', code }],
  component: RangeSliderDemo,
  defaultStage: 'light',
};
