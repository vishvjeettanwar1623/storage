import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { toast } from 'sonner';

interface DocsPageProps {
  totalElements: number;
  zeroDepCount: number;
  onBrowseAll: () => void;
}

const SNIPPETS = {
  install: '# All active elements have zero external dependencies',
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
      <header className="border-b-[3px] border-black bg-yellow px-4 py-10 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-display text-[3rem] leading-[0.92] font-normal text-black uppercase sm:text-[4.5rem]">
            Docs
          </h1>
          <p className="mt-3 max-w-[60ch] text-base font-medium leading-[1.45] text-black">
            Install, customize, and run any component in React 18 or 19 with
            TypeScript and Tailwind CSS.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-8">
        <section className="border-[3px] border-black bg-poster p-6 shadow-[5px_5px_0_#0c0c0c]">
          <h2 className="font-display text-3xl leading-none text-black uppercase">
            Requirements
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              'React 18 or React 19',
              'TypeScript 5.x (strict mode)',
              'Tailwind CSS v4',
              'WebGL / WebGL2 for shader effects',
            ].map((req) => (
              <li
                key={req}
                className="flex items-center gap-2.5 border-2 border-black bg-poster px-3.5 py-2.5 text-sm font-semibold text-black"
              >
                <Check className="h-4 w-4 shrink-0 text-signal" strokeWidth={2.5} aria-hidden="true" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-[3px] border-black bg-poster p-6 shadow-[5px_5px_0_#0c0c0c]">
          <h2 className="font-display text-3xl leading-none text-black uppercase">
            Optional packages
          </h2>
          <p className="mt-3 max-w-[65ch] text-base leading-[1.5] text-ink-muted">
            {zeroDepCount} of {totalElements} elements have zero external
            dependencies. Install extra packages only for the ones that need
            them.
          </p>
          <div className="mt-4 overflow-hidden border-[3px] border-black bg-black">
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

        <section className="border-[3px] border-black bg-poster p-6 shadow-[5px_5px_0_#0c0c0c]">
          <h2 className="font-display text-3xl leading-none text-black uppercase">
            Usage
          </h2>
          <p className="mt-3 max-w-[65ch] text-base leading-[1.5] text-ink-muted">
            Copy files from a component’s Code tab into your repo and import
            them directly. Give canvas and WebGL components an explicit height.
          </p>
          <div className="mt-4 overflow-hidden border-[3px] border-black bg-black">
            <div className="flex h-10 items-center justify-between border-b-2 border-poster/20 px-4 font-mono text-xs text-yellow uppercase">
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
              className="overflow-x-auto overscroll-contain px-4 py-3.5 font-mono text-[0.8125rem] leading-[1.6] text-poster"
            >
              <code>{SNIPPETS.usage}</code>
            </pre>
          </div>
        </section>

        <section className="border-[3px] border-black bg-poster p-6 shadow-[5px_5px_0_#0c0c0c]">
          <h2 className="font-display text-3xl leading-none text-black uppercase">
            Motion &amp; performance
          </h2>
          <div className="mt-3 max-w-[65ch] space-y-3 text-base leading-[1.55] text-ink-muted">
            <p>
              Every shader, canvas, and scroll component honors{' '}
              <code className="border border-black bg-yellow px-1.5 py-0.5 font-mono text-xs text-black">
                prefers-reduced-motion: reduce
              </code>{' '}
              automatically.
            </p>
            <p>
              WebGL loops pause off-screen via{' '}
              <code className="border border-black bg-yellow px-1.5 py-0.5 font-mono text-xs text-black">
                IntersectionObserver
              </code>{' '}
              and dispose GPU resources on unmount.
            </p>
          </div>
        </section>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onBrowseAll}
            className="btn-signal inline-flex h-12 items-center gap-3 px-6 font-mono text-xs font-medium tracking-[0.08em] uppercase"
          >
            <span>Open catalog</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
