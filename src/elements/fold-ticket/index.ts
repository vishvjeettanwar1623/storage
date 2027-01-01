import type { StoredElement } from '../../types/element';
import { FoldTicketDemo } from './demo';
import code from './FoldTicket.tsx?raw';

export const foldTicketElement: StoredElement = {
  id: 'fold-ticket',
  name: 'Fold Ticket',
  category: '3D Elements',
  description: '3D hinged boarding/event pass that folds cleanly between folded stub and flat open ticket.',
  dependencies: [],
  files: [{ name: 'FoldTicket.tsx', language: 'tsx', code }],
  component: FoldTicketDemo,
  defaultStage: 'light',
};
