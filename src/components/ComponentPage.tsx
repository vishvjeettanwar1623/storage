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
