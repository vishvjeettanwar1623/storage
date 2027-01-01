import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CATEGORY_ORDER } from '../registry';
import type { ElementCategory, ElementMeta } from '../types/element';
import { AnalyticsSection } from './AnalyticsSection';
import { CardThumbnail } from './CardThumbnail';
import { HeroSilkShader } from './HeroSilkShader';

interface LandingPageProps {
  elements: ElementMeta[];
  onBrowseAll: (category?: 'All' | ElementCategory) => void;
  onSelectElement: (id: string) => void;
  onOpenDocs: () => void;
}

interface FeaturedSlot {
  id: string;
  span: string;
  height: string;
  floatClass: string;
}

const FEATURED_SLOTS: FeaturedSlot[] = [
  { id: 'particle-name', span: 'lg:col-span-6', height: 'h-64 sm:h-80', floatClass: 'bento-float-a' },
  { id: 'halftone-headline', span: 'lg:col-span-3', height: 'h-64 sm:h-80', floatClass: 'bento-float-b' },
  { id: 'fusuma-layers', span: 'lg:col-span-3', height: 'h-64 sm:h-80', floatClass: 'bento-float-a' },
  { id: 'aurora-veil', span: 'lg:col-span-4', height: 'h-56 sm:h-64', floatClass: 'bento-float-b' },
  { id: 'mercury-ripples', span: 'lg:col-span-4', height: 'h-56 sm:h-64', floatClass: 'bento-float-a' },
  { id: 'red-thread', span: 'lg:col-span-4', height: 'h-56 sm:h-64', floatClass: 'bento-float-b' },
  { id: 'command-palette', span: 'lg:col-span-7', height: 'h-56 sm:h-64', floatClass: 'bento-float-a' },
  { id: 'file-dropzone', span: 'lg:col-span-5', height: 'h-56 sm:h-64', floatClass: 'bento-float-b' },
];

const HOME_INDEX_LIMIT = 12;

