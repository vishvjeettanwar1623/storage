import type { StoredElement } from '../../types/element';
import { NebulaCloudDemo } from './demo';
import code from './NebulaCloud.tsx?raw';

export const nebulaCloudElement: StoredElement = {
  id: 'nebula-cloud',
  name: 'Nebula Cloud',
  category: 'Backgrounds',
  description: 'Deep-space emission nebula with volumetric dust lanes, parallax stars, and glowing teal-and-magenta gas.',
  dependencies: [],
  files: [{ name: 'NebulaCloud.tsx', language: 'tsx', code }],
  component: NebulaCloudDemo,
  defaultStage: 'dark',
};
