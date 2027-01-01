'use client';
import { useState } from 'react';

const ITEMS = [
  { id: 'save', label: 'Save', tip: 'Save snapshot (⌘S)' },
  { id: 'share', label: 'Share', tip: 'Copy public link' },
  { id: 'export', label: 'Export', tip: 'Download TSX files' },
];

export function DepthTooltip({ className = '' }: { className?: string }) {
  const [hot, setHot] = useState<string | null>('share');

  return (
    <div className={`flex h-full min-h-[340px] w-full items-center justify-center bg-[#f2f1ed] p-6 ${className}`}>
      <div className="flex flex-wrap justify-center gap-4 [perspective:700px]">
        {ITEMS.map((item) => {
          const open = hot === item.id;
          return (
            <div
              key={item.id}
              onMouseEnter={() => setHot(item.id)}
              onMouseLeave={() => setHot(null)}
              className="relative"
            >
              <div
                style={{
                  transformOrigin: 'bottom center',
                  transform: `rotateX(${open ? 0 : -85}deg)`,
                  opacity: open ? 1 : 0,
                  transition: 'transform 260ms cubic-bezier(0.16,1,0.3,1), opacity 200ms ease',
                }}
                className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#18181b] px-3 py-1.5 text-[11px] font-medium text-white shadow-lg"
              >
                {item.tip}
              </div>
              <button
                type="button"
                onClick={() => setHot(item.id)}
                className="rounded-xl border border-[#d6d3c9] bg-white px-5 py-2.5 text-xs font-semibold text-[#18181b] shadow-sm transition hover:border-[#18181b]"
              >
                {item.label}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
