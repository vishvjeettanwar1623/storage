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
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`pressable flex h-9 items-center gap-2 border-2 border-black px-3 font-mono text-[0.6875rem] font-medium tracking-[0.06em] uppercase whitespace-nowrap ${
                    active
                      ? 'bg-signal text-black'
                      : 'bg-poster text-black hover:bg-black hover:text-yellow'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="tabular-nums opacity-80">{count}</span>
                </button>
              );
            })}
          </div>

          <span
            className="font-mono text-xs font-medium text-ink-muted uppercase tabular-nums"
            role="status"
            aria-live="polite"
          >
            {visibleElements.length} shown
          </span>
        </div>

        {/* Specimen Poster Grid */}
        {visibleElements.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 border-[3px] border-black bg-poster px-6 py-16 text-center">
            <p className="font-display text-3xl text-black uppercase">
              Nothing in {activeCategory}
            </p>
            <p className="max-w-sm text-sm font-medium text-ink-muted">
              Switch categories or return to the full catalog.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="btn-signal mt-2 h-10 px-5 font-mono text-xs font-medium uppercase"
            >
              Show all
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visibleElements.map((item) => {
              const plate = String(elements.indexOf(item) + 1).padStart(2, '0');
              const depsCount = item.dependencies?.length ?? 0;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  className="pressable group flex min-w-0 flex-col border-[3px] border-black bg-poster text-start shadow-[5px_5px_0_#0c0c0c] hover:bg-black hover:text-yellow hover:shadow-[5px_5px_0_#ff4d1a]"
                >
                  <div className="relative h-40 w-full overflow-hidden border-b-[3px] border-black bg-black">
                    <CardThumbnail id={item.id} />
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="min-w-0 truncate font-display text-[1.6rem] leading-none uppercase">
                        {item.name}
                      </h2>
                      <ArrowUpRight
                        className="arrow-nudge h-4 w-4 shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 line-clamp-2 flex-1 break-words text-[0.875rem] leading-[1.45] text-ink-muted group-hover:text-poster/80">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-black pt-2.5 font-mono text-[0.625rem] font-medium uppercase tabular-nums group-hover:border-yellow/40">
                      <span>
                        {plate} · {item.files.length}{' '}
                        {item.files.length === 1 ? 'file' : 'files'}
                      </span>
                      <span className="truncate">
                        {depsCount > 0 ? item.dependencies!.slice(0, 2).join(', ') : '0 deps'}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
