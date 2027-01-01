import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundPageProps {
  onHome: () => void;
  onBrowseAll: () => void;
}

export function NotFoundPage({ onHome, onBrowseAll }: NotFoundPageProps) {
  return (
    <section className="flex min-h-[calc(100dvh-60px)] w-full flex-col items-center justify-center bg-poster px-5 py-16 text-center sm:px-8">
      <div className="w-full max-w-xl border-[3px] border-black bg-yellow p-8 shadow-[8px_8px_0_#0c0c0c] sm:p-12">
        <div className="inline-block border-2 border-black bg-black px-3 py-1 font-mono text-xs font-medium tracking-[0.12em] text-yellow uppercase">
          Error 404
        </div>
        <h1 className="mt-5 font-display text-[4rem] leading-[0.9] font-normal text-black uppercase sm:text-[6rem]">
          Page missing
        </h1>
        <p className="mx-auto mt-4 max-w-[44ch] text-base font-medium leading-[1.5] text-black">
          That URL does not exist in LazyDev. It may have been moved or removed.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onHome}
            className="btn-signal inline-flex h-11 items-center gap-2 px-5 font-mono text-xs font-medium tracking-[0.06em] uppercase"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Back to index</span>
          </button>
          <button
            type="button"
            onClick={onBrowseAll}
            className="btn-poster inline-flex h-11 items-center gap-2 px-5 font-mono text-xs font-medium tracking-[0.06em] uppercase"
          >
            <Compass className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Open catalog</span>
          </button>
        </div>
      </div>
    </section>
  );
}
