import type { StoredElement } from '../../types/element';
import { FileDropzoneDemo } from './demo';
import code from './FileDropzone.tsx?raw';

export const fileDropzoneElement: StoredElement = {
  id: 'file-dropzone',
  name: 'File Dropzone',
  category: 'UI Blocks',
  description: 'Drag-and-drop upload surface with simulated progress bars, file size labels, and remove controls.',
  dependencies: ['lucide-react'],
  files: [{ name: 'FileDropzone.tsx', language: 'tsx', code }],
  component: FileDropzoneDemo,
  defaultStage: 'light',
};
