// Will be used later
import type { StoredElement } from '../../types/element';
import { FeedbackWidgetDemo } from './demo';
import feedbackWidgetCode from './FeedbackWidget.tsx?raw';
import routeCode from './server/route.ts?raw';
import sendFeedbackCode from './server/sendFeedback.ts?raw';

export const feedbackWidgetElement: StoredElement = {
  id: 'feedback-widget',
  name: 'Feedback Widget',
  category: 'UI Blocks',
  description:
    'Draggable spring-physics side tab that reveals a frosted feedback drawer with kind selector, validation, and included Resend API route helpers.',
  dependencies: ['@hugeicons/react', '@hugeicons/core-free-icons'],
  files: [
    { name: 'FeedbackWidget.tsx', language: 'tsx', code: feedbackWidgetCode },
    { name: 'route.ts', language: 'ts', code: routeCode },
    { name: 'sendFeedback.ts', language: 'ts', code: sendFeedbackCode },
  ],
  component: FeedbackWidgetDemo,
  defaultStage: 'dark',
};
