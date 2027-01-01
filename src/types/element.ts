import type { ComponentType } from 'react';

export type ElementCategory =
  | 'New'
  | 'Text Animations'
  | 'Animations'
  | 'Components'
  | 'Backgrounds'
  | 'UI Blocks'
  | '3D Elements'
  | '3D Interactive'
  | 'Other';

export interface ElementCodeFile {
  name: string;
  language: 'tsx' | 'ts' | 'jsx' | 'js' | 'css';
  code: string;
}

export interface ElementMeta {
  id: string;
  dir: string;
  name: string;
  category: ElementCategory;
  description: string;
  /** Extra npm packages required by this element (e.g. ['framer-motion', 'three']) */
  dependencies?: string[];
  /** Optional stage background preference */
  defaultStage?: 'dark' | 'light' | 'grid';
  /** Names of source files attached to this element */
  fileNames: string[];
}

export interface StoredElement {
  id: string;
  name: string;
  category: ElementCategory;
  description: string;
  /** Extra npm packages required by this element (e.g. ['framer-motion', 'three']) */
  dependencies?: string[];
  /** Raw source files shown in the Code tab */
  files: ElementCodeFile[];
  /** Live interactive demo component rendered in the Preview tab */
  component: ComponentType;
  /** Optional stage background preference */
  defaultStage?: 'dark' | 'light' | 'grid';
}
