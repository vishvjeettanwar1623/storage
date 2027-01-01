import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { toast } from 'sonner';

interface DocsPageProps {
  totalElements: number;
  zeroDepCount: number;
  onBrowseAll: () => void;
}

const SNIPPETS = {
  install: 'npm install lucide-react',
  usage: `import MovingType from './components/MovingType';\n\nexport function SectionHeading() {\n  return (\n    <div className="w-full">\n      <MovingType title="SELECTED WORK" />\n    </div>\n  );\n}`,
};

export function DocsPage({
  totalElements,
  zeroDepCount,
  onBrowseAll,
}: DocsPageProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = async (key: string, label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(`Copied ${label}`);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      toast.error('Unable to copy. Select the snippet and copy manually.');
    }
  };

  return (
    <article className="w-full">
      <header className="border-b-[3px] border-black bg-yellow px-5 py-10 sm:px-8 lg:px-12">
        <div className="w-full">
          <h1 className="font-display text-[3rem] leading-[0.92] font-normal text-black uppercase sm:text-[4.5rem]">
            Docs
          </h1>
          <p className="mt-3 max-w-[60ch] text-base font-medium leading-[1.45] text-black">
            Install, customize, and run any component in React 18 or 19 with
            TypeScript and Tailwind CSS.
          </p>
        </div>
      </header>

      <div className="w-full px-5 py-10 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Row 1: Requirements (5) + Optional packages (7) */}
          <section className="flex flex-col border-[3px] border-black bg-poster p-6 shadow-[5px_5px_0_#0c0c0c] lg:col-span-5">
            <h2 className="font-display text-3xl leading-none text-black uppercase">
              Requirements
            </h2>
            <ul className="mt-4 grid flex-1 gap-3 sm:grid-cols-2">
              {[
                'React 19',
                'TypeScript 5+ (built on TS 7.1)',
                'Tailwind CSS v4',
                'WebGL / WebGL2 for shader effects',
              ].map((req) => (
                <li
                  key={req}
                  className="flex items-center gap-2.5 border-2 border-black bg-white px-3.5 py-2.5 text-sm font-semibold text-black"
                >
                  <Check className="h-4 w-4 shrink-0 text-signal" strokeWidth={2.5} aria-hidden="true" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col justify-between border-[3px] border-black bg-poster p-6 shadow-[5px_5px_0_#0c0c0c] lg:col-span-7">
            <div>
              <h2 className="font-display text-3xl leading-none text-black uppercase">
                Optional packages
              </h2>
              <p className="mt-3 max-w-[65ch] text-base leading-[1.5] text-ink-muted">
                {zeroDepCount} of {totalElements} elements have zero external
                dependencies. Install extra packages only for the ones that need
                them.
              </p>
            </div>
            <div className="mt-5 overflow-hidden border-[3px] border-black bg-black">
              <div className="flex h-10 items-center justify-between border-b-2 border-poster/20 px-4 font-mono text-xs text-yellow uppercase">
                <span>Install command</span>
                <button
                  type="button"
                  onClick={() => copy('install', 'install command', SNIPPETS.install)}
                  className="pressable inline-flex h-7 items-center gap-2 border border-yellow px-2 text-yellow hover:bg-yellow hover:text-black"
                >
                  {copiedKey === 'install' ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre
                tabIndex={0}
                role="region"
                aria-label="Optional dependencies install command"
                className="overflow-x-auto overscroll-contain px-4 py-3.5 font-mono text-[0.8125rem] text-poster"
              >
                <code>{SNIPPETS.install}</code>
              </pre>
            </div>
          </section>

          {/* Row 2: Usage (7) + Motion & performance (5) */}
          <section className="flex flex-col border-[3px] border-black bg-poster p-6 shadow-[5px_5px_0_#0c0c0c] lg:col-span-7">
            <h2 className="font-display text-3xl leading-none text-black uppercase">
              Usage
            </h2>
            <p className="mt-3 max-w-[65ch] text-base leading-[1.5] text-ink-muted">
              Copy files from a component’s Code tab into your repo (e.g. inside{' '}
              <code className="font-mono text-xs text-black">src/components/</code>)
              and import them directly. Give canvas and WebGL components an explicit height.
            </p>
            <div className="mt-4 flex flex-1 flex-col overflow-hidden border-[3px] border-black bg-black">
              <div className="flex h-10 shrink-0 items-center justify-between border-b-2 border-poster/20 px-4 font-mono text-xs text-yellow uppercase">
                <span>Example.tsx</span>
                <button
                  type="button"
                  onClick={() => copy('usage', 'Example.tsx', SNIPPETS.usage)}
                  className="pressable inline-flex h-7 items-center gap-2 border border-yellow px-2 text-yellow hover:bg-yellow hover:text-black"
                >
                  {copiedKey === 'usage' ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre
                tabIndex={0}
                role="region"
                aria-label="Example component usage"
                className="flex-1 overflow-x-auto overscroll-contain px-4 py-4 font-mono text-[0.8125rem] leading-[1.65] text-poster"
              >
                <code>{SNIPPETS.usage}</code>
              </pre>
            </div>
          </section>

          <section className="flex flex-col border-[3px] border-black bg-poster p-6 shadow-[5px_5px_0_#0c0c0c] lg:col-span-5">
            <h2 className="font-display text-3xl leading-none text-black uppercase">
              Motion &amp; performance
            </h2>
            <p className="mt-3 text-base leading-[1.5] text-ink-muted">
              Smooth on real devices without draining battery or overriding user
              accessibility settings.
            </p>
            <ul className="mt-4 grid flex-1 gap-3 sm:grid-cols-2">
              {[
                {
                  title: 'Reduced motion',
                  body: 'Respects system motion settings automatically.',
                  tag: 'prefers-reduced-motion',
                },
                {
                  title: 'Off-screen pause',
                  body: 'Stops animation loops outside the viewport.',
                  tag: 'IntersectionObserver',
                },
                {
                  title: 'Clean teardown',
                  body: 'Disposes frames and WebGL state on unmount.',
                  tag: 'useEffect cleanup',
                },
                {
                  title: 'Self-hosted fonts',
                  body: 'No external font CDN calls or layout shift.',
                  tag: '@fontsource',
                },
              ].map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col justify-between gap-2.5 border-2 border-black bg-white p-3.5"
                >
                  <div>
                    <h3 className="text-sm font-bold text-black uppercase">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-[1.45] text-ink-muted">
                      {item.body}
                    </p>
                  </div>
                  <code className="w-fit whitespace-nowrap border border-black bg-yellow px-1.5 py-0.5 font-mono text-[0.6875rem] text-black">
                    {item.tag}
                  </code>
                </li>
              ))}
            </ul>
          </section>

          {/* Row 3: Quick start dark CTA (8) + Stat tile (4) */}
          <section className="flex flex-col justify-between gap-6 border-[3px] border-black bg-black p-6 text-poster shadow-[5px_5px_0_#0c0c0c] sm:flex-row sm:items-center lg:col-span-8">
            <div>
              <span className="inline-block border border-yellow px-2 py-0.5 font-mono text-[0.6875rem] tracking-[0.08em] text-yellow uppercase">
                Zero lock-in
              </span>
              <h2 className="mt-3 font-display text-3xl leading-none text-poster uppercase sm:text-4xl">
                Copy any component straight into your app
              </h2>
              <p className="mt-2 max-w-[56ch] text-sm text-ink-on-dark">
                No runtime library to maintain. Pick an element, switch to the
                Code tab, and own the TypeScript source.
              </p>
            </div>
            <button
              type="button"
              onClick={onBrowseAll}
              className="btn-signal inline-flex h-12 shrink-0 items-center justify-center gap-3 px-6 font-mono text-xs font-medium tracking-[0.08em] uppercase"
            >
              <span>Open catalog</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>
          </section>

          <section className="flex flex-col justify-between border-[3px] border-black bg-yellow p-6 text-black shadow-[5px_5px_0_#0c0c0c] lg:col-span-4">
            <span className="font-mono text-[0.6875rem] font-medium tracking-[0.1em] uppercase">
              Library snapshot
            </span>
            <div className="mt-4 grid grid-cols-2 gap-4 border-t-2 border-black pt-4">
              <div>
                <div className="font-display text-5xl leading-none tabular-nums">
                  {totalElements}
                </div>
                <div className="mt-1 font-mono text-[0.6875rem] font-medium uppercase">
                  Total elements
                </div>
              </div>
              <div>
                <div className="font-display text-5xl leading-none tabular-nums">
                  {zeroDepCount}
                </div>
                <div className="mt-1 font-mono text-[0.6875rem] font-medium uppercase">
                  Zero-dep
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
