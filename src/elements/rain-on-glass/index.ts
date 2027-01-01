import type { StoredElement } from '../../types/element';
import { RainOnGlassDemo } from './demo';
import code from './RainOnGlass.tsx?raw';

export const rainOnGlassElement: StoredElement = {
  id: 'rain-on-glass',
  name: 'Rain On Glass',
  category: 'Backgrounds',
  description: 'WebGL window-rain shader with dual-layer sliding droplets, clear trails carving through fog, and refracted night bokeh.',
  dependencies: [],
  files: [{ name: 'RainOnGlass.tsx', language: 'tsx', code }],
  component: RainOnGlassDemo,
  defaultStage: 'dark',
};
