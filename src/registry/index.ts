import type { ElementCategory, ElementMeta, StoredElement } from '../types/element';
import { ELEMENTS_META } from './elementsMeta';

export const CATEGORY_ORDER: ElementCategory[] = [
  'New',
  'Text Animations',
  'Animations',
  'Components',
  'Backgrounds',
  'UI Blocks',
  '3D Elements',
  '3D Interactive',
  'Other',
];

/**
 * Lightweight metadata for all active elements (107 total).
 * Demos and raw source files are lazy-loaded per element via `loadElement`.
 */
export const ELEMENTS: ElementMeta[] = ELEMENTS_META;

const elementModules = import.meta.glob<Record<string, unknown>>('../elements/*/index.ts');
const loadedCache = new Map<string, StoredElement>();

export async function loadElement(id: string): Promise<StoredElement | null> {
  const cached = loadedCache.get(id);
  if (cached) return cached;

  const meta = ELEMENTS_META.find((el) => el.id === id);
  if (!meta) return null;

  const loader = elementModules[`../elements/${meta.dir}/index.ts`];
  if (!loader) return null;

  const mod = await loader();
  const found = Object.values(mod).find(
    (value): value is StoredElement =>
      Boolean(value && typeof value === 'object' && 'id' in value && (value as StoredElement).id === id)
  );

  if (found) {
    loadedCache.set(id, found);
    return found;
  }
  return null;
}

export function getGroupedElements<T extends { category: ElementCategory }>(items: T[]) {
  const groups = new Map<ElementCategory, T[]>();
  for (const cat of CATEGORY_ORDER) {
    const matching = items.filter((item) => item.category === cat);
    if (matching.length > 0) {
      groups.set(cat, matching);
    }
  }
  return groups;
}
