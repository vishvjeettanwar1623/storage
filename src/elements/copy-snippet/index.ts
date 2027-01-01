import type { StoredElement } from '../../types/element';
import { CopySnippetDemo } from './demo';
import code from './CopySnippet.tsx?raw';

export const copySnippetElement: StoredElement = {
  id: 'copy-snippet',
  name: 'Copy Snippet',
  category: 'Components',
  description: 'Multi-package-manager install command bar (npm, pnpm, yarn, bun) with instant clipboard copy feedback.',
  dependencies: ['lucide-react'],
  files: [{ name: 'CopySnippet.tsx', language: 'tsx', code }],
  component: CopySnippetDemo,
  defaultStage: 'light',
};
