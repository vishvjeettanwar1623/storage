import type { StoredElement } from '../../types/element';
import { NotificationBellDemo } from './demo';
import code from './NotificationBell.tsx?raw';

export const notificationBellElement: StoredElement = {
  id: 'notification-bell',
  name: 'Notification Bell',
  category: 'UI Blocks',
  description: 'Animated inbox bell trigger with unread badge bounce, mark-all-read transition, and expanding popover feed.',
  dependencies: [],
  files: [{ name: 'NotificationBell.tsx', language: 'tsx', code }],
  component: NotificationBellDemo,
  defaultStage: 'light',
};
