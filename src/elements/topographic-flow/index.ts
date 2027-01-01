import type { StoredElement } from '../../types/element';
import { TopographicFlowDemo } from './demo';
import topographicFlowCode from './TopographicFlow.tsx?raw';

export const topographicFlowElement: StoredElement = {
  id: 'topographic-flow',
  name: 'Topographic Flow',
  category: 'Backgrounds',
  description:
    'Live anti-aliased GLSL elevation contours on obsidian stone that rise toward the pointer and ignite active lines in signal orange.',
  dependencies: [],
  files: [{ name: 'TopographicFlow.tsx', language: 'tsx', code: topographicFlowCode }],
  component: TopographicFlowDemo,
  defaultStage: 'dark',
};
