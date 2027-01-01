import type { StoredElement } from '../../types/element';
import { ScanlineTypeDemo } from './demo';
import code from './ScanlineType.tsx?raw';

export const scanlineTypeElement: StoredElement = {
  id: 'scanline-type',
  name: 'Scanline Type',
  category: 'Text Animations',
  description: 'WebGL CRT phosphor headline with barrel distortion, moving scanline sweep, RGB offset, and hover glitch spikes.',
  dependencies: [],
  files: [{ name: 'ScanlineType.tsx', language: 'tsx', code }],
  component: ScanlineTypeDemo,
  defaultStage: 'dark',
};
