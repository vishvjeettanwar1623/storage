import type { StoredElement } from '../../types/element';
import { ConsentBarDemo } from './demo';
import code from './ConsentBar.tsx?raw';

export const consentBarElement: StoredElement = {
  id: 'consent-bar',
  name: 'Consent Bar',
  category: 'UI Blocks',
  description: 'Consent preference bar with expandable granular privacy toggles, reject/accept actions, and saved state badge.',
  dependencies: ['lucide-react'],
  files: [{ name: 'ConsentBar.tsx', language: 'tsx', code }],
  component: ConsentBarDemo,
  defaultStage: 'dark',
};
