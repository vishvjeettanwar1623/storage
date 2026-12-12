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
