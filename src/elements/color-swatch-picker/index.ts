import type { StoredElement } from '../../types/element';
import { ColorSwatchPickerDemo } from './demo';
import code from './ColorSwatchPicker.tsx?raw';

export const colorSwatchPickerElement: StoredElement = {
  id: 'color-swatch-picker',
  name: 'Color Swatch Picker',
  category: 'Components',
  description: 'Tactile palette swatch selector displaying live WCAG contrast ratio and one-click HEX copy.',
  dependencies: ['lucide-react'],
  files: [{ name: 'ColorSwatchPicker.tsx', language: 'tsx', code }],
  component: ColorSwatchPickerDemo,
  defaultStage: 'light',
};
