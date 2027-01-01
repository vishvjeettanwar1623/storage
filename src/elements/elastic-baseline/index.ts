import type { StoredElement } from '../../types/element';
import { ElasticBaselineDemo } from './demo';
import code from './ElasticBaseline.tsx?raw';

export const elasticBaselineElement: StoredElement = {
  id: 'elastic-baseline',
  name: 'Elastic Baseline',
  category: 'Text Animations',
  description: 'Coupled spring-string baseline that lets users strum or click individual glyphs like a plucked guitar string.',
  dependencies: [],
  files: [{ name: 'ElasticBaseline.tsx', language: 'tsx', code }],
  component: ElasticBaselineDemo,
  defaultStage: 'dark',
};
