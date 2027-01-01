import type { StoredElement } from '../../types/element';
import { ReactionBloomDemo } from './demo';
import code from './ReactionBloom.tsx?raw';

export const reactionBloomElement: StoredElement = {
  id: 'reaction-bloom',
  name: 'Reaction Bloom',
  category: 'Backgrounds',
  description: 'Domain-warped organic Turing-pattern shader with stark high-contrast ridges that glow signal-orange around the cursor.',
  dependencies: [],
  files: [{ name: 'ReactionBloom.tsx', language: 'tsx', code }],
  component: ReactionBloomDemo,
  defaultStage: 'dark',
};
