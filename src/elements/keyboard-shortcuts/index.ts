import type { StoredElement } from '../../types/element';
import { KeyboardShortcutsDemo } from './demo';
import code from './KeyboardShortcuts.tsx?raw';

export const keyboardShortcutsElement: StoredElement = {
  id: 'keyboard-shortcuts',
  name: 'Keyboard Shortcuts',
  category: 'UI Blocks',
  description: 'Tactile 3D mechanical keycap shortcut panel that depresses realistically on click or matching physical keypress.',
  dependencies: [],
  files: [{ name: 'KeyboardShortcuts.tsx', language: 'tsx', code }],
  component: KeyboardShortcutsDemo,
  defaultStage: 'light',
};
