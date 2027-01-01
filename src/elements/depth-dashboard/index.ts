import type { StoredElement } from '../../types/element';
import { DepthDashboardDemo } from './demo';
import code from './DepthDashboard.tsx?raw';

export const depthDashboardElement: StoredElement = {
  id: 'depth-dashboard',
  name: 'Depth Dashboard',
  category: '3D Elements',
  description: 'Interactive 3D parallax UI composition separating base frame, sidebar, and floating metric cards along the Z-axis.',
  dependencies: [],
  files: [{ name: 'DepthDashboard.tsx', language: 'tsx', code }],
  component: DepthDashboardDemo,
  defaultStage: 'light',
};
