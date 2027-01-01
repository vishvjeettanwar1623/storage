import type { StoredElement } from '../../types/element';
import { HoldToConfirmDemo } from './demo';
import code from './HoldToConfirm.tsx?raw';

export const holdToConfirmElement: StoredElement = {
  id: 'hold-to-confirm',
  name: 'Hold To Confirm',
  category: 'Components',
  description: 'Press-and-hold confirmation button preventing accidental destructive actions; cancels smoothly on early release.',
  dependencies: ['lucide-react'],
  files: [{ name: 'HoldToConfirm.tsx', language: 'tsx', code }],
  component: HoldToConfirmDemo,
  defaultStage: 'light',
};
