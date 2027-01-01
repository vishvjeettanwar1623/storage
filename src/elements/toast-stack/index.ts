import type { StoredElement } from '../../types/element';
import { ToastStackDemo } from './demo';
import code from './ToastStack.tsx?raw';

export const toastStackElement: StoredElement = {
  id: 'toast-stack',
  name: 'Toast Stack',
  category: 'UI Blocks',
  description: 'Interactive notification stack supporting Info, Success, Warning, and Error tones with auto-dismiss and manual close.',
  dependencies: ['lucide-react'],
  files: [{ name: 'ToastStack.tsx', language: 'tsx', code }],
  component: ToastStackDemo,
  defaultStage: 'light',
};
