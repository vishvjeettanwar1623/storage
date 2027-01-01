import { useState } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import { Check, Copy, FileCode } from 'lucide-react';
import { toast } from 'sonner';
import type { ElementCodeFile } from '../types/element';

interface CodeViewerProps {
  files: ElementCodeFile[];
  onCopy?: () => void;
}

export function CodeViewer({ files, onCopy }: CodeViewerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const safeIndex = Math.min(activeIndex, Math.max(files.length - 1, 0));
  const currentFile = files[safeIndex];

  if (!currentFile) {
    return (
      <div className="border-[3px] border-black bg-poster p-6 text-sm font-medium text-ink-muted">
        No source files attached
      </div>
    );
  }

  const lineCount = currentFile.code.trimEnd().split('\n').length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentFile.code);
      onCopy?.();
      setCopied(true);
      toast.success(`Copied ${currentFile.name}`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Unable to copy. Select the code and copy manually.');
    }
  };

  return (
    <div className="overflow-hidden border-[3px] border-black bg-black shadow-[8px_8px_0_#0c0c0c]">
      <div className="flex items-center justify-between border-b-2 border-poster/20 bg-black px-3">
        <div
          className="flex min-w-0 items-center gap-1 overflow-x-auto overscroll-contain py-2"
          role="tablist"
          aria-label="Source files"
        >
          {files.map((file, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={file.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`pressable flex h-8 shrink-0 items-center gap-2 border-2 px-3 font-mono text-xs whitespace-nowrap ${
                  isActive
                    ? 'border-signal bg-signal font-medium text-black'
                    : 'border-transparent text-poster/75 hover:border-yellow hover:text-yellow'
                }`}
              >
                <FileCode className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>{file.name}</span>
              </button>
            );
          })}
        </div>

        <div className="ms-3 flex shrink-0 items-center gap-3">
          <span className="hidden font-mono text-xs text-ink-on-dark tabular-nums sm:inline">
            {lineCount} {lineCount === 1 ? 'line' : 'lines'}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="pressable flex h-8 items-center gap-2 border-2 border-yellow bg-transparent px-3 font-mono text-xs font-medium text-yellow uppercase hover:bg-yellow hover:text-black"
          >
            {copied ? (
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
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-label={`Source code for ${currentFile.name}`}
        className="max-h-[640px] overflow-auto overscroll-contain bg-black p-4 text-[0.8125rem] leading-[1.65]"
      >
        <Highlight
          theme={themes.vsDark}
          code={currentFile.code.trimEnd()}
          language={currentFile.language}
        >
          {({ className, style, tokens, getLineProps, getTokenProps }) => (
            <pre
              className={`${className} m-0 !bg-transparent font-mono`}
              style={{ ...style, background: 'transparent' }}
            >
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })} className="table-row">
                  <span className="table-cell select-none pe-5 text-end text-xs text-poster/35 tabular-nums">
                    {i + 1}
                  </span>
                  <span className="table-cell">
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      </div>
    </div>
  );
}
