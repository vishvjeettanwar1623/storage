import { CATEGORY_ORDER } from '../registry';
import type { ElementCategory } from '../types/element';
import { POLICY_LIST, type PolicySlug } from './PolicyPage';

interface FooterProps {
  totalCount: number;
  presentCategories: ElementCategory[];
  onHome: () => void;
  onBrowseAll: (category?: 'All' | ElementCategory) => void;
  onOpenDocs: () => void;
  onOpenChangelog: () => void;
  onOpenPolicy: (slug: PolicySlug) => void;
}

export function Footer({
  totalCount,
  presentCategories,
  onHome,
  onBrowseAll,
  onOpenDocs,
  onOpenChangelog,
  onOpenPolicy,
}: FooterProps) {
  const orderedCategories = CATEGORY_ORDER.filter((c) =>
    presentCategories.includes(c)
  );

  return (
    <footer className="mt-auto border-t-[3px] border-black bg-yellow text-black">
      <div className="w-full px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <button
              type="button"
              onClick={onHome}
              className="pressable bg-black px-3 py-1 font-display text-3xl leading-none tracking-[0.02em] text-yellow uppercase hover:bg-signal hover:text-black"
            >
              elements
            </button>
            <p className="mt-4 text-sm font-medium leading-[1.5]">
              Interactive WebGL shaders, scroll transitions, 3D scenes, and
              React components with copyable TypeScript source.
            </p>
            <p className="mt-3 font-mono text-xs font-medium uppercase tabular-nums">
              {totalCount} components online
            </p>
          </div>

          <div>
            <h3 className="border-b-2 border-black pb-1.5 font-mono text-[0.6875rem] font-medium tracking-[0.1em] uppercase">
              Pages
            </h3>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              <li>
                <button type="button" onClick={onHome} className="hover:underline">
                  Index
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onBrowseAll('All')} className="hover:underline">
                  Full catalog
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenDocs} className="hover:underline">
                  Docs
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenChangelog} className="hover:underline">
                  Log
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="border-b-2 border-black pb-1.5 font-mono text-[0.6875rem] font-medium tracking-[0.1em] uppercase">
              Categories
            </h3>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              {orderedCategories.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onBrowseAll(cat)}
                    className="hover:underline"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="border-b-2 border-black pb-1.5 font-mono text-[0.6875rem] font-medium tracking-[0.1em] uppercase">
              Legal
            </h3>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              {POLICY_LIST.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy(item.slug)}
                    className="hover:underline"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-black pt-6 font-mono text-[0.6875rem] font-medium uppercase">
          <span>© 2026 ELEMENTS — ANTON / BARLOW / MARTIAN MONO</span>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => onOpenPolicy('privacy')} className="hover:underline">
              Privacy
            </button>
            <button type="button" onClick={() => onOpenPolicy('terms')} className="hover:underline">
              Terms
            </button>
            <button type="button" onClick={() => onOpenPolicy('license')} className="hover:underline">
              MIT
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