export function LandingPage({
  elements,
  onBrowseAll,
  onSelectElement,
  onOpenDocs,
}: LandingPageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const lazyRef = useRef<HTMLSpanElement>(null);
  const devRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const bentoRef = useRef<HTMLDivElement>(null);
  const [bentoVisible, setBentoVisible] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce) return undefined;

    let raf = 0;
    const update = () => {
      raf = 0;
      const hero = heroRef.current;
      if (!hero) return;
      const h = Math.max(1, hero.offsetHeight);
      const y = Math.max(0, Math.min(h * 1.1, window.scrollY));
      const p = Math.min(1, y / h);

      if (lazyRef.current) {
        lazyRef.current.style.transform = `translate3d(${(-p * 72).toFixed(1)}px, ${(p * 24).toFixed(1)}px, 0)`;
      }
      if (devRef.current) {
        devRef.current.style.transform = `translate3d(${(p * 72).toFixed(1)}px, ${(-p * 18).toFixed(1)}px, 0) rotate(${(-1 + p * 5).toFixed(2)}deg)`;
      }
      if (taglineRef.current) {
        taglineRef.current.style.transform = `translate3d(0, ${(p * 42).toFixed(1)}px, 0)`;
        taglineRef.current.style.opacity = String(Math.max(0, 1 - p * 1.45).toFixed(3));
      }
      if (actionsRef.current) {
        actionsRef.current.style.transform = `translate3d(0, ${(p * 64).toFixed(1)}px, 0)`;
        actionsRef.current.style.opacity = String(Math.max(0, 1 - p * 1.75).toFixed(3));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const grid = bentoRef.current;
    if (!grid) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setBentoVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(grid);
    return () => io.disconnect();
  }, []);

  const presentCategories = CATEGORY_ORDER.filter((cat) =>
    elements.some((el) => el.category === cat)
  );

  const featured = FEATURED_SLOTS.map((slot) => {
    const item = elements.find((el) => el.id === slot.id);
    return item ? { ...slot, item } : null;
  }).filter((entry): entry is FeaturedSlot & { item: ElementMeta } => Boolean(entry));

  const zeroDepCount = elements.filter(
    (el) => !el.dependencies || el.dependencies.length === 0
  ).length;

  return (
    <div className="w-full overflow-x-hidden">
      {/* Full-Viewport Animated Poster Hero */}
      <section
        ref={heroRef}
        className="relative flex min-h-[calc(100dvh-60px)] w-full flex-col items-center justify-center overflow-hidden border-b-[3px] border-black bg-yellow px-5 py-16 text-center sm:px-8 lg:px-12"
      >
        <HeroSilkShader />
        <div className="relative z-10 flex flex-col items-center">
          <h1 className="flex flex-wrap items-center justify-center gap-x-2 font-display text-[clamp(4.75rem,17vw,14rem)] leading-[0.86] font-normal tracking-[-0.015em] text-black uppercase sm:gap-x-4">
            <span ref={lazyRef} className="hero-word inline-block will-change-transform">
              Lazy
            </span>
            <span
              ref={devRef}
              className="hero-stamp inline-block -rotate-1 bg-black px-4 text-yellow will-change-transform sm:px-6"
            >
              Dev
            </span>
          </h1>

          <p
            ref={taglineRef}
            className="hero-tagline mt-6 max-w-[36ch] font-display text-[clamp(1.35rem,3vw,2.5rem)] leading-[1.08] tracking-[0.015em] text-black uppercase will-change-transform"
          >
            Building UI, minus the busywork
          </p>

          <div
            ref={actionsRef}
            className="mt-10 flex flex-wrap items-center justify-center gap-3 will-change-transform sm:gap-4"
          >
            <button
              type="button"
              onClick={() => onBrowseAll('All')}
              className="hero-cta-1 btn-signal inline-flex h-14 -rotate-1 items-center gap-3 px-7 font-mono text-xs font-medium tracking-[0.08em] uppercase hover:rotate-0 sm:px-8"
            >
              <span>Open catalog</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onBrowseAll('Backgrounds')}
              className="hero-cta-2 btn-black inline-flex h-14 items-center px-6 font-mono text-xs font-medium tracking-[0.08em] uppercase sm:px-7"
            >
              Backgrounds
            </button>
            <button
              type="button"
              onClick={onOpenDocs}
              className="hero-cta-3 btn-poster inline-flex h-14 items-center px-6 font-mono text-xs font-medium tracking-[0.08em] uppercase sm:px-7"
            >
              Docs
            </button>
          </div>
        </div>

      </section>

      {/* Featured Plates — Moving Bento Grid */}
      <section
        id="featured-plates"
        className="w-full px-5 py-12 sm:px-8 lg:px-12 lg:py-16"
      >
        {/* Category Ticker Strip */}
        <div className="mb-10 flex flex-wrap items-center gap-2 border-b-[3px] border-black pb-5">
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

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-black pb-3">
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

        <div
          ref={bentoRef}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12"
        >
          {featured.map(({ item, span, height, floatClass }, i) => {
            const plate = String(elements.indexOf(item) + 1).padStart(2, '0');
            return (
              <div
                key={item.id}
                data-visible={bentoVisible ? 'true' : 'false'}
                style={{ transitionDelay: `${i * 65}ms` }}
                className={`bento-reveal min-w-0 ${span}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectElement(item.id)}
                  style={{ animationDelay: `${(i * 0.65).toFixed(2)}s` }}
                  className={`${floatClass} pressable group flex h-full w-full min-w-0 flex-col border-[3px] border-black bg-poster text-start shadow-[6px_6px_0_#0c0c0c] hover:-translate-y-1 hover:bg-black hover:text-yellow hover:shadow-[8px_8px_0_#ff4d1a]`}
                >
                  <div className={`relative w-full overflow-hidden border-b-[3px] border-black bg-black ${height}`}>
                    <CardThumbnail id={item.id} />
                  </div>
                  <div className="flex flex-1 items-end justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <div className="font-mono text-[0.625rem] font-medium tracking-[0.1em] uppercase opacity-75 tabular-nums">
                        {plate} · {item.category}
                      </div>
                      <div className="mt-1 truncate font-display text-[1.65rem] leading-none uppercase sm:text-[1.85rem]">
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
              </div>
            );
          })}
        </div>
      </section>

      {/* Inverted Carbon-Black Poster Wall Index */}
      <section className="flex min-h-[100dvh] w-full flex-col justify-center border-t-[3px] border-black bg-black text-poster">
        <div className="w-full px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-yellow pb-4">
            <h2 className="font-display text-[2.5rem] leading-none text-yellow uppercase sm:text-[3.5rem]">
              Element index
            </h2>
            <span className="font-mono text-xs text-ink-on-dark uppercase tabular-nums">
              Showing 01–{String(Math.min(HOME_INDEX_LIMIT, elements.length)).padStart(2, '0')} of {String(elements.length).padStart(2, '0')}
            </span>
          </div>

          <div className="divide-y divide-poster/20 border-b border-poster/20">
            {elements.slice(0, HOME_INDEX_LIMIT).map((item, idx) => {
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

          {elements.length > HOME_INDEX_LIMIT && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => onBrowseAll('All')}
                className="btn-signal inline-flex h-12 items-center gap-3 px-6 font-mono text-xs font-medium tracking-[0.08em] uppercase"
              >
                <span>Show all {elements.length} elements</span>
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Analytics & Top Copied Band (just above footer) */}
      <AnalyticsSection
        elements={elements}
        zeroDepCount={zeroDepCount}
        onSelectElement={onSelectElement}
        onBrowseCategory={(cat) => onBrowseAll(cat)}
      />
    </div>
  );
}
