'use client';
import { useState } from 'react';

const PLATES = [
  { id: 1, title: 'Edition I', sub: 'Grid Studies', color: '#2b3a4a' },
  { id: 2, title: 'Edition II', sub: 'Light & Glass', color: '#6b4436' },
  { id: 3, title: 'Edition III', sub: 'Motion Curves', color: '#334d3e' },
  { id: 4, title: 'Edition IV', sub: 'Paper Systems', color: '#4c3f54' },
];

export function TiltGallery({ className = '' }: { className?: string }) {
  const [active, setActive] = useState<number>(1);

  return (
    <div className={`flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-6 bg-[#f2f1ed] p-6 ${className}`}>
      <div className="flex items-center justify-center gap-3 [perspective:1000px]">
        {PLATES.map((p, i) => {
          const isHot = active === i;
          return (
            <button
              key={p.id}
              type="button"
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              style={{
                backgroundColor: p.color,
                transform: isHot
                  ? 'translateZ(36px) rotateY(0deg) scale(1.06)'
                  : `rotateY(${i < active ? 32 : -32}deg) scale(0.92)`,
                transition: 'transform 420ms cubic-bezier(0.16,1,0.3,1)',
              }}
              className="flex h-52 w-32 flex-col justify-between rounded-xl border border-white/15 p-4 text-left text-white shadow-[0_18px_36px_rgba(20,20,18,0.22)]"
            >
              <span className="font-mono text-[10px] text-white/60">0{p.id}</span>
              <div>
                <p className="text-sm font-semibold leading-tight">{p.title}</p>
                <p className="mt-1 text-[11px] text-white/70">{p.sub}</p>
              </div>
            </button>
          );
        })}
      </div>
      <span className="text-xs text-[#66635a]">Hover or click any plate to turn it forward</span>
    </div>
  );
}
