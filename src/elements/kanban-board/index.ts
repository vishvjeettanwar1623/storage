import type { StoredElement } from '../../types/element';
import { KanbanBoardDemo } from './demo';
import code from './KanbanBoard.tsx?raw';

export const kanbanBoardElement: StoredElement = {
  id: 'kanban-board',
  name: 'Kanban Board',
  category: 'UI Blocks',
  description: 'Interactive 3-column task board with live backlog creation, column counters, and accessible quick-move controls.',
  dependencies: ['lucide-react'],
  files: [{ name: 'KanbanBoard.tsx', language: 'tsx', code }],
  component: KanbanBoardDemo,
  defaultStage: 'light',
};
