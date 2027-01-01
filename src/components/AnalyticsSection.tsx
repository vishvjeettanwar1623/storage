import { useEffect, useState } from 'react';
import { ArrowUpRight, Copy, Eye, Layers, Sparkles } from 'lucide-react';
import {
  ANALYTICS_EVENT,
  fetchGlobalAnalytics,
  getAnalyticsSnapshot,
  type AnalyticsSnapshot,
} from '../lib/analytics';
import { CATEGORY_ORDER } from '../registry';
import { isSupabaseConfigured } from '../lib/supabase';
import type { ElementCategory, ElementMeta } from '../types/element';

interface AnalyticsSectionProps {
  elements: ElementMeta[];
  zeroDepCount: number;
  onSelectElement: (id: string) => void;
  onBrowseCategory: (category: ElementCategory) => void;
}

export function AnalyticsSection({
  elements,
  zeroDepCount,
  onSelectElement,
  onBrowseCategory,
}: AnalyticsSectionProps) {
  const [snapshot, setSnapshot] = useState<AnalyticsSnapshot>(() =>
    getAnalyticsSnapshot()
  );

  useEffect(() => {
    let active = true;
    const sync = (e?: Event) => {
      const detail = (e as CustomEvent<AnalyticsSnapshot> | undefined)?.detail;
      setSnapshot(detail ?? getAnalyticsSnapshot());
    };
    window.addEventListener(ANALYTICS_EVENT, sync);
    window.addEventListener('storage', sync);

    fetchGlobalAnalytics().then((fresh) => {
      if (active) setSnapshot(fresh);
    });

    return () => {
      active = false;
      window.removeEventListener(ANALYTICS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const topCopied = Object.entries(snapshot.copiesById)
    .map(([id, count]) => ({
      element: elements.find((el) => el.id === id),
      count,
    }))
    .filter((entry): entry is { element: ElementMeta; count: number } =>
      Boolean(entry.element && entry.count > 0)
    )
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const maxCopies = topCopied[0]?.count ?? 1;
  const isLive = isSupabaseConfigured && snapshot.source === 'supabase';

  // Real category distribution computed from active registry
  const categoryStats = CATEGORY_ORDER.map((cat) => {
    const count = elements.filter((el) => el.category === cat).length;
    return { category: cat, count };
  }).filter((c) => c.count > 0);
  const maxCatCount = Math.max(...categoryStats.map((c) => c.count), 1);

  // Real dependency footprint computed from active registry
  const depCounts = new Map<string, number>();
  for (const el of elements) {
    for (const dep of el.dependencies ?? []) {
      depCounts.set(dep, (depCounts.get(dep) ?? 0) + 1);
    }
  }
  const topDeps = Array.from(depCounts.entries()).sort((a, b) => b[1] - a[1]);
  const withDepCount = elements.length - zeroDepCount;
  const zeroDepPct = elements.length
    ? Math.round((zeroDepCount / elements.length) * 100)
    : 0;

  const stats = [
    {
      label: 'Visits',
      value: snapshot.visits.toLocaleString(),
      sub: isLive ? 'Global total' : 'This browser',
      accent: 'bg-yellow',
      icon: Eye,
    },
    {
      label: 'Copies',
      value: snapshot.totalCopies.toLocaleString(),
      sub: isLive ? 'Global copies' : 'Code & install',
      accent: 'bg-signal',
      icon: Copy,
    },
    {
      label: 'Elements',
      value: String(elements.length),
      sub: 'Online now',
      accent: 'bg-black text-yellow',
      icon: Layers,
    },
    {
      label: 'Zero-Dep',
      value: String(zeroDepCount),
      sub: `${zeroDepPct}% of catalog`,
      accent: 'bg-poster',
      icon: Sparkles,
    },
  ];

  return (
    <section
      aria-label="Site analytics and top copied components"
      className="w-full border-t-[3px] border-black bg-poster px-5 py-16 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-black pb-3">
        <h2 className="font-display text-[2.25rem] leading-none text-black uppercase sm:text-[3rem]">
          Analytics &amp; top copied
        </h2>
        <span className="inline-flex items-center gap-2 font-mono text-[0.6875rem] font-medium text-ink-muted uppercase">
          <span
            className={`h-2 w-2 rounded-full ${isLive ? 'bg-emerald-600' : 'bg-black/35'}`}
            aria-hidden="true"
          />
          {isLive ? 'Live · Global stats' : 'Local browser counter'}
        </span>
      </div>

      {/* 2-column dense editorial layout */}
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Left: 2x2 KPI Grid + Category Breakdown */}
        <div className="flex flex-col gap-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map(({ label, value, sub, accent, icon: Icon }) => (
              <div
                key={label}
                className="flex flex-col justify-between border-[3px] border-black bg-white shadow-[5px_5px_0_#0c0c0c]"
              >
                <div className={`flex items-center justify-between border-b-2 border-black px-4 py-2 font-mono text-[0.6875rem] font-medium uppercase ${accent}`}>
                  <span>{label}</span>
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                </div>
                <div className="flex items-baseline justify-between gap-2 px-5 py-5">
                  <span className="font-display text-[3.25rem] leading-none text-black tabular-nums sm:text-[3.75rem]">
                    {value}
                  </span>
                  <span className="font-mono text-[0.625rem] text-ink-muted uppercase">
                    {sub}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Live Catalog Breakdown */}
          <div className="border-[3px] border-black bg-white shadow-[6px_6px_0_#0c0c0c]">
            <div className="flex items-center justify-between border-b-[3px] border-black bg-black px-5 py-3 text-yellow">
              <span className="font-mono text-xs font-medium tracking-[0.08em] uppercase">
                Catalog breakdown
              </span>
              <span className="font-mono text-[0.6875rem] text-poster/70 uppercase tabular-nums">
                {categoryStats.length} sections
              </span>
            </div>
            <ul className="divide-y-2 divide-black/10">
              {categoryStats.map(({ category, count }) => {
                const pct = Math.round((count / elements.length) * 100);
                return (
                  <li key={category}>
                    <button
                      type="button"
                      onClick={() => onBrowseCategory(category)}
                      className="group grid w-full grid-cols-[140px_minmax(0,1fr)_56px] items-center gap-4 px-5 py-3 text-start transition-colors hover:bg-yellow sm:grid-cols-[160px_minmax(0,1fr)_64px_24px]"
                    >
                      <span className="truncate font-mono text-xs font-medium text-black uppercase">
                        {category}
                      </span>
                      <div className="h-3 w-full border-2 border-black bg-poster">
                        <div
                          className="h-full bg-black transition-all duration-300 group-hover:bg-signal"
                          style={{ width: `${Math.max(6, (count / maxCatCount) * 100)}%` }}
                        />
                      </div>
                      <span className="text-end font-mono text-xs font-medium text-black tabular-nums">
                        {count} <span className="opacity-60">({pct}%)</span>
                      </span>
                      <ArrowUpRight
                        className="hidden h-4 w-4 shrink-0 justify-self-end text-black sm:block"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Right: Top Copied Ranking + Dependency Footprint */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-1 flex-col border-[3px] border-black bg-white shadow-[6px_6px_0_#0c0c0c]">
            <div className="flex items-center justify-between border-b-[3px] border-black bg-black px-5 py-3 text-yellow">
              <span className="font-mono text-xs font-medium tracking-[0.08em] uppercase">
                Top copied components
              </span>
              <span className="font-mono text-[0.6875rem] text-poster/70 uppercase tabular-nums">
                {topCopied.length > 0 ? `Top ${topCopied.length}` : '0 recorded'}
              </span>
            </div>

            {topCopied.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
                <p className="font-mono text-xs font-medium text-black uppercase">
                  No copy data yet
                </p>
                <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-ink-muted">
                  Real component copy counts will appear here once visitors copy
                  source code or install commands.
                </p>
              </div>
            ) : (
              <ul className="divide-y-2 divide-black/10">
                {topCopied.map(({ element, count }, idx) => (
                  <li key={element.id}>
                    <button
                      type="button"
                      onClick={() => onSelectElement(element.id)}
                      className="group grid w-full grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-3 px-5 py-3.5 text-start transition-colors hover:bg-yellow sm:grid-cols-[36px_minmax(0,1.2fr)_minmax(80px,1fr)_78px_20px]"
                    >
                      <span className="font-display text-2xl leading-none text-black tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate font-display text-xl leading-none text-black uppercase">
                          {element.name}
                        </div>
                        <div className="mt-0.5 font-mono text-[0.625rem] text-ink-muted uppercase group-hover:text-black">
                          {element.category}
                        </div>
                      </div>
                      <div className="hidden h-2.5 w-full border border-black bg-poster sm:block">
                        <div
                          className="h-full bg-signal transition-all duration-300"
                          style={{ width: `${Math.max(8, (count / maxCopies) * 100)}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs font-medium text-black uppercase tabular-nums sm:text-end">
                        {count} {count === 1 ? 'copy' : 'copies'}
                      </span>
                      <ArrowUpRight
                        className="hidden h-4 w-4 shrink-0 justify-self-end text-black sm:block"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Dependency Footprint */}
          <div className="border-[3px] border-black bg-white p-5 shadow-[6px_6px_0_#0c0c0c]">
            <div className="mb-3 flex items-center justify-between font-mono text-[0.6875rem] font-medium text-black uppercase">
              <span>Dependency footprint</span>
              <span className="tabular-nums">
                {zeroDepCount} zero · {withDepCount} pkg
              </span>
            </div>
            <div className="flex h-4 w-full overflow-hidden border-2 border-black bg-poster">
              <div
                className="h-full bg-yellow"
                style={{ width: `${zeroDepPct}%` }}
                title={`${zeroDepCount} zero-dependency elements`}
              />
              <div
                className="h-full border-s-2 border-black bg-black"
                style={{ width: `${100 - zeroDepPct}%` }}
                title={`${withDepCount} elements with external packages`}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-[0.6875rem] uppercase">
              <span className="border-2 border-black bg-yellow px-2.5 py-1 font-medium text-black tabular-nums">
                No deps · {zeroDepCount}
              </span>
              {topDeps.map(([pkg, count]) => (
                <span
                  key={pkg}
                  className="border-2 border-black bg-poster px-2.5 py-1 font-medium text-black tabular-nums"
                >
                  {pkg} · {count}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
