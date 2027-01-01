import type { StoredElement } from '../../types/element';
import { GyroCardDemo } from './demo';
import code from './GyroCard.tsx?raw';

export const gyroCardElement: StoredElement = {
  id: 'gyro-card',
  name: 'Gyro Card',
  category: '3D Elements',
  description: 'Suspended 3D conference/member pass pivoting smoothly on a top lanyard anchor with front/back flip.',
  dependencies: [],
  files: [{ name: 'GyroCard.tsx', language: 'tsx', code }],
  component: GyroCardDemo,
  defaultStage: 'light',
};
