import type { StoredElement } from '../../types/element';
import { StepWizardDemo } from './demo';
import code from './StepWizard.tsx?raw';

export const stepWizardElement: StoredElement = {
  id: 'step-wizard',
  name: 'Step Wizard',
  category: 'UI Blocks',
  description: 'Animated multi-step onboarding card with smooth progress bar, inline step transitions, and completion confirmation.',
  dependencies: [],
  files: [{ name: 'StepWizard.tsx', language: 'tsx', code }],
  component: StepWizardDemo,
  defaultStage: 'light',
};
