import type { StoredElement } from '../../types/element';
import { CommandPaletteDemo } from './demo';
import code from './CommandPalette.tsx?raw';

export const commandPaletteElement: StoredElement = {
  id: 'command-palette',
  name: 'Command Palette',
  category: 'UI Blocks',
  description: 'Keyboard-navigable instant search and action launcher with live filtering, arrow-key focus, and execution feedback.',
  dependencies: ['lucide-react'],
  files: [{ name: 'CommandPalette.tsx', language: 'tsx', code }],
  component: CommandPaletteDemo,
  defaultStage: 'light',
};
