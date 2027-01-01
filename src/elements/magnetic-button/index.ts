import type { StoredElement } from '../../types/element';
import { MagneticButtonDemo } from './demo';
import code from './MagneticButton.tsx?raw';

export const magneticButtonElement: StoredElement = {
  id: 'magnetic-button',
  name: 'Magnetic Button',
  category: 'Components',
  description: 'Cursor-attracted CTA button with elastic inner label parallax and crisp spring-back release.',
  dependencies: ['lucide-react'],
  files: [{ name: 'MagneticButton.tsx', language: 'tsx', code }],
  component: MagneticButtonDemo,
  defaultStage: 'dark',
};
