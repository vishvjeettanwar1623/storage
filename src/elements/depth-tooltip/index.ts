import type { StoredElement } from '../../types/element';
import { DepthTooltipDemo } from './demo';
import code from './DepthTooltip.tsx?raw';

export const depthTooltipElement: StoredElement = {
  id: 'depth-tooltip',
  name: 'Depth Tooltip',
  category: '3D Interactive',
  description: 'Action buttons with hinged 3D perspective tooltip flaps that unfold crisply upward from the button edge.',
  dependencies: [],
  files: [{ name: 'DepthTooltip.tsx', language: 'tsx', code }],
  component: DepthTooltipDemo,
  defaultStage: 'light',
};
