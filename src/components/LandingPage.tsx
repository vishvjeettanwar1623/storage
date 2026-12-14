import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CATEGORY_ORDER } from '../registry';
import type { ElementCategory, StoredElement } from '../types/element';
import { CardThumbnail } from './CardThumbnail';

interface LandingPageProps {
  elements: StoredElement[];
  onBrowseAll: (category?: 'All' | ElementCategory) => void;
  onSelectElement: (id: string) => void;
  onOpenDocs: () => void;
}

const FEATURED_IDS = ['particle-name', 'fusuma-layers', 'woodblock-print'];

export function LandingPage({
  elements,
  onBrowseAll,
  onSelectElement,
  onOpenDocs,
}: LandingPageProps) {
  const presentCategories = CATEGORY_ORDER.filter((cat) =>
    elements.some((el) => el.category === cat)
  );

  const featured = FEATURED_IDS.map((id) =>
    elements.find((el) => el.id === id)
  ).filter((el): el is StoredElement => Boolean(el));

  const zeroDepCount = elements.filter(
    (el) => !el.dependencies || el.dependencies.length === 0
  ).length;

  return (
    <div className="w-full overflow-x-hidden">
      {/* Poster Wall Hero */}
      <section className="animate-slam border-b-[3px] border-black bg-yellow">
        <div className="w-full px-5 pt-10 pb-10 sm:px-8 lg:px-12 lg:pt-12 lg:pb-14">
          <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <h1 className="font-display text-[clamp(3.75rem,11vw,9.25rem)] leading-[0.86] font-normal tracking-[-0.01em] text-black uppercase">
                Live React
                <br />
                <span className="inline-block -rotate-1 bg-black px-3 text-yellow">
                  Elements
                </span>
              </h1>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end lg:pb-2">
              <p className="max-w-[30ch] text-base font-semibold leading-[1.35] text-black lg:text-end">
                {elements.length} WebGL shaders, scroll reveals, 3D scenes &amp;
                UI blocks. Preview live. Copy TypeScript source.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBrowseAll('All')}
                  className="btn-signal inline-flex h-12 -rotate-1 items-center gap-3 px-6 font-mono text-xs font-medium tracking-[0.08em] uppercase hover:rotate-0"
                >
                  <span>Open catalog</span>
                  <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenDocs}
                  className="btn-poster inline-flex h-12 items-center px-5 font-mono text-xs font-medium tracking-[0.08em] uppercase"
                >
                  Docs
                </button>
              </div>
            </div>
          </div>

          {/* Thick Category Ticker Strip */}
          <div className="mt-10 flex flex-wrap items-center gap-2 border-t-[3px] border-black pt-5">
            {presentCategories.map((cat) => {
              const count = elements.filter((el) => el.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onBrowseAll(cat)}
                  className="pressable inline-flex h-9 items-center gap-2 border-2 border-black bg-poster px-3 font-mono text-[0.6875rem] font-medium tracking-[0.06em] text-black uppercase hover:bg-black hover:text-yellow"
                >
                  <span>{cat}</span>
                  <span className="tabular-nums opacity-70">
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
            <span className="ms-auto hidden font-mono text-[0.6875rem] font-medium text-black uppercase tabular-nums xl:inline">
              {zeroDepCount} zero-dep · zero lock-in
            </span>
          </div>
        </div>
      </section>

      {/* Featured Specimens Band on Crisp Poster White */}
      <section className="w-full px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-black pb-3">
          <h2 className="font-display text-[2.25rem] leading-none text-black uppercase sm:text-[3rem]">
            Featured plates
          </h2>
          <button
            type="button"
            onClick={() => onBrowseAll('All')}
            className="pressable inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.08em] text-black uppercase hover:text-signal"
          >
            <span>See all {elements.length}</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr]">
          {featured.map((item) => {
            const plate = String(elements.indexOf(item) + 1).padStart(2, '0');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectElement(item.id)}
                className="pressable group flex min-w-0 flex-col border-[3px] border-black bg-poster text-start shadow-[6px_6px_0_#0c0c0c] hover:bg-black hover:text-yellow hover:shadow-[6px_6px_0_#ff4d1a]"
              >
                <div className="relative h-56 w-full overflow-hidden border-b-[3px] border-black bg-black sm:h-64">
                  <CardThumbnail id={item.id} />
                </div>
                <div className="flex flex-1 items-end justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <div className="font-mono text-[0.625rem] font-medium tracking-[0.1em] uppercase opacity-75 tabular-nums">
                      {plate} · {item.category}
                    </div>
                    <div className="mt-1 truncate font-display text-[1.75rem] leading-none uppercase">
                      {item.name}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="arrow-nudge h-5 w-5 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Inverted Carbon-Black Poster Wall Index */}
      <section className="w-full border-t-[3px] border-black bg-black text-poster">
        <div className="w-full px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-yellow pb-4">
            <h2 className="font-display text-[2.5rem] leading-none text-yellow uppercase sm:text-[3.5rem]">
              All {elements.length} elements
            </h2>
            <span className="font-mono text-xs text-ink-on-dark uppercase tabular-nums">
              Index 01–{String(elements.length).padStart(2, '0')}
            </span>
          </div>

          <div className="divide-y divide-poster/20 border-b border-poster/20">
            {elements.map((item, idx) => {
              const deps = item.dependencies ?? [];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectElement(item.id)}
                  className="group grid w-full grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-4 px-2 py-3.5 text-start transition-colors hover:bg-yellow hover:text-black md:grid-cols-[64px_minmax(0,1.4fr)_180px_140px_40px]"
                >
                  <span className="font-display text-[1.5rem] leading-none text-yellow tabular-nums group-hover:text-black">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 truncate font-display text-[1.5rem] leading-none tracking-[0.01em] uppercase sm:text-[1.875rem]">
                    {item.name}
                  </span>
                  <span className="hidden font-mono text-[0.6875rem] uppercase text-ink-on-dark group-hover:text-black md:inline">
                    {item.category}
                  </span>
                  <span className="hidden truncate font-mono text-[0.6875rem] uppercase text-ink-on-dark group-hover:text-black md:inline">
                    {deps.length > 0 ? deps.join(', ') : '0 deps'}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 justify-self-end text-yellow group-hover:text-black"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
