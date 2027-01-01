import type { StoredElement } from '../../types/element';
import { AuroraMeshCssDemo } from './demo';
import code from './AuroraMeshCss.tsx?raw';

export const auroraMeshCssElement: StoredElement = {
  id: 'aurora-mesh-css',
  name: 'Aurora Mesh',
  category: 'New',
  description: 'Zero-WebGL silky drifting aurora blobs animated purely with GPU-composited CSS transforms for ultra-low battery usage.',
  dependencies: [],
  files: [{ name: 'AuroraMeshCss.tsx', language: 'tsx', code }],
  component: AuroraMeshCssDemo,
  defaultStage: 'dark',
};
