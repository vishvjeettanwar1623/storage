import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { StoredElement } from '../types/element';

interface CommandMenuProps {
  open: boolean;
  elements: StoredElement[];
  onClose: () => void;
  onSelect: (id: string | null) => void;
}

export function CommandMenu({ open, elements, onClose, onSelect }: CommandMenuProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return elements;
    return elements.filter(
      (el) =>
        el.name.toLowerCase().includes(q) ||
        el.category.toLowerCase().includes(q) ||
        el.description.toLowerCase().includes(q) ||
        (el.dependencies ?? []).some((d) => d.toLowerCase().includes(q))
    );
  }, [elements, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(Math.max(results.length - 1, 0), i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        onSelect(results[activeIndex].id);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIndex, onClose, onSelect]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Find element"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl overflow-hidden border-[3px] border-black bg-poster shadow-[12px_12px_0_#ffd60a]">
        <div className="flex h-12 items-center border-b-[3px] border-black bg-yellow px-4">
          <Search
            className="h-4 w-4 shrink-0 text-black"
            strokeWidth={2}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="TYPE NAME, CATEGORY, OR PACKAGE"
            aria-label="Find element"
            className="min-w-0 flex-1 bg-transparent px-3 font-mono text-base font-medium text-black placeholder-black/60 outline-none sm:text-xs"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="pressable flex h-7 w-7 shrink-0 items-center justify-center border-2 border-black bg-poster text-black hover:bg-black hover:text-yellow"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="sr-only" role="status" aria-live="polite">
          {results.length === 1 ? '1 result' : `${results.length} results`}
        </div>

        <div
          className="max-h-[360px] overflow-y-auto overscroll-contain p-2"
          role="listbox"
          aria-label="Matching elements"
        >
          {results.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <p className="font-mono text-xs uppercase text-black">
                No match for “{query}”
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="btn-signal h-9 px-4 font-mono text-xs font-medium uppercase"
              >
                Clear search
              </button>
            </div>
          ) : (
            results.map((item, idx) => {
              const isActive = idx === activeIndex;
              const plate = String(elements.indexOf(item) + 1).padStart(2, '0');
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onSelect(item.id);
                    onClose();
                  }}
                  className={`flex h-12 w-full items-center justify-between gap-3 px-3 text-start transition-colors ${
                    isActive
                      ? 'bg-black text-yellow'
                      : 'text-black hover:bg-yellow'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="shrink-0 font-mono text-xs tabular-nums opacity-75">
                      {plate}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-display text-xl leading-none tracking-[0.02em] uppercase">
                        {item.name}
                      </div>
                      <div className="truncate font-mono text-[0.625rem] uppercase opacity-75">
                        {item.category}
                      </div>
                    </div>
                  </div>
                  {isActive && (
                    <ArrowRight
                      className="h-4 w-4 shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t-[3px] border-black bg-poster px-4 py-2 font-mono text-[0.625rem] font-medium text-black uppercase">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <kbd className="poster-keycap">↑↓</kbd>
              Move
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="poster-keycap">↵</kbd>
              Open
            </span>
          </div>
          <span className="flex items-center gap-1.5">
            <kbd className="poster-keycap">Esc</kbd>
            Close
          </span>
        </div>
      </div>
    </div>
  );
}
