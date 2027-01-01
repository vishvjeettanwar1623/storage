import type { StoredElement } from '../../types/element';
import { FolderVaultDemo } from './demo';
import code from './FolderVault.tsx?raw';

export const folderVaultElement: StoredElement = {
  id: 'folder-vault',
  name: 'Folder Vault',
  category: '3D Interactive',
  description: 'Interactive 3D tabbed folder whose front cover hinges forward to fan out stacked project documents.',
  dependencies: [],
  files: [{ name: 'FolderVault.tsx', language: 'tsx', code }],
  component: FolderVaultDemo,
  defaultStage: 'light',
};
