import { useEffect, useState } from 'react';
import {
  Check,
  ChevronRight,
  Code2,
  Copy,
  Eye,
  FileCode,
  Grid,
  Maximize2,
  Minimize2,
  Moon,
  RotateCw,
  Sun,
  Terminal,
} from 'lucide-react';
import { toast } from 'sonner';
import { CodeViewer } from './CodeViewer';
import type { StoredElement } from '../types/element';

type ViewTab = 'preview' | 'code';
type StageTheme = 'dark' | 'grid' | 'light';
type PackageManager = 'npm' | 'pnpm' | 'bun';

interface ComponentPageProps {
  element: StoredElement;
  plateNumber: number;
  onSelect: (id: string | null) => void;
}

function getStageClasses(stage: StageTheme) {
  switch (stage) {
    case 'light':
      return 'bg-[#f8f8f6] text-[#0c0c0c]';
    case 'grid':
      return 'bg-[#0c0c0c] text-[#f8f8f6] [background-image:linear-gradient(to_right,rgba(255,214,10,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,214,10,0.08)_1px,transparent_1px)] [background-size:24px_24px]';
    default:
      return 'bg-[#0c0c0c] text-[#f8f8f6]';
  }
}

export function ComponentPage({
  element,
  plateNumber,
  onSelect,
}: ComponentPageProps) {
  const [activeTab, setActiveTab] = useState<ViewTab>('preview');
  const [stage, setStage] = useState<StageTheme>(element.defaultStage ?? 'dark');
  const [previewKey, setPreviewKey] = useState(0);
  const [pm, setPm] = useState<PackageManager>('npm');
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!isFullscreen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen]);

  const deps = element.dependencies ?? [];
  const installCmd =
    deps.length > 0
      ? pm === 'npm'
        ? `npm install ${deps.join(' ')}`
        : pm === 'pnpm'
          ? `pnpm add ${deps.join(' ')}`
          : `bun add ${deps.join(' ')}`
      : '';

  const handleCopyInstall = async () => {
    if (!installCmd) return;
    try {
      await navigator.clipboard.writeText(installCmd);
      setCopiedInstall(true);
      toast.success('Install command copied');
      window.setTimeout(() => setCopiedInstall(false), 1800);
    } catch {
      toast.error('Unable to copy. Select the command and copy manually.');
    }
  };

  return (
    <article className="w-full">
      {/* Bold Yellow Poster Title Band */}
      <header className="border-b-[3px] border-black bg-yellow px-5 py-7 sm:px-8 lg:px-10">
        <div className="w-full">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[0.6875rem] font-medium tracking-[0.08em] text-black uppercase"
          >
            <button
              type="button"
              onClick={() => onSelect(null)}
              className="hover:underline"
            >
              Catalog
            </button>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>{element.category}</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>No. {String(plateNumber).padStart(2, '0')}</span>
          </nav>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <h1 className="break-words font-display text-[2.75rem] leading-[0.92] font-normal text-black uppercase sm:text-[4rem]">
              {element.name}
            </h1>
            <span className="bg-black px-2.5 py-1 font-mono text-xs font-medium text-yellow tabular-nums uppercase">
              {deps.length === 0 ? '0 deps' : deps.join(', ')}
            </span>
          </div>

          <p className="mt-3 max-w-[70ch] text-base font-medium leading-[1.45] text-black">
            {element.description}
          </p>
        </div>
      </header>

      {/* Full-width 2-column layout: wide preview stage + compact installation rail */}
      <div className="grid w-full items-start gap-6 px-5 py-6 sm:px-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-10 xl:grid-cols-[minmax(0,1fr)_340px]">
        {/* Left (wider) column: Toolbar + Preview / Code */}
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div
              className="inline-flex items-center border-[3px] border-black bg-poster"
              role="tablist"
              aria-label="Component view"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'preview'}
                onClick={() => setActiveTab('preview')}
                className={`pressable flex h-10 items-center gap-2 px-4 font-mono text-xs font-medium tracking-[0.06em] uppercase ${activeTab === 'preview'
                  ? 'bg-black text-yellow'
                  : 'text-black hover:bg-yellow'
                  }`}
              >
                <Eye className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Preview</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'code'}
                onClick={() => setActiveTab('code')}
                className={`pressable flex h-10 items-center gap-2 border-s-[3px] border-black px-4 font-mono text-xs font-medium tracking-[0.06em] uppercase ${activeTab === 'code'
                  ? 'bg-black text-yellow'
                  : 'text-black hover:bg-yellow'
                  }`}
              >
                <Code2 className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Code</span>
              </button>
            </div>

            {activeTab === 'preview' && (
              <div className="flex items-center gap-2">
                <div
                  className="inline-flex items-center border-[3px] border-black bg-poster"
                  role="group"
                  aria-label="Preview stage background"
                >
                  {(
                    [
                      { id: 'dark', label: 'Dark stage', Icon: Moon },
                      { id: 'grid', label: 'Grid stage', Icon: Grid },
                      { id: 'light', label: 'Light stage', Icon: Sun },
                    ] as const
                  ).map(({ id, label, Icon }, i) => (
                    <button
                      key={id}
                      type="button"
                      title={label}
                      aria-label={label}
                      aria-pressed={stage === id}
                      onClick={() => setStage(id)}
                      className={`pressable flex h-10 w-10 shrink-0 items-center justify-center ${i > 0 ? 'border-s-2 border-black' : ''
                        } ${stage === id
                          ? 'bg-black text-yellow'
                          : 'text-black hover:bg-yellow'
                        }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  title="Replay preview"
                  onClick={() => {
                    setPreviewKey((k) => k + 1);
                    toast('Preview replayed');
                  }}
                  className="btn-signal inline-flex h-[46px] items-center gap-2 px-4 font-mono text-xs font-medium tracking-[0.06em] uppercase"
                >
                  <RotateCw className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>Replay</span>
                </button>

                <button
                  type="button"
                  title="Fullscreen preview"
                  aria-label="Enter fullscreen preview"
                  onClick={() => setIsFullscreen(true)}
                  className="btn-poster inline-flex h-[46px] items-center gap-2 px-4 font-mono text-xs font-medium tracking-[0.06em] uppercase"
                >
                  <Maximize2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span className="hidden sm:inline">Fullscreen</span>
                </button>
              </div>
            )}
          </div>

          {activeTab === 'preview' ? (
            <section
              key={`${element.id}-${previewKey}`}
              role={isFullscreen ? 'dialog' : undefined}
              aria-modal={isFullscreen ? 'true' : undefined}
              aria-label={isFullscreen ? `${element.name} fullscreen preview` : undefined}
              className={
                isFullscreen
                  ? `fixed inset-0 z-50 flex h-[100dvh] w-full items-center justify-center overflow-hidden ${getStageClasses(
                      stage
                    )}`
                  : `relative flex h-[78vh] min-h-[680px] w-full items-center justify-center overflow-hidden border-[3px] border-black shadow-[8px_8px_0_#0c0c0c] ${getStageClasses(
                      stage
                    )}`
              }
            >
              {isFullscreen && (
                <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
                  <div
                    className="inline-flex items-center border-2 border-black bg-poster"
                    role="group"
                    aria-label="Preview stage background"
                  >
                    {(
                      [
                        { id: 'dark', label: 'Dark stage', Icon: Moon },
                        { id: 'grid', label: 'Grid stage', Icon: Grid },
                        { id: 'light', label: 'Light stage', Icon: Sun },
                      ] as const
                    ).map(({ id, label, Icon }, i) => (
                      <button
                        key={id}
                        type="button"
                        title={label}
                        aria-label={label}
                        aria-pressed={stage === id}
                        onClick={() => setStage(id)}
                        className={`pressable flex h-9 w-9 shrink-0 items-center justify-center ${
                          i > 0 ? 'border-s-2 border-black' : ''
                        } ${
                          stage === id
                            ? 'bg-black text-yellow'
                            : 'text-black hover:bg-yellow'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    title="Replay preview"
                    onClick={() => setPreviewKey((k) => k + 1)}
                    className="btn-signal inline-flex h-[40px] items-center gap-2 px-3 font-mono text-xs font-medium tracking-[0.06em] uppercase"
                  >
                    <RotateCw className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span className="hidden sm:inline">Replay</span>
                  </button>

                  <button
                    type="button"
                    title="Exit fullscreen (Esc)"
                    aria-label="Exit fullscreen preview"
                    onClick={() => setIsFullscreen(false)}
                    className="btn-black inline-flex h-[40px] items-center gap-2 px-3 font-mono text-xs font-medium tracking-[0.06em] uppercase"
                  >
                    <Minimize2 className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>Exit</span>
                    <kbd className="poster-keycap hidden sm:inline-flex">Esc</kbd>
                  </button>
                </div>
              )}

              <element.component />
            </section>
          ) : (
            <CodeViewer files={element.files} />
          )}
        </div>

        {/* Right (smaller) column: Sticky Installation & Files */}
        <aside className="min-w-0 lg:sticky lg:top-[84px]">
          <section className="border-[3px] border-black bg-poster p-5 shadow-[6px_6px_0_#0c0c0c]">
            <h2 className="font-display text-2xl leading-none text-black uppercase">
              Installation
            </h2>

            {deps.length > 0 ? (
              <div className="mt-4 overflow-hidden border-[2px] border-black bg-black">
                <div className="flex h-10 items-center justify-between border-b-2 border-poster/20 px-2.5">
                  <div className="flex items-center gap-1">
                    <Terminal
                      className="me-1.5 h-3.5 w-3.5 shrink-0 text-yellow"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    {(['npm', 'pnpm', 'bun'] as PackageManager[]).map((manager) => (
                      <button
                        key={manager}
                        type="button"
                        onClick={() => setPm(manager)}
                        className={`pressable px-2 py-1 font-mono text-[0.625rem] font-medium uppercase ${pm === manager
                          ? 'bg-signal text-black'
                          : 'text-poster/75 hover:text-yellow'
                          }`}
                      >
                        {manager}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyInstall}
                    aria-label="Copy install command"
                    className="pressable flex h-7 items-center gap-1.5 border border-yellow px-2 font-mono text-[0.625rem] font-medium text-yellow uppercase hover:bg-yellow hover:text-black"
                  >
                    {copiedInstall ? (
                      <>
                        <Check className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre
                  tabIndex={0}
                  role="region"
                  aria-label="Install command"
                  className="overflow-x-auto overscroll-contain px-3.5 py-3 font-mono text-xs text-poster"
                >
                  <code>{installCmd}</code>
                </pre>
              </div>
            ) : (
              <p className="mt-3 text-sm font-medium leading-[1.45] text-ink-muted">
                Zero external dependencies. Copy the source files directly into
                your project.
              </p>
            )}

            <div className="mt-5 border-t-2 border-black pt-4">
              <div className="mb-2.5 font-mono text-[0.625rem] font-medium tracking-[0.1em] text-black uppercase">
                Source files ({element.files.length})
              </div>
              <div className="flex flex-col gap-2">
                {element.files.map((file) => (
                  <button
                    key={file.name}
                    type="button"
                    onClick={() => setActiveTab('code')}
                    className="btn-poster inline-flex h-9 w-full items-center gap-2 px-3 text-start font-mono text-xs font-medium"
                  >
                    <FileCode className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span className="truncate">{file.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <dl className="mt-5 space-y-2 border-t-2 border-black pt-4 font-mono text-[0.6875rem] uppercase">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Category</dt>
                <dd className="font-medium text-black">{element.category}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Plate</dt>
                <dd className="font-medium text-black tabular-nums">
                  {String(plateNumber).padStart(2, '0')}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-ink-muted">Deps</dt>
                <dd className="font-medium text-black tabular-nums">
                  {deps.length}
                </dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>
    </article>
  );
}
