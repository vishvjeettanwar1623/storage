import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_ORDER } from '../registry';
import type { ElementCategory, StoredElement } from '../types/element';
import { CardThumbnail } from './CardThumbnail';

interface CatalogViewProps {
  elements: StoredElement[];
  initialCategory?: 'All' | ElementCategory;
  onSelect: (id: string) => void;
}

export function CatalogView({
  elements,
  initialCategory = 'All',
  onSelect,
}: CatalogViewProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ElementCategory>(
    initialCategory
  );

  const presentCategories = CATEGORY_ORDER.filter((cat) =>
    elements.some((el) => el.category === cat)
  );

  const visibleElements =
    activeCategory === 'All'
      ? elements
      : elements.filter((el) => el.category === activeCategory);

  const zeroDepCount = elements.filter(
    (el) => !el.dependencies || el.dependencies.length === 0
  ).length;

  return (
    <div className="w-full">
      {/* Bold Yellow Poster Header */}
      <header className="border-b-[3px] border-black bg-yellow px-5 py-8 sm:px-8 lg:px-12">
        <div className="flex w-full flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="min-w-0 max-w-2xl">
            <h1 className="font-display text-[3rem] leading-[0.92] font-normal text-black uppercase sm:text-[4.5rem]">
              {activeCategory === 'All' ? 'Full catalog' : activeCategory}
            </h1>
            <p className="mt-3 max-w-[56ch] text-base font-medium leading-[1.45] text-black">
              Click any poster frame to test it live across dark, grid, and
              light stages and copy the TypeScript source.
            </p>
          </div>

          <div className="flex shrink-0 items-baseline gap-6 font-mono text-xs font-medium text-black uppercase tabular-nums">
            <span>{elements.length} total</span>
            <span>{zeroDepCount} zero-dep</span>
          </div>
        </div>
      </header>

      <div className="w-full px-5 py-8 sm:px-8 lg:px-12">
        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            className="inline-flex max-w-full flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter components by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'All'}
              onClick={() => setActiveCategory('All')}
              className={`pressable flex h-9 items-center gap-2 border-2 border-black px-3 font-mono text-[0.6875rem] font-medium tracking-[0.06em] uppercase whitespace-nowrap ${
                activeCategory === 'All'
                  ? 'bg-signal text-black'
                  : 'bg-poster text-black hover:bg-black hover:text-yellow'
              }`}
            >
              <span>All</span>
              <span className="tabular-nums opacity-80">{elements.length}</span>
            </button>

            {presentCategories.map((cat) => {
              const count = elements.filter((el) => el.category === cat).length;
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
