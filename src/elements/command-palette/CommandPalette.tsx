'use client';

import { useMemo, useState } from 'react';
import { CornerDownLeft, Search } from 'lucide-react';

interface Action {
  id: string;
  label: string;
  section: string;
  keys: string;
}

const ACTIONS: Action[] = [
  { id: 'new', label: 'New document', section: 'General', keys: 'N' },
  { id: 'open', label: 'Open recent project', section: 'General', keys: 'O' },
  { id: 'theme', label: 'Switch workspace theme', section: 'View', keys: 'T' },
  { id: 'sidebar', label: 'Toggle navigation rail', section: 'View', keys: '[' },
  { id: 'export', label: 'Export TypeScript files', section: 'Export', keys: 'E' },
  { id: 'deploy', label: 'Publish production build', section: 'Export', keys: 'P' },
];

export function CommandPalette() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [last, setLast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? ACTIONS.filter((a) => a.label.toLowerCase().includes(q) || a.section.toLowerCase().includes(q)) : ACTIONS;
  }, [query]);

  return (
    <div className="w-full max-w-[500px] overflow-hidden rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
      {/* Clean search header */}
      <div className="flex items-center gap-3 border-b border-neutral-200 px-4 py-3">
        <Search className="h-4 w-4 shrink-0 text-neutral-400" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActive((p) => (filtered.length ? (p + 1) % filtered.length : 0));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActive((p) => (filtered.length ? (p - 1 + filtered.length) % filtered.length : 0));
            } else if (e.key === 'Enter' && filtered[active]) {
              setLast(filtered[active].label);
            }
          }}
          placeholder="Go to or run…"
          aria-label="Search commands"
          className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="text-xs text-neutral-400 hover:text-neutral-700"
          >
            Clear
          </button>
        )}
      </div>

      {/* Crisp flat list */}
      <ul className="max-h-[264px] overflow-y-auto py-1.5" role="listbox">
        {filtered.length === 0 ? (
          <li className="px-4 py-8 text-center text-xs text-neutral-400">No results for &ldquo;{query}&rdquo;</li>
        ) : (
          filtered.map((item, idx) => {
            const selected = idx === active;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(idx)}
                  onClick={() => setLast(item.label)}
                  className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                    selected ? 'bg-neutral-100 text-neutral-950' : 'text-neutral-600'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-14 font-mono text-[10px] tracking-wide text-neutral-400 uppercase">
                      {item.section}
                    </span>
                    <span className={selected ? 'font-medium' : ''}>{item.label}</span>
                  </span>
                  {selected ? (
                    <CornerDownLeft className="h-3.5 w-3.5 text-neutral-500" />
                  ) : (
                    <kbd className="rounded border border-neutral-200 px-1.5 py-0.5 font-mono text-[10px] text-neutral-400">
                      {item.keys}
                    </kbd>
                  )}
                </button>
              </li>
            );
          })
        )}
      </ul>

      {/* Quiet status footer */}
      <div className="flex items-center justify-between border-t border-neutral-100 bg-neutral-50 px-4 py-2 text-[11px] text-neutral-500">
        <span>{filtered.length} commands</span>
        <span>{last ? `Ran: ${last}` : 'Press Enter to run'}</span>
      </div>
    </div>
  );
}
